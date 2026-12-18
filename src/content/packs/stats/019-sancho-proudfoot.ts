// Arena stats for Sancho Proudfoot.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/019-sancho-proudfoot.md
// LotR I.1 (Prologue): "young Sancho Proudfoot (old Odo Proudfoot's grandson), who had begun an excavation in the larger pantry" — a young digger, not a fighter.
// The Proudfoot guest list at Bilbo's party ("large feet", "very distantly connected") sets the family band. No age given: a young hobbit, placed with Fatty Bolger and Ted Sandyman.
import type { Row } from "../types.js";

export const row: Row = [
  "Sancho Proudfoot",  // name — exactly as the brief has it
  "Sancho",            // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",            // species — exactly as the brief has it
  "the Shire",         // faction — exactly as the brief has it
  40,                  // strength
  40,                  // mental
  30,                  // weapon
  40,                  // agility
  15,                  // experience
  30,                  // age
  "A Proudfoot cousin who went digging for Bilbo's treasure.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],          // vigour is "I", "T" or "M"
];
