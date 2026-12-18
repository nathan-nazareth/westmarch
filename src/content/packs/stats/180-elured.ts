// Arena stats for Eluréd.
// Set from The Silmarillion (Of the Sindar: Dior and Elwing; "Of Beren and Lúthien" and the sack of Doriath) by reading the text - brief: scripts/tmp-statsctx/180-elured.md
// "their young sons Eluréd and Elurin" (Menegroth, after Beren's death); the Index: "perished in the attack on Doriath by the sons of Fëanor". No deeds of arms recorded: young princes of the royal house, set low for their youth.
import type { Row } from "../types.js";

export const row: Row = [
  "Eluréd",        // name - exactly as the brief has it
  "Elured",        // aliases, comma-separated, or "" - exactly as the brief has it
  "Elf",           // species - exactly as the brief has it
  "Doriath",       // faction - exactly as the brief has it
  42,              // strength - a growing boy, not yet hardened
  50,              // mental - the heir's blood of Thingol and Lúthien
  30,              // weapon - no training in arms recorded
  55,              // agility - quick and light, as young things are
  5,               // experience - no battles, only the flight of the sack
  100,             // age - "their young sons"; a youth, not yet grown
  "Dior's elder son, abandoned in the woods and lost.",  // one short line - reuse the brief's blurb unchanged
  [4500, "I"],     // vigour is "I", "T" or "M"
];
