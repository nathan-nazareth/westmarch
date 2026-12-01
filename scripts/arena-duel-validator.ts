// ─── Arena Duel Validator (15-min cron runner) ─────────────────────────────
// Picks two random fighters, runs the deterministic combat engine, and validates
// against data/expected-duels.json (canonical book outcomes).
//
// Since src/content/book-outcomes.ts and canon-duels.ts were retired
// (commit 246de09b), canonical duels are looked up in data/expected-duels.json.
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { ROSTER } from "../src/content/roster.js";
import { slugify } from "../src/domain/species.js";
import { resolveFight, rawScore, ageEffect } from "../src/domain/combat.js";
import { appendFileSync, readFileSync, existsSync } from "node:fs";

const db = new Database(join(import.meta.dir, "..", "db", "duels.db"));
db.exec("PRAGMA busy_timeout = 30000;");

const fighters = ROSTER.map(r => ({
  slug: slugify(r[0]),
  name: r[0],
  strength: r[4], mental: r[5], weapon: r[6], agility: r[7], experience: r[8],
  age: r[9], maxAge: ((r as any)[11]?.[0]) ?? 100, vigor: ((r as any)[11]?.[1]) ?? "I",
}));

const expected = JSON.parse(
  readFileSync(join(import.meta.dir, "..", "data", "expected-duels.json"), "utf8"),
) as [string, string, string][];
const fightMap = new Map<string, string>();
for (const [x, y, w] of expected) {
  const k = [slugify(x), slugify(y)].sort().join("|");
  fightMap.set(k, w.toLowerCase());
}

function pick() {
  return fighters[Math.floor(Math.random() * fighters.length)];
}
let a: typeof fighters[0], b: typeof fighters[0];
do { a = pick(); b = pick(); } while (a.slug === b.slug);

const result = resolveFight(a, b);
const aRaw = rawScore(a); const bRaw = rawScore(b);
const aEff = ageEffect(a.age, a.maxAge, a.vigor);
const bEff = ageEffect(b.age, b.maxAge, b.vigor);

const outcomesExists = require("node:fs").existsSync(join(import.meta.dir, "..", "src", "content", "book-outcomes.ts"));
const canonExists = require("node:fs").existsSync(join(import.meta.dir, "..", "src", "content", "canon-duels.ts"));

const pairKey = [a.slug, b.slug].sort().join("|");
const expectedWinner = fightMap.get(pairKey);

const record = {
  timestamp: new Date().toISOString(),
  fighter_a: { name: a.name, slug: a.slug, raw: aRaw, effect: aEff, power: Math.round(aRaw * aEff * 10) / 10 },
  fighter_b: { name: b.name, slug: b.slug, raw: bRaw, effect: bEff, power: Math.round(bRaw * bEff * 10) / 10 },
  winner: result.winner.name,
  winnerSlug: result.winner.slug,
  why: result.why,
  hasExpected: !!expectedWinner,
  expectedWinner: expectedWinner || null,
  matchesCanon: expectedWinner ? result.winner.slug === expectedWinner : null,
  outcomesFileExists: outcomesExists,
  canonDuelsFileExists: canonExists,
};

appendFileSync(join(import.meta.dir, "..", "data", "test-duel.jsonl"), JSON.stringify(record) + "\n");

console.log(`Duel: ${a.name} vs ${b.name}`);
console.log(`Winner: ${result.winner.name} (${result.winner.power} power)`);
if (expectedWinner) {
  console.log(`Expected (books): ${expectedWinner}`);
  console.log(`Match: ${record.matchesCanon ? "✓" : "✗ MISMATCH"}`);
}
