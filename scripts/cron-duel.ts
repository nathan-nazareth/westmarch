// ─── Cron duel driver (every 15 minutes) ──────────────────────────────────────
// Selects two random duellable fighters and runs a single deterministic combat
// resolution via src/domain/combat. Appends the result to data/cron-duels.jsonl.
//
// Usage:
//   bun scripts/cron-duel.ts
//
// Each line of the tape is one duel:
//   { at, a, b, winner, winnerPower, loserPower, why }
import { appendFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { ROSTER } from "../src/content/roster.js";
import { slugify } from "../src/domain/species.js";
import { resolveFight } from "../src/domain/combat.js";
import type { Stats } from "../src/domain/combat.js";
import { SPECIES } from "../src/domain/species.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TAPE = join(ROOT, "data", "cron-duels.jsonl");

mkdirSync(join(ROOT, "data"), { recursive: true });

// Build fighters with full stats including slug and name for resolveFight.
interface Fighter extends Stats {
  slug: string;
  name: string;
}

const fighters: Fighter[] = [];
for (const r of ROSTER) {
  const [name, , species] = r;
  const slug = slugify(name);
  const def = SPECIES[species] ?? { maxAge: 100, vigor: "M" as const };
  const ov = r[11] as [number, string] | undefined;
  const maxAge = ov?.[0] ?? def.maxAge;
  const vigor = (ov?.[1] ?? def.vigor) as import("../src/domain/species.js").Vigor;
  fighters.push({
    slug,
    name,
    strength: r[4] as number,
    mental: r[5] as number,
    weapon: r[6] as number,
    agility: r[7] as number,
    experience: r[8] as number,
    age: r[9] as number,
    maxAge,
    vigor,
  });
}

if (fighters.length < 2) {
  console.error("not enough fighters in roster");
  process.exit(1);
}

// Pick two distinct random fighters.
let a: Fighter;
let b: Fighter;
do {
  a = fighters[Math.floor(Math.random() * fighters.length)];
  b = fighters[Math.floor(Math.random() * fighters.length)];
} while (a === b);

const result = resolveFight(a, b);

appendFileSync(TAPE, JSON.stringify({
  at: new Date().toISOString(),
  a: a.slug,
  b: b.slug,
  winner: result.winner.name,
  winnerSlug: result.winner.slug,
  winnerPower: result.winner.power,
  loserPower: result.loser.power,
  why: result.why,
}) + "\n");

console.log(`${result.winner.name} beats ${result.loser.name}: ${result.why}`);
console.log(`-> ${TAPE}`);
