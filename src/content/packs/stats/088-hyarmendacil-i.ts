// Arena stats for Hyarmendacil I.
// Set from the Gondor chronology in the History of Middle-earth corpus (.tmp-books/home/home-5.txt, king 15 "Hyarmendakil I") by reading the text — brief: scripts/tmp-statsctx/088-hyarmendacil-i.md
// "At first called Kiryahir, he avenged his father, defeated the kings of Harad, and made them acknowledge the overlordship of Gondor... reigned 134 years"; "born 899 lived 250 years". Battle-won king at Gondor's height, judged a Man of Eärnil II's standing.
// Age 151 is the year of the Harad victory (1050, born 899); maxAge 250 is the book's own lifespan, the same dynasty's override Hyarmendacil II carries.
import type { Row } from "../types.js";

export const row: Row = [
  "Hyarmendacil I",  // name — exactly as the brief has it
  "Ciryaher",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",             // species — exactly as the brief has it
  "Gondor",          // faction — exactly as the brief has it
  80,                // strength
  76,                // mental
  86,                // weapon
  72,                // agility
  80,                // experience
  151,               // age — at the victory over the kings of Harad (1050)
  "Fifteenth King; the South-victor at Gondor's very peak.", // blurb — reused from the brief
  [250, "M"],        // vigour is "I", "T" or "M"
];
