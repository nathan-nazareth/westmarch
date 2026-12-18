// Arena stats for Tanta Baggins.
// Set from The Lord of the Rings (Prologue, Bilbo's party guest list; Appendix, Hobbit family tree) by reading the text — brief: scripts/tmp-statsctx/018-tanta-baggins.md
// Tanta is named only in the Appendix tree as "Tanta Hornblower", and the Hornblowers are among the distant kin at Bilbo's Party; no deed or age is given. A grown hobbit matron of the Shire, placed just under Lobelia among the minor Baggins kin.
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
