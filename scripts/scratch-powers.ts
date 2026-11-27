import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify, type Vigor } from "../src/domain/species.js";
import { powerScore } from "../src/domain/combat.js";
const rows = [];
for (const [name, , species, , s0, m0, w0, a0, e0, age, , ov] of ROSTER) {
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const p = powerScore({ strength: s0, mental: m0, weapon: w0, agility: a0, experience: e0, age, maxAge: ov?.[0] ?? def.maxAge, vigor: (ov?.[1] ?? def.vigor) as Vigor });
  rows.push([p, slugify(name), species, name]);
}
rows.sort((a,b)=>b[0]-a[0]);
for (const [p,slug,species,name] of rows) console.log(`${p.toFixed(1).padStart(5)} ${species.padEnd(13)} ${name}`);
