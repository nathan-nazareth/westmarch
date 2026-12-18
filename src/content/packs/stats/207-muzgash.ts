// Arena stats for Muzgash.
// Set from The Lord of the Rings (Book IV) by reading the text — brief: scripts/tmp-statsctx/207-muzgash.md
// In "The Choices of Master Samwise" Snaga tells Shagrat: "Lagduf and Muzgash ran through, but they were shot... And they were the last" — a garrison orc of the Tower, one of the rank and file who broke out with Lagduf and died in the gate.
// Nothing in the books singles him out beyond that: no captain's rank, no deed of his own, so he sits among the Tower's common soldiers, a little below Shagrat and Gorbag.
import type { Row } from "../types.js";

export const row: Row = [
  "Muzgash", // name
  "", // aliases
  "Orc", // species
  "Cirith Ungol", // faction
  66, // strength — a garrison orc, sturdy as the rest of the Tower's soldiery
  40, // mental — followed Lagduf's lead; no sign of a mind of his own
  62, // weapon — ordinary soldier's blade and bow, no captain's skill
  66, // agility — ran through the gate, quick enough to get out of the court
  52, // experience — a veteran of the Tower's fighting against the Morgul-rats
  90, // age — a soldier of the garrison, not young, not old
  "Lagduf's companion in the breakout that failed.",
  [200, "T"],
];
