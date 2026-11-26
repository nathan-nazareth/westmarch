// ─── Canon Audit ────────────────────────────────────────────────────────────
//
// Checks that every book-attested outcome (book-outcomes.ts) is respected by
// the arena's deterministic fight resolution. The audit has three checks:
//   1. Every pairing in book-outcomes references two real roster slugs.
//   2. If the arena scores the other side stronger, the entry MUST be marked
//      kind: "override" AND a canon-duels.ts note must exist for that pairing.
//      A silent contradiction is forbidden.
//   3. Every override actually is a contradiction — if the chronicle has since
//      been retuned so the book's winner is now the stronger, the override
//      flag becomes stale and must be removed.
//
// Run with `bun run canon-audit` or `bun run verify` (which runs it).
import { Database } from "bun:sqlite";
import { join } from "node:path";
import { BOOK_OUTCOMES, bookOutcome } from "../src/content/book-outcomes.ts";
import { BASE_CANON_DUELS, canonNote } from "../src/content/canon-duels.ts";
import { ROSTER } from "../src/content/roster.ts";
import { powerScore } from "../src/domain/combat.js";
import type { Stats } from "../src/domain/combat.js";
import { slugify } from "../src/domain/species.js";

const DB = join("db", "duels.db");
const db = new Database(DB, { readonly: true });

/**
 * A roster row is a tuple:
 *   [name, aliases, species, faction, STR, MENT, WEAPON, AGI, EXP, age, blurb, [maxAge, vigor]?]
 * The arena scores a fighter from the five stats plus the age effect, so the
 * tuple is unpacked into the Stats shape the combat model expects.
 */
type RosterRow = typeof ROSTER[number];

function toStats(row: RosterRow): Stats {
  const [, , , , str, ment, weapon, agi, exp, age, , vigorTuple] = row;
  const [maxAge, vigor] = vigorTuple ?? [900, "Tough"];
  return {
    strength: str,
    mental: ment,
    weapon,
    agility: agi,
    experience: exp,
    age,
    maxAge,
    vigor: vigor as Stats["vigor"],
  };
}

// The roster slug is the slugified fighter name — the same rule the seed
// uses when it writes the characters table.
const bySlug = new Map<string, Stats>(
  ROSTER.map((r) => [slugify(r[0]), toStats(r)] as const),
);

let errors = 0;

function fail(msg: string) {
  console.error("✗ " + msg);
  errors++;
}

function ok(msg: string) {
  console.log("✓ " + msg);
}

console.log("── Canon Audit ──\n");

// 1. Every pairing resolves to two real roster slugs
for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
  const [a, b] = key.split("|");
  if (!bySlug.has(a)) fail(`book-outcomes: ${key} — ${a} not in roster`);
  if (!bySlug.has(b)) fail(`book-outcomes: ${key} — ${b} not in roster`);
}
ok("book-outcomes: all pairings reference roster slugs");

// 2. No silent contradictions: if arena disagrees with book, MUST be override + canon note
for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
  const [a, b] = key.split("|");
  const fa = bySlug.get(a)!;
  const fb = bySlug.get(b)!;
  const pa = powerScore(fa);
  const pb = powerScore(fb);
  const arenaWinner = pa > pb ? a : pb > pa ? b : "tie";
  const bookWinner = outcome.winner;

  if (arenaWinner !== bookWinner && arenaWinner !== "tie") {
    if (outcome.kind !== "override") {
      fail(`book-outcomes: ${key} — arena scores ${arenaWinner} stronger, but book says ${bookWinner} won; must be kind=override`);
    }
    if (!canonNote(a, b)) {
      fail(`book-outcomes: ${key} — override without a canon-duels.ts note`);
    }
  }
}
ok("book-outcomes: no arena verdict contradicts the books without a canon-duel note");

// 3. No stale overrides: if chronicle now scores book's winner stronger, kind=override is stale
for (const [key, outcome] of Object.entries(BOOK_OUTCOMES)) {
  if (outcome.kind !== "override") continue;
  const [a, b] = key.split("|");
  const fa = bySlug.get(a)!;
  const fb = bySlug.get(b)!;
  const pa = powerScore(fa);
  const pb = powerScore(fb);
  const arenaWinner = pa > pb ? a : pb > pa ? b : "tie";
  const bookWinner = outcome.winner;

  if (arenaWinner === bookWinner) {
    fail(`book-outcomes: ${key} — marked override, but the chronicle now scores ${bookWinner} the stronger`);
  }
}
ok("book-outcomes: every contradiction is marked kind=override");

console.log(`\n${errors ? "FAIL: " + errors + " errors" : "All canon checks pass"}`);
process.exit(errors ? 1 : 0);