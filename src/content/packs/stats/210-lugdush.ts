// Arena stats for Lugdush.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/210-lugdush.md
// Only named in The Two Towers, III.3 "The Uruk-hai": Uglúk gives him the guard over the hobbits and
// has him lead the march ("Follow Lugdush"). A trusted subordinate of Uglúk's Isengard band, not a captain.
import type { Row } from "../types.js";

export const row: Row = [
  "Lugdush",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Orc",           // species — exactly as the brief has it
  "Isengard",      // faction — exactly as the brief has it
  76,              // strength
  36,              // mental
  74,              // weapon
  70,              // agility
  58,              // experience
  100,             // age
  "Uglúk's fierce orc among the Uruk-hai.",  // blurb
  [200, "T"],      // vigour is "I", "T" or "M"
];
