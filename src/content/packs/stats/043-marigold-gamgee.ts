// Arena stats for Marigold Gamgee.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/043-marigold-gamgee.md
// No deeds in the books: named once, in Sam's longing in Mordor (LotR RK: "Rosie Cotton and her brothers, and the Gaffer and Marigold and all"), and as a Gamgee of Bagshot Row. No age given; the blurb makes her Sam's younger sister, so age 30 sits her a young hobbit of the Shire, below Rosie Cotton's peer band.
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
  30,                       // age
  "Sam's younger sister.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],               // vigour is "I", "T" or "M"
];
