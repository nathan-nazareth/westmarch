// Cron duel validation: one random pairing, engine verdict vs canon notes.
import { ROSTER } from "../src/content/roster.ts";
import { SPECIES, slugify } from "../src/domain/species.ts";
import { resolveFight, rawScore, ageEffect, powerScore } from "../src/domain/combat.ts";
import type { Vigor } from "../src/domain/species.ts";

function normalize(r: any) {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as Vigor };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as Vigor;
  return { slug: slugify(name), name, species, strength: s, mental: m, weapon: w, agility: a, experience: e, age, maxAge, vigor };
}

const i = Math.floor(Math.random() * ROSTER.length);
let j = Math.floor(Math.random() * ROSTER.length);
while (j === i) j = Math.floor(Math.random() * ROSTER.length);
const A = normalize(ROSTER[i]);
const B = normalize(ROSTER[j]);
console.log("PAIR", JSON.stringify({ a: A.slug, b: B.slug, an: A.name, bn: B.name }));
console.log("RAW", rawScore(A), rawScore(B));
console.log("AGE_EFFECT", ageEffect(A.age, A.maxAge, A.vigor), ageEffect(B.age, B.maxAge, B.vigor));
console.log("POWER", powerScore({ ...A }), powerScore({ ...B }));
const res = resolveFight({ ...A }, { ...B });
console.log("WINNER", res.winner.name, res.winner.power, "| LOSER", res.loser.name, res.loser.power);
console.log("CANON_NOTE", JSON.stringify(res.canon));
console.log("DONE");
