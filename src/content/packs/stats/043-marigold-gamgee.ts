// Arena stats for Marigold Gamgee.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/043-marigold-gamgee.md
// No deeds in the books: only named in Sam's longing in Mordor (LotR RK, "Rosie Cotton and her brothers, and the Gaffer and Marigold and all") and in the Appendix genealogy, where she is Sam's sister, wife of Young Tom Cotton. Set as a quiet Shire hobbit of Bagshot Row, near the Cotton peers.
import type { Row } from "../types.js";

export const row: Row = [
  "Marigold Gamgee",        // name — exactly as the brief has it
  "Marigold",               // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                 // species — exactly as the brief has it
  "the Shire",              // faction — exactly as the brief has it
  34,                       // strength
  46,                       // mental
  22,                       // weapon
  40,                       // agility
  12,                       // experience
  42,                       // age
  "Sam's younger sister.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],               // vigour is "I", "T" or "M"
];
