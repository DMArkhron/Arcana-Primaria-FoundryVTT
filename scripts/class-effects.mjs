import {CLASS_CATALOG,classForActor,findClass,normalizeKey} from './class-catalog.mjs';
import {findFeature} from './feature-catalog.mjs';
import {mechanicsChanges} from './ancestry-effects.mjs';
import {levelBonus} from './rules.mjs';
const ID='arcana-primaria',BASE='systems/'+ID+'/',ART=BASE+'assets/sheet/helmet.png';
const positive=n=>Math.max(0,Math.trunc(Number(n)||0));
const change=(key,value,type='add',priority=20)=>({key,type,value,phase:'initial',priority});
const labels={passive:'Passiva',action:'Ação',reaction:'Reação',movement:'Movimento',special:'Especial'};
const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Only unconditional, explicit, supported class features are converted to effects.
// Conditions requiring combat context remain manual; formulas are explicitly whitelisted, never evaluated as code.
export function classPassiveChanges(actor,f){
 if(f.activation!=='passive'||actor.type!=='character'||positive(actor.system.level)<(f.level??1))return [];
 const level=positive(actor.system.level),bn=levelBonus(level),out=[];
 for(const m of f.mechanics??[]){
 if(f.key==='class:barbaro:pele-de-ferro'&&m.kind==='acFormula'){out.push(change('system.effectModifiers.unarmoredAC',13+bn,'override',50));continue;}
 if(f.key==='class:monge:espirito-combatente'&&m.kind==='acBonus'&&m.formula){out.push(change('system.acModifier',2+2*Math.floor(Math.max(0,level-1)/5)));continue;}
 if(m.condition||m.formula||!Number.isInteger(Number(m.value)))continue;
 switch(m.kind){
 case 'movement': if(Number(m.value)>0)out.push(change('system.movement',Number(m.value),'override',5));break;
 case 'extraAttack':if(Number(m.value)>0)out.push(change('system.effectModifiers.extraAttacks',Number(m.value)));break;
 case 'ammoCapacity':if(Number(m.value)>0)out.push(change('system.effectModifiers.ammoCapacity',Number(m.value),'override',50));break;
 case 'unarmoredAC':if(Number(m.value)>0)out.push(change('system.effectModifiers.unarmoredAC',Number(m.value),'override',50));break;
 default:out.push(...mechanicsChanges([m]));break;
 }
 }
 return out;
}
export function classFeatures(actor){
 if(actor.type!=='character')return [];
 const name=actor.system.className,key=normalizeKey(name),core=findClass(name),record=classForActor(actor),source=record?.catalogVersion?record:core??record,features=new Map();
 for(const ref of source?.features??[]){const f=findFeature(ref);if(f?.ownerType==='class')features.set(ref,{...f,img:ART});}
 for(const item of actor.items.filter(i=>i.type==='feature')){
 const s=item.system,f=s.key?findFeature(s.key):null;if((s.ownerType||f?.ownerType||s.featureCategory)!=='class'||normalizeKey(s.ownerKey||f?.ownerKey)!==key)continue;
 const id=s.key||'owned:'+item.id;features.set(id,{...f,key:id,name:item.name,description:s.description,activation:s.featureActivation||f?.activation||'special',level:s.featureLevel??f?.level??1,mechanics:s.mechanics??f?.mechanics??[],costs:s.costs??f?.costs??[],resourceKey:s.resourceKey||f?.resourceKey||'',frequency:s.featureFrequency||f?.frequency||'',requirement:s.featureRequirement||f?.requirement||'',ownerKey:key,ownerName:name,img:item.img,itemId:item.id});
 }
 return [...features.values()].map(f=>({...f,available:positive(actor.system.level)>=f.level,changes:classPassiveChanges(actor,f)}));
}
const managed=e=>e.getFlag(ID,'classEffect');
const effectData=(actor,f)=>({name:f.name,img:f.img||ART,description:safe(f.description),origin:f.itemId?actor.items.get(f.itemId)?.uuid:actor.uuid,disabled:false,transfer:false,system:{changes:f.changes},flags:{[ID]:{classEffect:f.key,classOwner:f.ownerKey}}});
const comparable=changes=>JSON.stringify(Array.from(changes??[]).map(c=>({key:c.key,type:c.type,value:Number(c.value),phase:c.phase,priority:c.priority})));
const pending=new Map();
async function reconcile(actor){
 if(!actor.isOwner||actor.type!=='character')return;
 const valid=new Map(classFeatures(actor).filter(f=>f.available&&f.changes.length).map(f=>[f.key,f])),existing=new Map(),remove=[];
 for(const e of actor.effects){const k=managed(e);if(!k)continue;if(!valid.has(k)||existing.has(k)){remove.push(e.id);continue;}existing.set(k,e);}
 if(remove.length)await actor.deleteEmbeddedDocuments('ActiveEffect',remove);
 const updates=[],create=[];
 for(const [key,f] of valid){const e=existing.get(key);if(!e)create.push(effectData(actor,f));else if(comparable(e.system.changes)!==comparable(f.changes))updates.push({_id:e.id,'system.changes':f.changes});}
 if(updates.length)await actor.updateEmbeddedDocuments('ActiveEffect',updates);
 if(create.length)await actor.createEmbeddedDocuments('ActiveEffect',create);
}
export function syncClassEffects(actor){if(!actor?.isOwner||actor.type!=='character')return Promise.resolve();const key=actor.uuid,prior=pending.get(key)??Promise.resolve(),next=prior.catch(()=>{}).then(()=>reconcile(actor));pending.set(key,next);return next.finally(()=>{if(pending.get(key)===next)pending.delete(key);});}
export function controlledActor(){const tokens=globalThis.canvas?.tokens?.controlled??[];if(tokens.length>1){ui.notifications.warn('Selecione somente um token.');return null;}const a=tokens[0]?.actor??game.user.character;if(!a?.isOwner||a.type!=='character'){ui.notifications.warn('Selecione um aventureiro que você controla.');return null;}return a;}
const costLabel=c=>({attribute:'Atributo',resource:'Recurso','spell-slot':'Uso de magia',currency:'Moedas'}[c.kind]??c.kind);
const statLabel=k=>({'system.acModifier':'CA','system.movement':'Movimento (pés)','system.effectModifiers.initiative':'Iniciativa','system.effectModifiers.extraAttacks':'Ataques adicionais','system.effectModifiers.ammoCapacity':'Capacidade da aljava','system.effectModifiers.unarmoredAC':'CA sem armadura'}[k]??k);
export async function useClassFeature(key,actor=null){
 actor??=controlledActor();if(!actor?.isOwner||actor.type!=='character')return;
 const feature=classFeatures(actor).find(f=>f.key===key&&f.available);if(!feature)return ui.notifications.warn('A habilidade não pertence à classe atual ou ainda não foi desbloqueada.');
 await syncClassEffects(actor);
 const effect=actor.effects.find(e=>managed(e)===feature.key);
 if(effect?.disabled)await effect.update({disabled:false});
 const rows=feature.changes.map(c=>({label:statLabel(c.key),value:c.type==='add'&&c.value>=0?'+'+c.value:String(c.value)}));
 const costs=(feature.costs??[]).map(c=>({label:costLabel(c),amount:c.amount,key:c.key,period:c.period,formula:c.formula}));
 const content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/class-feature-use.hbs',{name:feature.name,actor:actor.name,className:actor.system.className,img:feature.img||ART,activation:labels[feature.activation]??feature.activation,level:feature.level,description:feature.description,frequency:feature.frequency,requirement:feature.requirement,rows,costs,automatic:!!effect,status:effect?'Modificadores listados aplicados · demais efeitos manuais':'Resolução manual · custos não descontados'});
 return ChatMessage.create({speaker:ChatMessage.getSpeaker({actor}),content});
}
export async function openClassAbilityMacro(classKey,actor=null){
 actor??=controlledActor();if(!actor)return;
 if(normalizeKey(actor.system.className)!==classKey)return ui.notifications.warn('Esta macro pertence a outra classe.');
 const available=classFeatures(actor).filter(f=>f.available);if(!available.length)return ui.notifications.warn('Nenhuma habilidade disponível.');
 const key=await foundry.applications.api.DialogV2.prompt({window:{title:'Habilidades · '+actor.system.className},position:{width:460},content:'<label>Escolha a habilidade<select name="key">'+available.map(f=>'<option value="'+safe(f.key)+'">'+safe(f.name)+' · '+safe(labels[f.activation]??f.activation)+'</option>').join('')+'</select></label><p>Benefícios passivos são sincronizados; ações e custos ainda são resolvidos manualmente.</p>',ok:{label:'Usar habilidade',icon:'fa-solid fa-star',callback:(_e,b)=>b.form.elements.key.value},rejectClose:false});if(key)await useClassFeature(key,actor);
}
let installing;
export async function installClassMacros(){if(!game.user.isGM)return;if(installing)return installing;installing=(async()=>{const folder=game.folders.find(f=>f.type==='Macro'&&f.getFlag(ID,'classFolder')==='class-macros')??await Folder.create({type:'Macro',name:'Arcana Primária · Classes',flags:{[ID]:{classFolder:'class-macros'}}});
 for(const c of Object.values(CLASS_CATALOG))if(!game.macros.find(m=>m.getFlag(ID,'classMacro')===c.key))await Macro.create({name:c.name+' · Habilidades',type:'script',img:ART,folder:folder.id,command:'await game.arcanaPrimaria.openClassAbilityMacro('+JSON.stringify(c.key)+');',ownership:{default:2},flags:{[ID]:{classMacro:c.key}}});
 })().finally(()=>installing=null);return installing;}
