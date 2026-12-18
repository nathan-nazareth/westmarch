// Arena stats for Holfast Gardner.
// Set from The Lord of the Rings (Epilogue) and Unfinished Tales-era genealogy by reading the text — brief: scripts/tmp-statsctx/049-holfast-gardner.md
// Only a grandson of Sam: Frodo-lad's son, a Gardner of Bag End, named in the Gamgee tree (home-5 S4, "Samwise Gardner" reverting to "Holfast") and never in action; a hobbit child of the Epilogue years, set low among the Shire's boys.
import type { Row } from "../types.js";

export const row: Row = [
  "Holfast Gardner",        // name — exactly as the brief has it
  "Holfast Gardner",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                 // species — exactly as the brief has it
  "the Shire",              // faction — exactly as the brief has it
  36,                       // strength
  55,                       // mental
  22,                       // weapon
  46,                       // agility
  10,                       // experience
  14,                       // age
  "Son of Frodo Gardner; a Gardner of Bag End.", // blurb
  [130, "M"],               // vigour is "I", "T" or "M"
];
