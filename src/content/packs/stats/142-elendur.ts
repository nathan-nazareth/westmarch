// Arena stats for Elendur.
// Set from The Silmarillion and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/142-elendur.md
// Silmarillion ("Of the Rings of Power"): Isildur's "three elder sons, Elendur, Aratan, and Ciryon", slain with him at the Gladden Fields while the youngest, Valandil, stayed in Imladris. LotR II.2 (Boromir's account): "the ruin of the Gladden Fields", the three elder sons lost on campaign with their father.
// The books give no age for Elendur; 40 is a plausible prime for an eldest son on the Last Alliance campaign (Man, M, max 90). Numbers sit below Húrin and Beren (the great mortal fighters), near Barahir's and Galdor's band.
import type { Row } from "../types.js";

export const row: Row = [
  "Elendur",                 // name — exactly as the brief has it
  "Elendur son of Isildur",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                     // species — exactly as the brief has it
  "Arnor",                   // faction — exactly as the brief has it
  72,                        // strength
  66,                        // mental
  74,                        // weapon
  66,                        // agility
  66,                        // experience
  40,                        // age
  "Isildur's eldest, who fell beside him at the Gladden Fields.", // blurb
  [90, "M"],                 // vigour is "I", "T" or "M"
];
