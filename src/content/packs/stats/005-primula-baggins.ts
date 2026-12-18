// Arena stats for Primula Baggins.
// Set from The Lord of the Rings (Fellowship I.1 "A Long-expected Party"; Appendix C genealogy) by reading the text — brief: scripts/tmp-statsctx/005-primula-baggins.md
// Gaffer Gamgee: "Mr. Drogo, he married poor Miss Primula Brandybuck... they went out boating on the Brandywine River" — a Bucklander, fond of boats, who could swim. Genealogy: Primula 1308-1380, aged 72 when the books leave her. No deeds of arms; a Brandybuck lady of the Hall, hardy and practical, not a warrior.
import type { Row } from "../types.js";

export const row: Row = [
  "Primula Baggins",  // name — exactly as the brief has it
  "Primula Brandybuck", // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",           // species — exactly as the brief has it
  "the Shire",        // faction — exactly as the brief has it
  30,                 // strength
  58,                 // mental
  15,                 // weapon
  40,                 // agility
  18,                 // experience
  72,                 // age
  "Frodo's mother; a Brandybuck who married into the Baggins family.", // blurb
  [130, "M"],         // vigour is "I", "T" or "M"
];
