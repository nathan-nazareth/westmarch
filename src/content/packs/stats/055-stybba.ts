// Arena stats for Stybba.
// Set from The Return of the King (Book V, "The Muster of Rohan" and "The Ride of the Rohirrim") by reading the text — brief: scripts/tmp-statsctx/055-stybba.md
// Théoden has "a good hill-pony made ready" for Merry; Stybba is "such steeds as Stybba", not a battle horse, so low WEAPON and EXP, with the sure pace of a hill-pony (AGI) and "old" age from the blurb.
import type { Row } from "../types.js";

export const row: Row = [
  "Stybba",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Horse",         // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  38,              // strength
  30,              // mental
  10,              // weapon
  55,              // agility
  10,              // experience
  20,              // age
  "The old pony lent to Merry at Dunharrow.", // blurb
  [100, "M"],      // vigour is "I", "T" or "M"
];
