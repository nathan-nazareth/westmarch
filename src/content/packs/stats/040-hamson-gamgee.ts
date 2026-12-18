// Arena stats for Hamson Gamgee.
// Set from The Lord of the Rings (Fellowship, "Concerning Hobbits"; Book I ch. 2 and Book I ch. 3 Sam's rope talk) and The Lord of the Rings (Shire-folk, Gamgee family)
// by reading the text — brief: scripts/tmp-statsctx/040-hamson-gamgee.md
// Hamson is not named in the books. The family's rope-trade is: Sam says rope "is in the family", his uncle Andy (the Gaffer's eldest brother) kept a rope-walk at Tighfield. Hamson is the Gaffer's eldest son, a working rope-maker — no deeds, so set low, a practical Shire hobbit.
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
