// Arena stats for Araphor.
// Set from the chronology of the Heirs of Isildur (.tmp-books/home/home-5.txt, the Arnor reckoning) by reading the text - brief: scripts/tmp-statsctx/159-araphor.md
// "19. Araphor. born 1391 ... died 1589"; in 1409 "King Arveleg I of Fornost was slain ... Arveleg is succeeded by Araphor" - so a boy of eighteen on the throne of a dying realm, held with Lindon's aid. No battle deed is recorded for him, so the numbers are a young Dunedain king's, kept in the low band.
import type { Row } from "../types.js";

export const row: Row = [
  "Araphor",       // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Arnor",         // faction - exactly as the brief has it
  58,              // strength
  66,              // mental
  56,              // weapon
  56,              // agility
  36,              // experience
  18,              // age
  "Ninth King of Arthedain; a boy-king who held the realm.", // blurb
  [220, "M"],      // vigour is "I", "T" or "M" - Dunedain of the North live long, as Aragorn and Halbarad (220)
];
