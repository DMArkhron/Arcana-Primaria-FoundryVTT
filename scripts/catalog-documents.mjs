const {ItemSheetV2}=foundry.applications.sheets;
const {HandlebarsApplicationMixin}=foundry.applications.api;
const f=foundry.data.fields;
const str=(initial='')=>new f.StringField({initial});
const num=(initial=0)=>new f.NumberField({initial,integer:true,nullable:false,min:0});
const arr=field=>new f.ArrayField(field,{initial:[]});
const schema=o=>new f.SchemaField(o);
const common=()=>({key:str(),source:str('Personalizado'),sourcePage:num(),description:str(),features:arr(str()),languages:arr(str())});
export class ArcanaClassData extends foundry.abstract.TypeDataModel{
 static defineSchema(){return {...common(),group:str('Guerreiro'),die:num(8),post:num(1),primary:str('for'),saves:arr(arr(num())),armor:str('all'),armorLabel:str('Todas'),weaponBonus:str('all'),weaponLabel:str('Todas'),xpGroup:str(),xpThresholds:arr(num()),xpStep:num(),casting:str('none'),spellProgression:arr(arr(num())),dailySpellProgression:arr(schema({from:num(1),to:num(1),uses:num(),maxCircle:num()}))};}
}
export class ArcanaAncestryData extends foundry.abstract.TypeDataModel{
 static defineSchema(){return {...common(),size:str('Médio'),ageMin:num(),ageMax:num(),sleepHours:num()};}
}
class ArcanaCatalogSheet extends HandlebarsApplicationMixin(ItemSheetV2){
 static DEFAULT_OPTIONS={classes:['arcana','item','ap-catalog-document'],position:{width:590,height:680},form:{submitOnChange:true}};
 static PARTS={main:{template:'systems/arcana-primaria/templates/catalog-document.hbs'}};
 async _prepareContext(options){const ctx=await super._prepareContext(options),item=this.document,s=item.system,labels=['1–2','3–4','5–6','7–8','9–10','11–13','14–20','21+'];return {...ctx,item,s,isClass:item.type==='class',canEdit:this.isEditable,saves:(s.saves??[]).map((r,i)=>({level:labels[i]??String(i+1),v:r[0],r:r[1],m:r[2]})),xp:(s.xpThresholds??[]).map((value,i)=>({level:i+1,value})),languages:(s.languages??[]).join(', ')};}
}
export function registerCatalogDocuments(){Object.assign(CONFIG.Item.dataModels,{class:ArcanaClassData,ancestry:ArcanaAncestryData});foundry.applications.apps.DocumentSheetConfig.registerSheet(foundry.documents.Item,game.system.id,ArcanaCatalogSheet,{types:['class','ancestry'],label:'Arcana Primária — Registro de catálogo',makeDefault:true});}
