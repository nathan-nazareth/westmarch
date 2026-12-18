// Arena stats for Borin.
// Set from The Hobbit, The Lord of the Rings and The Silmarillion (the four books name him nowhere; only the Durin genealogy in the Appendix notes, home-5.txt, gives him) by reading the text — brief: scripts/tmp-statsctx/200-borin.md
// Book evidence: Borin is named only in the line of Durin's folk (Nain, Dain, Thrain); the Appendix note gives him a life of 261 years, the longest of that line after Dwalin, but no deed. Set as a dwarf of the kin, below its named fighters.
import type { Row } from "../types.js";

export const row: Row = [
  "Borin",        // name — exactly as the brief has it
  "",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",        // species — exactly as the brief has it
  "Erebor",       // faction — exactly as the brief has it
  72,             // strength
  64,             // mental
  72,             // weapon
  64,             // agility
  62,             // experience
  200,            // age
  "Son of Náin II, of the older line.", // one short line — reuse the brief's blurb unchanged
  [700, "T"],     // vigour is "I", "T" or "M"
];
