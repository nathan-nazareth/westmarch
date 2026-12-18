// Arena stats for Halfred Gamgee.
// Set from The Lord of the Rings (Fellowship, "Concerning Hobbits" and the Gaffer at the Ivy Bush) by reading the text — brief: scripts/tmp-statsctx/041-halfred-gamgee.md
// Halfred is not named in the books. The text gives only "youngest son, Sam Gamgee" (so older sons are implied) and the Gaffer as a gardener of forty years; the numbers sit near the Gaffer's own band, with no deeds to lift them.
import type { Row } from "../types.js";

export const row: Row = [
  "Halfred Gamgee",          // name — exactly as the brief has it
  "Halfred",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                  // species — exactly as the brief has it
  "the Shire",               // faction — exactly as the brief has it
  40,                        // strength
  42,                        // mental
  30,                        // weapon
  38,                        // agility
  18,                        // experience
  46,                        // age
  "The Gaffer's son who went off to Buckland.", // blurb
  [130, "M"],                // vigour is "I", "T" or "M"
];
