// Arena stats for Wilcome Cotton.
// Set from The Lord of the Rings (The Scouring of the Shire) by reading the text — brief: scripts/tmp-statsctx/045-wilcome-cotton.md
// Evidence: Farmer Cotton's "three of his lads, Young Tom, Jolly, and Nick" come out with axes at Bywater; Jolly is sent to guide Sam ("My Jolly here will show you"); the Cottons' sons take part in the Bywater fight but no deed of his own is named.
import type { Row } from "../types.js";

export const row: Row = [
  "Wilcome Cotton",  // name — exactly as the brief has it
  "Jolly",           // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",          // species — exactly as the brief has it
  "the Shire",       // faction — exactly as the brief has it
  46,                // strength
  44,                // mental
  40,                // weapon
  42,                // agility
  30,                // experience
  30,                // age
  "Farmer Cotton's son, called Jolly.",  // blurb — reuse the brief's blurb unchanged
  [130, "M"],        // vigour is "I", "T" or "M"
];
