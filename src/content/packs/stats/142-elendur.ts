// Arena stats for Elendur.
// Set from The Silmarillion and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/142-elendur.md
// Silmarillion ("Of the Rings of Power"): Isildur's "three elder sons, Elendur, Aratan, and Ciryon", slain with him at the Gladden Fields, while Valandil, the youngest, stayed in Imladris. LotR II.2 (Boromir's tale): "the ruin of the Gladden Fields", Ohtar the esquire the sole witness.
// Elendur is the eldest of Isildur's warrior sons, on campaign with his father: a Dúnadan prince in his prime, not a king and not described in battle alone; numbers sit below Húrin and Beren, above the Men of Galdor's line.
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
