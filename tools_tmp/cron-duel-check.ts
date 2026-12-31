import { ROSTER } from "../src/content/roster.js";
import { SPECIES } from "../src/domain/species.js";
import { resolveFight } from "../src/domain/combat.js";
import { readFileSync } from "fs";

function toFighter(idx: number): any {
  const row: any = ROSTER[idx];
  const sp = SPECIES[row[2]];
  return {
    name: row[0], species: row[2],
    strength: row[4], mental: row[5], weapon: row[6], agility: row[7], experience: row[8],
    age: row[9], maxAge: sp?.maxAge ?? 100, vigor: (sp?.vigor ?? "M"),
  };
}
const n = ROSTER.length;
let i = Math.floor(Math.random() * n);
let j = Math.floor(Math.random() * n);
while (j === i) j = Math.floor(Math.random() * n);
const a = toFighter(i); const b = toFighter(j);
const r: any = resolveFight(a, b);
console.log(JSON.stringify(r, null, 1).slice(0, 1500));
const expected: string[][] = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const found = expected.find((p) => p.length >= 3 && ((p[0] === a.name && p[1] === b.name) || (p[0] === b.name && p[1] === a.name)));
if (found) { console.log("EXPECTED:", found.join(" ")) } else { console.log("Not in expected-duels — no book constraint") }
