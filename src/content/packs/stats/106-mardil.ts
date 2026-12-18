// Arena stats for Mardil.
// Set from loTR (Faramir's account of "Mardil, the good steward"; Denethor's Vorondil line) and The Silmarillion (the Stewards of Mardil's house) by reading the text — brief: scripts/tmp-statsctx/106-mardil.md
// Mardil restrained Earnur's first challenge (2043, age 83) and ruled thirty years from 2050 (Appendix A, The Stewards): a governor and counsellor, not a champion, so MENT and EXP lead and arms are steady.
import type { Row } from "../types.js";

export const row: Row = [
  "Mardil",        // name — exactly as the brief has it
  "Mardil Voronwë", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  62,              // strength
  88,              // mental
  60,              // weapon
  50,              // agility
  66,              // experience
  83,              // age
  "The first Ruling Steward, called the Steadfast.", // blurb — reuse the brief's blurb unchanged
  [120, "M"],      // vigour is "I", "T" or "M"
];
