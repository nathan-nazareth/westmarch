// Arena stats for Tolman Cotton.
// Set from The Lord of the Rings (The Return of the King, "The Scouring of the Shire") by reading the text — brief: scripts/tmp-statsctx/044-tolman-cotton.md
// Sam calls him "the chief person round here, and the sturdiest"; he meets the Shirriffs with axes and sons, and marshals the Bywater hobbits. A sturdy, practical farmer and father, not a warrior of long experience, so he sits near Hamfast Gamgee.
import type { Row } from "../types.js";

export const row: Row = [
  "Tolman Cotton",  // name — exactly as the brief has it
  "Tom Cotton,Farmer Cotton",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",  // species — exactly as the brief has it
  "the Shire",  // faction — exactly as the brief has it
  60,  // strength
  52,  // mental
  45,  // weapon
  38,  // agility
  30,  // experience
  60,  // age
  "Farmer Cotton of Hobbiton, whose daughter Rose married Sam Gamgee.",  // blurb
  [130, "M"],  // vigour is "I", "T" or "M"
];
