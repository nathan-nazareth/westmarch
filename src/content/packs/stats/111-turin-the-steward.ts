// Arena stats for Túrin the Steward.
// Set from The Silmarillion and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/111-turin-the-steward.md
// Book evidence: the books name no deeds of Túrin I. Silmarillion: "the Stewards of the house of Mardil the Faithful ruled the city" after the line of kings failed. LotR (Faramir): "the stewards were wiser and more fortunate" than the kings. Numbers are a steward of a long, settled house: capable and learned, not a warrior-king.
import type { Row } from "../types.js";

export const row: Row = [
  "Túrin the Steward",  // name — exactly as the brief has it
  "Turin I,Túrin I",    // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "Gondor",             // faction — exactly as the brief has it
  70,                   // strength
  74,                   // mental
  66,                   // weapon
  60,                   // agility
  60,                   // experience
  50,                   // age
  "Sixth Ruling Steward.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],            // vigour is "I", "T" or "M"
];
