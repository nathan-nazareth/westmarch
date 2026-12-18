// Arena stats for Celepharn.
// Set from the Northern king-list (.tmp-books/home/home-5.txt, "The Northern Line of Arnor": 14. Celepharn, born 979, lived 212 years, died 1191) by reading the text — brief: scripts/tmp-statsctx/154-celepharn.md
// Not named in the four canon books; the king-list gives no deed, only the Arthedain line ("the kings of Arthedain used Elvish names... still maintained their friendship with the Eldar"). Sits between Tarcil and the dwindling Earendur in the Isildurian band, with the Númenórean [500, "T"] override used for the Arnor kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Celepharn",     // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  64,              // strength
  70,              // mental
  68,              // weapon
  62,              // agility
  54,              // experience
  212,             // age
  "Fourth King of Arthedain.", // blurb — reused from the brief
  [500, "T"],      // vigour is "I", "T" or "M"
];
