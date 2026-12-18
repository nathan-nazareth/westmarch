// Arena stats for Anardil.
// Set from The Silmarillion (Akallabêth, the Heirs of Elendil) and the king-list in The History of Middle-earth (home-5) by reading the text - brief: scripts/tmp-statsctx/079-anardil.md
// Anardil is not named in the four books of the corpus' narrative; the king-list gives him as the sixth of the Southern Line, son of Eärendil, reigning T.A. 136-411, with no deed recorded. The Silmarillion says the line of Meneldil waned in later days, so he sits with the middling kings of Gondor (cf. Castamir, Eärnil II), not the great warriors.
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
