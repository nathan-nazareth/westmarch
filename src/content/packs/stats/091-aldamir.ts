// Arena stats for Aldamir.
// Set from the Gondor king-list in .tmp-books/home/home-5.txt (not in the four main books) — brief: scripts/tmp-statsctx/091-aldamir.md
// "23. Aldamir. born 1330 lived 210 years +slain 1540": second son of Eldakar, fell in battle with the rebel kings of Harad.
// Age 210 from the list; maxAge 240 matches Eldacar's line; mortal curve kept.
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
