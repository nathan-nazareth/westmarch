// Arena stats for Dudo Baggins.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party"; Appendix genealogy of the Bagginses of Hobbiton) by reading the text — brief: scripts/tmp-statsctx/012-dudo-baggins.md
// The Bagginses "never had any adventures or did anything unexpected" (Fellowship Ch. 1): a respectable, comfortable line with no deeds in arms, so WEAPON and EXP stay low.
// The genealogy gives Dudo's birth as 1311 (Shire Reckoning), so he is 90 at Bilbo's party in 1401 — an old, sedentary cousin of the older Baggins line, judged at that age.
import type { Row } from "../types.js";

export const row: Row = [
  "Dudo Baggins", // name
  "Dudo", // aliases
  "Hobbit", // species
  "the Shire", // faction
  40, // strength — an ageing, comfortable hobbit of a respectable house; not a labourer
  56, // mental — a Baggins of Hobbiton, steady and proper, though well past his prime
  14, // weapon — no practice in arms; the Bagginses never went looking for adventures
  30, // agility — slowed by ninety years, a sedentary man
  10, // experience — a quiet life in the Shire with no campaigns or fights of his own
  90, // age — born 1311, so ninety at Bilbo's party in 1401 (the last time the books show him)
  "A cousin of Bilbo's of the older Baggins line.",
  [130, "M"],
];
