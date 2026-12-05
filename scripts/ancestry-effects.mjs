import {findAncestry,findClass,ancestryForActor,normalizeKey} from './class-catalog.mjs';
import {FEATURE_CATALOG,findFeature} from './feature-catalog.mjs';
const ID='arcana-primaria',BASE='systems/'+ID+'/', ART=BASE+'assets/sheet/helmet.png';
const attrib={for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'},saves={vigor:'Vigor',reflexos:'Reflexos',magia:'Magia'};
export const MODIFIERS=[{kind:'sleepHours',attribute:'',key:'system.sleepHours',type:'override',label:'Horas de sono'},
 {kind:'acBonus',attribute:'',key:'system.acModifier',type:'add',label:'Bônus de CA'},
 {kind:'initiativeBonus',attribute:'',key:'system.effectModifiers.initiative',type:'add',label:'Bônus de iniciativa'},
 {kind:'movementBonus',attribute:'',key:'system.movement',type:'add',label:'Movimento (pés)'},{kind:'extraAttack',attribute:'',key:'system.effectModifiers.extraAttacks',type:'add',label:'Ataques adicionais'},{kind:'ammoCapacity',attribute:'',key:'system.effectModifiers.ammoCapacity',type:'override',label:'Capacidade da aljava'},{kind:'unarmoredAC',attribute:'',key:'system.effectModifiers.unarmoredAC',type:'override',label:'CA sem armadura'},
 ...Object.entries(attrib).flatMap(([k,l])=>[{kind:'attributeBonus',attribute:k,key:'system.attributes.'+k,type:'add',label:'Atributo: '+l},{kind:'attributeModifier',attribute:k,key:'system.effectModifiers.attributes.'+k,type:'add',label:'Ajuste: '+l}]),
 ...Object.entries(saves).map(([k,l])=>({kind:'saveBonus',attribute:k,key:'system.effectModifiers.saves.'+k,type:'add',label:'Proteção: '+l}))];
export const MONSTER_MODIFIERS=[{key:'system.ac',type:'add',label:'CA'},{key:'system.initiative',type:'add',label:'Iniciativa'},{key:'system.movement',type:'add',label:'Movimento (pés)'},{key:'system.bn',type:'add',label:'Bônus de nível'},{key:'system.hp.max',type:'add',label:'PV máximos'}];
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function mechanicsChanges(mechanics=[]){
 return mechanics.flatMap(m=>{if(m.condition||m.formula||!Number.isFinite(Number(m.value)))return [];const match=MODIFIERS.find(x=>x.kind===m.kind&&x.attribute===(m.attribute??''));
 if(!match||match.kind==='sleepHours'&&(Number(m.value)<0||Number(m.value)>24))return [];
 return [{key:match.key,type:match.type,value:Number(m.value),phase:'initial',priority:match.type==='override'?50:20}];});
}
export function ancestryFeatures(actor){
 if(actor.type==='monster')return [];
 const name=actor.system.ancestry,owner=normalizeKey(name),core=findAncestry(name),record=ancestryForActor(actor),source=record?.catalogVersion?record:core??record,found=new Map();
 for(const key of source?.features??[]){const f=findFeature(key);if(f?.ownerType==='ancestry')found.set(key,{...f,img:ART});}
 for(const item of actor.items.filter(i=>i.type==='feature')){
 const s=item.system,f=s.key?findFeature(s.key):null;if((s.ownerType||f?.ownerType||s.featureCategory)!=='ancestry'||normalizeKey(s.ownerKey||f?.ownerKey)!==owner)continue;
 const key=s.key||'owned:'+item.id;found.set(key,{...f,key,name:item.name,description:s.description,activation:s.featureActivation||f?.activation||'special',mechanics:s.mechanics??f?.mechanics??[],ownerKey:owner,ownerName:name,img:item.img,itemId:item.id});
 }
 return [...found.values()].map(f=>({...f,changes:mechanicsChanges(f.mechanics)}));
}
const managed=e=>e.getFlag(ID,'ancestryEffect');
const effectData=(actor,f)=>({name:f.name,img:f.img||ART,description:escape(f.description),origin:f.itemId?actor.items.get(f.itemId)?.uuid:actor.uuid,disabled:false,transfer:false,system:{changes:f.changes},flags:{[ID]:{ancestryEffect:f.key,ancestryOwner:f.ownerKey}}});
function comparable(changes){return JSON.stringify(Array.from(changes??[]).map(c=>({key:c.key,type:c.type,value:Number(c.value),phase:c.phase})))}
const queued=new Map();
async function reconcile(actor){
 if(!actor.isOwner||actor.type==='monster')return;
 const valid=new Map(ancestryFeatures(actor).filter(f=>f.changes.length).map(f=>[f.key,f])),existing=new Map(),remove=[];
 for(const e of actor.effects){const k=managed(e);if(!k)continue;if(!valid.has(k)||existing.has(k)){remove.push(e.id);continue;}existing.set(k,e);}
 if(remove.length)await actor.deleteEmbeddedDocuments('ActiveEffect',remove);
 const create=[],update=[];
 for(const [key,f] of valid){const e=existing.get(key);if(!e){if(f.activation==='passive')create.push(effectData(actor,f));continue;}
 if(comparable(e.system.changes)!==comparable(f.changes))update.push({_id:e.id,'system.changes':f.changes});
 }
 if(update.length)await actor.updateEmbeddedDocuments('ActiveEffect',update);
 if(create.length)await actor.createEmbeddedDocuments('ActiveEffect',create);
}
export function syncAncestryEffects(actor){
 if(!actor?.isOwner||actor.type==='monster')return Promise.resolve();
 const key=actor.uuid,previous=queued.get(key)??Promise.resolve(),next=previous.catch(()=>{}).then(()=>reconcile(actor));queued.set(key,next);return next.finally(()=>{if(queued.get(key)===next)queued.delete(key);});
}
const using=new Set();
export async function useAncestryFeature(key,actor){
 if(!actor){const tokens=globalThis.canvas?.tokens?.controlled??[];if(tokens.length>1)return ui.notifications.warn('Selecione somente um token.');actor=tokens[0]?.actor??game.user.character;}
 if(!actor?.isOwner||actor.type==='monster')return ui.notifications.warn('Selecione um aventureiro que você controla.');
 const f=ancestryFeatures(actor).find(x=>x.key===key);if(!f)return ui.notifications.warn('Esta característica não pertence à ancestralidade atual.');
 const lock=actor.uuid+':'+key;if(using.has(lock))return;using.add(lock);try{
 await syncAncestryEffects(actor);
 let status='Característica narrativa · sem modificador fixo';
 if(f.changes.length){let e=actor.effects.find(e=>managed(e)===f.key);if(e){if(e.disabled)await e.update({disabled:false});status='Efeito ativo na ficha';}else{await actor.createEmbeddedDocuments('ActiveEffect',[effectData(actor,f)]);status='Efeito aplicado à ficha';}}
 const rows=f.changes.map(c=>({label:MODIFIERS.find(m=>m.key===c.key)?.label??c.key,value:c.type==='add'&&c.value>=0?'+'+c.value:String(c.value)}));
 const content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/ancestry-effect-card.hbs',{name:f.name,actor:actor.name,owner:f.ownerName||actor.system.ancestry,img:f.img||ART,description:f.description,status,rows});
 return await ChatMessage.create({speaker:ChatMessage.getSpeaker({actor}),content});}finally{using.delete(lock);}
}
export function effectSheetContext(actor){
 const effects=Array.from(actor.allApplicableEffects?.()??actor.effects??[]).map(e=>({uuid:e.uuid,name:e.name,img:e.img||ART,disabled:e.disabled,active:e.active,managed:!!(managed(e)||e.getFlag(ID,'classEffect')),managedLabel:e.getFlag(ID,'classEffect')?'Classe':'Ancestral',source:findClass(e.getFlag(ID,'classOwner'))?.name||findAncestry(e.getFlag(ID,'ancestryOwner'))?.name||e.getFlag(ID,'classOwner')||e.getFlag(ID,'ancestryOwner')||e.item?.name||'Efeito manual',temporary:e.isTemporary,duration:e.duration?.label??(e.duration?.value!=null?e.duration.value+' '+e.duration.units:'Permanente'),changes:Array.from(e.system?.changes??[]).map(c=>({label:[...MODIFIERS,...MONSTER_MODIFIERS].find(x=>x.key===c.key)?.label??c.key,value:c.type==='add'&&Number(c.value)>=0?'+'+c.value:c.value,type:c.type}))}));
 return {active:effects.filter(e=>e.active),inactive:effects.filter(e=>!e.active),count:effects.filter(e=>e.active).length};
}
export function resolveEffect(actor,uuid){return Array.from(actor.allApplicableEffects?.()??actor.effects??[]).find(e=>e.uuid===uuid);}
export async function createManualEffect(actor){
 if(!actor.isOwner)return;
 const options=actor.type==='monster'?MONSTER_MODIFIERS:MODIFIERS;
 const result=await foundry.applications.api.DialogV2.prompt({window:{title:'Novo efeito ativo'},position:{width:460},content:'<div class="ap-combat-grid"><label>Nome<input name="name" value="Novo efeito" required></label><label>Modificador<select name="key">'+options.map(m=>'<option value="'+escape(m.key)+'">'+escape(m.label)+'</option>').join('')+'</select></label><label>Valor<input type="number" name="value" value="1"></label><label>Duração (0 = permanente)<input type="number" name="duration" min="0" value="0"></label><label>Unidade<select name="units"><option value="rounds">Rodadas</option><option value="seconds">Segundos</option></select></label></div>',ok:{label:'Criar efeito',callback:(_e,b)=>Object.fromEntries(new FormData(b.form))},rejectClose:false});
 if(!result)return;const option=options.find(m=>m.key===result.key),value=Number(result.value);if(!option||!Number.isInteger(value)||!String(result.name).trim()||option.kind==='sleepHours'&&(value<0||value>24))return ui.notifications.warn('Valor inválido.');const duration=Math.max(0,Math.trunc(Number(result.duration)||0));
 const data={name:result.name,img:ART,disabled:false,transfer:false,system:{changes:[{key:option.key,type:option.type,value,phase:'initial',priority:option.type==='override'?50:20}]}};
 if(duration&&result.units==='rounds'&&!game.combat?.started)return ui.notifications.warn('Use segundos fora de um combate iniciado.');if(duration)data.duration={value:duration,units:result.units==='rounds'?'rounds':'seconds'};
 await actor.createEmbeddedDocuments('ActiveEffect',[data]);
}
export async function configureAncestryFeature(item){
 if(!item.isOwner||item.type!=='feature'||(item.system.ownerType||item.system.featureCategory)!=='ancestry')return;
 const selected=await foundry.applications.api.DialogV2.prompt({window:{title:'Configurar modificador da característica'},content:'<p>Adicione uma alteração explícita. Não serão criados bônus para características narrativas automaticamente.</p><label>Tipo<select name="mod">'+MODIFIERS.map((m,i)=>'<option value="'+i+'">'+escape(m.label)+'</option>').join('')+'</select></label><label>Valor<input name="value" type="number" value="1"></label>',ok:{label:'Salvar modificador',callback:(_e,b)=>({index:Number(b.form.elements.mod.value),value:Number(b.form.elements.value.value)})},rejectClose:false});
 if(!selected)return;const m=MODIFIERS[selected.index];if(!m||!Number.isInteger(selected.value)||m.kind==='sleepHours'&&(selected.value<0||selected.value>24))return ui.notifications.warn('Valor inválido.');
 const mechanics=Array.from(item.system.mechanics??[]).map(x=>({...x})).filter(x=>x.kind!==m.kind||x.attribute!==m.attribute);
 mechanics.push({kind:m.kind,attribute:m.attribute,value:selected.value,formula:'',condition:''});
 const update={'system.mechanics':mechanics};if(item.actor&&!item.system.ownerKey){update['system.ownerType']='ancestry';update['system.ownerKey']=normalizeKey(item.actor.system.ancestry);update['system.ownerName']=item.actor.system.ancestry;}
 await item.update(update);if(item.actor)await syncAncestryEffects(item.actor);
}
let macroInstall;
export async function installAncestryMacros(){
 if(!game.user.isGM)return;if(macroInstall)return macroInstall;
 macroInstall=(async()=>{const key='ancestry-macros',folder=game.folders.find(f=>f.type==='Macro'&&f.getFlag(ID,'ancestryFolder')===key)??await Folder.create({type:'Macro',name:'Arcana Primária · Ancestralidades',flags:{[ID]:{ancestryFolder:key}}});
 for(const f of Object.values(FEATURE_CATALOG).filter(f=>f.ownerType==='ancestry'))if(!game.macros.find(m=>m.getFlag(ID,'ancestryMacro')===f.key))await Macro.create({name:f.ownerName+' · '+f.name,type:'script',img:ART,folder:folder.id,command:'await game.arcanaPrimaria.useAncestryFeature('+JSON.stringify(f.key)+');',ownership:{default:2},flags:{[ID]:{ancestryMacro:f.key}}});
 })().finally(()=>macroInstall=null);return macroInstall;
}
export function registerAncestryEffects(){
 const run=a=>syncAncestryEffects(a).catch(e=>console.error(ID+' | Efeitos ancestrais',e));
 Hooks.on('updateActor',(a,c,_o,user)=>{if(user===game.user.id&&(Object.hasOwn(c,'system.ancestry')||Object.hasOwn(c.system??{},'ancestry')))run(a);});
 Hooks.on('createActor',(a,_o,user)=>{if(user===game.user.id)run(a);});
 for(const hook of ['createItem','deleteItem'])Hooks.on(hook,(i,_o,user)=>{if(user===game.user.id&&['ancestry','feature'].includes(i.type)&&i.actor)run(i.actor);});
 Hooks.on('updateItem',(i,_c,_o,user)=>{if(user===game.user.id&&['ancestry','feature'].includes(i.type)&&i.actor)run(i.actor);});
 Hooks.on('canvasReady',()=>{if(game.user.isGM&&(!game.users.activeGM||game.users.activeGM.id===game.user.id))for(const token of globalThis.canvas?.tokens?.placeables??[])if(token.actor&&!token.document.actorLink)run(token.actor);});
 Hooks.once('ready',async()=>{game.arcanaPrimaria??={};Object.assign(game.arcanaPrimaria,{useAncestryFeature,syncAncestryEffects,installAncestryMacros});if(!game.user.isGM||(game.users.activeGM&&game.users.activeGM.id!==game.user.id))return;try{await installAncestryMacros();for(const a of game.actors)await run(a);}catch(e){console.error(ID+' | Macros ancestrais',e);}});
}
