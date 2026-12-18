// Arena stats for Lily Baggins.
// Set from The Lord of the Rings (Appendix C, the Baggins/Goodbody genealogy) by reading the text — brief: scripts/tmp-statsctx/013-lily-baggins.md
// The book names only "Lily 1222-1312" in the family tree, with no deeds, no speech and no part in the farewell party.
// A Shire hobbit lady of a respectable family, like Largo and Dora: a mind and a home, no arms. Age 90 at her death in 1312.
import type { Row } from "../types.js";

export const row: Row = [
  "Lily Baggins",  // name — exactly as the brief has it
  "Lily Goodchild",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  34,              // strength
  50,              // mental
  14,              // weapon
  24,              // agility
  15,              // experience
  90,              // age — the genealogy's 1222–1312 SR, aged 90 when the books leave her
  "A Baggins cousin named at Bilbo's farewell speech.", // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
