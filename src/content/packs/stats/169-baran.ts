// Arena stats for Baran.
// Set from The Silmarillion ("Of Men") by reading the text - brief: scripts/tmp-statsctx/169-baran.md
// When Béor left Estolad to serve Finrod, "the rule of his folk he committed to Baran his elder son" (Estolad, lines 5721-5723); Baran is the grown, trusted heir of the house of Béor, a Man of the first generation, not a named warrior, and his numbers sit with Boromir and Bregolas of the same house.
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
  30,              // age
  "Bëor's son and the second chieftain of the First House.",  // one short line - reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
