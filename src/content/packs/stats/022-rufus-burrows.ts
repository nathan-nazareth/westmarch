// Arena stats for Rufus Burrows.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/022-rufus-burrows.md
// LotR I.1 (Prologue, Bilbo's party): "a selection of Burrowses, Bolgers, Bracegirdles..." — a guest of the
// family party, "distantly connected", from remote corners of the Shire. No deeds, no age, no office: err low.
import type { Row } from "../types.js";

export const row: Row = [
  "Rufus Burrows",  // name — exactly as the brief has it
  "Rufus",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  36,               // strength
  44,               // mental
  30,               // weapon
  40,               // agility
  18,               // experience
  40,               // age
  "A Burrows relative of the Shire's better families.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],       // vigour is "I", "T" or "M"
];
