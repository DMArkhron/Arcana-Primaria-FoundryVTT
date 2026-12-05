import {magicBonus} from './item-catalog.mjs';
const ID='arcana-primaria', labels={melee:'Corpo a corpo',ranged:'À distância',finesse:'Finesse',imbued:'Imbuída',thrown:'Arremesso',divine:'Druídica'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const n=v=>Number.isFinite(Number(v))?Math.trunc(Number(v)):0;
export function attackStats(actor,d,o={}){
 const s=actor.system,type=o.type??d.attackType,key=o.dual?'for':({melee:'for',thrown:'for',imbued:'int',divine:'sab'}[type]??'des');
 const mod=n(s.mods?.[key]),bn=(d.useLevelBonus||actor.type==='monster')?n(s.bn):0,enh=magicBonus(d);
 const attack=mod+bn+n(d.attackBonus)+enh+n(o.modifier);
 const damageMod=(o.dual||type==='finesse'?n(s.mods?.for):['melee','imbued','divine'].includes(type)?mod:0)+n(d.damageBonus)+enh+n(o.damageModifier);
 const base=String(d.damage||'0');
 return {attack,damageMod,attackFormula:'1d20 + ('+attack+')',damageFormula:(critical=false)=>base.replace(/(\d*)d(\d+)/i,(_,count,faces)=>String((Number(count)||1)+(critical?1:0)+(o.charge?1:0))+'d'+faces)+' + ('+damageMod+')'};
}
export function outcome(natural,total,ac){return natural===1?'fumble':natural===20?'critical':ac==null?'pending':total>=ac?'hit':'miss';}
const statuses={fumble:'Falha crítica',critical:'Acerto crítico',hit:'Acerto',miss:'Erro',pending:'Aguardando resolução',manual:'Sem alvo'};
const canResolve=t=>game.user.isGM||t?.actor?.isOwner;
const getTarget=async uuid=>uuid?await foundry.utils.fromUuid(uuid):null;
const select=(name,options,selected)=>'<select name="'+name+'">'+Object.entries(options).map(([v,l])=>'<option value="'+esc(v)+'" '+(v===selected?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select>';
const field=(l,html)=>'<label class="ap-combat-field"><b>'+l+'</b>'+html+'</label>';
const check=(name,label,checked=false)=>'<label class="ap-combat-check"><input type="checkbox" name="'+name+'" '+(checked?'checked':'')+'> '+label+'</label>';
export async function openAttack(actor,item,img){
 if(!actor.isOwner)return;
 const d=item.system,targets=Array.from(game.user.targets??[]),options={'':'Sem alvo selecionado'};
 for(const t of targets)options[t.document.uuid]=t.name;
 const content='<div class="ap-combat-dialog"><div class="ap-combat-heading"><img src="'+esc(img)+'"><div><b>'+esc(item.name)+'</b><small>'+esc(d.damage)+' · '+esc(d.range||'Sem alcance definido')+'</small></div></div><div class="ap-combat-grid">'+
 field('Alvo',select('target',options,targets.length===1?targets[0].document.uuid:''))+field('Tipo de ataque',select('type',labels,d.attackType))+
 field('Distância',select('range',{none:'Sem ajuste',short:'Curto (+1)',medium:'Médio (0)',long:'Longo (−2)'},'none'))+
 field('Cobertura',select('cover',{none:'Nenhuma',partial:'Parcial (−2)',heavy:'Pesada (−4)'},'none'))+
 field('Manobra',select('maneuver',{normal:'Ataque normal',charge:'Investida (+2, dado extra)',dual1:'Mão principal (−2)',dual2:'Mão secundária (−4)',weaken:'Debilitar (−4)',disarm:'Desarmar (−4, sem dano)',grapple:'Imobilizar (−2, sem dano)',trip:'Derrubar (sem dano)'},'normal'))+
 field('Ajuste de acerto','<input name="modifier" type="number" value="0">')+field('Ajuste de dano','<input name="damageModifier" type="number" value="0">')+
 '</div><div class="ap-combat-toggles">'+check('threat','Arco sob ameaça (−4)')+check('prone','Atacante derrubado (−2)')+check('blind','Cegueira (−4)')+check('bound','Alvo preso (+4)')+check('nonlethal','Dano não letal')+check('ammo','Consumir munição ('+n(d.ammunition)+')',d.trackAmmunition||d.ammunition>0&&d.attackType==='ranged')+(d.magical&&d.magicChargeMax>0?check('chargeMagic','Consumir 1 carga mágica ('+n(d.magicCharges)+')'):'')+'</div><p class="ap-combat-note">Alcance, cobertura e condições são escolhidos conforme a cena. Efeitos narrativos das manobras ficam a cargo do mestre.</p></div>';
 const o=await foundry.applications.api.DialogV2.prompt({window:{title:'Preparar ataque'},position:{width:520},content,ok:{label:'Rolar ataque',icon:'fa-solid fa-dice-d20',callback:(_e,b)=>{const f=b.form.elements;return Object.fromEntries(Array.from(f).filter(x=>x.name).map(x=>[x.name,x.type==='checkbox'?x.checked:x.value]));}},rejectClose:false});
 if(!o)return;
 const target=await getTarget(o.target);
 if(o.target&&!target)return ui.notifications.warn('Alvo indisponível.');
 if(o.ammo&&item.system.ammunition<=0)return ui.notifications.warn('Sem munição disponível.');
 if(o.chargeMagic&&item.system.magicCharges<=0)return ui.notifications.warn('Sem cargas mágicas.');
 const range=['ranged','thrown'].includes(o.type)?({short:1,long:-2}[o.range]??0):0;
 const maneuver={charge:2,dual1:-2,dual2:-4,weaken:-4,disarm:-4,grapple:-2,trip:0}[o.maneuver]??0;
 const adjustment=range+({partial:-2,heavy:-4}[o.cover]??0)+maneuver+(o.threat?-4:0)+(o.prone?-2:0)+(o.blind?-4:0)+(o.bound?4:0)+n(o.modifier);
 const w=attackStats(actor,d,{type:o.type,dual:['dual1','dual2'].includes(o.maneuver),modifier:adjustment,damageModifier:o.damageModifier,charge:o.maneuver==='charge'});
 const formula=w.damageFormula(),criticalFormula=w.damageFormula(true);
 if(!Roll.validate(formula)||!Roll.validate(criticalFormula))return ui.notifications.warn('Fórmula de dano inválida.');
 const attack=await new Roll(w.attackFormula).evaluate(),natural=attack.dice[0].total;
 const status=outcome(natural,attack.total,canResolve(target)?target?.actor?.system.ac:null);
 const state={name:item.name,img,caster:actor.name,target:o.target,targetName:target?.name??'',attackType:labels[o.type],range:d.range||'—',natural,total:attack.total,status:status==='pending'&&!target?'manual':status,formula,criticalFormula,adjustment,maneuver:o.maneuver,nonlethal:o.nonlethal,noDamage:['disarm','grapple','trip'].includes(o.maneuver),damage:null,applied:false};
 const update={};if(o.ammo)update['system.ammunition']=item.system.ammunition-1;if(o.chargeMagic)update['system.magicCharges']=item.system.magicCharges-1;if(Object.keys(update).length)await item.update(update);
 await attack.toMessage({speaker:ChatMessage.getSpeaker({actor}),content:await card(state,[attack]),flags:{[ID]:{attack:state}}});
}
async function card(s,rolls){
 const hit=['critical','hit'].includes(s.status),miss=['fumble','miss'].includes(s.status);
 return foundry.applications.handlebars.renderTemplate('systems/'+ID+'/templates/attack-card.hbs',{...s,statusLabel:statuses[s.status],hit,miss,pending:s.status==='pending',canDamage:!s.noDamage&&(hit||s.status==='manual')&&s.damage===null,hasDamage:s.damage!==null,canApply:s.damage!==null&&!!s.target&&!s.applied,attackHtml:await rolls[0]?.render(),damageHtml:await rolls[1]?.render()});
}
const busy=new Set();
async function action(message,kind){
 if(busy.has(message.id))return;busy.add(message.id);
 try{
 const s=foundry.utils.deepClone(message.getFlag(ID,'attack'));if(!s)return;
 const target=await getTarget(s.target),owner=message.isOwner||game.user.isGM;
 const rolls=[...message.rolls];
 if(kind==='resolve'){
 if(!canResolve(target)||!owner||s.status!=='pending'||!target?.actor)return;
 s.status=outcome(s.natural,s.total,target.actor.system.ac);
 }else if(kind==='damage'){
 if(!owner||s.noDamage||s.damage!==null||!['hit','critical','manual'].includes(s.status))return;
 const r=await new Roll(s.status==='critical'?s.criticalFormula:s.formula).evaluate();rolls.push(r);s.damage=Math.max(0,r.total);
 }else if(kind==='apply'){
 if(!target?.actor?.isOwner||s.applied||s.damage===null)return;
 if(!owner)return;
 const amount=await foundry.applications.api.DialogV2.prompt({window:{title:'Aplicar dano'},content:'<p>Aplicar dano a '+esc(target.name)+'?</p><label>Dano final <input name="amount" type="number" min="0" value="'+s.damage+'"></label><p>Você pode ajustar por resistência ou vulnerabilidade.</p>',ok:{label:'Confirmar dano',callback:(_e,b)=>Math.max(0,n(b.form.elements.amount.value))},rejectClose:false});
 if(amount===null||amount===undefined||amount===false)return;
 await target.actor.update({'system.hp.value':Math.max(0,target.actor.system.hp.value-amount)});s.applied=true;s.appliedAmount=amount;
 }else return;
 await message.update({content:await card(s,rolls),rolls:rolls.map(r=>r.toJSON()),['flags.'+ID+'.attack']:s});
 }catch(e){console.error(ID,e);ui.notifications.error('Não foi possível concluir a ação de combate.');}finally{busy.delete(message.id);}
}
export function initiativeGroups(combat,mode){
 const groups=new Map();
 for(const c of combat.combatants){const a=c.actor;if(!a||c.isDefeated||c.defeated)continue;const monster=a.type==='monster',key=monster?'monster:'+(c.token?.actorId??a.id??a.name):mode==='group'?'players':c.id;
 if(!groups.has(key))groups.set(key,{ids:[],bonus:monster?(mode==='group'?0:n(a.system.initiative)):mode==='group'?-Infinity:n(a.system.initiative),monster});
 const g=groups.get(key);g.ids.push(c.id);if(!monster)g.bonus=Math.max(g.bonus,n(a.system.initiative));}
 return [...groups.values()];
}
async function initiative(combat,resetTurn=true){
 if(!game.user.isGM||!combat)return;
 const mode=game.settings.get(ID,'initiativeMode'),groups=initiativeGroups(combat,mode);
 const updates=[],values=[];
 const rollGroup=async g=>(await new Roll('1d20 + ('+g.bonus+')').evaluate()).total;
 for(const g of groups)values.push(await rollGroup(g));
 if(mode==='group')for(let retry=0;retry<100;retry++){const tied=values.map((v,i)=>values.indexOf(v)!==values.lastIndexOf(v)?i:-1).filter(i=>i>=0);if(!tied.length)break;for(const i of tied)values[i]=await rollGroup(groups[i]);}
 for(const [i,g] of groups.entries())for(const id of g.ids)updates.push({_id:id,initiative:values[i]+(mode==='individual'&&!g.monster?0.01:0)});
 if(updates.length)await combat.updateEmbeddedDocuments('Combatant',updates);
 if(resetTurn&&combat.started)await combat.update({turn:Math.max(0,combat.turns.findIndex(c=>!c.isDefeated))});
}
export function registerCombat(){
 game.settings.register(ID,'initiativeMode',{name:'Iniciativa de combate',scope:'world',config:false,type:String,choices:{individual:'Individual',group:'Por grupo'},default:'individual'});
 game.settings.register(ID,'rerollInitiative',{name:'Renovar iniciativa a cada rodada',hint:'Desative para manter a iniciativa inicial.',scope:'world',config:false,type:Boolean,default:true});
 Hooks.on('renderChatMessageHTML',(message,html)=>{
 const s=message.getFlag(ID,'attack');if(!s||!message.isContentVisible)return;
 const root=html instanceof HTMLElement?html:html[0];if(!root)return;
 for(const b of root.querySelectorAll('[data-ap-combat]')){const kind=b.dataset.apCombat;const owner=message.isOwner||game.user.isGM;
 if(!owner||kind==='resolve'&&!game.user.isGM||kind==='apply'&&!game.user.isGM){b.hidden=true;continue;}b.addEventListener('click',()=>action(message,kind));}
 });
 Hooks.on('renderCombatTracker',(app,html)=>{if(!game.user.isGM)return;const root=html instanceof HTMLElement?html:html[0];if(!root||root.querySelector('.ap-initiative-button'))return;const b=document.createElement('button');b.className='ap-initiative-button';b.innerHTML='<i class="fa-solid fa-dice-d20"></i> Iniciativa Arcana';b.addEventListener('click',()=>initiative(game.combat));root.prepend(b);});
 const BaseCombat=CONFIG.Combat.documentClass;
 CONFIG.Combat.documentClass=class ArcanaCombat extends BaseCombat {
  async startCombat(){if(game.user.isGM&&(game.settings.get(ID,'initiativeMode')==='group'||this.combatants.some(c=>c.initiative===null)))await initiative(this,false);return super.startCombat();}
  async nextRound(){if(game.user.isGM&&game.settings.get(ID,'rerollInitiative'))await initiative(this,false);return super.nextRound();}
 };
}
