// Arena stats for Tanta Baggins.
// Set from The Lord of the Rings (Appendix, family trees; Prologue, Bilbo's party guest list) by reading the text — brief: scripts/tmp-statsctx/018-tanta-baggins.md
// Tanta appears only in the genealogy as "Tanta Hornblower" (wife of Largo), and among the hobbit kin at Bilbo's Party ("Hornblowers" in the guest list). No deed or age is given: a grown hobbit matron of the Shire, placed just under Lobelia and among the middling Baggins kin.
import type { Row } from "../types.js";

export const row: Row = [
  "Tanta Baggins",  // name — exactly as the brief has it
  "Tanta",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",         // species — exactly as the brief has it
  "the Shire",      // faction — exactly as the brief has it
  36,               // strength
  48,               // mental
  30,               // weapon
  40,               // agility
  22,               // experience
  60,               // age
  "A Baggins cousin of Bilbo's.", // blurb
  [100, "M"],       // vigour is "I", "T" or "M"
];
