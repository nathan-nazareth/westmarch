// Arena stats for Anardil.
// Set from the Silmarillion (Akallabêth, the Heirs of Elendil) and The History of Middle-earth (home-5, the king-list of the Southern Line) by reading the text - brief: scripts/tmp-statsctx/079-anardil.md
// Anardil is named in no book of the four: only the king-list gives him, sixth of the Southern Line, son of Eärendil, born T.A. 136 and dying T.A. 411, with no deed recorded. A long, quiet reign of a line still strong in arms, so he sits with the middling kings of Gondor (cf. Castamir, Eärnil II), not with the great warriors.
import type { Row } from "../types.js";

export const row: Row = [
  "Anardil",       // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Gondor",        // faction - exactly as the brief has it
  72,              // strength
  68,              // mental
  74,              // weapon
  64,              // agility
  66,              // experience
  50,              // age - middle of a long reign; the books give no age
  "Sixth King of Gondor.", // blurb
  [90, "M"],       // species default: Man, mortal
];
