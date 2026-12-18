// Arena stats for Malvegil.
// Set from The Lord of the Rings (Fornost, Amon Sul, the Dúnedain of the North) and the Tale of Years
// by reading the text — brief: scripts/tmp-statsctx/156-malvegil.md
// The books name him only in the genealogy: a mortal Dúnedain king of Arthedain, in a disunited North
// facing Angmar. No deeds are recorded, so the numbers sit in the middle band for a northern king.
import type { Row } from "../types.js";

export const row: Row = [
  "Malvegil",        // name — exactly as the brief has it
  "",                // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",             // species — exactly as the brief has it
  "Arnor",           // faction — exactly as the brief has it
  70,                // strength
  72,                // mental
  74,                // weapon
  64,                // agility
  68,                // experience
  45,                // age
  "Sixth King of Arthedain.", // blurb — reuse the brief's blurb unchanged
  [90, "M"],         // vigour is "I", "T" or "M"
];
