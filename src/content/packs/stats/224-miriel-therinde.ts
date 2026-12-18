// Arena stats for Míriel Therindë.
// Set from The Silmarillion (Of Fëanor and the Unchaining of Melkor) by reading the text — brief: scripts/tmp-statsctx/224-miriel-therinde.md
// Miriel Serindé, a weaver of surpassing skill, not a warrior; she bore Fëanor, languished, was given to Irmo's gardens and passed to Mandos. No deeds of arms are told of her, so WEAPON and EXP stay low; her firm will ("hold me blameless") and the spirit she gave Fëanor set MENT.
import type { Row } from "../types.js";

export const row: Row = [
  "Míriel Therindë",  // name — exactly as the brief has it
  "Serindë",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",              // species — exactly as the brief has it
  "Tirion",           // faction — exactly as the brief has it
  55,                 // strength
  80,                 // mental
  40,                 // weapon
  50,                 // agility
  30,                 // experience
  2000,               // age
  "First wife of Finwë and mother of Fëanor, named Þerindë the broideress for her wondrous needlework.", // blurb
  [4500, "I"],        // vigour is "I", "T" or "M"
];
