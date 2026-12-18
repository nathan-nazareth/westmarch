// Arena stats for Telemnar.
// Set from The Silmarillion (Gondor's decline: "in the days of Telemnar... a plague came upon dark winds out of the east, and it smote the King and his children") and the Gondor king-list in .tmp-books/home/home-5.txt ("26. Telemnar. born 1516 lived 120 years died 1636... began to fit out a fleet for the reduction of Umbar... Telemnar and all his children perished") — brief: scripts/tmp-statsctx/093-telemnar.md
// No deed of arms is recorded for him, only a fleet fitted out against Umbar before the plague. Age 118 is his age on accession (Minardil slain 1634, Telemnar born 1516); he lived 120, so maxAge 120 M, as the Númenórean-blooded Gondor kings with long spans (Mardil).
import type { Row } from "../types.js";

export const row: Row = [
  "Telemnar",      // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Gondor",        // faction - exactly as the brief has it
  50,              // strength - an old king's body, failing with the plague
  70,              // mental - a king of the Númenórean line; governed in his father's time
  58,              // weapon - a royal training, no battle recorded under him
  45,              // agility - unremarkable; he was very old
  50,              // experience - no deeds recorded; a prince's schooling under Minardil's wars
  118,             // age - his age on accession (born 1516, king 1634), dying at 120
  "Twenty-eighth King; he and his children died in the Great Plague.", // one short line - reuse the brief's blurb unchanged
  [120, "M"],      // vigour is "I", "T" or "M"
];
