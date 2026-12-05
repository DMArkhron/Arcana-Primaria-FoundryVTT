// Formulários de atores contêm campos repetidos em abas distintas. A edição automática
// deve enviar somente o campo alterado, sem transformar valores escalares em arrays.
const pathValue=(doc,key)=>key.split('.').reduce((obj,k)=>obj?.[k],doc);
const allowed=key=>key==='name'||(/^system\.[a-zA-Z0-9_.]+$/.test(key)&&!key.split('.').some(k=>['__proto__','prototype','constructor'].includes(k)));
const numeric=(v,fallback=0)=>Number.isFinite(Number(v))?Math.trunc(Number(v)):fallback;
function controlValue(el,doc){
 if(el.type==='checkbox')return !!el.checked;
 if(el.type==='number'){
 const old=numeric(pathValue(doc,el.name));
 if(el.value===''||!Number.isFinite(Number(el.value))){el.value=String(old);return old;}
 let v=numeric(el.value,old);
 if(el.min!==''&&el.min!=null&&Number.isFinite(Number(el.min)))v=Math.max(v,Number(el.min));
 if(el.max!==''&&el.max!=null&&Number.isFinite(Number(el.max)))v=Math.min(v,Number(el.max));
 el.value=String(v);return v;
 }
 return el.value;
}
export function actorFormData(event,form,raw,doc){
 const target=event?.target;
 if(event?.type==='change'&&target?.name&&allowed(target.name)&&!target.disabled&&!target.readOnly&&'value' in target){
 return {[target.name]:controlValue(target,doc)};
 }
 const out={};
 const controls=Array.from(form?.elements??[]).filter(el=>el.name&&allowed(el.name)&&!el.disabled&&!el.readOnly);
 for(const [key,value] of Object.entries(raw??{})){
 if(!allowed(key))continue;
 const matching=controls.filter(el=>el.name===key);
 if(!matching.length)continue;
 const active=matching.find(el=>el===form?.ownerDocument?.activeElement)||matching.find(el=>el.closest?.('.tab.active'))||matching[0];
 out[key]=Array.isArray(value)||active.type==='number'||active.type==='checkbox'?controlValue(active,doc):value;
 }
 return out;
}
const fmt=n=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1}).format(n);
export function loadSummary(actor,enabled){
 const s=actor.system;if(actor.type==='monster'||!s.coins)return null;
 const coins=Object.values(s.coins).reduce((sum,n)=>sum+Math.max(0,numeric(n)),0);
 const gear=actor.items.filter(i=>['weapon','armor','equipment'].includes(i.type));
 const weight=i=>Math.max(0,numeric(i.system.weight))*Math.max(0,numeric(i.system.quantity));
 const equipped=gear.filter(i=>i.system.equipped).reduce((sum,i)=>sum+weight(i),0);
 const stored=gear.filter(i=>!i.system.equipped).reduce((sum,i)=>sum+weight(i),0);
 const equipment=equipped+stored,total=coins+equipment,capacity=Math.max(1,numeric(s.capacity,1)),limit=capacity*2,over=total>capacity,immobile=total>=limit;
 const status=immobile?'Imobilizado':over?'Sobrecarregado':'Carga normal';
 const base=Math.max(0,numeric(s.movement)),movement=enabled?(immobile?0:over?base/2:base):base;
 return {enabled,coins:fmt(coins),equipment:fmt(equipment),equipped:fmt(equipped),stored:fmt(stored),total:fmt(total),capacity:fmt(capacity),limit:fmt(limit),available:fmt(Math.max(0,capacity-total)),excess:fmt(Math.max(0,total-capacity)),over,immobile,status:enabled?status:'Regra de carga desativada',tone:enabled?(immobile?'blocked':over?'over':'normal'):'inactive',percent:Math.round(total/capacity*100),bar:Math.min(100,total/limit*100),coinBar:Math.min(100,coins/limit*100),gearBar:Math.min(Math.max(0,100-coins/limit*100),equipment/limit*100),base:fmt(base),movement:fmt(movement)};
}
