// Arena stats for Paladin Took.
// Set from The Lord of the Rings (Prologue, Appendix C genealogy, The Scouring of the Shire) by reading the text — brief: scripts/tmp-statsctx/031-paladin-took.md
// Prologue: the Thainship is "a nominal dignity", but the Tooks are "exceedingly wealthy" and "adventurous"; Appendix C gives Paladin II 1333-1434, so he is 86 at the War's end.
// Scouring: he stood against Lotho ("the right Thain of the Shire and no upstart") and the Tooks hunted the ruffians; he is not shown in arms himself.
import type { Row } from "../types.js";

export const row: Row = [
  "Paladin Took",  // name — exactly as the brief has it
  "Paladin Took II",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",  // species — exactly as the brief has it
  "the Shire",  // faction — exactly as the brief has it
  50,  // strength
  64,  // mental
  46,  // weapon
  44,  // agility
  36,  // experience
  86,  // age
  "Pippin's father and Thain of the Shire.",  // blurb — copied verbatim from the brief
  [130, "M"],  // vigour is "I", "T" or "M"
];
