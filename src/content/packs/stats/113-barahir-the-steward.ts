// Arena stats for Barahir the Steward.
// Set from The Lord of the Rings (Prologue, "Note on the Shire Records": the Thain's Book, whose Tale of Aragorn and Arwen "is stated to have been written by Barahir, grandson of the Steward Faramir") by reading the text - brief: scripts/tmp-statsctx/113-barahir-the-steward.md
// The books give him no battle or deed: only that he is a lettered grandson of Faramir in the House of the Stewards, who set down the tale of Aragorn and Arwen. The "Eighth Ruling Steward" of the app's blurb is not in the books; the numbers are a learned Gondorian lord, not a warrior.
import type { Row } from "../types.js";

export const row: Row = [
  "Barahir the Steward",  // name - exactly as the brief has it
  "",                     // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",                  // species - exactly as the brief has it
  "Gondor",               // faction - exactly as the brief has it
  45,                     // strength - a Steward's kin of Gondor, bred to the body; no feats recorded
  70,                     // mental - the scholar of the house who wrote the Tale of Aragorn and Arwen
  42,                     // weapon - schooled as a lord of Gondor; no war-craft in the books
  45,                     // agility - a man of the city, not a rider or ranger
  22,                     // experience - no campaign or battle is recorded for him
  45,                     // age - a grown man writing long after King Aragorn's passing
  "Eighth Ruling Steward.", // blurb - verbatim from the brief
  [90, "M"],              // vigour is "I", "T" or "M" - Man default
];
