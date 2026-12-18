// Arena stats for Beleg of Arnor.
// Set from The Peoples of Middle-earth (Heirs of Elendil king list, .tmp-books/home/home-5.txt ~L32845-32849) by reading the text — brief: scripts/tmp-statsctx/152-beleg-of-arnor.md
// Book evidence: the twelfth king of the northern line, born 811, reigned after Amlaith (d. 946) and died 1029 at 218; no war or feat is recorded for his reign, only the decline of the realm and a shadow on Greenwood. Age 135 at accession; lifespan raised to the Dúnedain 220 of the Arthedain line (Tale of Years).
import type { Row } from "../types.js";

export const row: Row = [
  "Beleg of Arnor",    // name — exactly as the brief has it
  "Beleg King",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",               // species — exactly as the brief has it
  "Arnor",             // faction — exactly as the brief has it
  70,                  // strength
  75,                  // mental
  70,                  // weapon
  66,                  // agility
  60,                  // experience
  135,                 // age
  "Second King of Arthedain.", // one short line — reuse the brief's blurb unchanged
  [220, "M"],          // vigour is "I", "T" or "M"
];
