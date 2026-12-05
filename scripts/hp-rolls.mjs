import {classForActor} from './class-catalog.mjs';
const ID='arcana-primaria',BASE='systems/'+ID+'/';
const n=v=>Math.max(0,Math.trunc(Number(v)||0));
export function hpRollPlan(actor,mode='replace'){
 const s=actor.system,cls=classForActor(actor),funnel=actor.type==='funnel',level=funnel?0:Math.max(1,n(s.level)),faces=funnel?4:Number(cls?.die),post=n(cls?.post);
 if(![4,6,8,10,12,20].includes(faces))return null;
 const add=mode==='gain'&&level>1;
 const count=add?(level<=10?1:0):Math.min(10,Math.max(1,level)),fixed=add?(level>10?post:0):Math.max(0,level-10)*post;
 const formula=count?(count+'d'+faces+(fixed?' + '+fixed:'')):String(fixed);
 return {mode:add?'gain':'replace',level,faces,count,fixed,formula,className:funnel?'Nível zero':s.className||'Aventureiro'};
}
export function hpRollResult(old,amount,mode){
 const gain=n(amount),previous={value:n(old.value),max:Math.max(1,n(old.max))};
 const max=mode==='gain'?previous.max+gain:Math.max(1,gain);
 const value=mode==='gain'?Math.min(max,previous.value+gain):max;
 return {previous,value,max,gain};
}
export async function evaluateHP(actor,mode='replace'){
 const plan=hpRollPlan(actor,mode);if(!plan)return null;
 const roll=await new Roll(plan.formula).evaluate(),result=hpRollResult(actor.system.hp,roll.total,plan.mode);
 return {plan,roll,result,update:{'system.hp.max':result.max,'system.hp.value':result.value}};
}
export async function sendHPCard(actor,entry){
 const {plan,roll,result}=entry;
 const content=await foundry.applications.handlebars.renderTemplate(BASE+'templates/hp-card.hbs',{actor:actor.name,className:plan.className,level:plan.level,formula:plan.formula,result:roll.total,previous:result.previous,newValue:result.value,newMax:result.max,modeLabel:plan.mode==='gain'?'Acréscimo de PV':'Definição de PV',rollHtml:await roll.render(),img:BASE+'assets/sheet/helmet.png'});
 await roll.toMessage({speaker:ChatMessage.getSpeaker({actor}),content});
}
