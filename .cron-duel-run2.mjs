import { ROSTER } from "./src/content/roster.ts";
import { SPECIES } from "./src/domain/species.ts";
import { resolveFight } from "./src/domain/combat.ts";
import { readFileSync } from "fs";

function rowToFighter(r) {
  const [name, aliases, species, faction, str, ment, weap, agi, exp, age, blurb, ov] = r;
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = ov?.[1] ?? def.vigor;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { slug, name, strength: str, mental: ment, weapon: weap, agility: agi, experience: exp, age, maxAge, vigor };
}

const fighters = ROSTER.map(rowToFighter);
const i = Math.floor(Math.random() * fighters.length);
let j = Math.floor(Math.random() * fighters.length);
while (j === i) j = Math.floor(Math.random() * fighters.length);
const a = fighters[i];
const b = fighters[j];

const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const consistent = r1.winner.slug === r2.winner.slug;

const expected = JSON.parse(readFileSync("./data/expected-duels.json", "utf8"));
const norm = (s) => (typeof s === "string" ? s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "") : "");
const hit =
  expected.find((e) => norm(e?.[0]) === norm(a.name) && norm(e?.[1]) === norm(b.name)) ||
  expected.find((e) => norm(e?.[0]) === norm(b.name) && norm(e?.[1]) === norm(a.name)) ||
  null;
const expectedWinner = hit ? hit[2] : null;
const contradiction = expectedWinner !== null && norm(expectedWinner) !== norm(r1.winner.name) && norm(expectedWinner) !== norm(r1.winner.slug);

const pA = r1.winner.slug === a.slug ? r1.winner.power : r1.loser.power;
const pB = r1.winner.slug === b.slug ? r1.winner.power : r1.loser.power;

console.log(JSON.stringify({
  a: { slug: a.slug, name: a.name, raw: a.strength + a.mental + a.agility + a.experience, age: a.age, maxAge: a.maxAge, vigor: a.vigor },
  b: { slug: b.slug, name: b.name, raw: b.strength + b.mental + b.agility + b.experience, age: b.age, maxAge: b.maxAge, vigor: b.vigor },
  pA: +pA.toFixed(1),
  pB: +pB.toFixed(1),
  winner: r1.winner.name,
  loser: r1.loser.name,
  consistent,
  expectedWinner,
  contradiction,
  canon: r1.canon,
  why: r1.why,
}, null, 1));
