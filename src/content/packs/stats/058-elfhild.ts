// Arena stats for Elfhild.
// Set from The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/058-elfhild.md
// LotR never names her: Théoden's "only child and son" Théodred is the line that matters (Meduseld, "Thjodred my son is slain").
// The name and "Elfhild of Eastfold died in childbirth" come only from the HoME note, not the four books; she has no deeds, so she sits low, near Aerin.
import type { Row } from "../types.js";

export const row: Row = [
  "Elfhild",       // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Rohan",         // faction — exactly as the brief has it
  40,              // strength
  60,              // mental
  25,              // weapon
  45,              // agility
  10,              // experience
  20,              // age
  "Théoden's queen, who died young.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
