// Arena stats for Rómendacil II.
// Set from The Lord of the Rings (Fellowship, "The Great River": the Argonath, "the Pillars of the Kings")
// and the Appendix A history of Romendacil II (.tmp-books/home/home-5.txt): Minalcar, regent 1240, crowned 1304, "a man of great force";
// he fortified Anduin, built the Argonath, took Northmen into his service, and fought the Easterlings. Brief: scripts/tmp-statsctx/103-romendacil-ii.md
import type { Row } from "../types.js";

export const row: Row = [
  "Rómendacil II",          // name — exactly as the brief has it
  "Minalcar,Rómendacil II", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                    // species — exactly as the brief has it
  "Gondor",                 // faction — exactly as the brief has it
  74,                       // strength
  80,                       // mental
  76,                       // weapon
  66,                       // agility
  70,                       // experience
  50,                       // age
  "The Regent who built the Argonath and pushed Gondor's power to the Sea of Rhûn.", // blurb
  [100, "M"],               // vigour is "I", "T" or "M" (Dúnadan kings of Gondor carry 100, as Eärnil II does)
];
