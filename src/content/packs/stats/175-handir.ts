// Arena stats for Handir.
// Set from The Silmarillion and Children of Húrin by reading the text — brief: scripts/tmp-statsctx/175-handir.md
// Silmarillion: "Handir son of Haldir was their lord" in Brethil; "Handir Lord of Brethil was slain... gave them battle; but the Men of Brethil were worsted".
// Children of Húrin: he resisted the Orcs at the Crossings of Teiglin, a lord of the woods but no champion; age 45 is a plausible adult lord, set below his father Haldir.
import type { Row } from "../types.js";

export const row: Row = [
  "Handir",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  50,              // strength
  52,              // mental
  54,              // weapon
  50,              // agility
  50,              // experience
  45,              // age
  "Chieftain of the Men of Brethil, father of Brandir.",  // blurb — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
