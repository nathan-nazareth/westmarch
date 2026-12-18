// Arena stats for Narvi.
// Set from The Lord of the Rings (Book II, "The Doors of Durin") by reading the text — brief: scripts/tmp-statsctx/193-narvi.md
// "J, Narvi, made them. Celebrimbor of Hollin drew these signs." and "Narvi and his craft and all his kindred have vanished from the earth." A master craftsman of Moria, not a named warrior: strong and very skilled of mind and hand, modest in arms and experience.
import type { Row } from "../types.js";

export const row: Row = [
  "Narvi",           // name — exactly as the brief has it
  "",                // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",           // species — exactly as the brief has it
  "Moria",           // faction — exactly as the brief has it
  60,                // strength
  78,                // mental
  64,                // weapon
  46,                // agility
  52,                // experience
  300,               // age
  "The dwarf-craftsman who made the Doors of Durin with Celebrimbor.", // blurb
  [700, "T"],        // vigour is "I", "T" or "M"
];
