// Arena stats for Daisy Gamgee.
// Set from The Lord of the Rings by reading the text - brief: scripts/tmp-statsctx/042-daisy-gamgee.md
// Daisy is never named in the books; the Gaffer's household is (LotR I.1: old Ham Gamgee of Bagshot Row; RK: "the Gaffer and Marigold and all"). No deeds and no age given: the brief makes her the eldest daughter, older than Sam, so her numbers sit at the quiet, domestic end of the Gamgee household, a Shire hobbit with no warlike record.
import type { Row } from "../types.js";

export const row: Row = [
  "Daisy Gamgee",       // name - exactly as the brief has it
  "",                   // aliases, comma-separated, or "" - exactly as the brief has it
  "Hobbit",             // species - exactly as the brief has it
  "the Shire",          // faction - exactly as the brief has it
  30,                   // strength
  44,                   // mental
  16,                   // weapon
  28,                   // agility
  10,                   // experience
  46,                   // age
  "Sam's eldest sister.",  // one short line - reuse the brief's blurb unchanged
  [130, "M"],           // vigour is "I", "T" or "M"
];
