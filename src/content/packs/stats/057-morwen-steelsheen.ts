// Arena stats for Morwen Steelsheen.
// Set from The Lord of the Rings (Appendix A, the Kings of the Mark; III.5 and the Lossarnach host) by reading the text — brief: scripts/tmp-statsctx/057-morwen-steelsheen.md
// The books never name her. Thengel's line (Appendix A: "Thengel... Thjoden") and Lossarnach (III.5, Forlong's husbandmen) set a Gondorian lady of the Mark's royal house: presence and will, no record of arms.
import type { Row } from "../types.js";

export const row: Row = [
  "Morwen Steelsheen",  // name — exactly as the brief has it
  "Morwen of Lossarnach",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Rohan",  // faction — exactly as the brief has it
  30,  // strength
  70,  // mental
  20,  // weapon
  35,  // agility
  30,  // experience
  60,  // age
  "Thengel's queen from Gondor, called Steelsheen.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],  // vigour is "I", "T" or "M"
];
