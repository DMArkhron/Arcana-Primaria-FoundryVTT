import {classPassiveChanges} from './class-effects.mjs';
import {CLASS_CATALOG,ANCESTRY_CATALOG,findClass,findAncestry,classForActor,ancestryForActor,normalizeKey,xpAtLevel} from './class-catalog.mjs';
import {findFeature,featureDocumentId} from './feature-catalog.mjs';
import {attributes,saveIndex,levelBonus} from './rules.mjs';
const BASE='systems/arcana-primaria/', art=k=>BASE+'assets/sheet/'+k+'.png';
const groupArt={Guerreiro:'weapons',Divino:'helmet',Ladino:'backpack',Arcano:'grimoire'},groupLabel={Guerreiro:'Classes guerreiras',Divino:'Classes divinas',Ladino:'Classes ladinas',Arcano:'Classes arcanas'};
const fmt=n=>new Intl.NumberFormat('pt-BR').format(n);
const activation={passive:'Passiva',action:'Ação',reaction:'Reação',movement:'Movimento',special:'Especial'};
const period={round:'Rodada',day:'Dia',week:'Semana',maintained:'Enquanto mantido',month:'Mês'};
const kind={attribute:'Gasto de atributo',uses:'Usos',maintained:'Recurso mantido','spell-circles':'Círculos de magia','daily-spells':'Magias diárias'};
const finite=n=>typeof n==='number'&&Number.isFinite(n);
const activationOrder=['passive','action','reaction','movement','special'];
const plural={passive:'Passivas',action:'Ações',reaction:'Reações',movement:'Movimento',special:'Especiais'};
function byActivation(rows){return activationOrder.map(key=>({key,label:plural[key],rows:rows.filter(r=>r.activation===key).sort((a,b)=>(a.level??0)-(b.level??0)||a.name.localeCompare(b.name,'pt-BR'))})).filter(g=>g.rows.length);}
export function ownedFeatureGroups(actor,imageFor){
 const order=['class','ancestry','talent','general'],labels={class:'Habilidades de classe',ancestry:'Características ancestrais',talent:'Talentos',general:'Habilidades gerais'};
 const buckets=new Map();
 for(const i of actor.items.filter(i=>i.type==='feature')){
 const s=i.system,f=s.key?findFeature(s.key):null,raw=s.ownerType||f?.ownerType||s.featureCategory||'general',category=order.includes(raw)?raw:'general',owner=s.ownerName||f?.ownerName||((s.ownerKey&&(category==='class'?findClass(s.ownerKey):category==='ancestry'?findAncestry(s.ownerKey):null)?.name)||''),key=category+':'+owner;
 if(!buckets.has(key))buckets.set(key,{category,label:labels[category],owner,rows:[]});
 const type=s.featureActivation||f?.activation||'special',activationKey=activationOrder.includes(type)?type:'special';
 buckets.get(key).rows.push({id:i.id,name:i.name,img:imageFor(i),level:s.ownerType||f?Math.max(1,Number(s.featureLevel)||f?.level||1):null,activation:activationKey,activationLabel:activation[activationKey],frequency:s.featureFrequency||f?.frequency||'',source:s.source||f?.source||'',origin:owner||labels[category],ancestryAbility:category==='ancestry',classAbility:category==='class'});
 }
 return [...buckets.values()].sort((a,b)=>order.indexOf(a.category)-order.indexOf(b.category)||a.owner.localeCompare(b.owner,'pt-BR')).map(g=>({...g,count:g.rows.length,types:byActivation(g.rows)}));
}
function linkedRows(actor,record,level){const owned=new Set(actor.items.filter(i=>i.type==='feature').map(i=>i.system.key).filter(Boolean));return (record?.features??[]).map(findFeature).filter(Boolean).map(f=>({...f,activationLabel:activation[f.activation]??f.activation,available:level>=f.level,added:owned.has(f.key),ancestryAbility:f.ownerType==='ancestry'}));}
function threshold(entry,level){if(!entry?.xpThresholds?.length||level<1)return null;const v=xpAtLevel(entry,level);return finite(v)?v:null;}
export function classSheetContext(actor){
 if(actor.type==='monster')return null;
 const s=actor.system,level=actor.type==='funnel'?0:Math.max(1,Math.trunc(Number(s.level)||1)),xp=Math.max(0,Number(s.xp)||0),core=findClass(s.className),cls=level?classForActor(actor):null,record=level?(cls?.catalogVersion?cls:core??cls):null;
 const name=level?(s.className||'Sem classe'):'Nível zero',current=threshold(cls,level),next=threshold(cls,level+1),hasProgress=current!==null&&next!==null&&next>current,remaining=hasProgress?Math.max(0,next-xp):0,percent=hasProgress?Math.round(100*Math.max(0,Math.min(1,(xp-current)/(next-current)))):0;
 const selected=normalizeKey(s.className),groups=Object.keys(groupLabel).map(g=>({name:groupLabel[g],art:art(groupArt[g]),classes:Object.values(CLASS_CATALOG).filter(c=>c.group===g).map(c=>({key:c.key,name:c.name,description:c.description,die:'d'+c.die,primary:attributes[c.primary]??c.primary,selected:c.key===selected,art:art(groupArt[g])}))}));
 const linked=actor.items.filter(i=>i.type==='class'),custom=linked.filter(i=>!findClass(i.name)).map(i=>({id:i.id,name:i.name,key:i.system.key,selected:normalizeKey(i.name)===selected,group:i.system.group,die:i.system.die}));
 const ownedKeys=new Set(actor.items.filter(i=>i.type==='feature').map(i=>i.system.key).filter(Boolean)),rows=(record?.features??[]).map(findFeature).filter(Boolean).sort((a,b)=>a.level-b.level).map(f=>({...f,activationLabel:activation[f.activation]??f.activation,available:level>=f.level,added:ownedKeys.has(f.key),classAbility:true,automatic:classPassiveChanges(actor,f).length>0}));
 const race=ancestryForActor(actor)??findAncestry(s.ancestry),ancestryName=s.ancestry||'Sem ancestralidade',progression=cls?Array.from({length:Math.max(20,Math.min(30,level+1))},(_,i)=>{const n=i+1,t=threshold(cls,n),saves=cls.saves?.[saveIndex(n)];return {level:n,current:n===level,xp:t===null?'—':fmt(t),bn:levelBonus(n),pv:n<=10?'1d'+(cls.die||4):'+'+(cls.post??0),v:saves?.[0]??'—',r:saves?.[1]??'—',m:saves?.[2]??'—'};}):[];
 const raceCore=findAncestry(s.ancestry),raceRecord=race?.catalogVersion?race:raceCore??race,ancestryFeatures=linkedRows(actor,raceRecord,Math.max(1,level)),featureSections=[{name:'Habilidades de classe',owner:name,rows},{name:'Características de ancestralidade',owner:ancestryName,rows:ancestryFeatures}].filter(g=>g.rows.length).map(g=>({...g,featureCount:g.rows.filter(r=>r.available).length,types:byActivation(g.rows)}));
 const slots=record?.spellProgression?.[level-1]??[],daily=record?.dailySpellProgression?.find(r=>level>=r.from&&level<=r.to),resources=(record?.resourceDefinitions??[]).map(r=>({...r,label:kind[r.kind]??r.kind,periodLabel:period[r.recovery]??r.recovery,formulaLabel:r.maxFormula==='spellProgression'?'Por círculo':r.maxFormula==='dailySpellProgression'?'Total diário':r.maxFormula}));
 return {name,selected:!!cls,level,xp:fmt(xp),xpRaw:xp,group:cls?.group??'',groupLabel:groupLabel[cls?.group]??cls?.group??'',art:art(groupArt[cls?.group]??'helmet'),description:cls?.description??'',die:cls?.die??(level?null:4),post:cls?.post??null,primary:attributes[cls?.primary]??cls?.primary??'—',bn:s.bn??0,attacks:s.attacksPerRound??1,ammoCapacity:s.ammoCapacity??0,armor:cls?.armorLabel??'—',weapon:cls?.weaponLabel??'—',source:cls?.source??'',sourcePage:cls?.sourcePage??0,hasProgress,percent,remaining:fmt(remaining),next:next===null?'—':fmt(next),currentXP:current===null?'—':fmt(current),ready:hasProgress&&xp>=next,nextLevel:level+1,hpValue:s.hp.value,hpMax:s.hp.max,hpPercent:s.hp.max>0?Math.round(Math.max(0,Math.min(1,s.hp.value/s.hp.max))*100):0,groups,custom,features:rows,ancestryFeatures,featureSections,featureCount:rows.filter(r=>r.available).length,resources,progression,ancestryName,ancestrySize:race?.size??'—',ancestryDescription:race?.description??'',sleepHours:s.sleepHours||0,casting:record?.casting!=='none'&&!!record?.casting,castingAttribute:attributes[record?.castingAttribute]??record?.castingAttribute,castingRequirements:record?.castingRequirements,castingRecovery:record?.castingRecovery,slots:slots.map((n,i)=>({circle:i+1,count:n})),daily};
}
export async function catalogDocument(type,key){const catalogue=type==='class'?CLASS_CATALOG:type==='ancestry'?ANCESTRY_CATALOG:null;if(!catalogue||!Object.hasOwn(catalogue,key))return null;const pack=game.packs.get('arcana-primaria.'+(type==='class'?'classes':'ancestries'));if(!pack)return null;const index=await pack.getIndex(),item=index.find(r=>normalizeKey(r.name)===key);return item?await pack.getDocument(item._id):null;}
export const classDocument=key=>catalogDocument('class',key);
export async function classFeatureDocument(key){if(!findFeature(key))return null;return await game.packs.get('arcana-primaria.features')?.getDocument(featureDocumentId(key))??null;}

