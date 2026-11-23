import { PLACES } from "./src/content/guide/world.js";
import { GUIDE } from "./src/content/guide/characters.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { CANON_DUELS } from "./src/content/canon-duels.js";

const targets = process.argv.slice(2);
console.log("=== PLACES ===");
for (const p of PLACES) {
  if (targets.includes(p[0])) console.log(JSON.stringify(p));
}
console.log("=== CHARACTERS ===");
for (const [slug, row] of Object.entries(GUIDE)) {
  if (targets.includes(slug)) console.log(slug, JSON.stringify(row));
}
console.log("=== DICTIONARY ===");
for (const d of DICTIONARY) {
  if (targets.includes(d[0])) console.log(JSON.stringify(d));
}
console.log("=== CANON DUELS ===");
for (const [k,v] of Object.entries(CANON_DUELS)) {
  if (targets.includes(k)) console.log(k, JSON.stringify(v));
}
