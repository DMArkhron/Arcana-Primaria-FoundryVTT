import {installTreasure,TIERS,LOOT} from './treasure.mjs';
const ID='arcana-primaria',BASE='systems/'+ID+'/';
const {ApplicationV2,HandlebarsApplicationMixin}=foundry.applications.api;
export const BASE_BOOKS=[
 {name:'Guia do Aventureiro',short:'Regras do jogo',art:'helmet',detail:'Criação, atributos, combate, equipamentos, exploração e criaturas.'},
 {name:'Tomo Metafísico',short:'Magias',art:'grimoire',detail:'Catálogo e referência das magias do sistema; integração de conteúdo em desenvolvimento.'},
 {name:'Devorador de Destinos',short:'Funil e nível zero',art:'backpack',detail:'Aventureiros de nível zero, ofícios e aventura inicial; integração progressiva.'}
];
export const SUPPLEMENTS=[
 {id:'magicVariant',name:'Feitiçaria Indomável e Deuses Furiosos',art:'grimoire',detail:'Regras alternativas de conjuração e fadiga. O fluxo alternativo básico já está disponível.',available:true},
 {id:'ogre',name:"Cabeça d’Ogro",art:'skull',detail:'Material oficial complementar. Conteúdo específico ainda não integrado.',available:false}
];
const read=k=>game.settings.get(ID,k);
const drawActors=()=>{
 if(!game.ready)return;
 const actors=new Set([...game.actors,...(globalThis.canvas?.tokens?.placeables??[]).map(t=>t.actor).filter(Boolean)]);
 for(const actor of actors){try{actor.prepareData();}catch(error){console.warn(ID+' | Atualização de ator',error);}}for(const app of foundry.applications.instances?.values?.()??[])if(app.rendered&&actors.has(app.document))app.render({force:false});
};
function resources(){
 const keys=x=>new Set(x.map(d=>d.getFlag(ID,'treasureKey')).filter(Boolean));
 const tables=keys(game.tables.contents),items=keys(game.items.contents),macros=keys(game.macros.contents);
 const expectedTables=Object.entries(TIERS).flatMap(([tier,rows])=>['tier:'+tier,...rows.map((_,i)=>'check:'+tier+':'+i)]);
 return {tables:expectedTables.filter(k=>tables.has(k)).length,tableTotal:expectedTables.length,macros:Object.keys(TIERS).filter(k=>macros.has('macro:'+k)).length,macroTotal:Object.keys(TIERS).length,items:Object.keys(LOOT).filter(k=>items.has('item:'+k)).length,itemTotal:Object.keys(LOOT).length};
}
class ArcanaWorldSettings extends HandlebarsApplicationMixin(ApplicationV2){
 static DEFAULT_OPTIONS={id:'ap-world-settings',tag:'form',classes:['arcana','ap-world-settings-window'],window:{title:'Arcana Primária — Configurações do mundo',icon:'fa-solid fa-gears',contentClasses:['standard-form']},position:{width:690,height:760},form:{closeOnSubmit:false,handler:ArcanaWorldSettings.save},actions:{verify:ArcanaWorldSettings.verify,close:ArcanaWorldSettings.dismiss}};
 static PARTS={body:{template:BASE+'templates/world-settings.hbs',scrollable:['']}};
 async _prepareContext(){
 const core=BASE_BOOKS.map(b=>({...b,image:BASE+'assets/sheet/'+b.art+'.png'})),supplements=SUPPLEMENTS.map(b=>({...b,image:BASE+'assets/sheet/'+b.art+'.png',enabled:b.available&&read(b.id)}));
 const r=resources();return {core,supplements,individual:read('initiativeMode')==='individual',group:read('initiativeMode')==='group',reroll:read('rerollInitiative'),encumbrance:read('encumbrance'),resources:r,complete:r.tables===r.tableTotal&&r.macros===r.macroTotal&&r.items>=r.itemTotal};
 }
 static async save(_event,form){
 if(!game.user.isGM)return;
 const f=form.elements,values={initiativeMode:f.initiativeMode.value==='group'?'group':'individual',rerollInitiative:!!f.rerollInitiative.checked,encumbrance:!!f.encumbrance.checked,magicVariant:!!f.magicVariant.checked};
 for(const [key,value] of Object.entries(values))if(read(key)!==value)await game.settings.set(ID,key,value);
 ui.notifications.info('Configurações do Arcana Primária salvas.');await this.close();
 }
 static async verify(){if(!game.user.isGM)return;await installTreasure({silent:true});await this.render({force:true});ui.notifications.info('Recursos de tesouro verificados.');}
 static async dismiss(){await this.close();}
}
export function registerSystemSettings(){
 game.settings.register(ID,'encumbrance',{name:'Carga e sobrecarga',scope:'world',config:false,type:Boolean,default:false,onChange:drawActors});
 game.settings.register(ID,'magicVariant',{name:'Feitiçaria Indomável e Deuses Furiosos',scope:'world',config:false,type:Boolean,default:false,onChange:drawActors});
 game.settings.registerMenu(ID,'worldConfiguration',{name:'Configurações do Arcana Primária',label:'Abrir painel de configuração',hint:'Livros-base, regras de campanha, complementos oficiais e recursos integrados.',icon:'fa-solid fa-book-open',type:ArcanaWorldSettings,restricted:true});
}
