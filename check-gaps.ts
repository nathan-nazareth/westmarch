import { BASE_CANON_DUELS } from "./src/content/canon-duels.js";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.js";
import { LORE_CHECKS } from "./src/content/lore-checks.js";
import { ROSTER } from "./src/content/roster.js";

const notedKeys = new Set(Object.keys(BASE_CANON_DUELS).map(k => k.split("|").sort().join("|")));
const boKeys = new Set(Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|")));

// Find all pairings in lore checks that don't have a canon-duel note or book outcome
console.log("=== Lore checks without canon-duel note or book outcome ===");
for (const [a, b, kind] of LORE_CHECKS) {
  const key = [a, b].sort().join("|");
  if (!notedKeys.has(key) && !boKeys.has(key)) {
    console.log(`[${kind}] ${key}`);
  }
}

// Find book outcomes without canon-duel notes  
console.log("\n=== Book outcomes without canon-duel note ===");
for (const key of boKeys) {
  if (!notedKeys.has(key)) {
    console.log(`  ${key}`);
  }
}
