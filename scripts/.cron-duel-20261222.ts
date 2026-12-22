import { readFileSync } from "node:fs";
import { ROSTER } from "../src/content/roster.js";
import { SPECIES, slugify } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect, powerOf, WEIGHTS } from "../src/domain/combat.js";

const fighters = ROSTER.map((r: any) => {
  const [name, , species] = r;
  const def: any = (SPECIES as any)[species] ?? { maxAge: 100, vigor: "M" };
  const ov = r[11] as [number, string] | undefined;
  return {
    slug: slugify(name), name, species,
    strength: r[4] as number, mental: r[5] as number, weapon: r[6] as number,
    agility: r[7] as number, experience: r[8] as number, age: r[9] as number,
    maxAge: ov?.[0] ?? def.maxAge, vigor: (ov?.[1] ?? def.vigor) as any,
  };
});
const pool = fighters.filter((f) => f.slug !== "tom-bombadil");
let a: any, b: any;
do { a = pool[Math.floor(Math.random() * pool.length)]; b = pool[Math.floor(Math.random() * pool.length)]; } while (a === b);

const raw = (f: any) => {
  try { const v = (rawScore as any)(f); if (typeof v === "number" && !Number.isNaN(v)) return { v, engine: true }; } catch {}
  return { v: WEIGHTS.weapon * f.weapon + WEIGHTS.strength * f.strength + WEIGHTS.experience * f.experience + WEIGHTS.mental * f.mental + WEIGHTS.agility * f.agility, engine: false };
};
const show = (f: any) => {
  const r = raw(f); const ae = ageEffect(f.age, f.maxAge, f.vigor);
  return `${f.name} [${f.slug}] species=${f.species} stats=${f.strength}/${f.mental}/${f.weapon}/${f.agility}/${f.experience} raw=${r.v.toFixed(2)}(engine=${r.engine}) age=${f.age}/${f.maxAge} vigor=${f.vigor} ageEffect=${ae.toFixed(4)} rawXae=${(r.v * ae).toFixed(1)} powerOf=${powerOf(f as any)}`;
};
console.log("A:", show(a));
console.log("B:", show(b));
const ab: any = resolveFight(a as any, b as any);
const ba: any = resolveFight(b as any, a as any);
console.log("AB winner:", ab.winner.name, ab.winner.power, "| canon:", JSON.stringify(ab.canon), "| why:", ab.why);
console.log("BA winner:", ba.winner.name, ba.winner.power, "| canon:", JSON.stringify(ba.canon));
console.log("orders agree:", ab.winner.slug === ba.winner.slug);
const exp = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const hits = exp.filter((e: any[]) => { const s = e.map((x) => slugify(String(x))); return (s[0] === a.slug && s[1] === b.slug) || (s[0] === b.slug && s[1] === a.slug); });
console.log("expected-duels entries:", JSON.stringify(hits));
console.log("SEED", Date.now());
