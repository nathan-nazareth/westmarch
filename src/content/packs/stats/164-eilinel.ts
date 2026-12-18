// Arena stats for Eilinel.
// Set from The Silmarillion (the outlaws of Dorthonion, Barahir's band) by reading the text — brief: scripts/tmp-statsctx/164-eilinel.md
// Only a wife of Gorlim, one of Barahir's companions: "their love was great"; her house was plundered and she is never shown fighting.
// Judged as an ordinary woman of the outlaw households with no deeds: a little below Aerin and Brandir, far below the Houses' lords.
import type { Row } from "../types.js";

export const row: Row = [
  "Eilinel",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  30,              // strength
  45,              // mental
  22,              // weapon
  35,              // agility
  15,              // experience
  26,              // age
  "Gorlim's wife, whose ghost-phantom betrayed him.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
