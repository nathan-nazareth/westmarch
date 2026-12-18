// Arena stats for Eradan.
// Set from The Return of the King, Appendix A (the Ruling Stewards; .tmp-books/home/home-5.txt), by reading the text — brief: scripts/tmp-statsctx/107-eradan.md
// "2. Eradan. born 1999, lived 117 years, died 2116", after Mardil (who ruled from 2050 and died 2080). No deeds of his own are recorded, so the numbers are a steward's, set just below Mardil and above Herion: counsel and rule, with the arms of a long-lived man of the purer blood.
import type { Row } from "../types.js";

export const row: Row = [
  "Eradan",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  58,              // strength
  80,              // mental
  56,              // weapon
  46,              // agility
  60,              // experience
  81,              // age — taking the stewardship at Mardil's death in 2080, at 81
  "Second Ruling Steward.", // blurb — reuse the brief's blurb unchanged
  [120, "M"],      // vigour is "I", "T" or "M" — Gondorian Steward lifespan, as Mardil (lived 117 within 120)
];
