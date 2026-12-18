// Arena stats for Arciryas.
// Set from The Return of the King (Appendix A, the Kings of Gondor) by reading the text — brief: scripts/tmp-statsctx/098-arciryas.md
// Only a genealogy: brother of King Narmakil II (slain by the Wainriders); Kalimmakil is named as "son of Arciryas the brother of Narmakil". No deeds of his own are recorded.
// Set as a prince of the royal house, below the Captains and the warriors of the Pelennor, in the band of Gondor's lesser lords.
import type { Row } from "../types.js";

export const row: Row = [
  "Arciryas",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  60,              // strength
  56,              // mental
  58,              // weapon
  54,              // agility
  50,              // experience
  45,              // age
  "Brother of King Narmacil II.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
