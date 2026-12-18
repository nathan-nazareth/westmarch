// Arena stats for Hildifons Took.
// Set from The Lord of the Rings (Appendix C, Took genealogy) and The Hobbit by reading the text — brief: scripts/tmp-statsctx/035-hildifons-took.md
// Appendix C lists him only as "Hildifons 1244 (went off on a journey and never returned)", a son of the Old Took's line;
// The Hobbit gives the Took side its restless streak ("Tookish") and a Took cousin who travelled widely. No feat is recorded, so he sits
// in the hobbit prime band, a little below Bilbo's peer numbers and well below the Tooks of war (Bandobras, Peregrin).
import type { Row } from "../types.js";

export const row: Row = [
  "Hildifons Took",        // name — exactly as the brief has it
  "Hildifons",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                // species — exactly as the brief has it
  "the Shire",             // faction — exactly as the brief has it
  40,                      // strength
  55,                      // mental
  38,                      // weapon
  48,                      // agility
  32,                      // experience
  50,                      // age
  "Bilbo's uncle who went off on an adventure and never came back.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],              // vigour is "I", "T" or "M"
];
