// Arena stats for Ragnor.
// Set from The Silmarillion (Of the Ruin of Beleriand and the Fall of Fingolfin, the Dagor Bragollach) by reading the text - brief: scripts/tmp-statsctx/220-ragnor.md
// Ragnor is one of the nine faithful servants of Barahir's house who remained to the last twelve: "Dagnir and Ragnor ... Outlaws without hope they became, a desperate band that could not escape and would not yield". A hardened man of the long war, a servant not a lord, placed with the band's other retainers and below Barahir's kin.
import type { Row } from "../types.js";

export const row: Row = [
  "Ragnor",        // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  46,              // strength
  46,              // mental
  48,              // weapon
  44,              // agility
  50,              // experience
  44,              // age
  "One of Barahir's outlaw band.",  // one short line - reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
