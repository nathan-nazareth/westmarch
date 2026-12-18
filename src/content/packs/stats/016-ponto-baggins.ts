// Arena stats for Ponto Baggins.
// Set from The Lord of the Rings (Appendix C genealogy) by reading the text — brief: scripts/tmp-statsctx/016-ponto-baggins.md
// Ponto is named only in the Baggins genealogy (Appendix C); no deeds. The Bagginses at Bilbo's Party (I.1) are comfortable, not warriors.
// Numbers sit with Lobelia Sackville-Baggins and the Shire's middling Bagginses, below the Tooks and Brandybucks who ride and fight.
import type { Row } from "../types.js";

export const row: Row = [
  "Ponto Baggins",  // name — exactly as the brief has it
  "Ponto",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  40,               // strength
  48,               // mental
  28,               // weapon
  36,               // agility
  18,               // experience
  70,               // age
  "A Baggins relative of Bilbo's.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],       // vigour is "I", "T" or "M"
];
