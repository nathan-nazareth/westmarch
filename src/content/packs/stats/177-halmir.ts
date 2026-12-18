// Arena stats for Halmir.
// Set from The Silmarillion and The Children of Húrin by reading the text — brief: scripts/tmp-statsctx/177-halmir.md
// Silmarillion: "Halmir lord of the Haladin sent swift word to Thingol" and, with Beleg, "took an Orc-legion at unawares and destroyed it"; he gathered his men for the war but "died ere the war came".
// Children of Húrin: his son Haldir led the Men of Brethil to the Nirnaeth; his daughter Hareth wed Galdor. Placed as a seasoned lord, below Barahir, above Bregolas and Hunthor.
import type { Row } from "../types.js";

export const row: Row = [
  "Halmir",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "the First Age", // faction — exactly as the brief has it
  66,              // strength
  66,              // mental
  70,              // weapon
  62,              // agility
  66,              // experience
  58,              // age
  "Chieftain of the Haladin in the years of friendship with Doriath.", // blurb
  [90, "M"],       // vigour override pair
];
