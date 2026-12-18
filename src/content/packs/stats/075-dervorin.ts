// Arena stats for Dervorin.
// Set from The Lord of the Rings (Return of the King, Minas Tirith muster) by reading the text — brief: scripts/tmp-statsctx/075-dervorin.md
// Only passage: the companies passing the Gate, "The men of Ringlo Vale behind the son of their lord, Dervorin, striding on foot: three hundreds."
// A lord's son leading a levy on foot, no deeds of his own named: placed among the lesser captains, near Forlong and below Angbor.
import type { Row } from "../types.js";

export const row: Row = [
  "Dervorin",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  60,              // mental
  64,              // weapon
  58,              // agility
  46,              // experience
  28,              // age
  "Son of the Lord of Ringló Vale.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
