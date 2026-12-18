// Arena stats for Elurín.
// Set from The Silmarillion (Of the Sindar: Dior and Elwing; "Of the Ruin of Doriath") by reading the text - brief: scripts/tmp-statsctx/181-elurin.md
// "their young sons Eluréd and Elurin" (Menegroth, after Beren's death); Elurín is the younger son ("Younger son of Dior"), twin of Eluréd and set just below him. No deeds of arms recorded: young princes of the royal house, set low for their youth.
import type { Row } from "../types.js";

export const row: Row = [
  "Elurín",        // name - exactly as the brief has it
  "Elurin",        // aliases, comma-separated, or "" - exactly as the brief has it
  "Elf",           // species - exactly as the brief has it
  "Doriath",       // faction - exactly as the brief has it
  40,              // strength - a growing boy, not yet hardened
  49,              // mental - the royal blood of Thingol, a shade below his elder twin
  29,              // weapon - no training in arms recorded
  56,              // agility - quick and light, as young things are
  4,               // experience - no battles, only the flight of the sack
  96,              // age - the younger of the "young sons", a youth not yet grown
  "Dior's younger twin, lost with his brother in the woods.",  // one short line - reuse the brief's blurb unchanged
  [4500, "I"],     // vigour is "I", "T" or "M"
];
