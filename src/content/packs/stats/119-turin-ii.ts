// Arena stats for Túrin II.
// Set from The Return of the King, Appendix A (the Ruling Stewards; .tmp-books/home/home-5.txt) and the Tale of Years by reading the text - brief: scripts/tmp-statsctx/119-turin-ii.md
// Book evidence: "23. Turin II. 2815 - 99 - 2914": in 2885 "Turin fought a battle with the Haradrim in South Ithilien and defeated them with aid from Rohan"; Gondor kept "secret strongholds" in Ithilien. Judged at 70, the age of that battle; the roll gives no other deed.
// Numbers: a steward who led his men in the field and won, so WEAPON, STR and EXP sit above the administrators (Hurin II, Turgon) and below the Ithilien captains.
import type { Row } from "../types.js";

export const row: Row = [
  "Túrin II",      // name - exactly as the brief has it
  "Turin II",      // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",           // species - exactly as the brief has it
  "Gondor",        // faction - exactly as the brief has it
  74,              // strength
  72,              // mental
  74,              // weapon
  66,              // agility
  68,              // experience
  70,              // age
  "Sixteenth Ruling Steward; he won victories in harried Ithilien.", // blurb - reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M" - mortal, as the Gondorian stewards of this line (Hurin II, Hallas)
];
