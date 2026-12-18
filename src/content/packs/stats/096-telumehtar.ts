// Arena stats for Telumehtar.
// Set from the books (Silmarillion appendices, The Lord of the Rings) by reading the text — brief: scripts/tmp-statsctx/096-telumehtar.md
// No book names Telumehtar; Umbar is "the nearest of their realms" that acknowledged Gondor's sway (LotR, Appendix / Pelargir),
// and Gondor's Kings are a line of Men under Eärnil. Numbers err low, calibrated against Eärnil II and Beregond.
import type { Row } from "../types.js";

export const row: Row = [
  "Telumehtar",    // name — exactly as the brief has it
  "Telumehtar Umbardacil,Umbardacil", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  70,              // strength
  68,              // mental
  74,              // weapon
  66,              // agility
  62,              // experience
  40,              // age
  "Twenty-eighth King; he retook Umbar and ended the Corsair kings.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
