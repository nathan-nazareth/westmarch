// Arena stats for Holman Greenhand.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party") by reading the text - brief: scripts/tmp-statsctx/037-holman-greenhand.md
// "he had tended the garden at Bag End for forty years, and had helped old Holman in the same job before that" - Holman was the master gardener of Bag End, "old", before Ham Gamgee took the work over.
// Gaffer to Bilbo's party: "I'd not long come prentice to old Holman (him being my dad's cousin), but he had me up at Bag End helping him" - a respected craftsman of the Shire, but no arms, no deeds, no march.
import type { Row } from "../types.js";

export const row: Row = [
  "Holman Greenhand", // name
  "Holman", // aliases
  "Hobbit", // species
  "the Shire", // faction
  40, // strength - a working gardener's body, past his best when the Gaffer was a lad
  52, // mental - a master of his craft and respected in the family; "old Holman" was the authority at Bag End
  14, // weapon - no training in arms; a gardener with a spade and a pair of shears
  28, // agility - slow in his age, a man of the garden and not of the field
  22, // experience - a quiet, long life at Bag End; no battles, no adventures
  80, // age - "old Holman" when the Gaffer was a young apprentice; the books leave him old and at work
  "The old gardener who taught Hamfast Gamgee.",
  [130, "M"],
];
