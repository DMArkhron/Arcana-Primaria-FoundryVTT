// Equipment presets from Guia do Aventureiro, pp. 60–61; editable after selection.
export const WEAPON_TYPES={melee:"Corpo a corpo",ranged:"À distância",finesse:"Finesse",imbued:"Imbuída",thrown:"Arremesso"};
export const WEAPON_HANDS={one:"Uma mão",two:"Duas mãos",versatile:"Versátil"};
export const DAMAGE_TYPES={other:"Outro",slashing:"Cortante",piercing:"Perfurante",bludgeoning:"Concussão",mixed:"Misto"};
export const WEAPON_PRESETS={
 dagger:{label:"Adaga",damage:"1d4",attackType:"finesse",weaponHands:"one",weaponDamageType:"piercing",weight:15,price:1,range:"10/20/30 pés"},
 shortbow:{label:"Arco curto",damage:"1d6",attackType:"ranged",weaponHands:"two",weaponDamageType:"piercing",weight:35,price:25,range:"50/100/150 pés"},
 longbow:{label:"Arco longo",damage:"1d6",attackType:"ranged",weaponHands:"two",weaponDamageType:"piercing",weight:50,price:40,range:"70/140/210 pés"},
 shortsword:{label:"Espada curta",damage:"1d6",attackType:"melee",weaponHands:"one",weaponDamageType:"slashing",weight:35,price:7,range:""},
 greatsword:{label:"Montante",damage:"1d10",attackType:"melee",weaponHands:"two",weaponDamageType:"slashing",weight:250,price:15,range:""},
 battleaxe:{label:"Machado de batalha",damage:"1d10",attackType:"melee",weaponHands:"two",weaponDamageType:"slashing",weight:150,price:6,range:""},
 mace:{label:"Maça",damage:"1d6",attackType:"melee",weaponHands:"one",weaponDamageType:"bludgeoning",weight:50,price:5,range:""},
 staff:{label:"Cajado",damage:"1d6",attackType:"melee",weaponHands:"two",weaponDamageType:"bludgeoning",weight:70,price:2,range:""},
 spear:{label:"Lança (1 mão)",damage:"1d6",attackType:"melee",weaponHands:"versatile",weaponDamageType:"piercing",weight:100,price:5,range:""}
};
export const ARMOR_PRESETS={
 leather:{label:"Corselete",ac:12,metal:false,shield:false,weight:150,price:10},
 reinforced:{label:"Gibão",ac:13,metal:false,shield:false,weight:250,price:20},
 chain:{label:"Cota de malha",ac:14,metal:true,shield:false,weight:500,price:40},
 lorica:{label:"Loriga imperial",ac:15,metal:true,shield:false,weight:600,price:100},
 bronze:{label:"Armadura de bronze",ac:17,metal:true,shield:false,weight:800,price:500},
 full:{label:"Armadura completa",ac:18,metal:true,shield:false,weight:900,price:2000},
 smallshield:{label:"Escudo pequeno",ac:1,metal:false,shield:true,weight:150,price:10},
 largeshield:{label:"Escudo grande",ac:2,metal:false,shield:true,weight:350,price:150}
};
export const DAMAGE_DICE=["1d3","1d4","1d6","1d8","1d10","1d12","2d4"];
export const magicBonus=d=>d.magical?Math.max(0,Number(d.magicBonus)||0):0;
export const effectiveArmor=d=>(Number(d.ac)||0)+magicBonus(d);
export function choices(values,current){return Object.entries(values).map(([value,label])=>({value,label,active:value===current}));}
export function presets(values,armor=false){return Object.entries(values).map(([value,p])=>({value,label:p.label,detail:armor?(p.shield?"+":"")+p.ac+" CA":p.damage}));}
export function presetUpdate(preset){return Object.fromEntries(Object.entries(preset).filter(([key])=>key!=="label").map(([key,value])=>["system."+key,value]));}
