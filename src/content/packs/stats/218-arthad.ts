// Arena stats for Arthad.
// Set from The Silmarillion (Of the Ruin of Beleriand, Dagor Bragollach and the outlaws of Dorthonion) by reading the text — brief: scripts/tmp-statsctx/218-arthad.md
// Named only among the nine faithful servants of Barahir's house who stayed with the twelve companions to the end; no deed of his own, so set a little below the nephews Belegund and Baragund (lords of the house), in the same plain band.
import type { Row } from "../types.js";

export const row: Row = [
  "Arthad",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  44,              // strength
  42,              // mental
  44,              // weapon
  44,              // agility
  44,              // experience
  40,              // age
  "One of Barahir's outlaw band.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
