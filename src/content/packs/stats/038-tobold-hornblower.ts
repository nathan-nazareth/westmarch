// Arena stats for Tobold Hornblower.
// Set from The Lord of the Rings (Prologue, "Concerning Pipe-weed") by reading the text — brief: scripts/tmp-statsctx/038-tobold-hornblower.md
// Book evidence: "Tobold Hornblower of Longbottom ... first grew the true pipe-weed"; "for ages ... he would not tell" and "he was no traveller ... never went further from the Shire than Bree". A herb-lore man, not a fighter, so WEAPON and EXP stay low; MENT carries his learning and steadiness. Age ~80 (old Toby, "to his dying day", in the days of Isengrim II).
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
  [100, "M"],           // vigour is "I", "T" or "M"
];
