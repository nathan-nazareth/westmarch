// One-off cron validation: one random duel through the deterministic engine,
// checked against the canonical book outcomes. Writes nothing.
import { ROSTER } from "../src/content/roster.js";
import { slugify, SPECIES } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect } from "../src/domain/combat.js";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");

const fighters = ROSTER.map((r: any) => {
  const def = (SPECIES as any)[r[2]] ?? { maxAge: 100, vigor: "M" };
  return {
    slug: slugify(r[0]),
    name: r[0],
    species: r[2],
    strength: r[4],
    mental: r[5],
    weapon: r[6],
    agility: r[7],
    experience: r[8],
    age: r[9],
    maxAge: r[11]?.[0] ?? def.maxAge,
    vigor: r[11]?.[1] ?? def.vigor,
  };
});

const expectedPath = join(ROOT, "data", "expected-duels.json");
const expected = JSON.parse(readFileSync(expectedPath, "utf8")) as [string, string, string][];
const fightMap = new Map<string, string>();
for (const [x, y, w] of expected) {
  fightMap.set([slugify(x), slugify(y)].sort().join("|"), slugify(w));
}

const pick = () => fighters[Math.floor(Math.random() * fighters.length)];
let a: any, b: any;
do {
  a = pick();
  b = pick();
} while (a.slug === b.slug);

const res = resolveFight(a, b);
const reverse = resolveFight(b, a);
const key = [a.slug, b.slug].sort().join("|");
const exp = fightMap.get(key) ?? null;

const power = (f: any) => +(rawScore(f) * ageEffect(f.age, f.maxAge, f.vigor)).toFixed(2);

console.log(
  JSON.stringify(
    {
      duel: `${a.name} vs ${b.name}`,
      a: { slug: a.slug, raw: rawScore(a), effect: +ageEffect(a.age, a.maxAge, a.vigor).toFixed(3), power: power(a) },
      b: { slug: b.slug, raw: rawScore(b), effect: +ageEffect(b.age, b.maxAge, b.vigor).toFixed(3), power: power(b) },
      winner: res.winner.name,
      winnerSlug: res.winner.slug,
      why: res.why,
      symmetric: reverse.winner.slug === res.winner.slug,
      expectedWinnerSlug: exp,
      matchesCanon: exp ? res.winner.slug === exp : null,
      legacyFiles: {
        "src/content/book-outcomes.ts": existsSync(join(ROOT, "src", "content", "book-outcomes.ts")),
        "src/content/canon-duels.ts": existsSync(join(ROOT, "src", "content", "canon-duels.ts")),
      },
      expectedEntries: expected.length,
    },
    null,
    2,
  ),
);
