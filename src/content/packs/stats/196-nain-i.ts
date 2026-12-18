// Arena stats for Náin I.
// Set from The Hobbit (ch. XVII, "Dain son of Nain") and The Lord of the Rings (Appendix A, III) by reading the text — brief: scripts/tmp-statsctx/196-nain-i.md
// Evidence: Nain is named only as Dain's father and as Durin's heir slain after the Balrog took Durin; no deeds of arms are recorded.
// A king of Durin's line in his prime: just below his son Thrain I (69.1) and near Náin II (63.8), with no recorded feat.
import type { Row } from "../types.js";

export const row: Row = [
  "Náin I",        // name — exactly as the brief has it
  "Nain I",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Dwarf",         // species — exactly as the brief has it
  "Erebor",        // faction — exactly as the brief has it
  74,              // strength
  68,              // mental
  76,              // weapon
  66,              // agility
  60,              // experience
  240,             // age
  "Son of Durin VI; he led the exiles from Moria to Erebor.", // blurb — reused from the brief
  [700, "T"],      // vigour is "I", "T" or "M"
];
