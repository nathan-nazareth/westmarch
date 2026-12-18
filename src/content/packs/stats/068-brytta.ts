// Arena stats for Brytta.
// Set from The Lord of the Rings, Appendix A (The Kings of the Mark) and Many Partings, plus the notes in home-3/4/5 by reading the text — brief: scripts/tmp-statsctx/068-brytta.md
// Eleventh King of the Mark, some 250 years after Brego; the books give no deeds or age. "Called Leofa, for he was loved by all; he was openhanded and a help to all the needy" (2nd ed. note), so he is a steady, well-loved king of the line of Eorl, set below the fighting marshals.
import type { Row } from "../types.js";

export const row: Row = [
  "Brytta",        // name — exactly as the brief has it
  "Brytta Léofa,Léofa", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  66,              // strength
  68,              // mental
  66,              // weapon
  62,              // agility
  60,              // experience
  45,              // age
  "Eleventh king of the Mark, beloved by his people.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
