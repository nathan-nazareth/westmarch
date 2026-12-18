// Arena stats for Polo Baggins.
// Set from The Lord of the Rings (the Shire family-tree table at the end of the book, where "Polo" is listed in the Baggins line with no deeds) by reading the text — brief: scripts/tmp-statsctx/017-polo-baggins.md
// Polo does no deed and appears in no scene; the books give only the family's Shire respectability (Bilbo's party, the Sackville-Bagginses' scowls), so he sits just below Bilbo and Lobelia among the Bagginses, with an adult's age and no record in arms.
import type { Row } from "../types.js";

export const row: Row = [
  "Polo Baggins",  // name — exactly as the brief has it
  "Polo",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  36,              // strength
  46,              // mental
  24,              // weapon
  34,              // agility
  18,              // experience
  45,              // age
  "A Baggins relative named at Bilbo's party.", // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
