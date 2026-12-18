// Arena stats for Hasufel.
// Set from The Lord of the Rings (The Two Towers, Return of the King) by reading the text — brief: scripts/tmp-statsctx/053-hasufel.md
// Two Towers: Jomer gives "a great dark-grey horse" to Aragorn ("Hasufel is his name ... better fortune than Gbrulf, his late master"); Hasufel carries Aragorn over the plains with Legolas on Arod, "Very swift were the horses of Rohan".
// Return of the King: Hasufel bears Aragorn from Edoras; he is one of the guard's horses in the inner court at Helm's Deep. He is a fine Rohan war-horse but not of the Mearas, so he sits below Snowmane.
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
  10, // age — a prime, seasoned Rohan horse; the books give no age
  "Éomer's horse, given to Aragorn.",
  [100, "M"],
];
