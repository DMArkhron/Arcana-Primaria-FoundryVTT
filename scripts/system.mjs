import {attributes,ancestry,bonus,levelBonus,classes,protections,capacity} from './rules.mjs';
import {createOriginalSheet,registerOriginalSetting} from './official-sheet.mjs';
import {languageState,serializeLanguages,escapeMarkup} from './languages.mjs';
const {ActorSheetV2,ItemSheetV2}=foundry.applications.sheets;
const {HandlebarsApplicationMixin}=foundry.applications.api;
const f=foundry.data.fields;
const num=(initial=0)=>new f.NumberField({initial,integer:true,nullable:false});
const nonneg=()=>new f.NumberField({initial:0,integer:true,nullable:false,min:0});
const str=(initial='')=>new f.StringField({initial});
const bool=()=>new f.BooleanField({initial:false});
const schema=o=>new f.SchemaField(o);
class CharacterData extends foundry.abstract.TypeDataModel {
 static defineSchema(){return {ancestry:str('Humano'),playerName:str(),profession:str(),className:str(),level:num(1),xp:num(),attributes:schema(Object.fromEntries(Object.keys(attributes).map(k=>[k,num(10)]))),hp:schema({value:num(1),max:num(1)}),acModifier:num(),movement:num(30),coins:schema({gold:num(),silver:num(),copper:num()}),fortune:num(),castingFatigue:num(),spellUses:schema(Object.fromEntries(Array.from({length:9},(_,i)=>['circle'+(i+1),schema({max:nonneg(),value:nonneg()})]))),bio:str(),languages:str(),profile:schema({alignment:str(),age:str(),gender:str(),height:str(),build:str(),origin:str(),appearance:str(),personality:str(),ideals:str(),bonds:str(),flaws:str(),motivation:str(),notes:str()})};}
 prepareDerivedData(){const s=this;const a=this.parent;const level=a.type==='funnel'?0:s.level;s.bn=levelBonus(level);s.mods=Object.fromEntries(Object.keys(attributes).map(k=>[k,bonus(s.attributes[k])]));const [v,r,m]=protections(s.className,level);s.saves={vigor:v,reflexos:r,magia:m};const armor=a.items.filter(i=>i.type==='armor'&&i.system.equipped);const body=armor.filter(i=>!i.system.shield);const shields=armor.filter(i=>i.system.shield);s.ac=Math.max(10,...body.map(i=>i.system.ac))+(body.some(i=>i.system.metal)||level===0?0:s.mods.des)+Math.max(0,...shields.map(i=>i.system.ac))+s.acModifier+(level>0&&s.className==='Legionário'?1:0);s.weight=Object.values(s.coins).reduce((a,b)=>a+b,0)+a.items.filter(i=>['weapon','armor','equipment'].includes(i.type)).reduce((n,i)=>n+i.system.weight*i.system.quantity,0);s.capacity=capacity(s.attributes.for);s.effectiveMovement=game.settings.get('arcana-primaria','encumbrance')?(s.weight>=2*s.capacity?0:s.weight>s.capacity?s.movement/2:s.movement):s.movement;s.initiative=s.mods.des;}
}
class FunnelData extends CharacterData {static defineSchema(){const s=super.defineSchema();s.level=num(0);return s;}}
class MonsterData extends foundry.abstract.TypeDataModel {static defineSchema(){return {hp:schema({value:num(1),max:num(1)}),ac:num(10),hd:str('1d8'),bn:num(1),initiative:num(),attacks:num(1),saves:schema({vigor:num(15),reflexos:num(15),magia:num(15)}),movement:num(30),morale:num(7),size:str('Médio'),vision:str(),treasure:str(),xp:num(),bio:str()};}}
class ItemData extends foundry.abstract.TypeDataModel {static defineSchema(){return {description:str(),quantity:num(1),weight:num(),price:num(),equipped:bool(),damage:str('1d6'),attackType:str('melee'),useLevelBonus:bool(),attackBonus:num(),damageBonus:num(),ammunition:nonneg(),ac:num(10),metal:bool(),shield:bool(),circle:num(1),magicAttribute:str('int'),dc:num(12),prepared:bool(),spent:bool(),range:str(),duration:str(),area:str(),equipmentCategory:str('general'),consumable:bool(),featureCategory:str('general'),featureActivation:str('special'),featureFrequency:str(),featureRequirement:str()};}}
class ArcanaActor extends Actor {getRollData(){return {...super.getRollData(),initiative:this.system.initiative??0};}}
async function roll(actor,formula,label){const r=await new Roll(formula).evaluate();await r.toMessage({speaker:ChatMessage.getSpeaker({actor}),flavor:label});return r;}
async function check(actor,formula,label,dc,strict=false,critical=false){const r=await new Roll(formula).evaluate();const natural=r.dice[0].total;const ok=critical&&natural===20?true:natural===1&&critical?false:strict?r.total>dc:r.total>=dc;await r.toMessage({speaker:ChatMessage.getSpeaker({actor}),flavor:`${label} • ${dc} • ${ok?'Sucesso':'Falha'}${critical&&natural===20?' crítico':''}${critical&&natural===1?' crítica':''}`});return r;}
const sheetAsset=name=>`systems/arcana-primaria/assets/sheet/${name}.png`;
const typeArtwork={weapon:'weapons',armor:'armor',equipment:'backpack',spell:'grimoire',feature:'helmet'};
function itemArtwork(item){
 const img=item.img;
 return !img||['icons/svg/item-bag.svg','icons/svg/mystery-man.svg','icons/svg/book.svg'].includes(img)?sheetAsset(typeArtwork[item.type]??'equipment'):img;
}
const FEATURE_CATEGORIES={general:'Geral',class:'Classe',ancestry:'Ancestralidade',talent:'Talento'};
const FEATURE_ACTIVATIONS={special:'Especial',passive:'Passiva',action:'Ação',reaction:'Reação',movement:'Movimento'};
async function sendFeature(item,actor){
 const content=await foundry.applications.handlebars.renderTemplate('systems/arcana-primaria/templates/feature-card.hbs',{
  name:item.name,img:itemArtwork(item),caster:actor?.name??game.user.name,description:item.system.description,range:item.system.range,category:FEATURE_CATEGORIES[item.system.featureCategory]??'Geral',activation:FEATURE_ACTIVATIONS[item.system.featureActivation]??'Especial',frequency:item.system.featureFrequency,requirement:item.system.featureRequirement
 });
 await ChatMessage.create({speaker:ChatMessage.getSpeaker(actor?{actor}:{}),content});
}
async function testCard(actor,{kind,label,formula,dc,modifier,bn=0,strict=false,failOnOne=false}){
 const r=await new Roll(formula).evaluate(),natural=r.dice[0].total;
 const success=(!failOnOne||natural!==1)&&(strict?r.total>dc:r.total>=dc);
 const content=await foundry.applications.handlebars.renderTemplate('systems/arcana-primaria/templates/test-card.hbs',{
  kind,label,caster:actor.name,img:sheetAsset(kind==='Proteção'?'armor':'helmet'),total:r.total,natural,dc,modifier,bn,comparison:strict?'Maior que a CD':'Igual ou superior à CD',success,status:success?'Sucesso':natural===1&&failOnOne?'Falha · 1 natural':'Falha',rollHtml:await r.render()
 });
 await r.toMessage({speaker:ChatMessage.getSpeaker({actor}),content});
 return r;
}
async function spellCard(actor,item,details={}){
 const d=item.system;
 return foundry.applications.handlebars.renderTemplate('systems/arcana-primaria/templates/spell-card.hbs',{
  name:item.name,img:itemArtwork(item),caster:actor.name,circle:d.circle,range:d.range||'—',duration:d.duration||'—',area:d.area||'—',description:d.description,
  modeLabel:'Magia',status:'Magia conjurada',success:true,...details
 });
}
function weaponStats(actor,item){
 const d=item.system,s=actor.system,key=d.attackType==='melee'?'for':d.attackType==='imbued'?'int':'des';
 const mod=s.mods?.[key]??0,attack=mod+(d.useLevelBonus?(s.bn??0):0)+d.attackBonus;
 const damageMod=(d.attackType==='melee'||d.attackType==='imbued'?mod:0)+d.damageBonus;
 return {attack,damageMod,attackFormula:`1d20 + ${mod} + ${d.useLevelBonus?(s.bn??0):0} + ${d.attackBonus}`,damageFormula:(critical=false)=>`${critical?`(${d.damage}) + (${d.damage})`:d.damage} + ${damageMod}`};
}
async function weaponCard(actor,item){
 const w=weaponStats(actor,item),attack=await new Roll(w.attackFormula).evaluate();
 const natural=attack.dice[0].total,critical=natural===20,fumble=natural===1;
 const damage=fumble?null:await new Roll(w.damageFormula(critical)).evaluate();
 const content=await foundry.applications.handlebars.renderTemplate('systems/arcana-primaria/templates/attack-card.hbs',{
  name:item.name,img:itemArtwork(item),caster:actor.name,critical,fumble,attackTotal:attack.total,damageTotal:damage?.total,attackType:{melee:'Corpo a corpo',ranged:'À distância',finesse:'Finesse',imbued:'Imbuída',thrown:'Arremesso'}[item.system.attackType]??'Ataque',range:item.system.range||'—',attackHtml:await attack.render(),hasDamage:!!damage,damageHtml:damage?await damage.render():null
 });
 const data=await attack.toMessage({speaker:ChatMessage.getSpeaker({actor}),content},{create:false});
 data.rolls=damage?[attack,damage]:[attack];
 await ChatMessage.create(data);
}
class ArcanaSheet extends HandlebarsApplicationMixin(ActorSheetV2){
 static DEFAULT_OPTIONS={classes:['arcana','actor'],position:{width:850,height:760},form:{submitOnChange:true},actions:{test:ArcanaSheet.test,save:ArcanaSheet.save,rollItem:ArcanaSheet.rollItem,editItem:ArcanaSheet.editItem,addItem:ArcanaSheet.addItem,generate:ArcanaSheet.generate,morale:ArcanaSheet.morale,rest:ArcanaSheet.rest,shareFeature:ArcanaSheet.shareFeature,toggleEquip:ArcanaSheet.toggleEquip,adjustHp:ArcanaSheet.adjustHp,chooseLanguages:ArcanaSheet.chooseLanguages,removeLanguage:ArcanaSheet.removeLanguage,portraitMenu:ArcanaSheet.portraitMenu,togglePrepared:ArcanaSheet.togglePrepared,toggleSpent:ArcanaSheet.toggleSpent,consumeEquipment:ArcanaSheet.consumeEquipment}};
 static TABS={sheet:{initial:'overview',tabs:[{id:'overview',label:'Ficha',icon:'fa-solid fa-scroll'},{id:'inventory',label:'Inventário',icon:'fa-solid fa-suitcase'},{id:'magic',label:'Magias',icon:'fa-solid fa-book-open'},{id:'features',label:'Habilidades',icon:'fa-solid fa-star'},{id:'notes',label:'Anotações',icon:'fa-solid fa-feather-pointed'},{id:'settings',label:'Ajustes',icon:'fa-solid fa-gear'}]}};
 static PARTS={main:{template:'systems/arcana-primaria/templates/actor.hbs'}};
 async _prepareContext(options){
  const c=await super._prepareContext(options),a=this.document,s=a.system;
  const signed=n=>n>0?`+${n}`:`${n??0}`;
  const typeLabels={weapon:'Arma',armor:'Armadura',equipment:'Equipamento',spell:'Magia',feature:'Habilidade'};
  const items=a.items.map(i=>({isWeapon:i.type==='weapon',attackDisplay:i.type==='weapon'?signed(weaponStats(a,i).attack):'—',id:i.id,name:i.name,type:i.type,typeLabel:typeLabels[i.type],img:itemArtwork(i),quantity:i.system.quantity,equipped:i.system.equipped,spent:i.system.spent,prepared:i.system.prepared,circle:i.system.circle,range:i.system.range,duration:i.system.duration,weight:i.system.weight,price:i.system.price,totalWeight:i.system.weight*i.system.quantity,isEquipment:i.type==='equipment',outOfStock:i.system.quantity<=0,consumable:i.type==='equipment'&&i.system.consumable,categoryLabel:({general:'Equipamento geral',tool:'Ferramenta',supply:'Suprimento',treasure:'Tesouro',container:'Recipiente',light:'Iluminação',ammunition:'Munição',other:'Outro'})[i.system.equipmentCategory]??'Equipamento geral',detail:i.type==='weapon'?`${i.system.damage}${weaponStats(a,i).damageMod===0?'':weaponStats(a,i).damageMod>0?' + '+weaponStats(a,i).damageMod:' − '+Math.abs(weaponStats(a,i).damageMod)}`:i.type==='armor'?`CA ${i.system.ac}`:'',actionLabel:i.type==='weapon'?'Atacar':i.type==='spell'?'Conjurar':'Abrir'}));
  const usage={for:'Corpo a corpo · Arremesso',des:'À distância · Finesse',con:'Regeneração',int:'Magias arcanas · Línguas',sab:'Magias divinas · Resistência',car:'Social · Seguidores'};
  const equippedItems=items.filter(i=>i.equipped&&['weapon','armor','equipment'].includes(i.type));
  const hpPercent=s.hp.max>0?Math.max(0,Math.min(100,Math.round(100*s.hp.value/s.hp.max))):0;
  const spellItems=items.filter(i=>i.type==='spell'),variant=game.settings.get('arcana-primaria','magicVariant'),spellGroups=Array.from(new Set(spellItems.map(i=>i.circle))).sort((x,y)=>x-y).map(circle=>{const spells=spellItems.filter(i=>i.circle===circle),slot=s.spellUses?.['circle'+circle]??{max:0,value:0};return {circle,spells:spells.map(i=>({...i,castDisabled:!variant&&(i.spent||(a.type!=='monster'&&!i.prepared)||(slot.max>0&&slot.value<=0))})),prepared:spells.filter(i=>i.prepared).length,spent:spells.filter(i=>i.spent).length,max:slot.max,value:slot.value};});
  const magicSlots=Array.from({length:9},(_,i)=>({circle:i+1,max:s.spellUses?.['circle'+(i+1)]?.max??0,value:s.spellUses?.['circle'+(i+1)]?.value??0}));
  const languageInfo=languageState(s);languageInfo.overLimit=languageInfo.additionalCount>languageInfo.additionalLimit;
  return {...c,actor:a,s,spellGroups,magicSlots,knownCount:spellItems.length,preparedCount:spellItems.filter(i=>i.prepared).length,spentCount:spellItems.filter(i=>i.spent).length,canEdit:this.isEditable,languageInfo,monster:a.type==='monster',funnel:a.type==='funnel',attributes:Object.entries(attributes).map(([key,label])=>({key,label,abbr:key.toUpperCase(),usage:usage[key],value:s.attributes?.[key],mod:signed(s.mods?.[key])})),classes:Object.keys(classes),ancestries:ancestry,equippedItems,inventory:items.filter(i=>['weapon','armor','equipment'].includes(i.type)),spells:items.filter(i=>i.type==='spell'),features:items.filter(i=>i.type==='feature'),protections:Object.entries(s.saves??{}).map(([key,value])=>({key,value,label:{vigor:'Vigor',reflexos:'Reflexos',magia:'Magia'}[key],mod:s.mods?signed(s.mods[{vigor:'con',reflexos:'des',magia:'sab'}[key]]):null})),hpPercent,magicVariant:game.settings.get('arcana-primaria','magicVariant'),encumbrance:game.settings.get('arcana-primaria','encumbrance')};
 }
 static async chooseLanguages(){
  const actor=this.document;
  if(!this.isEditable||!actor.isOwner||actor.type==='monster')return;
  const state=languageState(actor.system);
  const choices=state.choices.map(x=>'<label class="ap-language-choice"><input type="checkbox" name="language" value="'+escapeMarkup(x.name)+'" '+(x.checked?'checked ':'')+(x.locked?'disabled ':'')+'><span>'+escapeMarkup(x.name)+'</span>'+(x.locked?'<small>Automático</small>':x.custom?'<small>Personalizado</small>':'')+'</label>').join('');
  const picked=await foundry.applications.api.DialogV2.prompt({
    window:{title:'Idiomas conhecidos'},position:{width:460},
    content:'<div class="ap-language-dialog"><p>Selecione os idiomas adicionais. Comum, a língua da ancestralidade e os idiomas de classe são automáticos.</p><p><strong>Bônus de INT:</strong> '+state.additionalLimit+' idioma(s) adicional(is).</p><div class="ap-language-choices">'+choices+'</div></div>',
    ok:{label:'Salvar idiomas',callback:(event,button)=>Array.from(button.form.querySelectorAll('input[name="language"]:checked:not(:disabled)'),el=>el.value)},rejectClose:false
  });
  if(Array.isArray(picked))await actor.update({'system.languages':serializeLanguages(picked,actor.system)});
 }
 static async removeLanguage(event,target){
  const actor=this.document;if(!this.isEditable||!actor.isOwner||actor.type==='monster')return;
  const state=languageState(actor.system),name=target.dataset.language;
  if(!state.extras.includes(name))return;
  await actor.update({'system.languages':serializeLanguages(state.extras.filter(x=>x!==name),actor.system)});
 }
 static async portraitMenu(){
  const actor=this.document,buttons=[];
  if(this.isEditable&&actor.isOwner)buttons.push({action:'change',label:'Trocar imagem',icon:'fa-solid fa-upload',callback:()=> 'change'});
  if(actor.img){
    buttons.push({action:'view',label:'Visualizar',icon:'fa-solid fa-eye',callback:()=> 'view'});
    if(game.user.isGM)buttons.push({action:'share',label:'Mostrar aos jogadores',icon:'fa-solid fa-users',callback:()=> 'share'});
  }
  if(!buttons.length)return;
  const action=await foundry.applications.api.DialogV2.wait({window:{title:'Retrato do personagem'},content:'<p>O que deseja fazer com o retrato?</p>',buttons,rejectClose:false});
  if(action==='change'&&this.isEditable&&actor.isOwner){
    const Picker=foundry.applications.apps.FilePicker.implementation??foundry.applications.apps.FilePicker;
    const picker=new Picker({type:'image',current:actor.img,allowUpload:true,document:actor,callback:async path=>{
      if(path&&actor.isOwner)await actor.update({img:path});
    }});
    picker.render({force:true});
  }else if(action==='view'||(action==='share'&&game.user.isGM)){
    const popout=new foundry.applications.apps.ImagePopout({src:actor.img,uuid:actor.uuid,window:{title:actor.name}});
    await popout.render({force:true});
    if(action==='share')popout.shareImage();
  }
 }
 static async test(e,t){const a=this.document,k=t.dataset.key;const result=await foundry.applications.api.DialogV2.prompt({window:{title:attributes[k]},content:'<label>CD <input type="number" name="dc" value="10"></label><label><input type="checkbox" name="bn"> Aplicar bônus de nível</label>',ok:{label:'Rolar',callback:(ev,button)=>({dc:Number(button.form.elements.dc.value),bn:button.form.elements.bn.checked})},rejectClose:false});if(result){const modifier=a.system.mods[k],bn=result.bn?a.system.bn:0;await testCard(a,{kind:'Atributo',label:attributes[k],formula:`1d20 + ${modifier} + ${bn}`,dc:result.dc,modifier,bn,strict:true});}}
 static async save(e,t){const a=this.document,k=t.dataset.key,s=a.system;const mod=s.mods?.[{vigor:'con',reflexos:'des',magia:'sab'}[k]]??0;await testCard(a,{kind:'Proteção',label:{vigor:'Vigor',reflexos:'Reflexos',magia:'Magia'}[k],formula:`1d20 + ${mod}`,dc:s.saves[k],modifier:mod,failOnOne:true});}
 static async shareFeature(e,t){const item=this.document.items.get(t.dataset.id);if(item?.type==='feature')await sendFeature(item,this.document);}
 static async editItem(e,t){this.document.items.get(t.dataset.id)?.sheet.render(true);}
 static async toggleEquip(e,t){const item=this.document.items.get(t.dataset.id);if(!item||!['weapon','armor','equipment'].includes(item.type)||!this.document.isOwner)return;await item.update({'system.equipped':!item.system.equipped});}
 static async adjustHp(e,t){const a=this.document,delta=Number(t.dataset.delta);if(!a.isOwner||![-1,1].includes(delta))return;const hp=a.system.hp;await a.update({'system.hp.value':Math.max(0,Math.min(hp.max,hp.value+delta))});}
 static async addItem(e,t){const labels={weapon:'Arma',armor:'Armadura',equipment:'Equipamento',spell:'Magia',feature:'Habilidade'};const types=t.dataset.types?.split(',').filter(k=>Object.hasOwn(labels,k))??Object.keys(labels);if(!types.length)return;const type=types.length===1?types[0]:await foundry.applications.api.DialogV2.prompt({window:{title:'Novo item'},content:`<select name="type">${types.map(k=>`<option value="${k}">${labels[k]}</option>`).join('')}</select>`,ok:{callback:(e,b)=>b.form.elements.type.value},rejectClose:false});if(type){const [item]=await this.document.createEmbeddedDocuments('Item',[{name:`Nova entrada: ${labels[type]}`,type,img:sheetAsset(typeArtwork[type])}]);item?.sheet.render(true);}}
 static async togglePrepared(e,t){const a=this.document,i=a.items.get(t.dataset.id);if(!a.isOwner||i?.type!=='spell')return;const d=i.system,slot=a.system.spellUses?.['circle'+d.circle];if(!d.prepared&&slot?.max>0&&a.items.filter(x=>x.type==='spell'&&x.system.circle===d.circle&&x.system.prepared).length>=slot.max)return ui.notifications.warn('Limite de magias preparadas deste círculo atingido.');await i.update({'system.prepared':!d.prepared});}
 static async toggleSpent(e,t){const a=this.document,i=a.items.get(t.dataset.id);if(!a.isOwner||i?.type!=='spell')return;const d=i.system,wasSpent=d.spent,slot=a.system.spellUses?.['circle'+d.circle];if(!wasSpent&&slot?.max>0&&slot.value<=0)return ui.notifications.warn('Sem usos restantes neste círculo.');await i.update({'system.spent':!d.spent});if(slot?.max>0)await a.update({['system.spellUses.circle'+d.circle+'.value']:Math.max(0,Math.min(slot.max,slot.value+(wasSpent?1:-1)))});}
 static async consumeEquipment(e,t){const a=this.document,i=a.items.get(t.dataset.id);if(!a.isOwner||i?.type!=='equipment'||!i.system.consumable||i.system.quantity<=0)return;await i.update({'system.quantity':Math.max(0,i.system.quantity-1)});}
 static async rollItem(e,t){const a=this.document,i=a.items.get(t.dataset.id),s=a.system;if(!i)return;const d=i.system;if(i.type==='weapon'){await weaponCard(a,i);}else if(i.type==='spell'&&game.settings.get('arcana-primaria','magicVariant')){const fatigue=s.castingFatigue??0;const r=await new Roll(`1d20 + ${s.bn} + ${s.mods?.[d.magicAttribute]??0}`).evaluate();const n=r.dice[0].total,dc=d.dc+fatigue;await a.update({'system.castingFatigue':fatigue+1});const limit=Math.min(19,1+fatigue),status=n===20?'Sucesso crítico':n<=limit?'Falha crítica':r.total>dc?'Sucesso':'Falha';const card=await spellCard(a,i,{alternative:true,modeLabel:'Feitiçaria Indomável',status,success:n===20||(n>limit&&r.total>dc),total:r.total,natural:n,bn:s.bn,attribute:d.magicAttribute.toUpperCase(),modifier:s.mods?.[d.magicAttribute]??0,dc,baseDC:d.dc,fatigue,nextFatigue:fatigue+1,criticalLimit:limit,rollHtml:await r.render()});await r.toMessage({speaker:ChatMessage.getSpeaker({actor:a}),content:card});}else if(i.type==='spell'){if(d.spent)return ui.notifications.warn('Magia já utilizada.');const slot=s.spellUses?.['circle'+d.circle];if(a.type!=='monster'&&!d.prepared)return ui.notifications.warn('Prepare esta magia antes de conjurá-la.');if(slot?.max>0&&slot.value<=0)return ui.notifications.warn('Sem usos restantes neste círculo.');await i.update({'system.spent':true});if(slot?.max>0)await a.update({['system.spellUses.circle'+d.circle+'.value']:Math.max(0,slot.value-1)});await ChatMessage.create({speaker:ChatMessage.getSpeaker({actor:a}),content:await spellCard(a,i)});}else if(i.type==='feature')await sendFeature(i,a);else await i.sheet.render(true);}
 static async generate(){const a=this.document;if(a.type==='monster')return;const update={};for(const k of Object.keys(attributes))update[`system.attributes.${k}`]=(await roll(a,'3d6',attributes[k])).total;const cls=classes[a.system.className];const hp=(await roll(a,`1d${a.type==='funnel'?4:cls?.die??4}`,'Pontos de vida')).total;update['system.hp.value']=hp;update['system.hp.max']=hp;if(a.type!=='funnel')update['system.coins.gold']=(await roll(a,'3d6 * 10','Ouro inicial')).total;await a.update(update);}
 static async morale(){await check(this.document,'2d6','Moral',this.document.system.morale,true);}
 static async rest(){const a=this.document,update={'system.castingFatigue':0};for(let i=1;i<=9;i++){const k='circle'+i;if(a.system.spellUses?.[k])update['system.spellUses.'+k+'.value']=a.system.spellUses[k].max;}await a.update(update);for(const i of a.items.filter(i=>i.type==='spell'&&i.system.spent))await i.update({'system.spent':false});ui.notifications.info('Recursos mágicos restaurados. Ajuste PV e demais recursos conforme as condições do descanso.');}
}
const ArcanaOriginalSheet=createOriginalSheet(ArcanaSheet);
class ArcanaItemSheet extends HandlebarsApplicationMixin(ItemSheetV2){static DEFAULT_OPTIONS={classes:['arcana','item'],position:{width:550,height:620},form:{submitOnChange:true},actions:{shareFeature:ArcanaItemSheet.shareFeature,spellCircle:ArcanaItemSheet.spellCircle,spellAttribute:ArcanaItemSheet.spellAttribute,spellState:ArcanaItemSheet.spellState,spellPreset:ArcanaItemSheet.spellPreset,spellDC:ArcanaItemSheet.spellDC,featureChoice:ArcanaItemSheet.featureChoice,featurePreset:ArcanaItemSheet.featurePreset}};static async featureChoice(e,t){const i=this.document,k=t.dataset.field,v=t.dataset.value,options=k==='featureCategory'?FEATURE_CATEGORIES:k==='featureActivation'?FEATURE_ACTIVATIONS:null;if(this.isEditable&&i.type==='feature'&&options&&Object.hasOwn(options,v))await i.update({['system.'+k]:v});}static async featurePreset(e,t){const i=this.document,k=t.dataset.field,v=t.dataset.value;if(this.isEditable&&i.type==='feature'&&['range','featureFrequency'].includes(k)&&typeof v==='string')await i.update({['system.'+k]:v});}static async spellCircle(e,t){const i=this.document,n=Number(t.dataset.value);if(!this.isEditable||i.type!=='spell'||!Number.isInteger(n)||n<1||n>9||n===i.system.circle)return;const a=i.actor;if(a&&i.system.spent)return ui.notifications.warn('Restaure a magia antes de alterar o círculo.');const slot=a?.system.spellUses?.['circle'+n];if(a&&i.system.prepared&&slot?.max>0&&a.items.filter(x=>x.id!==i.id&&x.type==='spell'&&x.system.circle===n&&x.system.prepared).length>=slot.max)return ui.notifications.warn('Limite de preparação do círculo atingido.');await i.update({'system.circle':n});}static async spellAttribute(e,t){const i=this.document,k=t.dataset.value;if(this.isEditable&&i.type==='spell'&&['int','sab'].includes(k))await i.update({'system.magicAttribute':k});}static async spellState(e,t){const i=this.document,k=t.dataset.field;if(!this.isEditable||i.type!=='spell'||!['prepared','spent'].includes(k))return;if(i.actor){const fn=k==='prepared'?ArcanaSheet.togglePrepared:ArcanaSheet.toggleSpent;await fn.call({document:i.actor},e,{dataset:{id:i.id}});}else await i.update({['system.'+k]:!i.system[k]});}static async spellPreset(e,t){const i=this.document,k=t.dataset.field,v=t.dataset.value;if(this.isEditable&&i.type==='spell'&&['range','duration','area'].includes(k)&&typeof v==='string')await i.update({['system.'+k]:v});}static async spellDC(e,t){const i=this.document,delta=Number(t.dataset.delta);if(this.isEditable&&i.type==='spell'&&[-1,1].includes(delta))await i.update({'system.dc':Math.max(1,i.system.dc+delta)});}static async shareFeature(){await sendFeature(this.document,this.document.actor);}static PARTS={main:{template:'systems/arcana-primaria/templates/item.hbs'}};async _prepareContext(o){const item=this.document;return {...await super._prepareContext(o),item,s:item.system,weapon:item.type==='weapon',armor:item.type==='armor',spell:item.type==='spell',spellIcon:itemArtwork(item),spellCircles:Array.from({length:9},(_,j)=>({value:j+1,active:item.system.circle===j+1})),spellAttributes:[{value:'int',label:'Inteligência',abbr:'INT',active:item.system.magicAttribute==='int'},{value:'sab',label:'Sabedoria',abbr:'SAB',active:item.system.magicAttribute==='sab'}],magicVariant:game.settings.get('arcana-primaria','magicVariant'),feature:item.type==='feature',featureCategories:Object.entries(FEATURE_CATEGORIES).map(([value,label])=>({value,label,active:item.system.featureCategory===value})),featureActivations:Object.entries(FEATURE_ACTIVATIONS).map(([value,label])=>({value,label,active:item.system.featureActivation===value})),featureCategoryLabel:FEATURE_CATEGORIES[item.system.featureCategory]??'Geral',featureActivationLabel:FEATURE_ACTIVATIONS[item.system.featureActivation]??'Especial',equipment:item.type==='equipment',totalWeight:item.system.weight*item.system.quantity,totalPrice:item.system.price*item.system.quantity,equipmentCategories:{general:'Equipamento geral',tool:'Ferramenta',supply:'Suprimento',treasure:'Tesouro',container:'Recipiente',light:'Iluminação',ammunition:'Munição',other:'Outro'},typeLabel:{weapon:'Arma',armor:'Armadura',equipment:'Equipamento',spell:'Magia',feature:'Habilidade'}[item.type],attackTypes:{melee:'Corpo a corpo',ranged:'À distância',finesse:'Finesse',imbued:'Imbuída',thrown:'Arremesso'},magicAttributes:{int:'Inteligência',sab:'Sabedoria'}};}}
Hooks.once('init',()=>{registerOriginalSetting();game.settings.register('arcana-primaria','encumbrance',{name:'Carga e sobrecarga (opcional)',scope:'world',config:true,type:Boolean,default:false});game.settings.register('arcana-primaria','magicVariant',{name:'Feitiçaria Indomável e Deuses Furiosos',scope:'world',config:true,type:Boolean,default:false});CONFIG.Actor.documentClass=ArcanaActor;CONFIG.Actor.dataModels={character:CharacterData,funnel:FunnelData,monster:MonsterData};CONFIG.Item.dataModels=Object.fromEntries(['weapon','armor','equipment','spell','feature'].map(k=>[k,ItemData]));const sheets=foundry.applications.apps.DocumentSheetConfig;sheets.registerSheet(foundry.documents.Actor,game.system.id,ArcanaSheet,{types:['character','funnel','monster'],label:'Arcana Primária — Ficha',makeDefault:true});sheets.registerSheet(foundry.documents.Actor,game.system.id,ArcanaOriginalSheet,{types:['character','funnel'],label:'Arcana Primária — Ficha clássica (PDF original)',makeDefault:false});sheets.registerSheet(foundry.documents.Item,game.system.id,ArcanaItemSheet,{types:['weapon','armor','equipment','spell','feature'],label:'Arcana Primária — Item',makeDefault:true});CONFIG.Combat.initiative.formula='1d20 + @initiative';});
