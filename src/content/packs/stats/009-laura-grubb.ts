// Arena stats for Laura Grubb.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party") and The Hobbit (Ch. 1 and the auction at Bag End) by reading the text — brief: scripts/tmp-statsctx/009-laura-grubb.md
// Fellowship Ch. 1: "there were various Grubbs (relations of Bilbo Baggins' grandmother)" — she is named only as a Grubb by the grandmother's line, with no deeds of her own; the Bagginses "never had any adventures or did anything unexpected".
// Her house is comfortable and respectable (Mungo's wife, per the app's relation table); no arms, no campaign, no fight in the books. Judged a respectable matron of Hobbiton, err low, placed just under her husband Mungo.
import type { Row } from "../types.js";

export const row: Row = [
  "Laura Grubb", // name
  "Laura", // aliases
  "Hobbit", // species
  "the Shire", // faction
  36, // strength — a comfortable matron of a well-fed house; no labour of arms
  52, // mental — a steady will and a respectable tongue, the presence of the Baggins household
  12, // weapon — no practice in arms at all; the Shire's domestic life
  30, // agility — a hobbit's quickness, dimmed by a sedentary life in a good house
  8, // experience — a quiet life in Hobbiton; no battles or journeys in the books
  58, // age — a matron of Bungo's generation, judged in her prime; the books give no age
  "Bilbo's grandmother; the matriarch who founded the Baggins respectability.",
  [130, "M"],
];
