// Arena stats for Hamson Gamgee.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/040-hamson-gamgee.md
// Hamson is not named in the books. The Gamgee family's rope-trade is the only evidence: Sam says rope "is in the family", with his uncle Andy (the Gaffer's eldest brother) keeping a rope-walk at Tighfield. Hamson has no deeds, so he sits low: a practical Shire hobbit, steady and unadventurous.
import type { Row } from "../types.js";

export const row: Row = [
  "Hamson Gamgee",          // name — exactly as the brief has it
  "Hamson",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                 // species — exactly as the brief has it
  "the Shire",              // faction — exactly as the brief has it
  48,                       // strength
  36,                       // mental
  32,                       // weapon
  40,                       // agility
  16,                       // experience
  46,                       // age
  "The Gaffer's eldest son; a rope-maker.", // blurb
  [130, "M"],               // vigour is "I", "T" or "M"
];
