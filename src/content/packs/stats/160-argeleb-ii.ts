// Arena stats for Argeleb II.
// Set from The Lord of the Rings (Prologue: the Hobbits crossed the Baranduin in T.A. 1601 "having obtained permission from the high king at Fornost"; Appendix A: "Argeleb II, the twentieth of the Northern line") by reading the text — brief: scripts/tmp-statsctx/160-argeleb-ii.md
// The books name him only as the king who granted land in the waning North, with no deed of arms. He is set a notch under the earlier Argeleb I (68/74/74/66/68), an ancestor of his house and the Dúnedain 220 M override applies (Appendix A: the Dúnedain "lived still to twice the age of the oldest of other Men").
// No age is given; 60 is a mature king's age at the grant, well inside the full-power band of a 220-year line.
import type { Row } from "../types.js";

export const row: Row = [
  "Argeleb II",       // name — exactly as the brief has it
  "",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",              // species — exactly as the brief has it
  "Arnor",            // faction — exactly as the brief has it
  66,                 // strength
  72,                 // mental
  68,                 // weapon
  64,                 // agility
  62,                 // experience
  60,                 // age
  "Tenth King of Arthedain; in his day the Éothéod passed north and the Plague came.", // blurb
  [220, "M"],         // vigour is "I", "T" or "M"
];
