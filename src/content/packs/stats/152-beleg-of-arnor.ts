// Arena stats for Beleg of Arnor.
// Set from The Peoples of Middle-earth ("The Heirs of Elendil", king list, .tmp-books/home/home-5.txt ~L32845-32849) by reading the text — brief: scripts/tmp-statsctx/152-beleg-of-arnor.md
// Book evidence: the king list gives Beleg born 811, succeeding Amlaith (d. 946), and dying in 1029 after 218 years (the age the books leave him at, as with Isildur's 232). No feat of arms is recorded, only the shrinking of the realm, so the stats stay modest.
import type { Row } from "../types.js";

export const row: Row = [
  "Beleg of Arnor",    // name — exactly as the brief has it
  "Beleg King",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",               // species — exactly as the brief has it
  "Arnor",             // faction — exactly as the brief has it
  62,                  // strength
  70,                  // mental
  66,                  // weapon
  60,                  // agility
  55,                  // experience
  218,                 // age
  "Second King of Arthedain.", // one short line — reuse the brief's blurb unchanged
  [220, "M"],          // Dúnedain lifespan of the Arthedain line, over the Man default of 90
];
