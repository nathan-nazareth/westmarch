// Arena stats for Araphant.
// Set from The Lord of the Rings (Malbeth's verse, "in the days of Arvedui, last king at Fornost"; the Appendix note that Arvedui closed the Northern line) by reading the text — brief: scripts/tmp-statsctx/162-araphant.md
// The four books never name Araphant; he is only the father of Arvedui, so the numbers are a Dúnedain king of Arnor in his declining years, set in the 60s band of the Northern kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Araphant",      // name
  "",              // aliases
  "Man",           // species
  "Arnor",         // faction
  72,              // STR
  78,              // MENT
  74,              // WEAPON
  68,              // AGI
  72,              // EXP
  50,              // age
  "Fourteenth King of Arthedain; he wed his son to Gondor's heir.", // blurb
  [90, "M"],       // maxAge, vigour
];
