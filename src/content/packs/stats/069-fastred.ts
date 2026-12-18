// Arena stats for Fastred.
// Set from The Lord of the Rings (Prologue, the Red Book note) by reading the text — brief: scripts/tmp-statsctx/069-fastred.md
// LotR Prologue (Red Book note): the Fairbairns, "Wardens of the Westmarch", kept the Red Book at Undertowers.
// The corpus gives Fastred no deeds of his own; a grown hobbit of a warden house, so a middling Shire hobbit.
// Age 36 is a plausible adult age, not a figure the books give.
import type { Row } from "../types.js";

export const row: Row = [
  "Fastred",                // name — exactly as the brief has it
  "Fastred of Greenholm",   // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                 // species — exactly as the brief has it
  "the Shire",              // faction — exactly as the brief has it
  44,                       // strength
  50,                       // mental
  44,                       // weapon
  46,                       // agility
  28,                       // experience
  36,                       // age
  "Elanor's husband and first Warden of Westmarch.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],               // vigour is "I", "T" or "M"
];
