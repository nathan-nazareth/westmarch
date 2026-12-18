// Arena stats for Radhruin.
// Set from The Silmarillion (Of Beren and Lúthien; Of the Ruin of Beleriand) by reading the text - brief: scripts/tmp-statsctx/165-radhruin.md
// Named among the nine faithful servants of Barahir's house who stood with him to the last twelve on Dorthonion ("Radhruin and Dairuin they were..."); the outlaw years were a war of foot-by-foot fighting, so he is a seasoned fighting man, not a champion.
// Set just under Belegund and Baragund (kin of the house, power 38-39): a servant of the house, not a kinsman. No deed of his own is recorded.
import type { Row } from "../types.js";

export const row: Row = [
  "Radhruin",      // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  42,              // strength
  44,              // mental
  42,              // weapon
  42,              // agility
  40,              // experience
  40,              // age
  "One of Barahir's outlaw band.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
