// Arena stats for Everard Took.
// Set from The Lord of the Rings (Prologue, Bilbo's 111th birthday party) by reading the text — brief: scripts/tmp-statsctx/024-everard-took.md
// Only appearance: "Master Everard Took and Miss Melilot Brandybuck got on a table ... to dance the Springle-ring: a pretty dance, but rather vigorous."
// No age and no deeds given; a young Took at the party, so set low, with agility from the dance.
import type { Row } from "../types.js";

export const row: Row = [
  "Everard Took",  // name — exactly as the brief has it
  "Everard",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  40,              // strength
  48,              // mental
  30,              // weapon
  55,              // agility
  10,              // experience
  24,              // age
  "A young Took friend of Pippin's.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
