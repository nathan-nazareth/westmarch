// Arena stats for Arantar.
// Set from The Silmarillion (the Isildurioni after Valandil) and the king-list in .tmp-books/home/home-5.txt (History of Middle-earth) — brief: scripts/tmp-statsctx/146-arantar.md
// Not named in the four canon books. The king-list gives the fifth King of Arnor: born T.A. 185, reigned 250 years, died 435; no deeds recorded. The Silmarillion: the Dúnedain of the North "diminished" under the later kings, so he sits below Isildur and Elendil.
import type { Row } from "../types.js";

export const row: Row = [
  "Arantar",        // name — exactly as the brief has it
  "",               // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "Arnor",          // faction — exactly as the brief has it
  64,               // strength
  68,               // mental
  64,               // weapon
  60,               // agility
  56,               // experience
  250,              // age
  "Fifth King of Arnor.", // blurb — reused from the brief
  [500, "T"],       // vigour is "I", "T" or "M" — long-lived line of Valandil (king-list shows 250 years), so override the Man default
];
