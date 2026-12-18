// Arena stats for Hador the Steward.
// Set from The Lord of the Rings (Faramir's account of the stewards, Book IV) by reading the text — brief: scripts/tmp-statsctx/112-hador-the-steward.md
// The books name no deed of this Steward; he is one of the line of Mardil who "governed the city" (loTR, Faramir: "the stewards have governed the city since that day").
// Stats sit as a Ruling Steward of Gondor's line: a high-born, Númenórean-blood lord, placed below the fighting Stewards (Faramir, Beregond) and near Castamir's band.
import type { Row } from "../types.js";

export const row: Row = [
  "Hador the Steward",  // name — exactly as the brief has it
  "",                   // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "Gondor",             // faction — exactly as the brief has it
  72,                   // strength
  74,                   // mental
  70,                   // weapon
  64,                   // agility
  62,                   // experience
  46,                   // age
  "Seventh Ruling Steward.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],            // vigour is "I", "T" or "M"
];
