// Arena stats for Celebrindor.
// Set from the Northern king-list in .tmp-books/home/home-5.txt ("15. Celebrindol [> Celebrindor] 1062 210 1272", after Celepharn died 1191) by reading the text — brief: scripts/tmp-statsctx/155-celebrindor.md
// The four books never name Celebrindor; the king-list gives only his birth, reign and the Arthedain kings' Elvish names, "still maintained their friendship with the Eldar". Age 129 is his age at his father's death in 1191; no deed is recorded, so he sits a little under his father Celepharn, with the Númenórean [500, "T"] override used for the Arnor kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Celebrindor",   // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  64,              // strength
  70,              // mental
  68,              // weapon
  62,              // agility
  52,              // experience
  129,             // age
  "Fifth King of Arthedain.", // blurb — reused from the brief
  [500, "T"],      // vigour is "I", "T" or "M"
];
