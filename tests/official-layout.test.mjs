import test from "node:test";
import assert from "node:assert/strict";
import {ORIGINAL_SIZE,REQUIRED_WIDGETS,ATTR,SAVES,LIST_LIMITS,inspectOriginalPage,buildPaperContext} from "../scripts/official-layout.mjs";

// Widget identifiers and rectangles extracted from the original v2 PDF.
// No images, PDF text or artwork are distributed in this fixture.
const fixtures={
  "p1": [
    {
      "fieldName": "text_87nbii",
      "subtype": "Widget",
      "rect": [
        79,
        100.7,
        166,
        75.7
      ]
    },
    {
      "fieldName": "text_88zmji",
      "subtype": "Widget",
      "rect": [
        168,
        100.7,
        255,
        75.7
      ]
    },
    {
      "fieldName": "text_83zrsd",
      "subtype": "Widget",
      "rect": [
        258,
        100.7,
        429,
        75.7
      ]
    },
    {
      "fieldName": "text_85iaar",
      "subtype": "Widget",
      "rect": [
        433,
        100.7,
        460,
        75.7
      ]
    },
    {
      "fieldName": "text_86tdlt",
      "subtype": "Widget",
      "rect": [
        460,
        100.7,
        524,
        75.7
      ]
    },
    {
      "fieldName": "text_158ykxe",
      "subtype": "Widget",
      "rect": [
        341,
        163.7,
        375,
        129.7
      ]
    },
    {
      "fieldName": "text_112smvx",
      "subtype": "Widget",
      "rect": [
        289,
        206.7,
        323,
        172.7
      ]
    },
    {
      "fieldName": "text_115kgaa",
      "subtype": "Widget",
      "rect": [
        393,
        206.7,
        427,
        172.7
      ]
    },
    {
      "fieldName": "text_159jevx",
      "subtype": "Widget",
      "rect": [
        341,
        250.7,
        375,
        216.7
      ]
    },
    {
      "fieldName": "text_92jliq",
      "subtype": "Widget",
      "rect": [
        469,
        160.7,
        537,
        132.7
      ]
    },
    {
      "fieldName": "text_93sqwu",
      "subtype": "Widget",
      "rect": [
        469,
        216.7,
        537,
        188.7
      ]
    },
    {
      "fieldName": "text_94sflg",
      "subtype": "Widget",
      "rect": [
        469,
        272.7,
        537,
        244.7
      ]
    },
    {
      "fieldName": "text_177tgja",
      "subtype": "Widget",
      "rect": [
        200,
        738.7,
        250,
        722.7
      ]
    },
    {
      "fieldName": "text_178myso",
      "subtype": "Widget",
      "rect": [
        200,
        754.7,
        250,
        738.7
      ]
    },
    {
      "fieldName": "text_179kwdx",
      "subtype": "Widget",
      "rect": [
        200,
        770.7,
        250,
        754.7
      ]
    },
    {
      "fieldName": "text_99yyza",
      "subtype": "Widget",
      "rect": [
        110,
        141.7,
        144,
        117.7
      ]
    },
    {
      "fieldName": "text_98tish",
      "subtype": "Widget",
      "rect": [
        144,
        150.7,
        178,
        126.7
      ]
    },
    {
      "fieldName": "text_100jlna",
      "subtype": "Widget",
      "rect": [
        108,
        187.7,
        142,
        163.7
      ]
    },
    {
      "fieldName": "text_101tab",
      "subtype": "Widget",
      "rect": [
        142,
        196.7,
        176,
        172.7
      ]
    },
    {
      "fieldName": "text_102nnz",
      "subtype": "Widget",
      "rect": [
        110,
        235.7,
        144,
        211.7
      ]
    },
    {
      "fieldName": "text_103lwvm",
      "subtype": "Widget",
      "rect": [
        144,
        242.7,
        178,
        218.7
      ]
    },
    {
      "fieldName": "text_104eggo",
      "subtype": "Widget",
      "rect": [
        109,
        280.7,
        143,
        256.7
      ]
    },
    {
      "fieldName": "text_105calm",
      "subtype": "Widget",
      "rect": [
        143,
        287.7,
        177,
        263.7
      ]
    },
    {
      "fieldName": "text_106sqbd",
      "subtype": "Widget",
      "rect": [
        111,
        320.7,
        145,
        296.7
      ]
    },
    {
      "fieldName": "text_107iafr",
      "subtype": "Widget",
      "rect": [
        145,
        325.7,
        179,
        301.7
      ]
    },
    {
      "fieldName": "text_108qdhf",
      "subtype": "Widget",
      "rect": [
        112,
        361.7,
        146,
        337.7
      ]
    },
    {
      "fieldName": "text_109kvfc",
      "subtype": "Widget",
      "rect": [
        146,
        370.7,
        180,
        346.7
      ]
    },
    {
      "fieldName": "text_117nkys",
      "subtype": "Widget",
      "rect": [
        262,
        323.7,
        371,
        302.7
      ]
    },
    {
      "fieldName": "text_121klxc",
      "subtype": "Widget",
      "rect": [
        373,
        323.7,
        424,
        302.7
      ]
    },
    {
      "fieldName": "text_125prbv",
      "subtype": "Widget",
      "rect": [
        426,
        323.7,
        470,
        302.7
      ]
    },
    {
      "fieldName": "text_129horw",
      "subtype": "Widget",
      "rect": [
        471,
        323.7,
        543,
        302.7
      ]
    },
    {
      "fieldName": "text_118ifal",
      "subtype": "Widget",
      "rect": [
        262,
        344.7,
        371,
        323.7
      ]
    },
    {
      "fieldName": "text_122xmbo",
      "subtype": "Widget",
      "rect": [
        373,
        344.7,
        424,
        323.7
      ]
    },
    {
      "fieldName": "text_126cafh",
      "subtype": "Widget",
      "rect": [
        426,
        344.7,
        470,
        323.7
      ]
    },
    {
      "fieldName": "text_130eqr",
      "subtype": "Widget",
      "rect": [
        471,
        344.7,
        543,
        323.7
      ]
    },
    {
      "fieldName": "text_119buxb",
      "subtype": "Widget",
      "rect": [
        262,
        364.7,
        371,
        343.7
      ]
    },
    {
      "fieldName": "text_123sjqh",
      "subtype": "Widget",
      "rect": [
        373,
        364.7,
        424,
        343.7
      ]
    },
    {
      "fieldName": "text_127dytb",
      "subtype": "Widget",
      "rect": [
        426,
        364.7,
        470,
        343.7
      ]
    },
    {
      "fieldName": "text_131zekl",
      "subtype": "Widget",
      "rect": [
        471,
        364.7,
        543,
        343.7
      ]
    },
    {
      "fieldName": "text_120eujv",
      "subtype": "Widget",
      "rect": [
        262,
        385.7,
        371,
        364.7
      ]
    },
    {
      "fieldName": "text_124jzcs",
      "subtype": "Widget",
      "rect": [
        373,
        385.7,
        424,
        364.7
      ]
    },
    {
      "fieldName": "text_128bl",
      "subtype": "Widget",
      "rect": [
        426,
        385.7,
        470,
        364.7
      ]
    },
    {
      "fieldName": "text_132ueim",
      "subtype": "Widget",
      "rect": [
        471,
        385.7,
        543,
        364.7
      ]
    },
    {
      "fieldName": "text_115vupw",
      "subtype": "Widget",
      "rect": [
        69,
        438.7,
        238,
        422.7
      ]
    },
    {
      "fieldName": "text_114dkkn",
      "subtype": "Widget",
      "rect": [
        69,
        455.7,
        238,
        439.7
      ]
    },
    {
      "fieldName": "text_116qkhk",
      "subtype": "Widget",
      "rect": [
        69,
        472.7,
        238,
        456.7
      ]
    },
    {
      "fieldName": "text_117ecaj",
      "subtype": "Widget",
      "rect": [
        69,
        489.7,
        238,
        473.7
      ]
    },
    {
      "fieldName": "text_118kipy",
      "subtype": "Widget",
      "rect": [
        69,
        506.7,
        238,
        490.7
      ]
    },
    {
      "fieldName": "text_122kjxn",
      "subtype": "Widget",
      "rect": [
        81,
        523.7,
        238,
        507.7
      ]
    },
    {
      "fieldName": "text_123mmy",
      "subtype": "Widget",
      "rect": [
        81,
        540.7,
        238,
        524.7
      ]
    },
    {
      "fieldName": "text_124huty",
      "subtype": "Widget",
      "rect": [
        81,
        558.7,
        238,
        542.7
      ]
    },
    {
      "fieldName": "text_125jnhv",
      "subtype": "Widget",
      "rect": [
        81,
        575.7,
        238,
        559.7
      ]
    },
    {
      "fieldName": "text_126gahg",
      "subtype": "Widget",
      "rect": [
        81,
        591.7,
        238,
        575.7
      ]
    },
    {
      "fieldName": "text_127oef",
      "subtype": "Widget",
      "rect": [
        81,
        609.7,
        238,
        593.7
      ]
    },
    {
      "fieldName": "text_128sshl",
      "subtype": "Widget",
      "rect": [
        69,
        626.7,
        238,
        610.7
      ]
    },
    {
      "fieldName": "text_129letd",
      "subtype": "Widget",
      "rect": [
        69,
        644.7,
        238,
        628.7
      ]
    },
    {
      "fieldName": "text_131mqqx",
      "subtype": "Widget",
      "rect": [
        153,
        660.7,
        238,
        644.7
      ]
    },
    {
      "fieldName": "text_132ihrl",
      "subtype": "Widget",
      "rect": [
        153,
        677.7,
        238,
        661.7
      ]
    },
    {
      "fieldName": "text_133gxqf",
      "subtype": "Widget",
      "rect": [
        175,
        694.7,
        238,
        678.7
      ]
    },
    {
      "fieldName": "text_134rk",
      "subtype": "Widget",
      "rect": [
        175,
        712.7,
        238,
        696.7
      ]
    },
    {
      "fieldName": "text_136kogy",
      "subtype": "Widget",
      "rect": [
        270,
        438.7,
        522,
        422.7
      ]
    },
    {
      "fieldName": "text_137dqa",
      "subtype": "Widget",
      "rect": [
        270,
        455.7,
        522,
        439.7
      ]
    },
    {
      "fieldName": "text_138yriz",
      "subtype": "Widget",
      "rect": [
        270,
        472.7,
        522,
        456.7
      ]
    },
    {
      "fieldName": "text_139otkn",
      "subtype": "Widget",
      "rect": [
        270,
        489.7,
        522,
        473.7
      ]
    },
    {
      "fieldName": "text_140siop",
      "subtype": "Widget",
      "rect": [
        270,
        506.7,
        522,
        490.7
      ]
    },
    {
      "fieldName": "text_141ffcx",
      "subtype": "Widget",
      "rect": [
        270,
        523.7,
        522,
        507.7
      ]
    },
    {
      "fieldName": "text_142rcxg",
      "subtype": "Widget",
      "rect": [
        270,
        540.7,
        522,
        524.7
      ]
    },
    {
      "fieldName": "text_143waiw",
      "subtype": "Widget",
      "rect": [
        270,
        558.7,
        522,
        542.7
      ]
    },
    {
      "fieldName": "text_144lkmy",
      "subtype": "Widget",
      "rect": [
        270,
        575.7,
        522,
        559.7
      ]
    },
    {
      "fieldName": "text_145qbfx",
      "subtype": "Widget",
      "rect": [
        270,
        591.7,
        522,
        575.7
      ]
    },
    {
      "fieldName": "text_147odma",
      "subtype": "Widget",
      "rect": [
        270,
        609.7,
        503,
        593.7
      ]
    },
    {
      "fieldName": "text_148mrqa",
      "subtype": "Widget",
      "rect": [
        270,
        626.7,
        503,
        610.7
      ]
    },
    {
      "fieldName": "text_149vlta",
      "subtype": "Widget",
      "rect": [
        270,
        644.7,
        503,
        628.7
      ]
    },
    {
      "fieldName": "text_150wslf",
      "subtype": "Widget",
      "rect": [
        270,
        660.7,
        503,
        644.7
      ]
    },
    {
      "fieldName": "text_151akxb",
      "subtype": "Widget",
      "rect": [
        270,
        677.7,
        503,
        661.7
      ]
    },
    {
      "fieldName": "text_152lbbu",
      "subtype": "Widget",
      "rect": [
        270,
        694.7,
        503,
        678.7
      ]
    },
    {
      "fieldName": "text_153rwwi",
      "subtype": "Widget",
      "rect": [
        270,
        712.7,
        503,
        696.7
      ]
    },
    {
      "fieldName": "text_155xq",
      "subtype": "Widget",
      "rect": [
        270,
        729.7,
        467,
        713.7
      ]
    },
    {
      "fieldName": "text_156vih",
      "subtype": "Widget",
      "rect": [
        270,
        746.7,
        467,
        730.7
      ]
    },
    {
      "fieldName": "text_157buqg",
      "subtype": "Widget",
      "rect": [
        270,
        763.7,
        467,
        747.7
      ]
    }
  ],
  "p2": [
    {
      "fieldName": "text_179lmvq",
      "subtype": "Widget",
      "rect": [
        131,
        220.7,
        156,
        195.7
      ]
    },
    {
      "fieldName": "text_181xpau",
      "subtype": "Widget",
      "rect": [
        172,
        220.7,
        197,
        195.7
      ]
    },
    {
      "fieldName": "text_183kpkq",
      "subtype": "Widget",
      "rect": [
        214,
        220.7,
        239,
        195.7
      ]
    },
    {
      "fieldName": "text_185b",
      "subtype": "Widget",
      "rect": [
        255,
        220.7,
        280,
        195.7
      ]
    },
    {
      "fieldName": "text_187aajr",
      "subtype": "Widget",
      "rect": [
        297,
        220.7,
        322,
        195.7
      ]
    },
    {
      "fieldName": "text_189dpd",
      "subtype": "Widget",
      "rect": [
        338,
        220.7,
        363,
        195.7
      ]
    },
    {
      "fieldName": "text_191hsim",
      "subtype": "Widget",
      "rect": [
        380,
        220.7,
        405,
        195.7
      ]
    },
    {
      "fieldName": "text_193czro",
      "subtype": "Widget",
      "rect": [
        422,
        220.7,
        447,
        195.7
      ]
    },
    {
      "fieldName": "text_195pwgt",
      "subtype": "Widget",
      "rect": [
        463,
        220.7,
        488,
        195.7
      ]
    },
    {
      "fieldName": "text_180vdtt",
      "subtype": "Widget",
      "rect": [
        131,
        246.7,
        156,
        221.7
      ]
    },
    {
      "fieldName": "text_182ngte",
      "subtype": "Widget",
      "rect": [
        172,
        246.7,
        197,
        221.7
      ]
    },
    {
      "fieldName": "text_184fhel",
      "subtype": "Widget",
      "rect": [
        214,
        246.7,
        239,
        221.7
      ]
    },
    {
      "fieldName": "text_186cwxo",
      "subtype": "Widget",
      "rect": [
        255,
        246.7,
        280,
        221.7
      ]
    },
    {
      "fieldName": "text_188trrc",
      "subtype": "Widget",
      "rect": [
        297,
        246.7,
        322,
        221.7
      ]
    },
    {
      "fieldName": "text_190xkge",
      "subtype": "Widget",
      "rect": [
        338,
        246.7,
        363,
        221.7
      ]
    },
    {
      "fieldName": "text_192qjiz",
      "subtype": "Widget",
      "rect": [
        380,
        246.7,
        405,
        221.7
      ]
    },
    {
      "fieldName": "text_194wfms",
      "subtype": "Widget",
      "rect": [
        422,
        246.7,
        447,
        221.7
      ]
    },
    {
      "fieldName": "text_196xob",
      "subtype": "Widget",
      "rect": [
        463,
        246.7,
        488,
        221.7
      ]
    },
    {
      "fieldName": "text_163qoxz",
      "subtype": "Widget",
      "rect": [
        81,
        317.7,
        500,
        288.7
      ]
    },
    {
      "fieldName": "text_162izai",
      "subtype": "Widget",
      "rect": [
        81,
        348.7,
        500,
        319.7
      ]
    },
    {
      "fieldName": "text_164mxjb",
      "subtype": "Widget",
      "rect": [
        64,
        379.7,
        483,
        350.7
      ]
    },
    {
      "fieldName": "text_165cjcc",
      "subtype": "Widget",
      "rect": [
        81,
        410.7,
        500,
        381.7
      ]
    },
    {
      "fieldName": "text_166ih",
      "subtype": "Widget",
      "rect": [
        64,
        441.7,
        483,
        412.7
      ]
    },
    {
      "fieldName": "text_167jsyd",
      "subtype": "Widget",
      "rect": [
        64,
        473.7,
        483,
        444.7
      ]
    },
    {
      "fieldName": "text_168rmek",
      "subtype": "Widget",
      "rect": [
        74,
        504.7,
        493,
        475.7
      ]
    },
    {
      "fieldName": "text_169qxhs",
      "subtype": "Widget",
      "rect": [
        74,
        535.7,
        493,
        506.7
      ]
    },
    {
      "fieldName": "text_172qrsk",
      "subtype": "Widget",
      "rect": [
        64,
        566.7,
        497,
        537.7
      ]
    },
    {
      "fieldName": "text_173mpej",
      "subtype": "Widget",
      "rect": [
        64,
        596.7,
        497,
        567.7
      ]
    },
    {
      "fieldName": "text_174wziv",
      "subtype": "Widget",
      "rect": [
        64,
        627.7,
        497,
        598.7
      ]
    },
    {
      "fieldName": "text_175ftpu",
      "subtype": "Widget",
      "rect": [
        64,
        659.7,
        483,
        630.7
      ]
    },
    {
      "fieldName": "text_198ijei",
      "subtype": "Widget",
      "rect": [
        94,
        690.7,
        418,
        661.7
      ]
    }
  ]
};
const mockPage=annotations=>({getViewport:()=>({...ORIGINAL_SIZE,convertToViewportRectangle:r=>r}),getAnnotations:async()=>annotations});
const count=(n,prefix,isWeapon=false)=>Array.from({length:n},(_,i)=>({id:prefix+i,name:prefix+" "+i,quantity:1,isWeapon,equipped:i%2===0,circle:1,detail:"1d6",attackDisplay:"+2"}));
async function mockArt(){return {pages:[{...await inspectOriginalPage(mockPage(fixtures.p1),0),url:"blob:page1"},{...await inspectOriginalPage(mockPage(fixtures.p2),1),url:"blob:page2"}]}};

