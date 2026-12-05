import test from "node:test";
import assert from "node:assert/strict";
import {magicBonus,effectiveArmor,WEAPON_PRESETS,ARMOR_PRESETS,presetUpdate} from "../scripts/item-catalog.mjs";
test("only active magic enhances equipment",()=>{assert.equal(magicBonus({magical:false,magicBonus:2}),0);assert.equal(magicBonus({magical:true,magicBonus:2}),2);assert.equal(effectiveArmor({ac:14,magical:true,magicBonus:1}),15);assert.equal(effectiveArmor({ac:2,shield:true,magical:true,magicBonus:2}),4)});
test("reference presets only change base physical fields",()=>{const w=presetUpdate(WEAPON_PRESETS.longbow);assert.equal(w["system.damage"],"1d6");assert.equal(w["system.weight"],50);assert.equal(w["system.weaponHands"],"two");assert.ok(!("system.magicBonus" in w));const a=presetUpdate(ARMOR_PRESETS.largeshield);assert.equal(a["system.shield"],true);assert.equal(a["system.ac"],2)});
