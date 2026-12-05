import {installTreasure,getTreasureTable,treasureContext,rollTreasure} from './treasure.mjs';
import {escapeMarkup} from './languages.mjs';
const ID='arcana-primaria', root='systems/'+ID+'/', asset=k=>root+'assets/sheet/'+k+'.png';
const DICE=/^\s*(\d+)d(\d+)(?:\s*([+-])\s*(\d+))?\s*$/i;
export function hitDice(value){
 const m=String(value??'').match(DICE);if(!m)return null;
 const count=Number(m[1]),faces=Number(m[2]),modifier=(m[3]==='-'?-1:1)*Number(m[4]??0);
 if(count<1||count>100||faces<2||faces>1000||Math.abs(modifier)>10000)return null;
 return {count,faces,modifier,average:Math.max(1,Math.floor(count*(faces+1)/2+modifier)),bn:Math.ceil(count/2)};
}
export function moraleResult(total,threshold){return total!==2&&total>threshold;}
export function parseStatblock(raw){
 const text=String(raw??'').replace(/[–−]/g,'-').replace(/\s+/g,' ').trim();
 const matches=[...text.matchAll(/(?:^|\s)(IN|CA|DV|AT|BN|JDP|VS|MV|ML|TM|TT|XP)\s*[:=]?\s*(?=\S)/gi)];
 const fields={};const attacks=[];let found=0;
 for(let i=0;i<matches.length;i++){
 const m=matches[i],k=m[1].toUpperCase(),v=text.slice(m.index+m[0].length,matches[i+1]?.index??text.length).trim(),numeric=v.match(/^[+#]?\s*(-?\d+)/);
 const number=numeric?Number(numeric[1]):null;
 if(k==='DV'){const hd=v.match(/^(\d+d\d+(?:\s*[+-]\s*\d+)?)/i);if(hd&&hitDice(hd[1])){fields.hd=hd[1].replace(/\s/g,'');found++;const pv=v.slice(hd[0].length).match(/\((\d+)\)/);if(pv&&Number(pv[1])>0){fields['hp.max']=Number(pv[1]);fields['hp.value']=Number(pv[1]);}}}
 else if(k==='JDP'){const j=v.match(/V\s*(\d+)\s*\/\s*R\s*(\d+)\s*\/\s*M\s*(\d+)/i);if(j){['vigor','reflexos','magia'].forEach((key,jj)=>fields['saves.'+key]=Number(j[jj+1]));found++;}}
 else if(k==='AT'){if(number!==null&&number>=0){fields.attacks=number;found++;}const rest=numeric?v.slice(numeric[0].length):v;for(const a of rest.matchAll(/([^()]+?)\s*\(([^()]+)\)/g)){const name=a[1].trim().replace(/^(?:ou|e|[,;/])\s+/i,'').trim(),damage=a[2].replace(/\s/g,'');if(name&&hitDice(damage))attacks.push({name,damage});}}
 else if(k==='ML'&&/^-\s*$/.test(v)){fields.moraleImmune=true;found++;}
 else if(k==='ML'&&number!==null&&number>=2&&number<=12){fields.morale=number;fields.moraleImmune=false;found++;}
 else if(['IN','CA','BN','XP','MV'].includes(k)&&number!==null){const key={IN:'initiative',CA:'ac',BN:'bn',XP:'xp',MV:'movement'}[k];if(['IN','BN'].includes(k)||number>=0){fields[key]=number;found++;}if(k==='MV'){const p=v.match(/\(([^)]+)\)/);if(p)fields.specialMovement=p[1];}}
 else if(['VS','TM','TT'].includes(k)&&v){fields[{VS:'vision',TM:'size',TT:'treasure'}[k]]=v;found++;}
 }
 return {fields,attacks,found};
}
const privateRoll=(actor,roll,content)=>roll.toMessage({speaker:ChatMessage.getSpeaker({actor}),content},{messageMode:game.user.isGM?'gm':'self'});
const monsterCard=async(actor,roll,details)=>privateRoll(actor,roll,await foundry.applications.handlebars.renderTemplate(root+'templates/monster-roll-card.hbs',{actor:actor.name,img:asset(details.art??'helmet'),total:roll.total,rollHtml:await roll.render(),...details}));
const confirmation=(title,content)=>foundry.applications.api.DialogV2.confirm({window:{title},content,rejectClose:false});
const owned=app=>app.isEditable&&app.document.isOwner&&app.document.type==='monster';
const itemButtons=(type)=>({name:type==='weapon'?'Ataque natural':type==='feature'?'Habilidade especial':'Nova entrada',type});
export function createMonsterSheet(Base){
 return class ArcanaMonsterSheet extends Base {
 static DEFAULT_OPTIONS={classes:['arcana','actor','arcana-bestiary'],position:{width:760,height:760},actions:{monsterHp:this.rollHp,monsterBn:this.setBn,monsterMorale:this.morale,monsterSave:this.save,monsterInitiative:this.initiative,monsterSurprise:this.surprise,monsterAdd:this.add,monsterDelete:this.remove,monsterImport:this.importBlock,monsterReset:this.reset,monsterLoot:this.loot,monsterLootInstall:this.lootInstall,monsterLootOpen:this.lootOpen,monsterLootTier:this.lootTier,monsterLootRow:this.lootRow,monsterLootEditRow:this.lootEditRow,monsterLootModel:this.lootModel,monsterLootMacro:this.lootMacro,monsterLootRefresh:this.lootRefresh,monsterLootNew:this.lootNew}};
 static PARTS={main:{template:root+'templates/monster.hbs'}};
 static TABS={sheet:{initial:'overview',tabs:[{id:'overview',label:'Estatísticas',icon:'fa-solid fa-skull'},{id:'combat',label:'Combate',icon:'fa-solid fa-shield-halved'},{id:'lore',label:'Descrição',icon:'fa-solid fa-feather-pointed'},{id:'loot',label:'Tesouro',icon:'fa-solid fa-coins'}]}};
 async _prepareContext(options){
 const c=await super._prepareContext(options),a=this.document,s=a.system,dv=hitDice(s.hd);
 const rows=items=>items.map(i=>({...i,description:a.items.get(i.id)?.system.description??'',hasRange:!!i.range}));
 return {...c,...(game.user.isGM?treasureContext(a):{}),dv,monsterAttacks:rows(c.inventory.filter(i=>i.isWeapon)),monsterGear:rows(c.inventory.filter(i=>!i.isWeapon)),monsterFeatures:rows(c.features),monsterSpells:rows(c.spells),sizes:['Minúsculo','Pequeno','Médio','Grande','Enorme','Gigante','Titânico'],roles:['Adversário','Aliado','Neutro','NPC','Chefe'],moraleLabel:s.moraleImmune?'—':s.morale};
 }
 static async rollHp(e,t){
 if(!owned(this))return;const a=this.document,dv=hitDice(a.system.hd);if(!dv)return ui.notifications.warn('Informe os DV no formato 2d8+3.');
 const mode=t.dataset.mode;let hp=dv.average,roll;
 if(!await confirmation('Definir PV','<p>Substituir PV atuais e máximos da criatura pelo '+(mode==='average'?'valor médio ('+hp+')':'resultado dos dados de vida')+'?</p>'))return;
 if(mode!=='average'){roll=await new Roll(a.system.hd).evaluate();hp=Math.max(1,roll.total);}
 await a.update({'system.hp.value':hp,'system.hp.max':hp});if(roll)await monsterCard(a,roll,{kind:'Dados de vida',label:'Pontos de vida',art:'skull',primaryLabel:'Dados de vida',primary:a.system.hd,secondaryLabel:'PV definidos',secondary:hp,status:'PV atualizados',tone:'neutral',footer:'PV atuais e máximos'});
 }
 static async setBn(){if(!owned(this))return;const a=this.document,dv=hitDice(a.system.hd);if(!dv)return ui.notifications.warn('DV inválidos.');if(await confirmation('Bônus de nível','<p>Definir BN como '+dv.bn+'? O valor pode ser ajustado manualmente.</p>'))await a.update({'system.bn':dv.bn});}
 static async morale(){if(!owned(this))return;const a=this.document,s=a.system;if(s.moraleImmune)return ui.notifications.info('Esta criatura não realiza testes de moral.');if(s.morale<2||s.morale>12)return ui.notifications.warn('Moral deve estar entre 2 e 12.');const r=await new Roll('2d6').evaluate(),ok=moraleResult(r.total,s.morale);await monsterCard(a,r,{kind:'Teste de moral',label:'Moral da criatura',art:'helmet',primaryLabel:'Dado',primary:'2d6',secondaryLabel:'Moral',secondary:s.morale,status:ok?'Êxito · mantém a posição':'Falha · avaliar fuga ou rendição',tone:ok?'success':'failed',footer:'Maior que a moral'});}
 static async save(e,t){if(!owned(this))return;const a=this.document,k=t.dataset.key,label={vigor:'Vigor',reflexos:'Reflexos',magia:'Magia'}[k];if(!label)return;const dc=a.system.saves[k],r=await new Roll('1d20').evaluate(),ok=r.total!==1&&r.total>=dc;await monsterCard(a,r,{kind:'Jogada de proteção',label,art:'armor',primaryLabel:'Dado',primary:'d20',secondaryLabel:'Dificuldade',secondary:dc,status:ok?'Sucesso':'Falha',tone:ok?'success':'failed',footer:'Igual ou superior à CD'});}
 static async initiative(){if(!owned(this))return;const a=this.document,r=await new Roll('1d20 + ('+a.system.initiative+')').evaluate();await monsterCard(a,r,{kind:'Iniciativa',label:'Iniciativa individual',art:'crossed-swords',primaryLabel:'d20',primary:r.dice[0].total,secondaryLabel:'Modificador IN',secondary:a.system.initiative,status:'Ordem de iniciativa',tone:'neutral',footer:'Maior resultado age primeiro'});}
 static async surprise(){if(!owned(this))return;const a=this.document,r=await new Roll('1d6').evaluate();await monsterCard(a,r,{kind:'Surpresa',label:'Surpresa do agrupamento',art:'skull',primaryLabel:'Dado',primary:'1d6',secondaryLabel:'Surpresa',secondary:'1–2',status:r.total<=2?'Surpreendido · perde a rodada':'Não surpreendido',tone:r.total<=2?'failed':'success',footer:'3–6: o agrupamento pode agir'});}
 static async add(e,t){if(!owned(this))return;const a=this.document,type=t.dataset.type;if(!['weapon','feature','spell','armor','equipment'].includes(type))return;
 if(type==='weapon'){const values=await foundry.applications.api.DialogV2.prompt({window:{title:'Novo ataque'},content:'<div class="ap-combat-grid"><label>Nome<input name="name" value="Ataque natural"></label><label>Dano<input name="damage" value="1d6"></label><label>Tipo<select name="type"><option value="melee">Corpo a corpo</option><option value="ranged">À distância</option><option value="thrown">Arremesso</option></select></label><label>Alcance<input name="range" value=""></label><label>Ajuste de acerto<input name="bonus" type="number" value="0"></label></div>',ok:{label:'Criar ataque',callback:(_e,b)=>Object.fromEntries(new FormData(b.form))},rejectClose:false});if(!values)return;if(!String(values.name).trim()||!hitDice(values.damage))return ui.notifications.warn('Informe nome e dano no formato 1d6 ou 2d8+1.');await a.createEmbeddedDocuments('Item',[{name:values.name,type:'weapon',img:asset('weapons'),system:{damage:values.damage,attackType:values.type,range:values.range,attackBonus:Number(values.bonus)||0,useLevelBonus:true,equipped:true}}]);}
 else{const data=itemButtons(type),[item]=await a.createEmbeddedDocuments('Item',[{...data,img:asset(type==='feature'?'helmet':type==='spell'?'grimoire':'backpack')}]);item?.sheet.render(true);}
 }
 static async remove(e,t){if(!owned(this))return;const a=this.document,i=a.items.get(t.dataset.id);if(i&&await confirmation('Remover entrada','<p>Remover '+escapeMarkup(i.name)+' desta criatura?</p>'))await i.delete();}
 static async reset(){if(!owned(this))return;const a=this.document;if(!await confirmation('Restaurar criatura','<p>Recuperar todos os PV e restaurar os usos das magias?</p>'))return;const update={'system.hp.value':a.system.hp.max,'system.castingFatigue':0};for(const [k,v] of Object.entries(a.system.spellUses??{}))update['system.spellUses.'+k+'.value']=v.max;await a.update(update);const spells=a.items.filter(i=>i.type==='spell'&&i.system.spent).map(i=>({_id:i.id,'system.spent':false}));if(spells.length)await a.updateEmbeddedDocuments('Item',spells);}
 static async lootTier(e,t){if(!owned(this)||!game.user.isGM)return;const tier=t.dataset.tier;if(!['I','II','III','IV','V'].includes(tier))return;await this.document.update({'system.treasure':tier,'system.treasureTableId':''});}
 static async lootRow(e,t){if(!owned(this)||!game.user.isGM)return;const a=this.document,ctx=treasureContext(a),row=ctx.treasurePreviewRows.find(r=>r.tableId===t.dataset.table&&r.canRoll);if(!row)return;const table=game.tables.get(row.tableId);if(table)await rollTreasure(a.system.treasure,{actor:a,table});}
 static async lootEditRow(e,t){if(!game.user.isGM)return;const ctx=treasureContext(this.document),id=t.dataset.table;if(!ctx.treasurePreviewRows.some(r=>r.tableId===id||r.childId===id))return;await game.tables.get(id)?.sheet.render({force:true});}
 static async lootModel(e,t){if(!game.user.isGM)return;const id=t.dataset.id;if(!treasureContext(this.document).treasurePreviewRows.some(r=>r.itemId===id))return;await game.items.get(id)?.sheet.render({force:true});}
 static async lootMacro(){if(!game.user.isGM)return;const id=treasureContext(this.document).treasureMacroId;if(id)await game.macros.get(id)?.sheet.render({force:true});}
 static async lootRefresh(){if(game.user.isGM)await this.render({force:true});}
 static async lootNew(){if(!owned(this)||!game.user.isGM)return;const name=await foundry.applications.api.DialogV2.prompt({window:{title:'Nova tabela de tesouro'},content:'<label>Nome da tabela<input name="name" placeholder="Tesouro personalizado" required></label>',ok:{label:'Criar e vincular',callback:(_e,b)=>b.form.elements.name.value.trim()},rejectClose:false});if(!name)return;const table=await RollTable.create({name,formula:'1d100',replacement:true,results:[{type:'text',name:'Novo resultado',range:[1,100],weight:100}]});await this.document.update({'system.treasureTableId':table.id});await table.sheet.render({force:true});}
 static async lootInstall(){if(!owned(this)||!game.user.isGM)return;if(await confirmation('Instalar tesouros','<p>Criar tabelas, macros e modelos de tesouro I–V no mundo? Entradas existentes serão preservadas.</p>')){await installTreasure();await this.render({force:true});}}
 static async lootOpen(){if(!game.user.isGM)return;const table=getTreasureTable(this.document);if(!table)return ui.notifications.warn('Instale ou selecione uma tabela.');await table.sheet.render({force:true});}
 static async loot(){if(!owned(this)||!game.user.isGM)return;const a=this.document,table=getTreasureTable(a);if(!table)return ui.notifications.warn('Instale as tabelas oficiais ou selecione uma tabela personalizada.');await rollTreasure(a.system.treasure,{actor:a,table});}
 static async importBlock(){if(!owned(this)||!game.user.isGM)return;const a=this.document,raw=await foundry.applications.api.DialogV2.prompt({window:{title:'Importar bloco de estatísticas'},position:{width:520},content:'<p>Cole um bloco no formato do Guia. Somente campos reconhecidos serão alterados; o nome e as entradas existentes serão preservados.</p><textarea name="block" rows="8" placeholder="IN +1 CA 14 DV 2d8 (9) AT #1 Mordida (1d6) BN +1 JDP V12/R13/M15 MV 30 ML 7 TM Médio TT I"></textarea>',ok:{label:'Analisar',callback:(_e,b)=>b.form.elements.block.value},rejectClose:false});if(!raw)return;const parsed=parseStatblock(raw);if(!parsed.found)return ui.notifications.warn('Nenhuma estatística reconhecida.');const list=Object.entries(parsed.fields).map(([k,v])=>'<li>'+escapeMarkup(k)+': '+escapeMarkup(v)+'</li>').join('');const existing=new Set(a.items.filter(i=>i.type==='weapon').map(i=>i.name.toLowerCase()));const attacks=parsed.attacks.filter(i=>{const key=i.name.toLowerCase();if(existing.has(key))return false;existing.add(key);return true;});if(!await confirmation('Revisar importação','<ul>'+list+'</ul><p>Novos ataques: '+escapeMarkup(attacks.map(i=>i.name).join(', ')||'nenhum')+'</p><p>Aplicar estas alterações?</p>'))return;await a.update(Object.fromEntries(Object.entries(parsed.fields).map(([k,v])=>['system.'+k,v])));if(attacks.length)await a.createEmbeddedDocuments('Item',attacks.map(i=>({name:i.name,type:'weapon',img:asset('weapons'),system:{damage:i.damage,useLevelBonus:true,equipped:true}})));}
 };
}
