// Arena stats for Dairuin.
// Set from The Silmarillion (Of the Ruin of Beleriand: Barahir's last twelve on Dorthonion) by reading the text - brief: scripts/tmp-statsctx/166-dairuin.md
// Dairuin is one of the nine "faithful servants of his house" who, with Barahir, Beren, Baragund and Belegund, were the last twelve outlaws on Dorthonion. Named only in the roll of names, with no deed of his own; a hardened retainer, set level with Belegund and Baragund.
import type { Row } from "../types.js";

export const row: Row = [
  "Dairuin",       // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  46,              // strength
  46,              // mental
  44,              // weapon
  44,              // agility
  42,              // experience
  40,              // age
  "One of Barahir's outlaw band.",  // one short line - reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
