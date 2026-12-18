// Arena stats for Mardil.
// Set from loTR (Faramir, The Two Towers; Appendix A, The Stewards) and The Silmarillion (Appendix: the Stewards) by reading the text — brief: scripts/tmp-statsctx/106-mardil.md
// Mardil is "the good steward" who ruled Gondor for thirty years from 2050 when Earnur was lost, and restrained Earnur's first challenge.
// He is a counsellor and governor more than a fighter: MENT and EXP high, arms and body steady, age 83 at the restraint of Earnur (2043); long-lived Númenórean blood, so vigour M with maxAge 120 (lived 120).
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
