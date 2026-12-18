// Arena stats for Húrin II.
// Set from the roll of the Ruling Stewards in the Appendix-A notes (.tmp-books/home/home-5.txt) by reading the text — brief: scripts/tmp-statsctx/118-hurin-ii.md
// "14. Hurin II. 2515 — 113 — 2628", of the Hurinionath, descended father to son; the Stewards were chosen "according to their worth", and the roll records no deed of his. Born 2515, so 90 when Hallas died in 2605: a steward's counsel and will, a little below Hallas, the line's arms kept to the mortal curve.
import type { Row } from "../types.js";

export const row: Row = [
  "Húrin II",      // name — exactly as the brief has it
  "Hurin II",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  68,              // strength
  74,              // mental
  70,              // weapon
  62,              // agility
  58,              // experience
  90,              // age
  "Fifteenth Ruling Steward.", // blurb — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M" — mortal, as the Gondorian stewards of this line (Cirion, Hallas)
];
