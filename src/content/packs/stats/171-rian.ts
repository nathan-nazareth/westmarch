// Arena stats for Rían.
// Set from The Silmarillion, Children of Húrin and the Annals by reading the text — brief: scripts/tmp-statsctx/171-rian.md
// Book evidence: "gentle of heart and loved neither hunting nor war… a singer and a maker of songs"; wedded two months before Unnumbered Tears; fled alone into the wild, was fostered-for-son by the Grey-elves, then laid herself down on the Haudh-en-Ndengin.
import type { Row } from "../types.js";

export const row: Row = [
  "Rían",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  30,              // strength
  75,              // mental
  20,              // weapon
  35,              // agility
  20,              // experience
  25,              // age
  "Tuor's mother; she died of grief at the mound of the slain.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
