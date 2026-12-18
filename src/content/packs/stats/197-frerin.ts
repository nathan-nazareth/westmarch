// Arena stats for Frerin.
// Set from The Hobbit, The Lord of the Rings and The Silmarillion by reading the text — brief: scripts/tmp-statsctx/197-frerin.md
// The four books never name Frerin in running text. Numbers follow his house: Thorin's younger brother, son of Thráin, of Durin's line
// (Hobbit: "Thorin son of Thrain son of Thror, King under the Mountain"; LotR: Azanulbizar, the Dimrill Dale), set a little below Thorin
// and above the young nephews Fíli and Kíli, who were also of the company.
import type { Row } from "../types.js";

export const row: Row = [
  "Frerin",        // name
  "",              // aliases
  "Dwarf",         // species
  "Erebor",        // faction
  72,              // STR
  66,              // MENT
  74,              // WEAPON
  72,              // AGI
  62,              // EXP
  90,              // age
  "Thráin's son who fell at Azanulbizar.", // blurb
  [700, "T"],      // maxAge, vigour
];
