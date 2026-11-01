// ─── Repower helper ──────────────────────────────────────────────────────────
// Suggest stat values that hit a target power for a fighter.
// Usage: bun scripts/repower.ts <slug> <targetPower>
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.js";
import { powerScore, ageEffect, rawScore } from "../src/domain/combat.js";

const [slugArg, targetArg] = process.argv.slice(2);
if (!slugArg || !targetArg) {
  console.error("usage: bun scripts/repower.ts <slug> <targetPower>");
  process.exit(1);
}
const target = Number(targetArg);

const row = ROSTER.find((r) => slugify(r[0]) === slugArg);
if (!row) { console.error(`no roster entry for ${slugArg}`); process.exit(1); }

const [name, , species, , s0, m0, w0, a0, e0, age, , ov] = row;
const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
const maxAge = ov?.[0] ?? def.maxAge;
const vigor = (ov?.[1] ?? def.vigor) as Vigor;
const effect = ageEffect(age, maxAge, vigor);
const oldPower = powerScore({ strength: s0, mental: m0, weapon: w0, agility: a0, experience: e0, age, maxAge, vigor });

const scale = target / (oldPower / effect) / effect; // scale raw score up/down
const clamp = (x: number) => Math.max(1, Math.min(100, Math.round(x)));
const s = clamp(s0 * scale), m = clamp(m0 * scale), w = clamp(w0 * scale),
      a = clamp(a0 * scale), e = clamp(e0 * scale);

const newPower = powerScore({ strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor });
console.log(`${name}: ⚡${oldPower} → ⚡${newPower} (target ${target}, effect ${effect.toFixed(3)})`);
console.log(`  old: STR ${s0} MENT ${m0} WEAPON ${w0} AGI ${a0} EXP ${e0}`);
console.log(`  new: STR ${s} MENT ${m} WEAPON ${w} AGI ${a} EXP ${e}`);
