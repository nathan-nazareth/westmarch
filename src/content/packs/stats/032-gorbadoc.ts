// Arena stats for Gorbadoc.
// Set from The Lord of the Rings (Prologue; Book I, "A Long-expected Party"; Appendix F genealogy) by reading the text — brief: scripts/tmp-statsctx/032-gorbadoc.md
// "the authority of the Master of the Hall... was still acknowledged"; "old Master Gorbadoc... keeping a mighty generous table", "partial to his vittles". A household head and host, not a fighter; still living in Frodo's childhood, so age ~110 and mortal (M) curve.
import type { Row } from "../types.js";

export const row: Row = [
  "Gorbadoc",        // name — exactly as the brief has it
  "Gorbadoc Brandybuck,Master of Buckland", // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",          // species — exactly as the brief has it
  "the Shire",       // faction — exactly as the brief has it
  30,                // strength
  62,                // mental
  30,                // weapon
  30,                // agility
  42,                // experience
  110,               // age
  "Master of Buckland and Bilbo's grandfather on the Brandybuck side.", // blurb
  [130, "M"],        // vigour is "I", "T" or "M"
];
