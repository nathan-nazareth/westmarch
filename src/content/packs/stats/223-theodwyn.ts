// Arena stats for Théodwyn.
// Set from The Lord of the Rings (Appendix A, House of Eorl) and the HoME genealogy notes by reading the text — brief: scripts/tmp-statsctx/223-theodwyn.md
// Théodwyn is "youngest sister of Theoden", mother of Éomer (b. 2993) and Éowyn (b. 2996); Éomund, chief Marshal, died in an Orc-raid in 3002. She never acts in the narrative: a lady of a high house, no deeds.
import type { Row } from "../types.js";

export const row: Row = [
  "Théodwyn",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  40,              // strength
  50,              // mental
  35,              // weapon
  45,              // agility
  30,              // experience
  30,              // age
  "Sister of Théoden and wife of Éomund, mother of Éomer and Éowyn. Beloved in Rohan for her bright spirit.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
