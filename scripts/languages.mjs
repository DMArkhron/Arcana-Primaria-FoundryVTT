import {findClass,findAncestry} from './class-catalog.mjs';
/* Catálogo baseado nas ancestralidades do Guia do Aventureiro e nas línguas explicitamente mencionadas. */
export const LANGUAGE_CATALOG=Object.freeze(["Comum","Élfico","Anão","Pequenino","Gnômico","Orc","Goblin","Gíria marginal","Kor’marzuk"]);
const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/['’]/g,"");
const byName=new Map(LANGUAGE_CATALOG.map(name=>[normalize(name),name]));
for(const [alias,name] of Object.entries({"elfo":"Élfico","anânico":"Anão","anões":"Anão","gnomo":"Gnômico","gnomos":"Gnômico","orcish":"Orc","goblinoide":"Goblin","pequeninos":"Pequenino","giria marginal":"Gíria marginal"}))byName.set(normalize(alias),name);
const ancestryLanguage={"elfo":"Élfico","meio-elfo":"Élfico","meio elfo":"Élfico","anao":"Anão","pequenino":"Pequenino","gnomo":"Gnômico","orc":"Orc","goblin":"Goblin"};
export function parseLanguages(value){
  const items=Array.isArray(value)?value:String(value??"").split(/[,;\n]+/);
  const distinct=new Map();
  for(const raw of items){const text=String(raw).trim();if(!text)continue;const name=byName.get(normalize(text))??text;distinct.set(normalize(name),name);}
  return [...distinct.values()];
}
export function languageState(system={}){
  const fixed=["Comum"];
  const native=system.ancestryDefinition??findAncestry(system.ancestry);const profession=system.classDefinition??findClass(system.className);
  for(const name of [...(native?.languages??[]),...(profession?.languages??[])])if(!fixed.some(x=>normalize(x)===normalize(name)))fixed.push(name);
  const fixedSet=new Set(fixed.map(normalize));
  const extras=parseLanguages(system.languages).filter(name=>!fixedSet.has(normalize(name)));
  const extraSet=new Set(extras.map(normalize));
  const custom=extras.filter(name=>!byName.has(normalize(name)));
  const known=[...fixed.map(name=>({name,automatic:true})),...extras.map(name=>({name,automatic:false}))];
  const choices=[...LANGUAGE_CATALOG,...custom].map(name=>({name,locked:fixedSet.has(normalize(name)),checked:fixedSet.has(normalize(name))||extraSet.has(normalize(name)),custom:!byName.has(normalize(name))}));
  return {known,choices,extras,fixed,additionalCount:extras.length,additionalLimit:Math.max(0,Number(system.mods?.int)||0)};
}
export function serializeLanguages(selected,system={}){
  const state=languageState(system),allowed=new Set(state.choices.filter(x=>!x.locked).map(x=>normalize(x.name)));
  return parseLanguages(selected).filter(name=>allowed.has(normalize(name))).join(", ");
}
export const escapeMarkup=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
