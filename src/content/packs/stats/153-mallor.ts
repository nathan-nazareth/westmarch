// Arena stats for Mallor.
// Set from The Lord of the Rings (Appendix note on the Northern line of Kings, ending with Arvedui, last king
// at Fornost) and The Silmarillion (the kingdom of Arnor). Brief: scripts/tmp-statsctx/153-mallor.md
// The four books never name Mallor, only the kingdom and its line; no deed or word is recorded, so judged
// as a mid-line king of a dwindling realm: solid, but not a great captain.
import type { Row } from "../types.js";

export const row: Row = [
  "Mallor",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  58,              // strength
  58,              // mental
  60,              // weapon
  56,              // agility
  52,              // experience
  40,              // age
  "Third King of Arthedain.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
