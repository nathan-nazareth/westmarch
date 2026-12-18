// Arena stats for Rían.
// Set from The Silmarillion, Children of Húrin and the Annals by reading the text — brief: scripts/tmp-statsctx/171-rian.md
// Book evidence: "gentle of heart and loved neither hunting nor war… a singer and a maker of songs" (Children of Húrin); she fled distraught into the wild, the Grey-elves of Mithrim fostered her son, and she laid herself down on the Haudh-en-Ndengin (Silmarillion, Of Túrin Turambar).
// Low WEAPON and EXP: a woman of no martial practice who never fought; MENT carries her resolve in grief, age ~25 (Huor's wife, born a year after Huor).
import type { Row } from "../types.js";

export const row: Row = [
  "Rían",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  30,              // strength
  65,              // mental
  20,              // weapon
  35,              // agility
  20,              // experience
  25,              // age
  "Tuor's mother; she died of grief at the mound of the slain.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
