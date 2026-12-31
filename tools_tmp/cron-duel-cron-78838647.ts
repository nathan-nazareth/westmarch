import { ROSTER } from "../src/content/roster.js";
import { SPECIES } from "../src/domain/species.js";
import { resolveFight } from "../src/domain/combat.js";
import { readFileSync } from "fs";

function toFighter(idx: number): any {
  const row: any = ROSTER[idx];
  const sp = SPECIES[row[2]];
  return {
    slug: row[0].toLowerCase().replace(/\s+/g, "-"), name: row[0], species: row[2],
    strength: row[4], mental: row[5], weapon: row[6], agility: row[7], experience: row[8],
    age: row[9], maxAge: row[12]?.[0] ?? sp?.maxAge ?? 100, vigor: row[12]?.[1] ?? sp?.vigor ?? "M",
  };
}
const n = ROSTER.length;
let i = Math.floor(Math.random() * n);
let j = Math.floor(Math.random() * n);
while (j === i) j = Math.floor(Math.random() * n);
const a = toFighter(i); const b = toFighter(j);
console.log("PAIR:", a.name, "vs", b.name);
const r1: any = resolveFight(a, b);
const r2: any = resolveFight(b, a);
console.log("order1 winner:", r1.winner.name, "power", r1.winner.power, "canonNote:", JSON.stringify(r1.canon));
console.log("order2 winner:", r2.winner.name, "power", r2.winner.power, "canonNote:", JSON.stringify(r2.canon));
console.log("both orders same verdict:", r1.winnerIsFirst === !r2.winnerIsFirst);
console.log("why:", r1.why);
try {
  const expected: string[][] = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
  const found = expected.find((p) => p.length >= 3 && ((p[0] === a.name && p[1] === b.name) || (p[0] === b.name && p[1] === a.name)));
  console.log("EXPECTED:", found ? found.join(" ") : "not in expected-duels - no book constraint");
} catch (e) {
  console.log("expected-duels lookup failed:", (e as Error).message);
}
