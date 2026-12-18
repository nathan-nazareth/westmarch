// Arena stats for Araphant.
// Set from The Lord of the Rings (Appendix A note on Argeleb II and Arvedui, and Malbeth's verse) and The Hobbit-era Dúnedain of Arnor by reading the text — brief: scripts/tmp-statsctx/162-araphant.md
// The four books name Araphant nowhere; he is known only as the father of Arvedui, last king at Fornost, so the numbers are a Dúnedain king of Arnor in his declining years, placed low in the 60s band.
import type { Row } from "../types.js";

export const row: Row = [
  "Araphant",      // name
  "",              // aliases
  "Man",           // species
  "Arnor",         // faction
  68,              // STR
  75,              // MENT
  70,              // WEAPON
  66,              // AGI
  68,              // EXP
  50,              // age
  "Fourteenth King of Arthedain; he wed his son to Gondor's heir.", // blurb
  [90, "M"],       // maxAge, vigour
];
