// Arena stats for Folca.
// Set from The Lord of the Rings (Book VI, the funeral of Thjoden and the minstrel's roll of the Kings of the Mark) by reading the text - brief: scripts/tmp-statsctx/067-folca.md
// Folca is only a name in the roll: "Frjalaf ... and Walda, and Folca, and Folcwine, and Fengel" - the thirteenth king, son of Walda, with a mound on the east-side of the Barrowfield. No deed, battle or hunt is recorded in the books; the numbers are a king of the line of Eorl, sound in arms but untested, placed among the Mark's lesser kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Folca",         // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Rohan",         // faction - exactly as the brief has it
  66,              // strength - a king's body, a rider of the Mark
  60,              // mental - a king's presence; no recorded words or deeds
  64,              // weapon - the craft of the Mark's riders, as the house of Eorl
  62,              // agility - a rider, quick in the saddle
  50,              // experience - a king in the roll, but no battle is set down for him
  45,              // age - a grown king; the books give no age
  "Thirteenth king of Rohan; he hunted the orcs out, then died of a boar.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
