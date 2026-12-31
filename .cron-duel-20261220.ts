// scratch: one random arena duel for cron validation (not part of the build)
import { ROSTER } from "./src/content/roster.ts";
import { SPECIES, slugify } from "./src/domain/species.ts";
import { rawScore, ageEffect, scoreFighter, powerScore, resolveFight } from "./src/domain/combat.ts";
import { readFileSync, existsSync } from "node:fs";

const seed = Number(process.argv[2] ?? Date.now() % 1000000000);
let s = seed >>> 0;
const rnd = () => {
  s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
  return s / 4294967296;
};

const rows = ROSTER as any[];

function toFighter(r: any): any {
  if (Array.isArray(r)) {
    const name = String(r[0]);
    const species = r[2];
    const sp = SPECIES[species] ?? { maxAge: 10, vigor: "M" };
    const tail = r[11];
    const maxAge = Array.isArray(tail) ? tail[0] : sp.maxAge;
    const vigor = Array.isArray(tail) ? tail[1] : sp.vigor;
    return {
      slug: slugify(name), name, aliases: r[1], species, faction: r[3],
      strength: Number(r[4]), mental: Number(r[5]), weapon: Number(r[6]),
      agility: Number(r[7]), experience: Number(r[8]), age: Number(r[9]),
      maxAge: Number(maxAge), vigor,
    };
  }
  const sp = SPECIES[r.species] ?? { maxAge: 10, vigor: "M" };
  return { ...r, slug: r.slug ?? slugify(String(r.name)), maxAge: r.maxAge ?? sp.maxAge, vigor: r.vigor ?? sp.vigor };
}

const ia = Math.floor(rnd() * rows.length);
let ib = Math.floor(rnd() * rows.length);
while (ib === ia) ib = Math.floor(rnd() * rows.length);

const A = toFighter(rows[ia]);
const B = toFighter(rows[ib]);

const info = (f: any) => ({
  name: f.name, slug: f.slug, species: f.species, faction: f.faction,
  stats: { STR: f.strength, MENT: f.mental, WEAPON: f.weapon, AGI: f.agility, EXP: f.experience },
  age: f.age, maxAge: f.maxAge, vigor: f.vigor,
  raw: +rawScore(f).toFixed(4),
  ageEffect: +ageEffect(f.age, f.maxAge, f.vigor).toFixed(4),
  power: +powerScore(f).toFixed(1),
  scored: scoreFighter(f),
});

console.log("seed", seed, "roster", rows.length);
console.log("ROW_A", JSON.stringify(rows[ia]));
console.log("ROW_B", JSON.stringify(rows[ib]));
console.log("A", JSON.stringify(info(A)));
console.log("B", JSON.stringify(info(B)));

const r1 = resolveFight(A, B);
const r2 = resolveFight(B, A);
const r3 = resolveFight({ ...A }, { ...B });
console.log("R1", JSON.stringify(r1));
console.log("R2", JSON.stringify(r2));
console.log("same_winner_both_orders", r1.winner.slug === r2.winner.slug);
console.log("deterministic_repeat", r3.winner.slug === r1.winner.slug && r3.winner.power === r1.winner.power);
console.log("canon", JSON.stringify(r1.canon));

for (const p of ["data/expected-duels.json", "src/content/book-outcomes.ts", "src/content/canon-duels.ts"]) {
  if (!existsSync(p)) { console.log("MISSING", p); continue; }
  const t = readFileSync(p, "utf8");
  const lines = t.split(/\r?\n/);
  const hits = lines.filter((l) => l.includes(A.name) || l.includes(B.name) || l.includes(A.slug) || l.includes(B.slug));
  console.log("FILE", p, "lines", lines.length, "hits", hits.length);
  for (const h of hits.slice(0, 15)) console.log("  >", h.trim().slice(0, 400));
}