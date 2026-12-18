// Arena stats for Donnamira Took.
// Set from The Lord of the Rings (Prologue, Red Book Took family tree) and The Hobbit (Ch. 1) by reading the text — brief: scripts/tmp-statsctx/034-donnamira-took.md
// Evidence: the tree gives her as a Took daughter (1256–1348), sister of Belladonna Took (The Hobbit, Ch. 1: "one of the three remarkable daughters of the Old Took"), wife of Hugo Boffin;
// no deeds recorded — a settled Took lady of the Shire. Age 92 from the tree dates; Mortal hobbit vigour, so mind and craft sit at the Shire's middling band.
import type { Row } from "../types.js";

export const row: Row = [
  "Donnamira Took",  // name — exactly as the brief has it
  "Donnamira",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",          // species — exactly as the brief has it
  "the Shire",       // faction — exactly as the brief has it
  38,                // strength
  55,                // mental
  32,                // weapon
  44,                // agility
  15,                // experience
  92,                // age
  "One of the Old Took's daughters.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],        // vigour is "I", "T" or "M"
];
