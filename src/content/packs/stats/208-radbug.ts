// Arena stats for Radbug.
// Set from The Lord of the Rings (Book VI, The Tower of Cirith Ungol) by reading the text — brief: scripts/tmp-statsctx/208-radbug.md
// Only passage: Shagrat to Snaga, "like I did to Radbug just now" — a common snaga of the tower, no deed of his own.
// Numbers sit below the tower's captain and the named orc chiefs; a snaga of the tower is a foot-orc.
import type { Row } from "../types.js";

export const row: Row = [
  "Radbug",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Orc",           // species — exactly as the brief has it
  "Cirith Ungol",  // faction — exactly as the brief has it
  45,              // strength
  20,              // mental
  40,              // weapon
  45,              // agility
  25,              // experience
  60,              // age
  "The orc whose eyes Shagrat crushed in rage.",  // one short line — reuse the brief's blurb unchanged
  [200, "T"],      // vigour is "I", "T" or "M"
];
