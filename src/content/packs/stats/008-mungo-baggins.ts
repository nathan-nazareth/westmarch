// Arena stats for Mungo Baggins.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party") and The Hobbit (Ch. 1) by reading the text — brief: scripts/tmp-statsctx/008-mungo-baggins.md
// Fellowship Ch. 1: "The Bagginses had lived in the neighbourhood of The Hill for time out of mind, and people considered them very respectable, not only because most of them were rich, but also because they never had any adventures or did anything unexpected" — wealth and steady self-command, but no deeds in arms at all.
// The same chapter: "the Tooks were not as respectable as the Bagginses, though they were undoubtedly richer", and Belladonna Took became "Mrs. Bungo Baggins" — Mungo's son Bungo, whose son was Bilbo; a solid, comfortable Baggins of Hobbiton, judged in his prime at 60.
import type { Row } from "../types.js";

export const row: Row = [
  "Mungo Baggins", // name
  "Mungo", // aliases
  "Hobbit", // species
  "the Shire", // faction
  46, // strength — a solid, well-fed Baggins of a good house; comfortable, not a fighter
  58, // mental — respectable to the marrow: "you could tell what a Baggins would say on any question without the bother of asking him"
  18, // weapon — the Bagginses "never had any adventures or did anything unexpected"; no practice in arms
  36, // agility — quick and nimble as any hobbit, but a sedentary man of his house
  12, // experience — a long, quiet life at Bag End; no campaigns, no fights of his own
  60, // age — in his prime when his son Bungo married; the books leave him long dead, so he is judged in his prime
  "Bilbo's grandfather in the Baggins line.",
  [130, "M"],
];
