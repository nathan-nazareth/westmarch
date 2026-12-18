// Arena stats for Aldamir.
// Set from the Gondor king-list (Appendix A of The Lord of the Rings, as in .tmp-books/home/home-5.txt) by reading the text — brief: scripts/tmp-statsctx/091-aldamir.md
// Aldamir, 23rd king in the list, second son of Eldakar: born 1330, lived 210 years, slain 1540 fighting the Haradrim.
// Age 210 from the list; maxAge 240 matches Eldacar's Gondorian king-line override; mortal curve kept.
import type { Row } from "../types.js";

export const row: Row = [
  "Aldamir",        // name — exactly as the brief has it
  "",               // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "Gondor",         // faction — exactly as the brief has it
  78,               // strength
  74,               // mental
  82,               // weapon
  70,               // agility
  76,               // experience
  210,              // age
  "Twenty-second King, slain in battle against the Haradrim.", // one short line — reuse the brief's blurb unchanged
  [240, "M"],       // vigour is "I", "T" or "M"
];
