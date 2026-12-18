// Arena stats for Widfara.
// Set from The Lord of the Rings (Return of the King, Book V, the night ride to the Pelennor) by reading the text — brief: scripts/tmp-statsctx/062-widfara.md
// Widfara is one of the outriders sent ahead to the wall of the Rammas: "I live upon the open Wold in days of peace"; he reads the wind,
// but is named only as a scout, not a marshal. Set below Elfhelm and Grimbold, in the band of ordinary riders of the éored.
import type { Row } from "../types.js";

export const row: Row = [
  "Widfara",       // name
  "",              // aliases
  "Man",           // species
  "Rohan",         // faction
  62,              // STR
  56,              // MENT
  62,              // WEAPON
  68,              // AGI
  45,              // EXP
  40,              // age
  "A rider of the éored at the Pelennor.", // blurb
  [90, "M"],       // maxAge, vigour
];
