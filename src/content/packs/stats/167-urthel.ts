// Arena stats for Urthel.
// Set from silmarillion.txt by reading the text — brief: scripts/tmp-statsctx/167-urthel.md
// Silmarillion, Of the Ruin of Beleriand (l.6216): one of the nine faithful servants of Barahir's house among the last twelve outlaws, "remembered in the songs of the Noldor"; he fought on through the hunt on Dorthonion.
// No age, no deed of his own is recorded, so he sits below the nephews (Bregolas' sons) and the lord Barahir; age 45 and a Man of the Edain (M, max 80 as Bregolas).
import type { Row } from "../types.js";

export const row: Row = [
  "Urthel",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  55,              // strength
  48,              // mental
  56,              // weapon
  56,              // agility
  60,              // experience
  45,              // age
  "One of Barahir's outlaw band.", // one short line — reuse the brief's blurb unchanged
  [80, "M"],       // vigour is "I", "T" or "M"
];
