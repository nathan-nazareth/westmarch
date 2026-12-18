// Arena stats for Belladonna Took.
// Set from The Hobbit (1937) by reading the text — brief: scripts/tmp-statsctx/007-belladonna-took.md
// The Hobbit, ch. 1: "the fabulous Belladonna Took, one of the three remarkable daughters of the Old Took"; the Took-clan "would go and have adventures", and she had them before marriage ("never had any adventures after she became Mrs. Bungo Baggins").
// Gandalf calls her "poor Belladonna": she died young, before Bilbo's fifty years were out, so age is set at 40 — a mature hobbit, not a fighter, with a Took mind.
import type { Row } from "../types.js";

export const row: Row = [
  "Belladonna Took",  // name — exactly as the brief has it
  "Belladonna",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",           // species — exactly as the brief has it
  "the Shire",        // faction — exactly as the brief has it
  36,                 // strength
  66,                 // mental
  36,                 // weapon
  50,                 // agility
  40,                 // experience
  40,                 // age
  "Bilbo's mother; the Old Took's daughter who married a dull Baggins.",  // blurb
  [100, "M"],         // vigour is "I", "T" or "M"
];
