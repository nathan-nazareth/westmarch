// Arena stats for Lagduf.
// Set from The Lord of the Rings (The Return of the King, Sam at the Tower of Cirith Ungol) by reading the text — brief: scripts/tmp-statsctx/206-lagduf.md
// Only one passage names him: Snaga reports Lagduf and Muzgash "ran through, but they were shot" at the gate in the garrison's last panic. A rank-and-file orc of the Tower, far below its captains Shagrat and Gorbag; numbers set low. The flight is not held against him.
import type { Row } from "../types.js";

export const row: Row = [
  "Lagduf",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Orc",           // species — exactly as the brief has it
  "Cirith Ungol",  // faction — exactly as the brief has it
  58,              // strength
  24,              // mental
  56,              // weapon
  54,              // agility
  40,              // experience
  90,              // age
  "An orc of the tower who tried to run.",  // one short line — reuse the brief's blurb unchanged
  [200, "T"],      // vigour is "I", "T" or "M"
];