test("both pages match the original required widgets",async()=>{
 const art=await mockArt();
 assert.equal(REQUIRED_WIDGETS[0].length,80);assert.equal(REQUIRED_WIDGETS[1].length,31);
 assert.ok(REQUIRED_WIDGETS[0].every(n=>art.pages[0].widgets[n]));
 assert.ok(REQUIRED_WIDGETS[1].every(n=>art.pages[1].widgets[n]));
});
test("unmatched PDF is rejected",async()=>{await assert.rejects(()=>inspectOriginalPage(mockPage(fixtures.p1.slice(2)),0));});
test("page mapping paginates independently and binds slot data",async()=>{
 const art=await mockArt();
 const ctx={inventory:[...count(9,"Weapon",true),...count(39,"Item")],features:count(46,"Feature"),spells:count(29,"Spell"),attributes:Object.keys(ATTR).map(key=>({key,value:12,mod:"0"})),protections:Object.keys(SAVES).map(key=>({key,value:13,mod:"0"})),s:{spellUses:{circle1:{max:3,value:2}}}};
 const offsets={weapons:2,inventory:2,features:100,spells:1};
 const page=buildPaperContext(ctx,art,offsets,{});
 assert.equal(page.weaponRows.length,1);assert.equal(page.equipmentRows.length,14);assert.equal(page.featureRows.length,6);assert.equal(offsets.features,2);assert.equal(page.spellRows.length,LIST_LIMITS.spells);
 assert.equal(page.spellUses[0].max,3);assert.equal(page.spellUses[0].value,2);assert.equal(page.spellUses[8].max,0);
 assert.equal(page.attributes.length,6);assert.equal(page.protections.length,3);
 assert.equal(page.firstStyle,"aspect-ratio:595.276/793.701;");
});
