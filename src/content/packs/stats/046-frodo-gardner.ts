// Arena stats for Frodo Gardner.
// Set from The Return of the King (Epilogue, Sam's household, 1436) by reading the text — brief: scripts/tmp-statsctx/046-frodo-gardner.md
// Only a child in the books: "Frodo-lad" on the heathrug, aged 13 in March 1436 ("Elanor 15, Frodo 13"), "as good a copy of Sam as you could wish". No deeds, no battles: low numbers for a boy of 13.
import type { Row } from "../types.js";

export const row: Row = [
  "Frodo Gardner",        // name — exactly as the brief has it
  "",                     // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",               // species — exactly as the brief has it
  "the Shire",            // faction — exactly as the brief has it
  28,                     // strength
  42,                     // mental
  18,                     // weapon
  38,                     // agility
  4,                      // experience
  13,                     // age
  "Elanor's brother; second child of Sam and Rose.",  // blurb
  [130, "M"],             // vigour is "I", "T" or "M"
];
