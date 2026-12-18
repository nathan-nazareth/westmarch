// Arena stats for Argeleb II.
// Set from The Lord of the Rings (Appendix A: "Argeleb II, the twentieth of the Northern line"; Prologue and Appendix B: in 1601 the high king at Fornost let the Hobbits cross the Baranduin, and "the Dark Plague (S.R. 37)" came after) by reading the text — brief: scripts/tmp-statsctx/160-argeleb-ii.md
// The four books name him only as a king of the waning North, granting land, with no deed of arms. He is set a notch under his grandfather Argeleb I (68/74/74/66/68), with the Dúnedain 220 M override (Appendix A: the Dúnedain "lived still to twice the age of the oldest of other Men").
// Age 60 is a mature king's age at the grant; the books give none, so it is chosen to sit in full-power band for a 220 M line.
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
