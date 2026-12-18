// Arena stats for Morwen Steelsheen.
// Set from The Lord of the Rings (Appendix A, the Kings of the Mark: "Thengel... Thjoden"; Lossarnach in III.5) by reading the text — brief: scripts/tmp-statsctx/057-morwen-steelsheen.md
// The books never name Morwen, so there is no deed to judge by: a Gondorian queen of the Mark's house, alive after the war, so old. Numbers err low.
import type { Row } from "../types.js";

export const row: Row = [
  "Morwen Steelsheen",  // name — exactly as the brief has it
  "Morwen of Lossarnach",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Rohan",  // faction — exactly as the brief has it
  30,  // strength
  50,  // mental
  15,  // weapon
  25,  // agility
  20,  // experience
  80,  // age
  "Thengel's queen from Gondor, called Steelsheen.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],  // vigour is "I", "T" or "M"
];
