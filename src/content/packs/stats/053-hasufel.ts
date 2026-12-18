// Arena stats for Hasufel.
// Set from The Lord of the Rings (The Two Towers, Return of the King) by reading the text — brief: scripts/tmp-statsctx/053-hasufel.md
// Two Towers: Jomer gives "a great dark-grey horse" to Aragorn ("Hasufel is his name ... than Gbrulf, his late master"); "Very swift were the horses of Rohan". He is one of the guard's horses in the inner court at Helm's Deep.
// Return of the King: Hasufel is saddled for Aragorn at the Passing of the Grey Company. Not of the Mearas, so he sits below Snowmane; the books give him no age.
import type { Row } from "../types.js";

export const row: Row = [
  "Hasufel",
  "",
  "Horse",
  "Rohan",
  52, // strength — a great dark-grey war-horse of Rohan that carried Aragorn over the plains
  42, // mental — steady and willing under a stranger rider, not of the Mearas
  22, // weapon — carries his rider into the fight; the craft of war is in the rider
  80, // agility — "very swift were the horses of Rohan", though not of Shadowfax's kind
  50, // experience — the muster, the ride to Helm's Deep and the Rohirrim's hard road
  20, // age — a grown, seasoned Rohan war-horse; the books give no age
  "Éomer's horse, given to Aragorn.",
  [100, "M"],
];
