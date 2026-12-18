// Arena stats for Odo Proudfoot.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/020-odo-proudfoot.md
// Fellowship I.1 (Bilbo's party): an elderly, large-footed Proudfoot who heckles from the back and stamps
// his feet on the table. The family table gives him as 1304–1405, so he is about 97 at the party: an elder, not a fighter.
import type { Row } from "../types.js";

export const row: Row = [
  "Odo Proudfoot",        // name — exactly as the brief has it
  "Old Odo",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",               // species — exactly as the brief has it
  "the Shire",            // faction — exactly as the brief has it
  30,                     // strength
  48,                     // mental
  18,                     // weapon
  24,                     // agility
  30,                     // experience
  97,                     // age
  "The old Proudfoot who slept through Bilbo's farewell speech.", // blurb
  [130, "M"],             // vigour is "I", "T" or "M"
];
