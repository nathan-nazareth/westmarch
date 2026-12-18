// Arena stats for Urthel.
// Set from silmarillion.txt by reading the text — brief: scripts/tmp-statsctx/167-urthel.md
// Silmarillion, Of the Ruin of Beleriand (l.6212-6216): one of the nine faithful servants of Barahir's house among the last twelve outlaws, "whose names were long remembered in the songs of the Noldor"; no deed of his own is recorded, so he sits just below the nephews Belegund and Baragund.
import type { Row } from "../types.js";

export const row: Row = [
  "Urthel",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  44,              // strength
  44,              // mental
  44,              // weapon
  44,              // agility
  42,              // experience
  44,              // age
  "One of Barahir's outlaw band.", // one short line — reuse the brief's blurb unchanged
  [80, "M"],       // vigour is "I", "T" or "M"
];
