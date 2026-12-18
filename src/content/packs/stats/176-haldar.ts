// Arena stats for Haldar.
// Set from The Silmarillion (Of the Edain / Of Men: the Haladin at Thargelion) by reading the text — brief: scripts/tmp-statsctx/176-haldar.md
// Haldar, son of Haldad and twin of Haleth: "valiant in the defence", he "rushed out to save his father's body" and was hewn down beside him. Young, a sortie-man, not a seasoned captain: STR/WEAPON/AGI high, EXP low.
import type { Row } from "../types.js";

export const row: Row = [
  "Haldar",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  56,              // strength
  42,              // mental
  54,              // weapon
  58,              // agility
  32,              // experience
  24,              // age
  "Haldad's son, slain trying to rescue his father.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
