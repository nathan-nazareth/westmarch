// Arena stats for Robin Smallburrow.
// Set from The Lord of the Rings (Return of the King, "The Scouring of the Shire") by reading the text — brief: scripts/tmp-statsctx/028-robin-smallburrow.md
// Frogmorton: Sam hails "Robin Smallburrow", a Shirriff seven years in the post who admits he "went for a Shirriff" for the walking and the beer, is sheepish, and "can't say as I'd be sorry" to see it end; no deed in arms, so modest numbers near Ted Sandyman and Fatty Bolger.
import type { Row } from "../types.js";

export const row: Row = [
  "Robin Smallburrow",  // name — exactly as the brief has it
  "Robin",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",             // species — exactly as the brief has it
  "the Shire",          // faction — exactly as the brief has it
  40,                   // strength
  36,                   // mental
  34,                   // weapon
  40,                   // agility
  22,                   // experience
  38,                   // age
  "A Shirriff of the Shire who grew sick of Sharkey's rule.",  // blurb — reuse the brief's blurb unchanged
  [130, "M"],           // vigour is "I", "T" or "M"
];
