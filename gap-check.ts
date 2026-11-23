import { CANON_DUELS } from "./src/content/canon-duels";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes";

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));

const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

console.log("=== Canon-duel keys NOT in book-outcomes ===");
for (const k of canonKeys) {
  if (!outcomeSet.has(k)) console.log(`  ${k}`);
}

console.log("\n=== Book-outcome keys NOT in canon-duels ===");
for (const k of outcomeKeys) {
  if (!canonSet.has(k)) console.log(`  ${k}`);
}

console.log("\n=== Total canon-duels:", canonKeys.length);
console.log("=== Total book-outcomes:", outcomeKeys.length);
