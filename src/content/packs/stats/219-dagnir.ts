// Arena stats for Dagnir.
// Set from The Silmarillion (Of the Ruin of Beleriand, l.6212-6216; Of Beren and Lúthien, l.6452-6504) by reading the text — brief: scripts/tmp-statsctx/219-dagnir.md
// Named only in the roll of nine faithful servants of Barahir's house who stayed with the last twelve outlaws to the end; no deed of his own is recorded, so he sits in the same plain retainer band, just under the kinsmen Belegund and Baragund.
import type { Row } from "../types.js";

export const row: Row = [
  "Dagnir",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  42,              // strength
  40,              // mental
  42,              // weapon
  40,              // agility
  40,              // experience
  40,              // age
  "One of Barahir's outlaw band.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
