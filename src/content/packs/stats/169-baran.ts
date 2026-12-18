// Arena stats for Baran.
// Set from The Silmarillion ("Of Men") by reading the text - brief: scripts/tmp-statsctx/169-baran.md
// Béor left Estolad to serve Finrod and "committed the rule of his folk to Baran his elder son" (Silmarillion, Of Men, Estolad); Baran is the grown heir who ruled a whole people, so his numbers sit with Bregolas and Boromir of the same house, a little above them for his trusted rule.
// Note: the app's relation table names Boromir of Bëor as Baran's father; the books make Baran the son of Béor the Old, and Boromir a grandson of Béor.
import type { Row } from "../types.js";

export const row: Row = [
  "Baran",         // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  52,              // strength
  60,              // mental
  52,              // weapon
  48,              // agility
  44,              // experience
  40,              // age
  "Bëor's son and the second chieftain of the First House.",  // one short line - reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
