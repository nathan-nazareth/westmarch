// Arena stats for Ecthelion II.
// Set from The Lord of the Rings (Appendix A and B, the Stewards; Thorongil service 2957–80) and The History of Middle-earth notes by reading the text — brief: scripts/tmp-statsctx/121-ecthelion-ii.md
// Born 2886, died 2984 (98 years, so maxAge 100 as for Eärnil II). Age 71 is the start of Thorongil's service, when the books show Aragorn serving under him as a soldier and Pelargir and Cair Andros fortified.
// The Steward's strength is in his lore, rule and arms (MENT, WEAPON, EXP); he is not the Elf-lord Ecthelion of the Fountain.
import type { Row } from "../types.js";

export const row: Row = [
  "Ecthelion II",  // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  74,              // strength
  82,              // mental
  78,              // weapon
  62,              // agility
  80,              // experience
  71,              // age
  "Twenty-fifth Steward; in his day a mysterious captain called Thorongil drove the Corsairs from Umbar.", // blurb — from the brief
  [100, "M"],      // vigour is "I", "T" or "M"
];
