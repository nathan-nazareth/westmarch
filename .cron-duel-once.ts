import { ROSTER } from "./src/content/roster.js";
import { SPECIES, slugify } from "./src/domain/species.js";
import { resolveFight, rawScore, ageEffect } from "./src/domain/combat.js";
import { readFileSync, existsSync } from "node:fs";

const fighters: any[] = [];
for (const r of ROSTER as any[]) {
  const name = r[0] as string;
  const species = r[2] as string;
  const slug = slugify(name);
  if (slug === "tom-bombadil") continue;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const ov = r[11] as [number, string] | undefined;
  fighters.push({
    slug, name, species, faction: r[3],
    strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8],
    age: r[9], maxAge: ov?.[0] ?? def.maxAge, vigor: (ov?.[1] ?? def.vigor) as any,
  });
}
console.log("roster size:", fighters.length);

const seed = Date.now();
let s = seed % 2147483647;
const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
const i = Math.floor(rnd() * fighters.length);
let j = Math.floor(rnd() * fighters.length);
while (j === i) j = Math.floor(rnd() * fighters.length);
const a = fighters[i];
const b = fighters[j];

const show = (f: any) => {
  const raw = rawScore(f);
  const eff = ageEffect(f.age, f.maxAge, f.vigor);
  console.log(f.name + " [" + f.slug + "] species=" + f.species + " faction=" + f.faction + " age=" + f.age + "/" + f.maxAge + " vigor=" + f.vigor);
  console.log("  STR=" + f.strength + " MENT=" + f.mental + " WPN=" + f.weapon + " AGI=" + f.agility + " EXP=" + f.experience);
  console.log("  raw=" + raw.toFixed(2) + " ageEffect=" + eff.toFixed(4) + " power=" + (raw * eff).toFixed(1));
};
console.log("seed:", seed);
show(a);
show(b);

const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const r3 = resolveFight(a, b);
console.log("verdict:", r1.winner.name, r1.winner.power, "beats", r1.loser.name, r1.loser.power);
console.log("same verdict in both orders:", r1.winner.slug === r2.winner.slug);
console.log("deterministic on repeat:", JSON.stringify(r1) === JSON.stringify(r3));
console.log("engine canon note:", JSON.stringify(r1.canon));
console.log("why:", r1.why);

const rowA = (ROSTER as any[]).find((r: any[]) => slugify(r[0]) === a.slug);
const rowB = (ROSTER as any[]).find((r: any[]) => slugify(r[0]) === b.slug);
console.log("rowA:", JSON.stringify(rowA));
console.log("rowB:", JSON.stringify(rowB));

for (const p of ["src/content/book-outcomes.ts", "src/content/canon-duels.ts"]) {
  console.log(p + ":", existsSync(p) ? "EXISTS" : "missing");
}
const expPath = "data/expected-duels.json";
if (existsSync(expPath)) {
  const lines = readFileSync(expPath, "utf8").split("\n");
  const hits = lines.filter((l) => l.includes(a.slug) || l.includes(b.slug) || l.includes(a.name) || l.includes(b.name));
  console.log("expected-duels hits:", hits.length, "of", lines.length, "lines");
  for (const h of hits.slice(0, 25)) console.log("  " + h.trim().slice(0, 400));
}