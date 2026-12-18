// Arena stats for Arod.
// Set from The Lord of the Rings (The Two Towers, Book III; The Return of the King, Books V–VI) by reading the text — brief: scripts/tmp-statsctx/054-arod.md
// Jomer lends Arod to Legolas: "smaller and lighter, but restive and fiery", yet tame under Legolas with a spoken word; he keeps pace with Hasufel and bears Legolas and Gimli on the ride to Edoras. At the Door of Night he "stood sweating and trembling" until Legolas sang to him. No age is given: a young horse, set low.
import type { Row } from "../types.js";

export const row: Row = [
  "Arod",          // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Horse",         // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  50,              // strength
  40,              // mental
  30,              // weapon
  80,              // agility
  30,              // experience
  8,               // age
  "The horse of Rohan given to Gimli and Legolas.",  // blurb
  [100, "M"],      // vigour is "I", "T" or "M"
];
