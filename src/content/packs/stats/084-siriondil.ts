// Arena stats for Siriondil.
// Set from The Silmarillion (Gondor's kings, Appendix) by reading the text — brief: scripts/tmp-statsctx/084-siriondil.md
// Evidence: Siriondil is not named in the four books; only the king-list genealogy (HoME 5) gives him: son of Atanatar I, eleventh King of Gondor, father of Falastur. No deeds are recorded, so he sits as a steady king of the Ship-kings' line, below the warrior-kings (Eärnil II).
import type { Row } from "../types.js";

export const row: Row = [
  "Siriondil",     // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  68,              // mental
  62,              // weapon
  60,              // agility
  58,              // experience
  40,              // age — a king in mid-life; the books give no age
  "Eleventh King of Gondor.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
