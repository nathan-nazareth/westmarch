// Arena stats for Daisy Gamgee.
// Set from The Lord of the Rings (Fellowship, the Shire chapters; Return of the King, Sam's "the Gaffer and Marigold and all") by reading the text — brief: scripts/tmp-statsctx/042-daisy-gamgee.md
// The books never name Daisy Gamgee; the Gamgees are a Bagshot Row household of gardeners ("Old Gaffer Gamgee got two sacks of potatoes"), with no deeds in arms. The appendix's "Daisy 1350" sits in the Brandybuck/Baggins tree beside Frodo and Primula, so it is not evidence for this Daisy.
// Age is not given; judged at 45, a grown eldest daughter (the Gaffer is "getting old" in the Shire chapters).
import type { Row } from "../types.js";

export const row: Row = [
  "Daisy Gamgee", // name
  "", // aliases
  "Hobbit", // species
  "the Shire", // faction
  40, // strength — a gardener's household, hale enough for garden work; no labour singled out
  50, // mental — sensible, keeps house "like a good Gamgee"; no recorded wit or courage
  16, // weapon — no practice in arms anywhere in the books
  36, // agility — an ordinary hobbit's quickness, nothing remarked
  12, // experience — a settled Shire life; no campaigns, no fights
  45, // age — not given in the books; a married eldest daughter of the Gaffer
  "Sam's eldest sister.", // blurb
  [130, "M"],
];
