// Arena stats for Herion.
// Set from The Return of the King (Appendix A, the Ruling Stewards) and the Unfinished-era roll in home-5, by reading the text — brief: scripts/tmp-statsctx/108-herion.md
// Herion, third Ruling Steward, son of Eradan: born 2037, succeeded his father in 2116 (age 79), died 2148 at 111 — a long-lived man of the purer Hurinionath blood. No deeds of his own are recorded, so his numbers are a steward's: mind and counsel first, the arms of a man who kept the threat of Minas Morgul at bay.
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
  [120, "T"],      // vigour is "I", "T" or "M"
];