export function registerClassEffects(){
 const run=a=>syncClassEffects(a).catch(e=>console.error(ID+' | Efeitos de classe',e));
 Hooks.on('updateActor',(a,c,_o,user)=>{if(user===game.user.id&&['className','level'].some(k=>Object.hasOwn(c,'system.'+k)||Object.hasOwn(c.system??{},k)))run(a);});
 Hooks.on('createActor',(a,_o,user)=>{if(user===game.user.id)run(a);});
 for(const hook of ['createItem','deleteItem'])Hooks.on(hook,(i,_o,user)=>{if(user===game.user.id&&['class','feature'].includes(i.type)&&i.actor)run(i.actor);});
 Hooks.on('updateItem',(i,_c,_o,user)=>{if(user===game.user.id&&['class','feature'].includes(i.type)&&i.actor)run(i.actor);});
 Hooks.on('canvasReady',()=>{if(game.user.isGM&&(!game.users.activeGM||game.users.activeGM.id===game.user.id))for(const token of globalThis.canvas?.tokens?.placeables??[])if(token.actor&&!token.document.actorLink)run(token.actor);});
 Hooks.once('ready',async()=>{game.arcanaPrimaria??={};Object.assign(game.arcanaPrimaria,{useClassFeature,openClassAbilityMacro,syncClassEffects,installClassMacros});if(!game.user.isGM||(game.users.activeGM&&game.users.activeGM.id!==game.user.id))return;try{await installClassMacros();for(const a of game.actors)await run(a);}catch(e){console.error(ID+' | Macros de classe',e);}});
}
