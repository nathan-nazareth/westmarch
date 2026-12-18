// Arena stats for Belegorn.
// Set from The Lord of the Rings (Book V, ch. 5) and The Silmarillion (Appendix) by reading the text — brief: scripts/tmp-statsctx/109-belegorn.md
// Belegorn is not named in the books. The line of the Ruling Stewards (Mardil the Faithful's house, "the stewards have governed the city since that day")
// sets him as a high-born Gondorian lord of office with no deeds recorded: a mature man, placed below the named stewards and captains.
import type { Row } from "../types.js";

export const row: Row = [
  "Belegorn",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  64,              // strength
  68,              // mental
  66,              // weapon
  58,              // agility
  54,              // experience
  45,              // age
  "Fourth Ruling Steward.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
