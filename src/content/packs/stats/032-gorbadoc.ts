// Arena stats for Gorbadoc.
// Set from The Lord of the Rings (Prologue, Bk I ch.1 and ch.4; Appendix genealogy) by reading the text — brief: scripts/tmp-statsctx/032-gorbadoc.md
// Master of Brandy Hall: "the authority of the Master of the Hall... was still acknowledged"; "old Master Gorbadoc never had fewer than a couple of hundred relations"; "partial to his vittles... a mighty generous table". An old host and a household head, not a fighter; alive in Frodo's childhood, hence age ~110 on the Master's M curve.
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
