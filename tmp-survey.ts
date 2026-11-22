import { GUIDE } from "./src/content/guide/characters.js";
import { PLACES } from "./src/content/guide/world.js";
import { DICTIONARY } from "./src/content/guide/dictionary.js";
import { CANON_DUELS } from "./src/content/canon-duels.js";

const tally: Record<string, number> = {};
const bump = (t: string) => { const k = t || "(empty)"; tally[k] = (tally[k] ?? 0) + 1; };
console.log("=== CHARACTERS ===");
for (const [slug, row] of Object.entries(GUIDE)) bump(row[0]);
console.log("=== PLACES ===");
for (const p of PLACES) bump(p[3]);
console.log("=== DICTIONARY ===");
for (const d of DICTIONARY) bump(d[3]);
console.log("=== CANON DUELS ===");
for (const [k,v] of Object.entries(CANON_DUELS)) bump(v.src);
console.log(tally);
