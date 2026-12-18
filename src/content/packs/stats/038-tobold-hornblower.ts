// Arena stats for Tobold Hornblower.
// Set from The Lord of the Rings (Prologue, "Concerning Pipe-weed") by reading the text — brief: scripts/tmp-statsctx/038-tobold-hornblower.md
// Book evidence: he "first grew the true pipe-weed"; "he was no traveller", never further than Bree. A herb-lore man, not a fighter: WEAPON and EXP low, MENT carries his learning.
// Age ~80 ("to his dying day", in the days of Isengrim II); maxAge 130 as the Hobbit peers.
import type { Row } from "../types.js";

export const row: Row = [
  "Tobold Hornblower",  // name — exactly as the brief has it
  "Old Toby,Tobold",    // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",             // species — exactly as the brief has it
  "the Shire",          // faction — exactly as the brief has it
  30,                   // strength
  55,                   // mental
  15,                   // weapon
  25,                   // agility
  15,                   // experience
  80,                   // age
  "The first grower of pipe-weed in the Shire.", // one short line — reuse the brief's blurb unchanged
  [130, "M"],           // vigour is "I", "T" or "M"
];
