// Arena stats for Hyarmendacil II.
// Set from the Appendix A king-list (home-5 notes) by reading the text — brief: scripts/tmp-statsctx/092-hyarmendacil-ii.md
// Vinyarion, 24th king, "took the name Hyarmendakil II, after a great victory over Harad in vengeance for his father" (1551, age 160);
// his father Aldamir fell to the Harad kings and Umbar's rebels. A Gondorian Man: lifespan override 240M (as Eldacar), age at the victory.
import type { Row } from "../types.js";

export const row: Row = [
  "Hyarmendacil II",  // name — exactly as the brief has it
  "",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",              // species — exactly as the brief has it
  "Gondor",           // faction — exactly as the brief has it
  80,                 // strength
  76,                 // mental
  84,                 // weapon
  72,                 // agility
  78,                 // experience
  160,                // age
  "Twenty-third King, victor at the Poros.", // blurb — reused from the brief
  [240, "M"],         // vigour is "I", "T" or "M"
];
