// Arena duel validator — cron 2026-12-29 09:48 (one random duel, engine-verified)
import { ROSTER } from "./src/content/roster.js";
import { SPECIES, slugify } from "./src/domain/species.js";
import { rawScore, ageEffect, powerScore, resolveFight } from "./src/domain/combat.js";
import { readFileSync } from "node:fs";

const mk = (r: any) => {
  const [name, aliases, species, faction, s, m, w, a, e, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  return {
    slug: slugify(String(name)),
    name: String(name),
    species,
    strength: s, mental: m, weapon: w, agility: a, experience: e,
    age, maxAge: ov?.[0] ?? def.maxAge, vigor: ov?.[1] ?? def.vigor,
  };
};

const vig = (v: string) => (v === "M" ? "Mortal" : v === "T" ? "Tough" : "Immortal");

let fa: any, fb: any;
do {
  const i = Math.floor(Math.random() * ROSTER.length);
  let j = Math.floor(Math.random() * ROSTER.length);
  while (j === i) j = Math.floor(Math.random() * ROSTER.length);
  fa = mk(ROSTER[i]);
  fb = mk(ROSTER[j]);
} while (fa.slug === "tom-bombadil" || fb.slug === "tom-bombadil");

const rawA = rawScore(fa);
const effA = ageEffect(fa.age, fa.maxAge, fa.vigor);
const pA = powerScore(fa);
const rawB = rawScore(fb);
const effB = ageEffect(fb.age, fb.maxAge, fb.vigor);
const pB = powerScore(fb);

const r1 = resolveFight(fa, fb);
const r2 = resolveFight(fb, fa);
const bothOrdersAgree = r1.winner.slug === r2.winner.slug;

const expected = JSON.parse(readFileSync("data/expected-duels.json", "utf8")) as [string, string, string][];
const hit = expected.find(
  ([n1, n2]: [string, string, string]) =>
    (n1 === fa.name && n2 === fb.name) || (n1 === fb.name && n2 === fa.name),
);

console.log("=== Arena duel — cron 2026-12-29 09:48 ===");
console.log(
  `A: ${fa.name} [${fa.slug}] (${fa.species}) raw=${rawA.toFixed(4)} ageEffect=${effA.toFixed(4)} (${vig(fa.vigor)} ${fa.age}/${fa.maxAge}) power=${pA}`,
);
console.log(
  `B: ${fb.name} [${fb.slug}] (${fb.species}) raw=${rawB.toFixed(4)} ageEffect=${effB.toFixed(4)} (${vig(fb.vigor)} ${fb.age}/${fb.maxAge}) power=${pB}`,
);
console.log(`Verdict: ${r1.winner.name} wins (power ${r1.winner.power}) over ${r1.loser.name} (power ${r1.loser.power})`);
console.log(`Why: ${r1.why}`);
console.log(`Both orders agree: ${bothOrdersAgree}`);
console.log(
  `Engine canon note: ${r1.canon ? `${r1.canon.note} (src ${r1.canon.src})` : "null"}`,
);
if (hit) {
  const agrees = r1.winner.name === hit[2];
  console.log(
    `expected-duels.json entry [${hit[0]} | ${hit[1]}] expected winner: ${hit[2]} -> engine ${agrees ? "AGREES" : "CONTRADICTS"}`,
  );
} else {
  console.log("expected-duels.json: no entry or override marking for this pairing");
}
