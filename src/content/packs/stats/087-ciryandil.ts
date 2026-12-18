// Arena stats for Ciryandil.
// Set from The Silmarillion (Umbar taken by the Sea-kings; Eärnil's Gondor) and the History of Middle-earth king-list note (Kiryandil, slain 1015 in battle with Harad over Umbar) by reading the text — brief: scripts/tmp-statsctx/087-ciryandil.md
// The four books name only Umbar and the navy of Gondor; his reign is attested in the king-list note, which gives him 195 years and a death in battle, so a prime age of 45 is used.
import type { Row } from "../types.js";

export const row: Row = [
  "Ciryandil",     // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  66,              // strength
  62,              // mental
  68,              // weapon
  58,              // agility
  60,              // experience
  45,              // age
  "Fourteenth King, the Ship-king slain defending Umbar.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
