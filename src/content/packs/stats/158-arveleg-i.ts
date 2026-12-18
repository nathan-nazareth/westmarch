// Arena stats for Arveleg I.
// Set from The Lord of the Rings, The Silmarillion and the Tale of Years by reading the text — brief: scripts/tmp-statsctx/158-arveleg-i.md
// LotR I.10: Amon Sûl, the great watch-tower of the North Kingdom, "burned and broken"; Prologue: the last battle at Fornost with the Witch-lord of Angmar.
// Tale of Years (home-5): 1409 Arveleg slain by the Witch-king, Fornost holds out with Lindon's aid. The chronology's 100 years exceeds Man's 90-year span, so the age is set in his prime.
import type { Row } from "../types.js";

export const row: Row = [
  "Arveleg I",               // name — exactly as the brief has it
  "Arveleg",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                     // species — exactly as the brief has it
  "Arnor",                   // faction — exactly as the brief has it
  78,                        // strength
  80,                        // mental
  80,                        // weapon
  72,                        // agility
  74,                        // experience
  60,                        // age
  "Eighth King of Arthedain, slain with the burning of Amon Sûl.", // blurb
  [90, "M"],                 // vigour is "I", "T" or "M"
];
