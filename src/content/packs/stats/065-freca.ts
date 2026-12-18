// Arena stats for Freca.
// Set from The Lord of the Rings (Appendix A, The House of Eorl) and The Peoples of Middle-earth by reading the text — brief: scripts/tmp-statsctx/065-freca.md
// Freca is not named in the corpus. The books give his house: the upstart king Wulf, "not of Eorl's line", who "with help of Dunlanders tried to seize the throne" after Helm's Long Winter (home-5, the House of Eorl notes). Freca's rank is the app's own lineage; a rich lord of Dunland, not a warrior of note, so he sits below Wulf and well below the Rohan kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Freca",         // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Dunland",       // faction — exactly as the brief has it
  58,              // strength
  48,              // mental
  55,              // weapon
  42,              // agility
  48,              // experience
  42,              // age
  "The rich man of mixed blood whom Helm Hammerhand slew with one blow.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
