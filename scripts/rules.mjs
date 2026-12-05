import {CLASS_CATALOG,ANCESTRY_CATALOG,findClass} from './class-catalog.mjs';
export const attributes = {for:'Força',des:'Destreza',con:'Constituição',int:'Inteligência',sab:'Sabedoria',car:'Carisma'};
export const ancestry = Object.values(ANCESTRY_CATALOG).map(a=>a.name);
export const bonus = n => n <= 3 ? -3 : n <= 5 ? -2 : n <= 8 ? -1 : n <= 12 ? 0 : n <= 15 ? 1 : n <= 17 ? 2 : 3;
export const levelBonus = n => Math.ceil(Math.max(0,n)/2);
export const saveIndex = n => n<=2?0:n<=4?1:n<=6?2:n<=8?3:n<=10?4:n<=13?5:n<=20?6:7;
export const classes=Object.fromEntries(Object.values(CLASS_CATALOG).map(c=>[c.name,c]));
export const capacity=n=>n<=3?160:n<=5?330:n<=8?650:n<=12?1500:n<=15?2000:n<=17?2300:2500;
export function protections(name,level){return level===0?[17,17,17]:findClass(name)?.saves[saveIndex(level)]??[17,17,17]}
