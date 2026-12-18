// Arena stats for Holfast Gardner.
// Set from The Lord of the Rings, Epilogue (Sam's household at Bag End, Elanor's birthday reading: Frodo-lad, Rosie-lass, Goldilocks, Pippin) by reading the text — brief: scripts/tmp-statsctx/049-holfast-gardner.md
// Holfast is named in none of the four books, only in the Gamgee genealogy notes (home-5, S4); he is a young Shire hobbit of the Gardner line, low on deeds, so the numbers sit near the Shire's young hobbits.
import type { Row } from "../types.js";

export const row: Row = [
  "Holfast Gardner",        // name — exactly as the brief has it
  "Holfast Gardner",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                 // species — exactly as the brief has it
  "the Shire",              // faction — exactly as the brief has it
  36,                       // strength
  55,                       // mental
  22,                       // weapon
  46,                       // agility
  10,                       // experience
  20,                       // age
  "Son of Frodo Gardner; a Gardner of Bag End.", // blurb
  [130, "M"],               // vigour is "I", "T" or "M"
];
