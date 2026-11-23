import { Database } from "bun:sqlite";
import { join } from "node:path";
const db = new Database(join("db","duels.db"), { readonly: true });
db.exec("PRAGMA busy_timeout = 30000;");
import { CANON_DUELS } from "./src/content/canon-duels.ts";
import { BOOK_OUTCOMES } from "./src/content/book-outcomes.ts";

const canonKeys = Object.keys(CANON_DUELS).map(k => k.split("|").sort().join("|"));
const outcomeKeys = Object.keys(BOOK_OUTCOMES).map(k => k.split("|").sort().join("|"));
const canonSet = new Set(canonKeys);
const outcomeSet = new Set(outcomeKeys);

// Candidate fights from the corpus
const candidates = [
  ["saeros", "turin"],
  ["telchar", "thingol"],
  ["beleg", "turin"],
  ["bof"]

];

// These already in canon-duels but not book-outcomes
for (const [a,b] of candidates) {
  const key = [a,b].sort().join("|");
  console.log(`${key}: canon=${canonSet.has(key)}, outcome=${outcomeSet.has(key)}`);
}
