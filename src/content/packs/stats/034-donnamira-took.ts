// Arena stats for Donnamira Took.
// Set from The Lord of the Rings (Prologue, Red Book family tree) and The Hobbit (Ch. 1) by reading the text — brief: scripts/tmp-statsctx/034-donnamira-took.md
// Evidence: "second of the Old Took's daughters" (Prologue, the Took tree), a sister of the fabulous Belladonna Took, wife of Hugo Boffin;
// no deeds recorded — a settled Took lady with the family's blood but a quiet life. Tree dates 1256–1348 give her age as 92 at death, Mortal vigour.
import type { Row } from "../types.js";

export const row: Row = [
  "Donnamira Took",  // name — exactly as the brief has it
  "Donnamira",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",          // species — exactly as the brief has it
  "the Shire",       // faction — exactly as the brief has it
  38,                // strength
  60,                // mental
  32,                // weapon
  44,                // agility
  22,                // experience
  92,                // age
  "One of the Old Took's daughters.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],        // vigour is "I", "T" or "M"
];
