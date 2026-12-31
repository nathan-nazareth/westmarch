// scratch: one random arena duel for the cron validation routine (untracked)
import { ROSTER } from "./src/content/roster.js";
import { rawScore, ageEffect, powerScore, resolveFight, UNWEIGHABLE } from "./src/domain/combat.js";
import { slugify } from "./src/domain/species.js";
import { readFileSync } from "node:fs";

const seed = Date.now();
let s = seed % 2147483647;
const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;

const rows = ROSTER.filter((r) => slugify(String(r[0])) !== UNWEIGHABLE);
const i = Math.floor(rnd() * rows.length);
let j = Math.floor(rnd() * rows.length);
while (j === i) j = Math.floor(rnd() * rows.length);

const mk = (r: any[]) => {
  const [name, aliases, species, faction, strength, mental, weapon, agility, experience, age, blurb, tail] = r;
  const [maxAge, vigor] = tail ?? [age, "M"];
  return { slug: slugify(String(name)), name, aliases, species, faction, strength, mental, weapon, agility, experience, age, maxAge, vigor, blurb } as any;
};

const A = mk(rows[i] as any[]);
const B = mk(rows[j] as any[]);

for (const f of [A, B]) {
  const raw = rawScore(f);
  const ae = ageEffect(f.age, f.maxAge, f.vigor);
  const pw = powerScore(f);
  console.log(
    `${f.name} [${f.slug}] species=${f.species} faction=${f.faction} STR=${f.strength} MENT=${f.mental} WPN=${f.weapon} AGI=${f.agility} EXP=${f.experience} age=${f.age}/${f.maxAge} ${f.vigor} raw=${raw.toFixed(2)} ageEffect=${ae.toFixed(4)} power=${pw}`,
  );
}

const ab = resolveFight(A, B);
const ba = resolveFight(B, A);
console.log("A vs B winner:", ab.winner.name, ab.winner.power, "| canon:", JSON.stringify(ab.canon));
console.log("B vs A winner:", ba.winner.name, ba.winner.power, "| same verdict:", ab.winner.slug === ba.winner.slug);
console.log("why:", ab.why);

const expected = JSON.parse(readFileSync("data/expected-duels.json", "utf8")) as any[];
const pair = expected.filter(
  ([a, b]) => (a === A.name || b === A.name) && (a === B.name || b === B.name),
);
console.log("expected-duels pair entries:", JSON.stringify(pair));
console.log("blurbA:", A.blurb);
console.log("blurbB:", B.blurb);
console.log("seed", seed, "idx", i, j, "rosterSize", rows.length);
