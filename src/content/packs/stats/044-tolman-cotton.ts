// Arena stats for Tolman Cotton.
// Set from The Lord of the Rings (Return of the King, "The Scouring of the Shire") by reading the text — brief: scripts/tmp-statsctx/044-tolman-cotton.md
// Farmer Cotton of Bywater: "the chief person round here, and the sturdiest"; he blocks the road with his sons' axes and calls the hobbits to the Battle of Bywater, but his own deeds are only the raising of the Shire, not a long life of arms.
import type { Row } from "../types.js";

export const row: Row = [
  "Tolman Cotton",  // name — exactly as the brief has it
  "Tom Cotton,Farmer Cotton",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",  // species — exactly as the brief has it
  "the Shire",  // faction — exactly as the brief has it
  62,  // strength
  58,  // mental
  46,  // weapon
  40,  // agility
  25,  // experience
  60,  // age
  "Farmer Cotton of Hobbiton, whose daughter Rose married Sam Gamgee.",  // blurb
  [130, "M"],  // vigour is "I", "T" or "M"
];