export function catalogPickerContext(actor,type){
 const ancestry=type==='ancestry',selected=normalizeKey(ancestry?actor.system.ancestry:actor.system.className),catalogue=ancestry?ANCESTRY_CATALOG:CLASS_CATALOG;
 const entry=c=>({value:'catalog:'+c.key,name:c.name,description:c.description,selected:c.key===selected,meta:ancestry?[c.size,c.sleepHours?'Sono: '+c.sleepHours+'h':''].filter(Boolean).join(' · '):'DV d'+c.die+' · '+(attributes[c.primary]??c.primary)});
 const groups=ancestry?[{name:'Ancestralidades do Guia',entries:Object.values(catalogue).map(entry)}]:Object.keys(groupLabel).map(g=>({name:groupLabel[g],entries:Object.values(catalogue).filter(c=>c.group===g).map(entry)}));
 const custom=actor.items.filter(i=>i.type===type&&!Object.hasOwn(catalogue,normalizeKey(i.name))).map(i=>({value:'linked:'+i.id,name:i.name,description:i.system.description,selected:normalizeKey(i.name)===selected,meta:ancestry?i.system.size:'DV d'+i.system.die+' · '+i.system.group}));
 if(custom.length)groups.push({name:'Registros personalizados vinculados',entries:custom});
 return {groups,ancestry};
}
export async function pickCatalog(actor,type){
 const ctx=catalogPickerContext(actor,type),content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/catalog-picker.hbs',ctx);
 return await foundry.applications.api.DialogV2.prompt({window:{title:type==='class'?'Selecionar classe':'Selecionar ancestralidade'},position:{width:690},content,ok:{label:'Confirmar seleção',icon:'fa-solid fa-check',callback:(_e,b)=>b.form.querySelector('input[name="entry"]:checked')?.value??null},rejectClose:false});
}
