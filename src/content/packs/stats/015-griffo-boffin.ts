// Arena stats for Griffo Boffin.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/015-griffo-boffin.md
// Fellowship I.1 (Bilbo's party): "many Bagginses and Boffins" among the guests; Appendix C lists him in the
// Boffin genealogy beside Daisy (b. 1350), so about 50 at the party. No deeds, office or fight: a Shire
// party guest, set low among peers like Odo Proudfoot and Fatty Bolger.
import type { Row } from "../types.js";

export const row: Row = [
  "Griffo Boffin",        // name — exactly as the brief has it
  "Griffo",               // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",               // species — exactly as the brief has it
  "the Shire",            // faction — exactly as the brief has it
  36,                     // strength
  48,                     // mental
  22,                     // weapon
  30,                     // agility
  22,                     // experience
  50,                     // age
  "A Boffin relative present at Bilbo's Farewell Party.", // blurb
  [130, "M"],             // vigour is "I", "T" or "M"
];
