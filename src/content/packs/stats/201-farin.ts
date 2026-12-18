// Arena stats for Farin.
// Set from The Hobbit and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/201-farin.md
// Farin, son of Borin, is named in none of the four books; the house of Durin (Thorin's kin, "Durin's folk",
// the Longbeards) sets the band, and with no deeds of his own the numbers sit below Dori and Bifur.
import type { Row } from "../types.js";

export const row: Row = [
  "Farin",        // name — exactly as the brief has it
  "",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",        // species — exactly as the brief has it
  "Erebor",       // faction — exactly as the brief has it
  68,             // strength
  60,             // mental
  66,             // weapon
  58,             // agility
  50,             // experience
  140,            // age
  "Son of Borin, of Durin's line.",  // one short line — reuse the brief's blurb unchanged
  [700, "T"],     // vigour is "I", "T" or "M"
];
