// Arena stats for Ibun.
// Set from The Silmarillion (Of Mîm the Dwarf / Túrin's outlaws) and Narn i Chîn Húrin (Chapter VII), by reading the text — brief: scripts/tmp-statsctx/182-ibun.md
// Book evidence: Ibun is only "one of the sons of Mîm"; he never fights. He goes out with his father to gather roots, and the Petty-dwarves are "far stronger than their stature promised" but "smaller in stature" and stealthy, with dwindled smith-craft and weapons.
import type { Row } from "../types.js";

export const row: Row = [
  "Ibun",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  52,              // strength
  50,              // mental
  46,              // weapon
  54,              // agility
  32,              // experience
  120,             // age
  "Mîm's surviving son, taken with his father by the orcs.", // blurb
  [350, "T"],      // vigour is "I", "T" or "M"
];
