// Arena stats for Hobson Gamgee.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/050-hobson-gamgee.md
// Hobson is not named in any of the four books; he is a genealogy-only Gamgee. The numbers follow the
// Gamgee line as the books show it: Gaffer Hamfast's family of gardeners and rope-makers at Tighfield
// ("my grand-dad, and my uncle Andy ... had a rope-walk over by Tighfield many a year", Sam, LotR Book IV),
// set a little below the Gaffer (S55 M58 W48 A42 E50), with no deeds to lift him toward the Row's heroes.
import type { Row } from "../types.js";

export const row: Row = [
  "Hobson Gamgee",  // name — exactly as the brief has it
  "Hobson",         // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  38,               // strength
  40,               // mental
  30,               // weapon
  34,               // agility
  18,               // experience
  40,               // age
  "An earlier Gamgee of the family tree.",  // blurb
  [130, "M"],       // vigour is "I", "T" or "M"
];
