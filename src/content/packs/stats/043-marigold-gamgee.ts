// Arena stats for Marigold Gamgee.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/043-marigold-gamgee.md
// No deeds in the books: named once, in Sam's longing in Mordor (LotR RK: "Rosie Cotton and her brothers, and the Gaffer and Marigold and all"), and as a Gamgee of Bagshot Row. No age given; the app's guide has her born before Sam, so age 42 sits her a little above Sam's 38, a quiet Shire hobbit below Rosie Cotton.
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
