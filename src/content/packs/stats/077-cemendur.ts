// Arena stats for Cemendur.
// Set from The Silmarillion (the Gondor history) and The Lord of the Rings (Appendix A, Minas Anor and Meneldil) by reading the text — brief: scripts/tmp-statsctx/077-cemendur.md
// The books name no Cemendur at all: only the line of Meneldil son of Anárion, which "waned" as Númenórean blood thinned. No deeds, so he is set as a peaceful king of a waning line, a little below the warrior kings (Eärnil II, Castamir).
import type { Row } from "../types.js";

export const row: Row = [
  "Cemendur",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  62,              // strength
  68,              // mental
  60,              // weapon
  58,              // agility
  40,              // experience
  40,              // age
  "Second King of Gondor.", // blurb — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
