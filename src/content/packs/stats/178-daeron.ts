// Arena stats for Daeron.
// Set from The Silmarillion by reading the text — brief: scripts/tmp-statsctx/178-daeron.md
// Silmarillion: "Daeron the Minstrel, chief loremaster of the kingdom of Thingol" who devised the Runes, "named even before Maglor"; sent out of Doriath only as a messenger, no deeds of arms, so MENT carries him and WEAPON/EXP sit low.
import type { Row } from "../types.js";

export const row: Row = [
  "Daeron",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",           // species — exactly as the brief has it
  "Doriath",       // faction — exactly as the brief has it
  50,              // strength
  88,              // mental
  42,              // weapon
  50,              // agility
  34,              // experience
  3000,            // age
  "The minstrel of Doriath who invented the runes and loved Lúthien in silence.", // blurb
  [4500, "I"],     // vigour is "I", "T" or "M"
];
