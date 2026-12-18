// Arena stats for Amlaith.
// Set from The Silmarillion (Of the Rings of Power and the Third Age) and The Lord of the Rings (Appendix B, Arvedui) by reading the text — brief: scripts/tmp-statsctx/151-amlaith.md
// Books never name Amlaith. Evidence: Eärendur's line ends in petty realms, Men of Westernesse "devoured one by one" (Silm.); Fornost the Dúnedain seat, Arvedui "last king at Fornost" (LotR, Malbeth's words).
import type { Row } from "../types.js";

export const row: Row = [
  "Amlaith",           // name — exactly as the brief has it
  "Amlaith of Fornost", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",               // species — exactly as the brief has it
  "Arnor",             // faction — exactly as the brief has it
  74,                  // strength
  72,                  // mental
  74,                  // weapon
  68,                  // agility
  62,                  // experience
  45,                  // age
  "First King of Arthedain after Arnor's division.", // blurb
  [90, "M"],           // vigour is "I", "T" or "M"
];
