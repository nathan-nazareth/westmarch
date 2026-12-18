// Arena stats for Handir.
// Set from The Silmarillion and Children of Húrin by reading the text — brief: scripts/tmp-statsctx/175-handir.md
// Silmarillion: "Handir son of Haldir was their lord" in Brethil; "Handir Lord of Brethil was slain... gave them battle; but the Men of Brethil were worsted".
// Children of Húrin: he met the Orcs at the Crossings of Teiglin and was worsted; a lord of the woods, a father of a grown son, not a champion. Age 40 fits a father of Brandir.
import type { Row } from "../types.js";

export const row: Row = [
  "Handir",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  50,              // strength
  50,              // mental
  52,              // weapon
  50,              // agility
  46,              // experience
  40,              // age
  "Chieftain of the Men of Brethil, father of Brandir.",  // blurb — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
