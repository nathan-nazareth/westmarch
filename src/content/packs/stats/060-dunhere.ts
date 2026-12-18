// Arena stats for Dunhere.
// Set from The Lord of the Rings (Book V) by reading the text — brief: scripts/tmp-statsctx/060-dunhere.md
// Dunhere, "chieftain of the folk of Harrowdale", meets the King at the ford and sits at his board as "lord of Harrowdale"; no age given, so 32 is chosen for a young chief.
// He is named among the captains who fell at the Pelennor in the Rohan song of the Mounds of Mundburg, so the fighting record is real but brief.
import type { Row } from "../types.js";

export const row: Row = [
  "Dunhere",                  // name — exactly as the brief has it
  "",                         // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                      // species — exactly as the brief has it
  "Rohan",                    // faction — exactly as the brief has it
  70,                         // strength
  66,                         // mental
  72,                         // weapon
  70,                         // agility
  48,                         // experience
  32,                         // age
  "The young chief of Harrowdale who harried the orcs alone.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],                  // vigour is "I", "T" or "M"
];
