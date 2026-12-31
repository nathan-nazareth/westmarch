import { ROSTER } from "C:/Users/Admin/development/westmarch/src/content/roster.ts";
import { SPECIES, slugify } from "C:/Users/Admin/development/westmarch/src/domain/species.ts";
import { rawScore, ageEffect, powerScore, resolveFight, UNWEIGHABLE } from "C:/Users/Admin/development/westmarch/src/domain/combat.ts";

function toFighter(r: any) {
  const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as const };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as "I"|"T"|"M";
  return { slug: slugify(name), name, species, faction, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor } as any;
}

const usable = ROSTER.map((r: any, i: number) => i).filter(i => slugify((ROSTER[i] as any)[0]) !== UNWEIGHABLE);
const pick = new Set<number>();
while (pick.size < 2) pick.add(usable[Math.floor(Math.random() * usable.length)]);
const [i, j] = [...pick];
const A = toFighter(ROSTER[i]), B = toFighter(ROSTER[j]);
const ra = rawScore(A), rb = rawScore(B);
const ea = ageEffect(A.age, A.maxAge, A.vigor), eb = ageEffect(B.age, B.maxAge, B.vigor);
const pa = powerScore(A), pb = powerScore(B);
const res = resolveFight(A, B);
console.log(JSON.stringify({
  A: { name: A.name, slug: A.slug, species: A.species, stats: [A.strength, A.mental, A.weapon, A.agility, A.experience], age: A.age, maxAge: A.maxAge, vigor: A.vigor, raw: +ra.toFixed(2), ageEffect: +ea.toFixed(4), power: pa },
  B: { name: B.name, slug: B.slug, species: B.species, stats: [B.strength, B.mental, B.weapon, B.agility, B.experience], age: B.age, maxAge: B.maxAge, vigor: B.vigor, raw: +rb.toFixed(2), ageEffect: +eb.toFixed(4), power: pb },
  verdict: { winner: res.winner.name, loser: res.loser.name, why: res.why }
}, null, 1));
