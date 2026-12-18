// Arena stats for Daisy Baggins.
// Set from The Lord of the Rings (Appendix C, the Baggins of Hobbiton family tree) by reading the text - brief: scripts/tmp-statsctx/014-daisy-baggins.md
// Daisy appears only as a name in the Baggins genealogy (born 1350), with no deeds; she is an elderly Baggins lady of the Shire by the close of the Red Book, so her numbers sit at the quiet, unwarlike end of the Shire band, near Lobelia.
import type { Row } from "../types.js";

export const row: Row = [
  "Daisy Baggins",  // name - exactly as the brief has it
  "",               // aliases, comma-separated, or "" - exactly as the brief has it
  "Hobbit",         // species - exactly as the brief has it
  "the Shire",      // faction - exactly as the brief has it
  28,               // strength
  46,               // mental
  16,               // weapon
  30,               // agility
  10,               // experience
  70,               // age
  "A Baggins relative of Bilbo's generation.",  // one short line - reuse the brief's blurb unchanged
  [130, "M"],       // vigour is "I", "T" or "M"
];
