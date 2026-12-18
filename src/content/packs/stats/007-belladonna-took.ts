// Arena stats for Belladonna Took.
// Set from The Hobbit (1937) by reading the text — brief: scripts/tmp-statsctx/007-belladonna-took.md
// The Hobbit, ch. 1: "the fabulous Belladonna Took, one of the three remarkable daughters of the Old Took"; she had adventures before marriage ("never had any adventures after she became Mrs. Bungo Baggins"); no age given, so 40 is a guess.
// Gandalf: "poor Belladonna" — dead, no deeds in arms. Mind and Took spirit carry her; no weapon or war in the text, so WEAPON and EXP sit low.
import type { Row } from "../types.js";

export const row: Row = [
  "Belladonna Took",  // name — exactly as the brief has it
  "Belladonna",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",           // species — exactly as the brief has it
  "the Shire",        // faction — exactly as the brief has it
  36,                 // strength
  66,                 // mental
  40,                 // weapon
  52,                 // agility
  40,                 // experience
  40,                 // age
  "Bilbo's mother; the Old Took's daughter who married a dull Baggins.",  // blurb
  [100, "M"],         // vigour is "I", "T" or "M"
];
