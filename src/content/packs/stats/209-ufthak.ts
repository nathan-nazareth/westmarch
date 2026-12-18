// Arena stats for Ufthak.
// Set from The Lord of the Rings (The Two Towers, "Shelob's Lair") by reading the text — brief: scripts/tmp-statsctx/209-ufthak.md
// Shagrat calls him "old Ufthak": a long-serving orc of the Cirith Ungol garrison, lost for days and found hanging in the web, still wide awake and glaring.
// No deeds of arms in the books; placed as a garrison veteran below the captains (Shagrat, Gorbag) and level with the lesser band-leaders (Golfimbul).
import type { Row } from "../types.js";

export const row: Row = [
  "Ufthak",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Orc",           // species — exactly as the brief has it
  "Cirith Ungol",  // faction — exactly as the brief has it
  72,              // strength
  34,              // mental
  68,              // weapon
  62,              // agility
  60,              // experience
  110,             // age
  "The orc found hanging in Shelob's web, still twitching.", // blurb
  [200, "T"],      // vigour is "I", "T" or "M"
];
