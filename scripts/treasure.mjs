import {WEAPON_PRESETS,ARMOR_PRESETS} from './item-catalog.mjs';
const ID='arcana-primaria', BASE='systems/'+ID+'/', img=k=>BASE+'assets/sheet/'+k+'.png';
const flag=(key,data={})=>({[ID]:{treasureKey:key,...data}});
const eq=(name,price=0,description='',extra={})=>({name,type:'equipment',img:img('backpack'),system:{equipmentCategory:'treasure',quantity:1,price,description,...extra}});
const magic=(name,type,preset)=>{const {label,...data}=preset;return {name,type,img:img(type==='armor'?'armor':'weapons'),system:{...data,quantity:1,magical:true,magicBonus:1,equipped:false,useLevelBonus:true}};};
export const LOOT={
 gold:{...eq('Peças de ouro',1,'Moedas de ouro.',{weight:1}),currency:'gold'},
 silver:{...eq('Peças de prata',0,'Moedas de prata.',{weight:1}),currency:'silver'},
 map:eq('Mapa de tesouro ou acampamento',0,'O mestre determina a localização.'),
 gem:eq('Gema',20),valuableGem:eq('Gema valiosa',50),jewel:eq('Joia rara',75),
 potion:eq('Poção de cura leve',0,'Recupera 1d4+1 PV.',{consumable:true}),
 bronze:magic('Armadura de bronze +1','armor',ARMOR_PRESETS.bronze),
 bow:magic('Arco longo +1','weapon',WEAPON_PRESETS.longbow),
 scroll2:eq('Pergaminho de 2º círculo',0,'O mestre define a magia.',{consumable:true}),
 scroll3:eq('Pergaminho de 3º círculo',0,'O mestre define a magia.',{consumable:true}),
 wand:magic('Varinha mágica +1','weapon',{damage:'0',attackType:'imbued',weaponHands:'one',magicProperties:'O mestre define a magia e o dano.'}),
 halberd:magic('Alabarda +1','weapon',{damage:'1d10',attackType:'melee',weaponHands:'two',weight:250,price:15}),
 gland:eq('Glândula corrosiva',0,'1d6 de dano quando arremessada.',{consumable:true}),
 algae:eq('Alga curativa',0,'Recupera 1d8 PV.',{consumable:true})
};
// TT do Guia do Aventureiro, p. 131. Cada chance é independente.
export const TIERS={
 I:[['gold',100,'1d4'],['map',10,'1']],
 II:[['gold',100,'2d8'],['gem',25,'1'],['potion',10,'1']],
 III:[['gold',30,'3d12','Sacolas de ouro'],['gold',10,'1d4 * 100','Baú de ouro'],['bronze',75,'1'],['bow',50,'1'],['jewel',40,'1d4']],
 IV:[['gold',70,'2d4 * 100'],['silver',40,'1d6 * 1000'],['valuableGem',50,'2d4'],['scroll2',40,'1'],['scroll3',15,'1'],['wand',75,'1'],['halberd',50,'1']],
 V:[['valuableGem',50,'1'],['gland',20,'1'],['algae',10,'1']]
};
export function tierOf(value){const s=String(value??'').trim().toUpperCase().replace(/^(?:TABELA|TT)\s*[:.-]?\s*/,'');return Object.hasOwn(TIERS,s)?s:({1:'I',2:'II',3:'III',4:'IV',5:'V'}[s]??null);}
const tableFor=key=>game.tables.find(d=>d.getFlag(ID,'treasureKey')===key);
const findItem=key=>game.items.find(d=>d.getFlag(ID,'treasureKey')===key);
const findMacro=key=>game.macros.find(d=>d.getFlag(ID,'treasureKey')===key);
async function folder(type,name,key){return game.folders.find(d=>d.type===type&&d.getFlag(ID,'treasureKey')===key)??await Folder.create({name,type,flags:flag(key)});}
const documentResult=(doc,range,extra={})=>({type:'document',name:doc.name,img:doc.img,documentUuid:doc.uuid,range,weight:1,...extra});
let installing;
export async function installTreasure(){
 if(!game.user.isGM)return;
 if(installing)return installing;
 installing=(async()=>{
 const itemFolder=await folder('Item','Arcana Primária · Tesouros (modelos)','folder:items'),tableFolder=await folder('RollTable','Arcana Primária · Tabelas de tesouro','folder:tables'),macroFolder=await folder('Macro','Arcana Primária · Tesouros','folder:macros');
 const docs={};
 for(const [key,{currency,...data}] of Object.entries(LOOT))docs[key]=findItem('item:'+key)??await Item.create({...data,folder:itemFolder.id,flags:flag('item:'+key,currency?{treasureCurrency:currency}:{})});
 for(const [tier,entries] of Object.entries(TIERS)){
 const results=[];
 for(const [i,[key,chance,quantity,alias]] of entries.entries()){
 const k='check:'+tier+':'+i,doc=docs[key],name=alias??doc.name;
 let inner=tableFor(k);
 if(!inner){const rows=[documentResult(doc,[1,chance],{name,flags:flag('result:'+tier+':'+i,{lootQuantity:quantity})})];if(chance<100)rows.push({type:'text',name:'Sem resultado',description:'',range:[chance+1,100],weight:1,flags:flag('miss',{lootMiss:true})});
 inner=await RollTable.create({name:'TT '+tier+' · '+name+' ('+chance+'%)',formula:'1d100',replacement:true,displayRoll:true,folder:tableFolder.id,results:rows,flags:flag(k)});}
 results.push(documentResult(inner,[1,1]));
 }
 if(!tableFor('tier:'+tier))await RollTable.create({name:'TT '+tier+' — Tesouro completo',description:'Cada entrada chama uma tabela de chance independente. Role pela macro para gerar as quantidades e os itens arrastáveis.',formula:'1d1',replacement:true,folder:tableFolder.id,results,flags:flag('tier:'+tier)});
 if(!findMacro('macro:'+tier))await Macro.create({name:'Tesouro '+tier,type:'script',img:img('backpack'),folder:macroFolder.id,command:'await game.arcanaPrimaria.rollTreasure('+JSON.stringify(tier)+');',flags:flag('macro:'+tier)});
 }
 ui.notifications.info('Tabelas, macros e modelos de tesouro disponíveis.');
 })().finally(()=>{installing=null;});return installing;
}
export function getTreasureTable(actor){const s=actor.system;return (s.treasureTableId?game.tables.get(s.treasureTableId):null)||tableFor('tier:'+tierOf(s.treasure))||null;}
export function treasureContext(actor){const active=getTreasureTable(actor);return {treasureReady:!!tableFor('tier:I'),treasureTableName:active?.name??'',treasureTables:game.tables.contents.map(t=>({id:t.id,name:t.name,selected:t.id===actor.system.treasureTableId}))};}
export async function rollTreasure(tier,{actor=null,table=null}={}){
 if(!game.user.isGM)return;
 table??=tableFor('tier:'+tierOf(tier));if(!table)return ui.notifications.warn('Selecione uma tabela ou instale os tesouros na ficha.');
 const drawn=await table.draw({recursive:true,displayChat:false}),rows=[],rewardFolder=await folder('Item','Arcana Primária · Tesouros sorteados','folder:rewards');
 for(const result of drawn.results){
 if(result.getFlag(ID,'lootMiss'))continue;
 const doc=result.documentUuid?await foundry.utils.fromUuid(result.documentUuid):null;
 if(doc?.documentName==='Item'){
 const q=result.getFlag(ID,'lootQuantity');const amount=q?Math.max(1,(await new Roll(q).evaluate()).total):doc.system.quantity??1;
 const data=doc.toObject();delete data._id;delete data._stats;data.folder=rewardFolder.id;data.system.quantity=amount;data.system.equipped=false;
 data.flags={...data.flags,...flag('reward',{treasureCurrency:doc.getFlag(ID,'treasureCurrency')??null})};
 const reward=await Item.create(data);
 rows.push({label:reward.name,qty:amount,link:reward.toAnchor().outerHTML});
 }else rows.push({label:result.name||'Resultado',description:result.description??''});
 }
 const content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/treasure-card.hbs',{name:table.name,actor:actor?.name,rows,img:img('backpack')});
 await ChatMessage.create({speaker:actor?ChatMessage.getSpeaker({actor}):ChatMessage.getSpeaker(),whisper:game.users.filter(u=>u.isGM).map(u=>u.id),content});
}
export async function rollEncounter(actor,kind){
 if(!actor.isOwner)return;
 const surprise=kind==='surprise',mod=Number(actor.system.initiative)||0,r=await new Roll(surprise?'1d6':'1d20 + ('+mod+')').evaluate();
 const details=surprise?{kind:'Surpresa',label:'Surpresa do agrupamento',art:'skull',primaryLabel:'Dado',primary:'1d6',secondaryLabel:'Surpresa',secondary:'1–2',status:r.total<=2?'Surpreendido · perde a rodada':'Não surpreendido',tone:r.total<=2?'failed':'success',footer:'3–6: o agrupamento pode agir'}:{kind:'Iniciativa',label:'Iniciativa individual',art:'crossed-swords',primaryLabel:'d20',primary:r.dice[0].total,secondaryLabel:'Modificador IN',secondary:mod,status:'Ordem de iniciativa',tone:'neutral',footer:'Maior resultado age primeiro'};
 const content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/monster-roll-card.hbs',{actor:actor.name,img:img(details.art),total:r.total,rollHtml:await r.render(),ribbon:'Aventureiro',...details});
 await r.toMessage({speaker:ChatMessage.getSpeaker({actor}),content});
}
export function registerTreasure(){Hooks.once('ready',()=>{game.arcanaPrimaria??={};Object.assign(game.arcanaPrimaria,{installTreasure,rollTreasure});});}
