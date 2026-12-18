// Arena stats for Fengel.
// Set from The Lord of the Rings (Return of the King, Book V, the funeral feast of Théoden) by reading the text — brief: scripts/tmp-statsctx/071-fengel.md
// The books name him only in the minstrel's roll of the lords of the Mark: "Folca, and Folcwine, and Fengel, and Thengel, and Thjoden the latest". No deeds, no age. He is a king of the east-side mounds, the father of Thengel, so set in the middle band of Rohan's old kings, a little below Brego and Aldor's line in arms, and given a king's age of about sixty, the same band as Brego.
import type { Row } from "../types.js";

export const row: Row = [
  "Fengel",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  55,              // strength
  40,              // mental
  50,              // weapon
  40,              // agility
  40,              // experience
  60,              // age
  "Fifteenth king; fat and greedy, and not mourned.",  // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
