// Arena stats for Húrin the Steward.
// Set from The Return of the King, Appendix A (the Ruling Stewards of Gondor, no. 5: Hurin I, 2124–2244) by reading the text — brief: scripts/tmp-statsctx/110-hurin-the-steward.md
// The books give him only his dates and office: no deeds of his own. The Stewards were of an ancient, pure-blooded Elf-friend house, chosen "according to their worth"; age 41 is when his son Turin was born (2165).
import type { Row } from "../types.js";

export const row: Row = [
  "Húrin the Steward",  // name — exactly as the brief has it
  "Hurin I,Húrin I",    // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "Gondor",             // faction — exactly as the brief has it
  62,                   // strength
  70,                   // mental
  58,                   // weapon
  55,                   // agility
  45,                   // experience
  41,                   // age
  "Fifth Ruling Steward.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],            // vigour is "I", "T" or "M"
];
