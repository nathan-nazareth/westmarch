import { ROSTER } from "./src/content/roster.ts";
import { resolveFight, rawScore, ageEffect, powerScore, UNWEIGHABLE } from "./src/domain/combat.ts";
import { readFileSync } from "node:fs";

const seed = Date.now();
let s = seed % 2147483647;
const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
const slugFn = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const full = (row) => row.length >= 12 && Array.isArray(row[11]) && typeof row[11][0] === "number" && typeof row[11][1] === "string";
const pool = ROSTER.filter(full);

console.log("SEED " + seed);
console.log("ROSTER_SIZE " + ROSTER.length + " FULL_CURVE_ROWS " + pool.length);
console.log("SLUG_SELFTEST " + slugFn(ROSTER.find((r) => String(r[0]).toLowerCase().includes("bombadil"))[0]) + " vs " + UNWEIGHABLE);

const VIG = { I: "Immortal", T: "Tough", M: "Mortal" };
function toFighter(row) {
  const o = {};
  o.name = row[0]; o.slug = slugFn(row[0]); o.aliases = row[1]; o.species = row[2]; o.faction = row[3];
  o.strength = row[4]; o.mental = row[5]; o.weapon = row[6]; o.agility = row[7]; o.experience = row[8];
  o.age = row[9]; o.blurb = row[10]; o.maxAge = row[11][0]; o.vigor = row[11][1];
  return o;
}
function nums(row) {
  const f = toFighter(row);
  return { raw: rawScore(f), eff: ageEffect(f.age, f.maxAge, f.vigor), power: powerScore(f), curve: (VIG[f.vigor] || f.vigor) + "-" + f.age + "/" + f.maxAge };
}

const i = Math.floor(rnd() * pool.length);
let j = Math.floor(rnd() * pool.length);
while (j === i) { j = Math.floor(rnd() * pool.length); }
const rowA = pool[i]; const rowB = pool[j];

const r1 = resolveFight(toFighter(rowA), toFighter(rowB));
const r2 = resolveFight(toFighter(rowB), toFighter(rowA));
const r3 = resolveFight(toFighter(rowA), toFighter(rowB));
const bothOrders = r1.winner.slug === r2.winner.slug;
const det = r3.winner.slug === r1.winner.slug && r3.why === r1.why;

console.log("PICK " + i + " " + j);
console.log("FIGHTER_A " + JSON.stringify(toFighter(rowA)));
console.log("FIGHTER_B " + JSON.stringify(toFighter(rowB)));
console.log("NUMS_A " + JSON.stringify(nums(rowA)));
console.log("NUMS_B " + JSON.stringify(nums(rowB)));
console.log("VERDICT winner=" + r1.winner.slug + " loser=" + r1.loser.slug + " bothOrders=" + bothOrders + " deterministic=" + det);
console.log("WHY " + r1.why);
console.log("CANON " + JSON.stringify(r1.canon));
const exp = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
console.log("EXPECTED_COUNT " + exp.length);
console.log("EXPECTED_MARKED " + exp.filter((e) => e.length > 3).length);
const hit = exp.find((e) => (e[0] === rowA[0] && e[1] === rowB[0]) || (e[0] === rowB[0] && e[1] === rowA[0]));
console.log("EXPECTED_HIT " + (hit ? JSON.stringify(hit) : "none"));
