// Arena stats for Largo Baggins.
// Set from The Lord of the Rings (family tree of the Bagginses, Appendix) by reading the text — brief: scripts/tmp-statsctx/010-largo-baggins.md
// Largo appears only as a name in the Baggins genealogy (1220–1312 SR): a son of Mungo, never in a deed.
// Numbers follow the book's "respectable and unremarkable" Bagginses: a hobbit of the Shire, no adventures, below Bilbo's raw score.
import type { Row } from "../types.js";

export const row: Row = [
  "Largo Baggins",  // name — exactly as the brief has it
  "Largo",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  40,               // strength
  50,               // mental
  32,               // weapon
  40,               // agility
  20,               // experience
  92,               // age — the books leave him at death, 1312 SR, aged 92
  "Bilbo's great-uncle of the Baggins line.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],       // vigour is "I", "T" or "M"
];
