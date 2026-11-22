import { ROSTER } from "./src/content/roster.js";
import { SPECIES, slugify } from "./src/domain/species.js";
import { powerScore, resolveFight, rawScore, ageEffect } from "./src/domain/combat.js";

const map = new Map();
for (const r of ROSTER) {
  const [name, , species, , s, m, w, a, e, age, , ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor);
  map.set(slugify(name), { slug: slugify(name), name, species, strength:s, mental:m, weapon:w, agility:a, experience:e, age, maxAge, vigor });
}
const f = (slug) => { const x = map.get(slug); return { ...x, power: powerScore({strength:x.strength,mental:x.mental,weapon:x.weapon,agility:x.agility,experience:x.experience,age:x.age,maxAge:x.maxAge,vigor:x.vigor}) }; };
for (const [a,b] of [["morgoth-diminished","ungoliant-hungry"],["gandalf","durins-bane"],["gandalf-the-grey","durins-bane"],["eowyn","witch-king-of-angmar"],["gandalf","witch-king-of-angmar"],["tulkas","melkor-prime"],["huan","sauron"],["azaghal","glaurung"],["turin","glaurung"],["bard-the-bowman","smaug"],["feanor","gothmog"],["fingon","gothmog"],["ecthelion","gothmog"]]) {
  const A = f(a), B = f(b);
  const r = resolveFight({...A},{...B});
  console.log(`${a} ${A.power} vs ${b} ${B.power} => winner ${r.winner.slug} (${r.winner.power}) | raw ${rawScore(A).toFixed(2)}/${rawScore(B).toFixed(2)} eff ${ageEffect(A.age,A.maxAge,A.vigor).toFixed(3)}/${ageEffect(B.age,B.maxAge,B.vigor).toFixed(3)}`);
}
console.log("roster size", map.size);
