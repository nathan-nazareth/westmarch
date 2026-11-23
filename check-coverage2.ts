import { readFileSync } from "node:fs";
import { join } from "node:path";
import { BOOK_OUTCOMES, BOOK_OUTCOME_KEYS, bookOutcome, BOOK_OUTCOME_LOOKUP as LOOKUP } from "./src/content/book-outcomes.ts";
import { CANON_DUELS, canonNote } from "./src/content/canon-duels.ts";
import { LORE_CHECKS } from "./src/content/lore-checks.ts";

const ROOT = import.meta.dir;
const tapes = ["data/arena-duels-run.jsonl"];

// Read the tapes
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

// The books own duels
let missing = 0;
let unreachable = 0;
for (const key of BOOK_OUTCOME_KEYS) {
  const [a, b] = key.split("|");
  if (!bookOutcome(a, b) || !bookOutcome(b, a)) {
    console.log(`  UNREACHABLE book outcome: ${key} — the oracle can never judge this pairing`);
    unreachable++;
    continue;
  }
  if (!seen.has(key)) {
    const o = LOOKUP.get(key);
    console.log(`  NOT EXERCISED: ${key} -> ${o!.winner} (${o!.src}) : ${o!.how.slice(0, 90)}`);
    missing++;
  }
}
console.log(`  book-outcome pairings: ${BOOK_OUTCOME_KEYS.length}   exercised: ${BOOK_OUTCOME_KEYS.length - missing - unreachable}   missing: ${missing}   unreachable: ${unreachable}`);

// The canon-duel notes
let unreachableNotes = 0;
let unexercisedNotes = 0;
for (const key of Object.keys(CANON_DUELS)) {
  const [a, b] = key.split("|");
  if (!canonNote(a, b) || !canonNote(b, a)) {
    console.log(`  UNREACHABLE canon-duel note: ${key}`);
    unreachableNotes++;
    continue;
  }
  if (!seen.has([a, b].sort().join("|"))) unexercisedNotes++;
}
console.log(`  canon-duel notes: ${Object.keys(CANON_DUELS).length}   reachable: ${Object.keys(CANON_DUELS).length - unreachableNotes}   unexercised: ${unexercisedNotes}`);
console.log(`  lore checks: ${LORE_CHECKS.length}`);

if (missing) {
  console.log("\nThe tape never ran every book-attested pairing; the books' own duels are unproven by it.");
}
process.exit(missing || unreachable || unreachableNotes ? 1 : 0);