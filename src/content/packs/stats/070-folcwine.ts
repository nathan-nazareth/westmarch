// Arena stats for Folcwine.
// Set from The Lord of the Rings and the Tale of Years (History of Middle-earth) by reading the text — brief: scripts/tmp-statsctx/070-folcwine.md
// LotR's Golden Hall roll names him the fourteenth king of the Mark, "great-grandfather of Théoden", with no deed recorded.
// The Tale of Years (2885) has his sons Folcred and Fastred fall in Gondor's service against Harad: a house of fighting men, a king old enough to have grown sons.
import type { Row } from "../types.js";

export const row: Row = [
  "Folcwine",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  60,              // strength
  56,              // mental
  62,              // weapon
  56,              // agility
  60,              // experience
  55,              // age
  "Fourteenth king; he repaid Gondor's old debt with his sons.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
