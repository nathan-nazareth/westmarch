// Arena stats for Khim.
// Set from The Silmarillion (Of Túrin) and Children of Húrin (Of Mîm the Dwarf) by reading the text — brief: scripts/tmp-statsctx/183-khim.md
// Khim is only a son of the last Petty-dwarf, lying dead on a stone couch in Bar-en-Danwedh; he has no deed or arms in the text. Set below his father Mîm, in the low band for a diminished, stealthy people.
import type { Row } from "../types.js";

export const row: Row = [
  "Khim",          // name — exactly as the brief has it
  "Khîm",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  48,              // strength
  52,              // mental
  46,              // weapon
  50,              // agility
  25,              // experience
  90,              // age
  "Mîm's younger son, killed by an outlaw's arrow.", // blurb
  [350, "T"],      // vigour is "I", "T" or "M"
];
