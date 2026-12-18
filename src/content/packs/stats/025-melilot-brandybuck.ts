// Arena stats for Melilot Brandybuck.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/025-melilot-brandybuck.md
// Only at Bilbo's Farewell Party (I.1 and I.2 of The Fellowship): "Miss Melilot Brandybuck" dances the Springle-ring
// with Everard Took, one of the "young Tooks and Brandybucks". No deeds of arms; no age given, so 22 (near Everard's 21).
import type { Row } from "../types.js";

export const row: Row = [
  "Melilot Brandybuck",      // name — exactly as the brief has it
  "Melilot",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                  // species — exactly as the brief has it
  "the Shire",               // faction — exactly as the brief has it
  36,                        // strength
  48,                        // mental
  30,                        // weapon
  54,                        // agility
  12,                        // experience
  22,                        // age
  "A Brandybuck lass who watched the fireworks with Everard Took.", // blurb
  [130, "M"],                // vigour is "I", "T" or "M"
];
