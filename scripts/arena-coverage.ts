// ─── Arena coverage ──────────────────────────────────────────────────────────
// A duel tape is only as good as the verdicts it contains. The audit checks
// every verdict on a tape; this tool checks the tape itself: does it actually
// exercise the pairings the books settle?
//
// A pairing the books settle is one of the strongest claims the project makes.
// If the arena never runs that pairing, the oracle never gets to judge it, and
// a silent contradiction of the books could sit unnoticed in the engine.
//
// Usage:
//   bun scripts/arena-coverage.ts data/arena-duels-run.jsonl [more.jsonl ...]
//
// Exit code is non-zero when a book-attested pairing is missing from the
// tape (so a run that never tested the books' own duels cannot pass silently).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BOOK_OUTCOMES, BOOK_OUTCOME_KEYS, bookOutcome, BOOK_OUTCOME_LOOKUP as LOOKUP } from "../src/content/book-outcomes.js";
import { CANON_DUELS, canonNote } from "../src/content/canon-duels.js";
import { LORE_CHECKS } from "../src/content/lore-checks.js";

const ROOT = join(import.meta.dir, "..");
const tapes = process.argv.slice(2);

if (!tapes.length) {
  console.error("usage: bun scripts/arena-coverage.ts <tape.jsonl> [more.jsonl ...]");
  process.exit(2);
}

// ── Read the tapes ──────────────────────────────────────────────────────────
const seen = new Set<string>();
let duels = 0;
let malformed = 0;
for (const t of tapes) {
  const raw = readFileSync(join(ROOT, t), "utf8");
  for (const line of raw.split("\n")) {
    const s = line.trim();
    if (!s) continue;
    try {
      const j = JSON.parse(s);
      if (!j?.a || !j?.b) { malformed++; continue; }
      seen.add([j.a, j.b].sort().join("|"));
      duels++;
    } catch { malformed++; }
  }
}

console.log(`Tapes: ${tapes.length}   duels: ${duels}   malformed: ${malformed}`);
console.log(`  distinct pairings exercised: ${seen.size}`);

// ── The books' own duels ────────────────────────────────────────────────────
// Every pairing the books settle must have been run, and each must have a
// book outcome reachable from either side (an unreachable key is a book
// outcome the audit silently never checks).
let missing = 0;
let unreachable = 0;
for (const key of BOOK_OUTCOME_KEYS) {
  const [a, b] = key.split("|");
  if (!bookOutcome(a, b) || !bookOutcome(b, a)) {
    console.log(`  ✗ UNREACHABLE book outcome: ${key} — the oracle can never judge this pairing`);
    unreachable++;
    continue;
  }
  if (!seen.has(key)) {
    const o = BOOK_OUTCOME_LOOKUP.get(key);
    console.log(`  ✗ NOT EXERCISED: ${key} -> ${o!.winner} (${o!.src}) : ${o!.how.slice(0, 90)}`);
    missing++;
  }
}
console.log(`  book-outcome pairings: ${BOOK_OUTCOME_KEYS.length}   exercised: ${BOOK_OUTCOME_KEYS.length - missing - unreachable}   missing: ${missing}   unreachable: ${unreachable}`);

// ── The canon-duel notes ────────────────────────────────────────────────────
// A note the arena cannot find cannot explain a disagreement with the books.
let unreachableNotes = 0;
let unexercisedNotes = 0;
for (const key of Object.keys(CANON_DUELS)) {
  const [a, b] = key.split("|");
  if (!canonNote(a, b) || !canonNote(b, a)) {
    console.log(`  ✗ UNREACHABLE canon-duel note: ${key}`);
    unreachableNotes++;
    continue;
  }
  if (!seen.has([a, b].sort().join("|"))) unexercisedNotes++;
}
console.log(`  canon-duel notes: ${Object.keys(CANON_DUELS).length}   reachable: ${Object.keys(CANON_DUELS).length - unreachableNotes}   unexercised: ${unexercisedNotes}`);
console.log(`  lore checks: ${LORE_CHECKS.length}`);

// A tape that never ran the books' duels is a weak tape: it cannot show that
// the oracle agrees with Tolkien. Warn, but do not fail on it alone — a short
// tape is not a broken one.
if (missing) {
  console.log("\nThe tape never ran every book-attested pairing; the books' own duels are unproven by it.");
}
process.exit(missing || unreachable || unreachableNotes ? 1 : 0);
