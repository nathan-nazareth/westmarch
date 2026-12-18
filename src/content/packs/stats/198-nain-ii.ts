// Arena stats for Náin II.
// Set from The Hobbit and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/198-nain-ii.md
// Book evidence: Náin is named only as "Dain son of Nain" (Hobbit, the Battle of Five Armies). His people are the
// dwarves of the Iron Hills, "many people well-armed" (Hobbit), "a good many of them have had experience in the
// dreadful dwarf and goblin wars" (LotR, Dain's march to Dale). No deed of his own, so err low, between Grór and Thrór.
import type { Row } from "../types.js";

export const row: Row = [
  "Náin II",       // name — exactly as the brief has it
  "Nain II",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "Grey Mountains", // faction — exactly as the brief has it
  72,              // strength
  66,              // mental
  74,              // weapon
  64,              // agility
  66,              // experience
  280,             // age
  "King of Durin's folk in the Grey Mountains.", // blurb
  [700, "T"],      // vigour is "I", "T" or "M"
];
