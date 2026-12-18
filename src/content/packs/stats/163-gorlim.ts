// Arena stats for Gorlim.
// Set from The Silmarillion ("Of Beren and Lúthien", Barahir's outlaws at Tarn Aeluin) by reading the text — brief: scripts/tmp-statsctx/163-gorlim.md
// Gorlim son of Angrim is one of the twelve companions of Barahir, "the most fierce and desperate" of them, a veteran of the marches with a house of his own. No age is given: 44 matches the outlaw companions of his generation (Belegund 44, Baragund 42).
import type { Row } from "../types.js";

export const row: Row = [
  "Gorlim",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  50,              // strength
  50,              // mental
  52,              // weapon
  46,              // agility
  52,              // experience
  44,              // age
  "Beren's companion, betrayed by a phantom of his lost wife.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
