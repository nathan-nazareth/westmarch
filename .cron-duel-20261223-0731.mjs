// One-off arena duel validation runner for the 2026-12-23 07:31 cron shift.
// Picks two random roster fighters, scores them with the deterministic engine
// (rawScore -> ageEffect -> power), resolves the duel in both orders, and
// checks the verdict against the engine's canon notes and the maintainers'
// expected-duels list. Scratch file - never committed.
import { ROSTER } from "./src/content/roster.ts";
import { resolveFight, rawScore, ageEffect } from "./src/domain/combat.ts";
import { SPECIES, normalize, slugify } from "./src/domain/species.ts";
import { readFileSync } from "node:fs";

function toFighter(row) {
  const [name, , species, , strength, mental, weapon, agility, experience, age, , extra] = row;
  let maxAge, vigor;
  if (Array.isArray(extra)) {
    maxAge = extra[0];
    vigor = extra[1];
  } else {
    const s = SPECIES[normalize(species)] || {};
    maxAge = s.maxAge;
    vigor = s.vigor;
  }
  return { slug: slugify(name), name, species, strength, mental, weapon, agility, experience, age, maxAge, vigor };
}

let s = Date.now() >>> 0;
function rnd() {
  s = (s + 0x6d2b79f5) >>> 0;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const pool = ROSTER.map(toFighter).filter(
  (f) => f.slug && f.slug !== "tom-bombadil" && Number.isFinite(f.maxAge) && (f.vigor === "I" || f.vigor === "T" || f.vigor === "M"),
);
const i = Math.floor(rnd() * pool.length);
let j = Math.floor(rnd() * pool.length);
if (j === i) j = (j + 1 + Math.floor(rnd() * (pool.length - 1))) % pool.length;
const a = pool[i];
const b = pool[j];

const rawA = rawScore(a);
const rawB = rawScore(b);
const effA = ageEffect(a.age, a.maxAge, a.vigor);
const effB = ageEffect(b.age, b.maxAge, b.vigor);
const powA = Math.round(rawA * effA * 10) / 10;
const powB = Math.round(rawB * effB * 10) / 10;

const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const sameWinnerBothOrders = r1.winner.slug === r2.winner.slug;

const strip = (n) =>
  String(n)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\(.*?\)/g, "")
    .trim();
const expected = JSON.parse(readFileSync("data/expected-duels.json", "utf8"));
const entry = expected.find(
  (e) =>
    (strip(e[0]) === strip(a.name) && strip(e[1]) === strip(b.name)) ||
    (strip(e[0]) === strip(b.name) && strip(e[1]) === strip(a.name)),
);

console.log(
  JSON.stringify(
    {
      seed: Date.now(),
      pair: [a.name, b.name],
      a: { raw: rawA, age: a.age, maxAge: a.maxAge, vigor: a.vigor, effect: effA, power: powA },
      b: { raw: rawB, age: b.age, maxAge: b.maxAge, vigor: b.vigor, effect: effB, power: powB },
      winner: r1.winner.name,
      winnerPower: r1.winner.power,
      loser: r1.loser.name,
      loserPower: r1.loser.power,
      why: r1.why,
      canon: r1.canon,
      sameWinnerBothOrders,
      expectedEntry: entry || null,
      engineAgreesWithExpected: entry ? strip(entry[2]) === strip(r1.winner.name) : null,
    },
    null,
    1,
  ),
);
