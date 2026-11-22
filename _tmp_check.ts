import { ROSTER } from "./src/content/roster.js";
import { SPECIES, slugify } from "./src/domain/species.js";
import { rawScore, ageEffect, powerScore, resolveFight } from "./src/domain/combat.js";

const f = ROSTER.map((r) => {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as any };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as any;
  return { slug: slugify(name), name, species, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor };
});

const get = (slug: string) => f.find(x => x.slug === slug)!;

const a = get("morgoth-diminished");
const b = get("ungoliant-hungry");
console.log("A:", JSON.stringify(a));
console.log("B:", JSON.stringify(b));
console.log("rawA:", rawScore(a), "rawB:", rawScore(b));
console.log("ageA:", ageEffect(a.age, a.maxAge, a.vigor), "ageB:", ageEffect(b.age, b.maxAge, b.vigor));
console.log("effA:", rawScore(a)*ageEffect(a.age, a.maxAge, a.vigor), "effB:", rawScore(b)*ageEffect(b.age, b.maxAge, b.vigor));
console.log("powerA:", powerScore(a), "powerB:", powerScore(b));
const r = resolveFight(a, b);
console.log("winner:", r.winner.slug, r.winner.power, "loser:", r.loser.slug, r.loser.power);
console.log("why:", r.why);