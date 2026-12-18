// Arena stats for Lotho Sackville-Baggins.
// Set from The Lord of the Rings (Appendix F family tree: Lotho 1364-1419; "Chief" at Bag End, Ch. "The Scouring of the Shire") by reading the text — brief: scripts/tmp-statsctx/030-lotho-sackville-baggins.md
// The book shows a sandy-haired, grasping hobbit who ran the Shire through hired Men and never once fights in person; his mother Lobelia is the only Sackville with arms to speak of. He is a bully's clerk, not a soldier: low WEAPON and EXP, middling body, a feeble mind taken in by Saruman.
import type { Row } from "../types.js";

export const row: Row = [
  "Lotho Sackville-Baggins",  // name — exactly as the brief has it
  "Lotho,The Pimple",         // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                   // species — exactly as the brief has it
  "the Shire",                // faction — exactly as the brief has it
  36,                         // strength
  42,                         // mental
  28,                         // weapon
  38,                         // agility
  12,                         // experience
  55,                         // age
  "The Sackville-Baggins heir who sold the Shire to Saruman and was called the Pimple.", // blurb
  [130, "M"],                 // vigour is "I", "T" or "M"
];
