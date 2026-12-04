/**
 * Geometry and data bindings for "Arcana Primária Ficha Editável v2".
 * Rectangles are read directly from the AcroForm widgets at runtime (PDF points).
 * The original artwork is supplied by the GM, not distributed with the system.
 */
export const ORIGINAL_SIZE={width:595.276,height:793.701};
export const HEADER={name:"text_87nbii",player:"text_88zmji",classAncestry:"text_83zrsd",level:"text_85iaar",xp:"text_86tdlt"};
export const ATTR={
  for:["text_99yyza","text_98tish"],
  des:["text_100jlna","text_101tab"],
  con:["text_102nnz","text_103lwvm"],
  int:["text_104eggo","text_105calm"],
  sab:["text_106sqbd","text_107iafr"],
  car:["text_108qdhf","text_109kvfc"]
};
export const VITAL={hp:"text_158ykxe",ac:"text_112smvx",bn:"text_115kgaa",movement:"text_159jevx"};
export const SAVES={vigor:"text_92jliq",reflexos:"text_93sqwu",magia:"text_94sflg"};
export const WEAPON_ROWS=[
  ["text_117nkys","text_121klxc","text_125prbv","text_129horw"],
  ["text_118ifal","text_122xmbo","text_126cafh","text_130eqr"],
  ["text_119buxb","text_123sjqh","text_127dytb","text_131zekl"],
  ["text_120eujv","text_124jzcs","text_128bl","text_132ueim"]
];
export const COINS={gold:"text_177tgja",silver:"text_178myso",copper:"text_179kwdx"};
export const INVENTORY=["text_115vupw","text_114dkkn","text_116qkhk","text_117ecaj","text_118kipy","text_122kjxn","text_123mmy","text_124huty","text_125jnhv","text_126gahg","text_127oef","text_128sshl","text_129letd","text_131mqqx","text_132ihrl","text_133gxqf","text_134rk"];
export const FEATURES=["text_136kogy","text_137dqa","text_138yriz","text_139otkn","text_140siop","text_141ffcx","text_142rcxg","text_143waiw","text_144lkmy","text_145qbfx","text_147odma","text_148mrqa","text_149vlta","text_150wslf","text_151akxb","text_152lbbu","text_153rwwi","text_155xq","text_156vih","text_157buqg"];
export const SPELL_MAX=["text_179lmvq","text_181xpau","text_183kpkq","text_185b","text_187aajr","text_189dpd","text_191hsim","text_193czro","text_195pwgt"];
export const SPELL_CURRENT=["text_180vdtt","text_182ngte","text_184fhel","text_186cwxo","text_188trrc","text_190xkge","text_192qjiz","text_194wfms","text_196xob"];
export const SPELL_ROWS=["text_163qoxz","text_162izai","text_164mxjb","text_165cjcc","text_166ih","text_167jsyd","text_168rmek","text_169qxhs","text_172qrsk","text_173mpej","text_174wziv","text_175ftpu","text_198ijei"];
export const REQUIRED_WIDGETS=[
  [...Object.values(HEADER),...Object.values(ATTR).flat(),...Object.values(VITAL),...Object.values(SAVES),...WEAPON_ROWS.flat(),...Object.values(COINS),...INVENTORY,...FEATURES],
  [...SPELL_MAX,...SPELL_CURRENT,...SPELL_ROWS]
];
export const LIST_LIMITS={weapons:WEAPON_ROWS.length,inventory:INVENTORY.length,features:FEATURES.length,spells:SPELL_ROWS.length};
const listLabels={weapons:"Armas",inventory:"Equipamento",features:"Habilidades",spells:"Magias conhecidas"};

