// Arena stats for Fengel.
// Set from The Lord of the Rings (Return of the King, Book V, the funeral feast of Théoden) by reading the text — brief: scripts/tmp-statsctx/071-fengel.md
// The books name him only once, in the minstrel's roll of the Lords of the Mark: "Folca, and Folcwine, and Fengel, and Thengel, and Thjoden the latest". No deeds, no age, no word of his greed. Err low: a king of the east-side mounds, father of Thengel, set below Brego and the early kings in arms; age about sixty is assumed, not given.
import type { Row } from "../types.js";

export const row: Row = [
  "Fengel",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  50,              // strength
  38,              // mental
  45,              // weapon
  38,              // agility
  35,              // experience
  60,              // age
  "Fifteenth king; fat and greedy, and not mourned.",  // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
