// Scratch: one random arena duel + canon verification. Not part of the app.
import { ROSTER } from "./src/content/roster.ts";
import { SPECIES } from "./src/domain/species.ts";
import { resolveFight, rawScore, ageEffect, powerScore, UNWEIGHABLE } from "./src/domain/combat.ts";
import { readFileSync } from "node:fs";

type Row = any[];

function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function toFighter(r: any) {
  if (!Array.isArray(r)) {
    const sp = SPECIES[r.species] ?? { maxAge: 100, vigor: "M" };
    return {
      slug: slugify(r.name),
      name: r.name,
      aliases: r.aliases ?? "",
      species: r.species,
      faction: r.faction,
      strength: r.strength ?? r.str,
      mental: r.mental ?? r.ment,
      weapon: r.weapon,
      agility: r.agility ?? r.agi,
      experience: r.experience ?? r.exp,
      age: r.age,
      maxAge: r.maxAge ?? (Array.isArray(r.mv) ? r.mv[0] : sp.maxAge),
      vigor: r.vigor ?? (Array.isArray(r.mv) ? r.mv[1] : sp.vigor),
      blurb: r.blurb ?? "",
    };
  }
  const [name, aliases, species, faction, str, ment, weapon, agi, exp, age, blurb, mv] = r;
  const sp = SPECIES[species] ?? { maxAge: 100, vigor: "M" };
  return {
    slug: slugify(name),
    name,
    aliases,
    species,
    faction,
    strength: str,
    mental: ment,
    weapon,
    agility: agi,
    experience: exp,
    age,
    maxAge: mv ? mv[0] : sp.maxAge,
    vigor: (mv ? mv[1] : sp.vigor) as any,
    blurb,
  };
}

const fighters = ROSTER.map(toFighter);
const seed = Date.now();
let x = seed % 2147483647;
const rnd = () => ((x = (x * 48271) % 2147483647) / 2147483647);

const i = Math.floor(rnd() * fighters.length);
let j = Math.floor(rnd() * fighters.length);
while (j === i) j = Math.floor(rnd() * fighters.length);

const a = { ...fighters[i] };
const b = { ...fighters[j] };

const r1 = resolveFight(a, b);
const r2 = resolveFight(b, a);
const pa = powerScore(a as any);
const pb = powerScore(b as any);

const norm = (s: string) => slugify(s);
const expected: [string, string, string][] = JSON.parse(
  readFileSync("data/expected-duels.json", "utf8"),
);
const hits = expected.filter(
  ([p, q]) =>
    (norm(p) === a.slug && norm(q) === b.slug) || (norm(p) === b.slug && norm(q) === a.slug),
);

console.log(
  JSON.stringify(
    {
      seed,
      rosterSize: fighters.length,
      a: {
        name: a.name,
        slug: a.slug,
        species: a.species,
        faction: a.faction,
        stats: [a.strength, a.mental, a.weapon, a.agility, a.experience],
        age: a.age,
        maxAge: a.maxAge,
        vigor: a.vigor,
        raw: +rawScore(a as any).toFixed(2),
        ageEffect: +ageEffect(a.age, a.maxAge, a.vigor as any).toFixed(4),
        power: pa,
        unweighable: a.slug === UNWEIGHABLE,
      },
      b: {
        name: b.name,
        slug: b.slug,
        species: b.species,
        faction: b.faction,
        stats: [b.strength, b.mental, b.weapon, b.agility, b.experience],
        age: b.age,
        maxAge: b.maxAge,
        vigor: b.vigor,
        raw: +rawScore(b as any).toFixed(2),
        ageEffect: +ageEffect(b.age, b.maxAge, b.vigor as any).toFixed(4),
        power: pb,
        unweighable: b.slug === UNWEIGHABLE,
      },
      winner: r1.winner.name,
      loser: r1.loser.name,
      winnerIsFirst: r1.winnerIsFirst,
      reverseWinner: r2.winner.name,
      consistent: r1.winner.slug === r2.winner.slug,
      why: r1.why,
      canon: r1.canon,
      expectedEntries: hits,
      expectedEntryCount: expected.length,
    },
    null,
    2,
  ),
);