export function boxStyle(page,{x,y,width,height}) {
  const pct=(value,total)=>(100*value/total).toFixed(5)+"%";
  return "left:"+pct(x,page.width)+";top:"+pct(y,page.height)+";width:"+pct(width,page.width)+";height:"+pct(height,page.height)+";";
}
export function formStyle(page,name) {return boxStyle(page,page.widgets[name]);}
export function rectangleFromPDF(viewport,rect) {
  const [x1,y1,x2,y2]=viewport.convertToViewportRectangle(rect);
  return {x:Math.min(x1,x2),y:Math.min(y1,y2),width:Math.abs(x2-x1),height:Math.abs(y2-y1)};
}
export async function inspectOriginalPage(pdfPage,index) {
  const view=pdfPage.getViewport({scale:1});
  if(Math.abs(view.width-ORIGINAL_SIZE.width)>1 || Math.abs(view.height-ORIGINAL_SIZE.height)>1) {
    throw new Error("O formato não corresponde à Ficha Editável v2 original.");
  }
  const widgets={};
  const annotations=await pdfPage.getAnnotations();
  for(const entry of annotations) {
    if(entry.subtype==="Widget" && entry.fieldName && entry.rect) {
      const box=rectangleFromPDF(view,entry.rect);
      if(Object.values(box).every(Number.isFinite) && box.width>0 && box.height>0 &&
        box.x>=-.1 && box.y>=-.1 && box.x+box.width<=view.width+.1 && box.y+box.height<=view.height+.1) {
        widgets[entry.fieldName]=box;
      }
    }
  }
  if(!REQUIRED_WIDGETS[index]?.every(name=>Object.hasOwn(widgets,name))) {
    throw new Error("Selecione o PDF Arcana Primária Ficha Editável v2.pdf (duas páginas), não uma ficha de classe ou versão para impressão.");
  }
  return {width:view.width,height:view.height,widgets};
}
function windowList(items,kind,offsets) {
  const limit=LIST_LIMITS[kind],last=Math.max(0,Math.ceil(items.length/limit)-1);
  const page=Math.min(last,Math.max(0,Math.trunc(Number(offsets[kind])||0)));
  offsets[kind]=page;
  return {items:items.slice(page*limit,(page+1)*limit),control:{
    kind,label:listLabels[kind],current:page+1,total:last+1,needed:last>0,hasPrevious:page>0,hasNext:page<last
  }};
}
export function buildPaperContext(context,art,offsets={},weaponInfo={}) {
  const [first,second]=art.pages;
  const firstStyle=n=>formStyle(first,n), secondStyle=n=>formStyle(second,n);
  const weapons=context.inventory.filter(item=>item.isWeapon)
    .sort((a,b)=>Number(b.equipped)-Number(a.equipped));
  const w=windowList(weapons,"weapons",offsets);
  const inventory=windowList(context.inventory,"inventory",offsets);
  const features=windowList(context.features,"features",offsets);
  const spells=windowList(context.spells,"spells",offsets);
  const field=Object.fromEntries(Object.entries({...HEADER,...VITAL,...COINS}).map(([key,name])=>[key,firstStyle(name)]));
  // The PDF has one rectangle for PV. Its center is retained; the two numbers
  // are displayed in the surrounding blank area so both current and max fit.
  const hpRect=first.widgets[VITAL.hp];
  field.hp=boxStyle(first,{x:hpRect.x-13,y:hpRect.y,width:hpRect.width+26,height:hpRect.height});
  const attributes=context.attributes.map(entry=>{
    const [valueName,modName]=ATTR[entry.key],box=first.widgets[valueName];
    return {...entry,valueStyle:firstStyle(valueName),modStyle:firstStyle(modName),
      rollStyle:boxStyle(first,{x:55,y:Math.max(0,box.y-2),width:49,height:box.height+10})};
  });
  const protections=context.protections.map(entry=>{
    const valueName=SAVES[entry.key],box=first.widgets[valueName];
    return {...entry,valueStyle:firstStyle(valueName),rollStyle:boxStyle(first,{x:box.x-6,y:box.y-25,width:box.width+12,height:24})};
  });
  const weaponRows=w.items.map((item,i)=>{
    const [name,attack,damage,ammo]=WEAPON_ROWS[i];
    const info=weaponInfo[item.id]??{};
    return {...item,...info,nameStyle:firstStyle(name),attackStyle:firstStyle(attack),damageStyle:firstStyle(damage),ammoStyle:firstStyle(ammo)};
  });
  const equipmentRows=inventory.items.map((item,i)=>({...item,rowStyle:firstStyle(INVENTORY[i]),showQuantity:item.quantity!==1}));
  const featureRows=features.items.map((item,i)=>({...item,rowStyle:firstStyle(FEATURES[i])}));
  const spellRows=spells.items.map((item,i)=>({...item,rowStyle:secondStyle(SPELL_ROWS[i])}));
  const spellUses=SPELL_MAX.map((name,i)=>{
    const circle=i+1,key="circle"+circle,slot=context.s.spellUses?.[key]??{};
    return {circle,key,max:slot.max??0,value:slot.value??0,maxStyle:secondStyle(name),valueStyle:secondStyle(SPELL_CURRENT[i])};
  });
  // Hitboxes on the *printed* section captions; styling does not cover artwork.
  const hit={
    weapons:boxStyle(first,{x:262,y:278,width:105,height:24}),
    equipment:boxStyle(first,{x:76,y:395,width:155,height:25}),
    features:boxStyle(first,{x:300,y:395,width:171,height:25}),
    spells:boxStyle(second,{x:200,y:264,width:196,height:23})
  };
  return {
    firstURL:first.url,secondURL:second.url,firstStyle:"aspect-ratio:"+first.width+"/"+first.height+";",
    secondStyle:"aspect-ratio:"+second.width+"/"+second.height+";",
    field,hit,attributes,protections,weaponRows,equipmentRows,featureRows,spellRows,spellUses,
    overviewControls:[w.control,inventory.control,features.control].filter(c=>c.needed),
    magicControls:[spells.control].filter(c=>c.needed)
  };
}
