// Arena stats for Turgon the Steward.
// Set from The Return of the King, Appendix A (the roll of the Stewards; corpus copy in .tmp-books/home/home-5.txt) — brief: scripts/tmp-statsctx/120-turgon-the-steward.md
// Book evidence: Turgon, 24th Ruling Steward, born 2855, lived 98 years, died 2953; the only deed is the roll's note that Sauron declared himself again in his last year. No combat is recorded, so the numbers sit in the Gondor steward band.
// Age 40 is a prime-of-office age the books do not state; the species default Man (maxAge 90, M) applies.
import type { Row } from "../types.js";

export const row: Row = [
  "Turgon the Steward",  // name
  "",                    // aliases
  "Man",                 // species
  "Gondor",              // faction
  62,                    // STR
  74,                    // MENT
  62,                    // WEAPON
  56,                    // AGI
  44,                    // EXP
  40,                    // age
  "Nineteenth Ruling Steward.", // blurb
  [90, "M"],             // maxAge, vigour
];
