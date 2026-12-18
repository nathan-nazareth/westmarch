// Arena stats for Ulwarth.
// Set from The Silmarillion (the Nirnaeth Arnoediad) by reading the text — brief: scripts/tmp-statsctx/203-ulwarth.md
// Book evidence: "The sons of Ulfang the Black were Ulfast, and Ulwarth, and Uldor the accursed; and they followed Caranthir"; at the Nirnaeth "the Men of Bör and Ulfang were marshalled and trained for war". No deed of his own is told, only his band's.
// The books give no age; 30 is a grown son of a war-chief, trained for war with the Men of Ulfang.
import type { Row } from "../types.js";

export const row: Row = [
  "Ulwarth",        // name — exactly as the brief has it
  "Ulwart",         // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "the First Age",  // faction — exactly as the brief has it
  66,               // strength
  42,               // mental
  66,               // weapon
  62,               // agility
  56,               // experience
  30,               // age
  "Ulfang's third son, traitor at the Nirnaeth.", // blurb — copied from the brief
  [90, "M"],        // vigour is "I", "T" or "M"
];
