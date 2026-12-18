// Arena stats for Vardamir.
// Set from The Silmarillion ("Akallabêth", Of the Men of Westernesse) by reading the text — brief: scripts/tmp-statsctx/122-vardamir.md
// Vardamir is not named in the books in the corpus; the app's brief gives him as eldest son of Elros, a loremaster who never took the throne. The text says the kings and lords of Elros's line "increased in stature both of mind and body" and that "the loremasters among them learned also the High Eldarin tongue", so the mind is set high and the arms modest; Elros lived 500 years, so the royal band's T 500 vigour is kept.
import type { Row } from "../types.js";

export const row: Row = [
  "Vardamir",  // name - exactly as the brief has it
  "Vardamir Nólimon",  // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",  // species - exactly as the brief has it
  "Númenor",  // faction - exactly as the brief has it
  60,  // strength
  88,  // mental
  52,  // weapon
  60,  // agility
  50,  // experience
  240,  // age
  "Son of Elros; a loremaster who never took the throne.",  // blurb
  [500, "T"],  // vigour is "I", "T" or "M"
];
