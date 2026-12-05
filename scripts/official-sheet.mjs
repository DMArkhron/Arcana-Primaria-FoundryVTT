import {inspectOriginalPage,buildPaperContext,LIST_LIMITS} from "./official-layout.mjs";

const SYSTEM="arcana-primaria";
const SETTING="officialPdf";
const MAX_PDF_BYTES=20*1024*1024;
const artCache=new Map();
let pdfLibrary;
function absoluteRoute(path) {
  if(/^https?:\/\//i.test(path)) return path;
  const route=foundry.utils.getRoute(path);
  return new URL(route,window.location.origin+"/").href;
}
async function getPDFLibrary() {
  if(!pdfLibrary) {
    pdfLibrary=import(absoluteRoute("scripts/pdfjs/build/pdf.mjs")).then(lib=>{
      lib.GlobalWorkerOptions.workerSrc=absoluteRoute("scripts/pdfjs/build/pdf.worker.mjs");
      return lib;
    }).catch(error=>{pdfLibrary=undefined;throw error;});
  }
  return pdfLibrary;
}
async function renderOriginalPdf(source) {
  const pdfjs=await getPDFLibrary();
  const task=pdfjs.getDocument({...source,isEvalSupported:false});
  const pages=[];
  try {
    const pdf=await task.promise;
    if(pdf.numPages!==2) throw new Error("A ficha v2 original possui exatamente duas páginas.");
    for(let i=1;i<=2;i++) {
      const page=await pdf.getPage(i);
      const layout=await inspectOriginalPage(page,i-1);
      const canvas=document.createElement("canvas");
      const view=page.getViewport({scale:3});
      canvas.width=Math.ceil(view.width);
      canvas.height=Math.ceil(view.height);
      const ctx=canvas.getContext("2d",{alpha:false});
      if(!ctx) throw new Error("Este navegador não conseguiu renderizar o PDF.");
      await page.render({canvasContext:ctx,viewport:view,annotationMode:pdfjs.AnnotationMode.DISABLE,background:"rgb(255,255,255)"}).promise;
      const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error("Não foi possível renderizar a página.")),"image/png"));
      pages.push({...layout,url:URL.createObjectURL(blob)});
      canvas.width=0;
      canvas.height=0;
      page.cleanup();
    }
    return {pages};
  } catch(error) {
    for(const page of pages) URL.revokeObjectURL(page.url);
    throw error;
  } finally {
    await task.destroy().catch(()=>{});
  }
}
async function loadArt(path) {
  if(!artCache.has(path)) {
    artCache.set(path,renderOriginalPdf({url:absoluteRoute(path)}).catch(error=>{
      artCache.delete(path);
      throw error;
    }));
  }
  return artCache.get(path);
}
async function importPdf(file) {
  if(!game.user.isGM) throw new Error("Apenas o mestre pode configurar o PDF original.");
  if(!file?.name?.toLowerCase().endsWith(".pdf")) throw new Error("Selecione um arquivo PDF.");
  if(file.size>MAX_PDF_BYTES) throw new Error("O PDF deve ter menos de 20 MB.");
  const data=new Uint8Array(await file.arrayBuffer());
  // Validate the complete document and render both pages before uploading.
  const art=await renderOriginalPdf({data});
  let retained=false;
  try {
    const target="worlds/"+game.world.id;
    const filename="arcana-primaria-ficha-v2-"+Date.now()+".pdf";
    const uploadFile=new File([file],filename,{type:"application/pdf"});
    const picker=foundry.applications.apps.FilePicker.implementation??foundry.applications.apps.FilePicker;
    const response=await picker.upload("data",target,uploadFile,{}, {notify:false});
    if(!response?.path) throw new Error("Não foi possível salvar o PDF na pasta do mundo.");
    const path=response.path;
    await game.settings.set(SYSTEM,SETTING,path);
    artCache.set(path,Promise.resolve(art));
    retained=true;
    return path;
  } finally {
    if(!retained) for(const page of art.pages) URL.revokeObjectURL(page.url);
  }
}
export function registerOriginalSetting() {
  game.settings.register(SYSTEM,SETTING,{
    name:"PDF original da ficha clássica",
    hint:"Arquivo privado do mundo fornecido pelo mestre.",
    scope:"world",config:false,type:String,default:""
  });
}
export function createOriginalSheet(BaseSheet) {
  return class ArcanaOriginalSheet extends BaseSheet {
    static DEFAULT_OPTIONS={
      classes:["ap-original-window"],
      position:{width:850,height:900},
      actions:{
        chooseOriginalPdf:ArcanaOriginalSheet.chooseOriginalPdf,
        retryOriginalPdf:ArcanaOriginalSheet.retryOriginalPdf,
        originalListPage:ArcanaOriginalSheet.originalListPage
      }
    };
    static TABS={sheet:{initial:"overview",tabs:[
      {id:"overview",label:"Atributos",icon:"fa-solid fa-scroll"},
      {id:"class",label:"Classe / Ancestralidade",icon:"fa-solid fa-helmet-safety"},
      {id:"magic",label:"Magias",icon:"fa-solid fa-book"},
      {id:"effects",label:"Efeitos",icon:"fa-solid fa-wand-sparkles"},
      {id:"manage",label:"Gerenciar",icon:"fa-solid fa-list"}
    ]}};
    static PARTS={main:{template:"systems/arcana-primaria/templates/actor-original.hbs"}};
    _originalOffsets={};
    async _prepareContext(options) {
      const context=await super._prepareContext(options);
      const path=game.settings.get(SYSTEM,SETTING);
      let paper=null,artError="";
      if(path) {
        try {
          const art=await loadArt(path);
          const weaponInfo=Object.fromEntries(this.document.items.filter(i=>i.type==="weapon").map(i=>{
            const type=i.system.attackType;
            return [i.id,{
              ammunition:i.system.ammunition??0,
              hasAmmunition:type==="ranged"||type==="thrown",
              attackType:type
            }];
          }));
          paper=buildPaperContext(context,art,this._originalOffsets,weaponInfo);
        } catch(error) {
          console.warn("Arcana Primária | Não foi possível abrir a ficha clássica",error);
          artError=error?.message??"Não foi possível ler o PDF original.";
        }
      }
      return {...context,paper,artError,hasOriginalPdf:!!path,canConfigure:game.user.isGM,canEdit:this.isEditable};
    }
    async _onRender(context,options) {
      await super._onRender(context,options);
      // The ammunition cell updates the embedded Item, not the Actor form.
      // Stop the actor form's submit-on-change handler for this local input.
      for(const input of this.element.querySelectorAll("input[data-original-ammo]")) {
        if(!this.isEditable) input.disabled=true;
        input.addEventListener("change",async event=>{
          event.stopPropagation();
          if(!this.isEditable)return;
          const item=this.document.items.get(input.dataset.originalAmmo);
          if(item?.type!=="weapon")return;
          try {
            const ammunition=Math.max(0,Math.trunc(Number(input.value)||0));
            await item.update({"system.ammunition":ammunition});
          } catch(error) {
            ui.notifications.error("Não foi possível atualizar a munição.");
            console.error(error);
          }
        });
      }
    }
    static async chooseOriginalPdf() {
      if(!game.user.isGM)return;
      const input=document.createElement("input");
      input.type="file";
      input.accept="application/pdf,.pdf";
      input.hidden=true;
      document.body.append(input);
      input.addEventListener("cancel",()=>input.remove(),{once:true});
      input.addEventListener("change",async ()=>{
        const file=input.files?.[0];
        input.remove();
        if(!file)return;
        try {
          ui.notifications.info("Preparando a ficha original...");
          await importPdf(file);
          ui.notifications.info("Ficha original configurada para este mundo.");
          this.changeTab("overview","sheet");
          await this.render({force:true});
        } catch(error) {
          console.error("Arcana Primária | Importação do PDF",error);
          ui.notifications.error("Ficha original: "+(error?.message??"falha na importação."));
        }
      },{once:true});
      input.click();
    }
    static async retryOriginalPdf() {
      await this.render({force:true});
    }
    static async originalListPage(event,target) {
      const key=target.dataset.list,step=Number(target.dataset.step);
      if(!Object.hasOwn(LIST_LIMITS,key)||![-1,1].includes(step))return;
      this._originalOffsets[key]=Math.max(0,(this._originalOffsets[key]??0)+step);
      await this.render({force:true});
    }
  };
}
