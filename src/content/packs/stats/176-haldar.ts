// Arena stats for Haldar.
// Set from The Silmarillion (Of the Edain, the Haladin in Thargelion) by reading the text — brief: scripts/tmp-statsctx/176-haldar.md
// Haldar, son of Haldad and twin of Haleth: "both were valiant in the defence"; he "rushed out to save his father's body" and was hewn down beside him.
// A young sortie-man of the defence, not a seasoned captain: not above his masterful father in any stat. Age not given; set with his twin Haleth (45).
import type { Row } from "../types.js";

export const row: Row = [
  "Haldar",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  42,              // strength
  40,              // mental
  44,              // weapon
  44,              // agility
  30,              // experience
  45,              // age
  "Haldad's son, slain trying to rescue his father.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
