// Arena stats for Valacar.
// Set from The Lord of the Rings, Appendix A (the Kin-strife) and Tolkien's notes on it in The Peoples of Middle-earth (.tmp-books/home/home-5.txt):
// the son of Rómendacil II, sent to Rhovanion, recalled in 1260 "to take part in the councils of the realm and the command of its armies",
// "a vigorous king" who reigned 1366-1432 and whose Northman marriage began the Kin-strife. Set with Eldacar's house (240, M). Brief: scripts/tmp-statsctx/104-valacar.md
import type { Row } from "../types.js";

export const row: Row = [
  "Valacar",                // name — exactly as the brief has it
  "",                       // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                    // species — exactly as the brief has it
  "Gondor",                 // faction — exactly as the brief has it
  76,                       // strength
  72,                       // mental
  78,                       // weapon
  66,                       // agility
  74,                       // experience
  120,                      // age
  "The king whose Northman queen began the Kinstrife.", // blurb
  [240, "M"],               // vigour is "I", "T" or "M" (matches Eldacar, his son, in the same house)
];
