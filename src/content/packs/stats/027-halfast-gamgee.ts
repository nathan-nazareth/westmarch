// Arena stats for Halfast Gamgee.
// Set from The Lord of the Rings (Fellowship, "Concerning Hobbits" and the Shire gossip at the Ivy Bush)
// by reading the text — brief: scripts/tmp-statsctx/027-halfast-gamgee.md
// Cousin Hal "works for Mr. Boffin at Overhill and goes up to the Northfarthing for the hunting": a practical outdoorsman, but laughed at as a teller of tales who "sees things".
import type { Row } from "../types.js";

export const row: Row = [
  "Halfast Gamgee",          // name — exactly as the brief has it
  "Halfast of Overhill,Halfast", // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                  // species — exactly as the brief has it
  "the Shire",               // faction — exactly as the brief has it
  46,                        // strength
  32,                        // mental
  40,                        // weapon
  48,                        // agility
  26,                        // experience
  36,                        // age
  "Sam's cousin who reported a Tree-man in the Northfarthing.", // blurb
  [130, "M"],                // vigour is "I", "T" or "M"
];
