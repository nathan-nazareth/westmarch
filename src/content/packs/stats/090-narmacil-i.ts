// Arena stats for Narmacil I.
// Set from The Lord of the Rings Appendix A (Kings of Gondor) and its notes in The Peoples of Middle-earth, read in .tmp-books/home/home-5.txt — brief: scripts/tmp-statsctx/090-narmacil-i.md
// Book evidence: "lovers of ease" like his father Atanatar; in 1240 he gave the cares of state to Minalcar, the crown's work passed to the regent; "the second childless king", succeeded by his brother. No deeds in arms, so the stats sit mid-band and the age is set late, within the Man cap of 90.
import type { Row } from "../types.js";

export const row: Row = [
  "Narmacil I",    // name — exactly as the brief has it
  "Narmacil",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  60,              // mental
  62,              // weapon
  55,              // agility
  52,              // experience
  66,              // age
  "Seventeenth King; he tired of ruling and gave the sword to his nephew.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
