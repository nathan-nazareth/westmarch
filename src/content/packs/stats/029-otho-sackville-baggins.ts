// Arena stats for Otho Sackville-Baggins.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party"; Return of the King, "The Scouring of the Shire") and The Hobbit (Ch. 1, "An Unexpected Party") by reading the text — brief: scripts/tmp-statsctx/029-otho-sackville-baggins.md
// Fellowship: the Sackville-Bagginses "disliked Bilbo and detested Frodo", came to the party only for the golden-ink card and the food, and "scowled" at the speeches; at the will Otho "snorted" and said "Foiled again!" — a grasping, pompous, sedentary hobbit with no deeds in arms, and his wife Lobelia the sharper of the two.
// Hobbit Ch. 1 and Return of the King: the Sackville-Bagginses measured Bilbo's rooms at the sale, and Otho's line "after waiting sixty years" and the genealogy (1310–1412) give his age as 102 at death; no fight is recorded for him at all.
import type { Row } from "../types.js";

export const row: Row = [
  "Otho Sackville-Baggins", // name
  "Otho", // aliases
  "Hobbit", // species
  "the Shire", // faction
  40, // strength — a comfortable, well-fed Sackville; no labour and no hard fight
  46, // mental — shrewd enough to read a will and spot a fishy affair; grasping, not wise
  30, // weapon — no practice in arms; the Sackvilles offered "bad bargain-prices", they did not fight
  36, // agility — a hobbit's quickness, but a stout, sedentary man of his house
  15, // experience — no campaigns, no fights, no deeds of his own in the books
  102, // age — the books give his age at death: "the ripe but disappointed age of 102"
  "Bilbo's cousin who expected to inherit Bag End.",
  [130, "M"],
];
