// Arena stats for Lalaith.
// Set from The Silmarillion (Of the Sons of Húrin) and Narn i Chîn Húrin (Children of Húrin) by reading the text — brief: scripts/tmp-statsctx/172-lalaith.md
// Urwen, called Lalaith ("Laughter"), Húrin and Morwen's daughter, is three years old when the Evil Breath takes her in the autumn of the year; no deed, no arms, a child.
import type { Row } from "../types.js";

export const row: Row = [
  "Lalaith",       // name — exactly as the brief has it
  "Urwen",         // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  5,               // strength
  15,              // mental
  2,               // weapon
  12,              // agility
  0,               // experience
  3,               // age
  "Túrin's little sister, taken by the plague-wind.", // blurb — verbatim from the brief
  [90, "M"],       // vigour is "I", "T" or "M"
];
