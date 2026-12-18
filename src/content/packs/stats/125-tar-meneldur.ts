// Arena stats for Tar-Meneldur.
// Set from The Silmarillion (Akallabêth; Appendix) and the Line of Elros notes (.tmp-books/home/home-5.txt) by reading the text — brief: scripts/tmp-statsctx/125-tar-meneldur.md
// Named only as "brother Meneldur who succeeded Tar-Elendil", younger than Silmarien; father of the Mariner Tar-Aldarion; no deeds or age given. A grown Númenórean king of the sceptre in the peaceful, still Elf-friendly age, set just under Tar-Elendil (a king of the sea-pride, not of the battle-line), with a judged age of 240.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Meneldur",  // name - exactly as the brief has it
  "",  // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",  // species - exactly as the brief has it
  "Númenor",  // faction - exactly as the brief has it
  66,  // strength
  76,  // mental
  66,  // weapon
  60,  // agility
  60,  // experience
  240,  // age
  "Fifth King; the king who first heard of Sauron in Middle-earth.",  // blurb
  [500, "T"],  // vigour is "I", "T" or "M"
];
