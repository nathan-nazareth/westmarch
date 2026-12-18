// Arena stats for Halmir.
// Set from The Silmarillion and The Children of Húrin by reading the text — brief: scripts/tmp-statsctx/177-halmir.md
// Silmarillion (Of the Sindar / Of the Men of Brethil): "Halmir lord of the Haladin sent swift word to Thingol" and "Halmir and Beleg took an Orc-legion at unawares" — a lord who leads his people and keeps the Doriath friendship.
// Children of Húrin (Of Húrin and Huor): his children Haldir and Hareth wed into Hador's house; he gathered his men before the war and died ere it came. Set in the mid-to-upper band: below Barahir, above Bregolas and Hunthor.
import type { Row } from "../types.js";

export const row: Row = [
  "Halmir",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  64,              // strength
  64,              // mental
  68,              // weapon
  60,              // agility
  64,              // experience
  52,              // age
  "Chieftain of the Haladin in the years of friendship with Doriath.", // blurb
  [90, "M"],       // vigour override pair
];
