// Arena stats for Fréawine.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/064-freawine.md
// Return of the King, the feast after Théoden's burial: a minstrel names the Lords of the Mark in order —
// "Frja, and Frjawine, and Goldwine" — between Aldor and Goldwine. Named only: no deeds, so he is set low in the Rohan band.
import type { Row } from "../types.js";

export const row: Row = [
  "Fréawine",      // name — exactly as the brief has it
  "Fréawine",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  46,              // strength
  44,              // mental
  44,              // weapon
  40,              // agility
  42,              // experience
  50,              // age
  "Fifth king of the Mark.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
