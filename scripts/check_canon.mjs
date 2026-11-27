import { CANON_DUELS, canonNote } from "../src/content/canon-duels.ts";
const keys = Object.keys(CANON_DUELS);
console.log("CANON_DUELS keys:", keys.length);
for (const k of keys) {
  const [a,b] = k.split("|");
  if (!canonNote(a,b) || !canonNote(b,a)) {
    console.log("UNREACHABLE:", k);
  }
}
