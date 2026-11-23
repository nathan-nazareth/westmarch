import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.ts";

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));

const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

// Find book-outcome keys with no canon-duel
console.log("=== Book outcomes with NO canon-duel note ===");
for (const k of outcomeKeys) {
  if (!canonSet.has(k)) {
    console.log(`  ${k}`);
  }
}
