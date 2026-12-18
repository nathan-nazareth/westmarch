// Arena stats for Elanor the Fair.
// Set from The Lord of the Rings (The Grey Havens epilogue, Appendix) by reading the text — brief: scripts/tmp-statsctx/047-elanor-the-fair.md
// Evidence: born 25 March 1421, Sam's first child, named by Frodo for the golden elanor of Lothlórien; in the book's last scene she is a babe of about six months on her father's lap. No deeds, so numbers are set for an infant and err low.
import type { Row } from "../types.js";

export const row: Row = [
  "Elanor the Fair",  // name — exactly as the brief has it
  "Elanor",           // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",           // species — exactly as the brief has it
  "the Shire",        // faction — exactly as the brief has it
  12,                 // strength
  25,                 // mental
  5,                  // weapon
  10,                 // agility
  0,                  // experience
  1,                  // age
  "Sam's eldest daughter, more beautiful than any hobbit before her.",  // blurb
  [130, "M"],         // vigour is "I", "T" or "M"
];
