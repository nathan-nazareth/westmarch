// Arena stats for Herion.
// Set from The Return of the King, Appendix A (the Ruling Stewards; .tmp-books/home/home-5.txt), by reading the text — brief: scripts/tmp-statsctx/108-herion.md
// "3. Herion. 2037 — 111 — 2148", son of Eradan of the Hurinionath, who ruled as Steward from 2116 at 79 for 32 years. No deeds of his own are recorded, so the numbers are a steward's: counsel and will first, the arms of a long-lived man of the purer blood.
import type { Row } from "../types.js";

export const row: Row = [
  "Herion",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  50,              // strength
  74,              // mental
  52,              // weapon
  42,              // agility
  52,              // experience
  79,              // age
  "Third Ruling Steward.", // blurb — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M" — Man default, as the Gondorian peers use
];
