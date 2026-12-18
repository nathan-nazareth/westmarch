// Arena stats for Mallor.
// Set from The Lord of the Rings (the footnote on the Northern line of Kings, ending with Arvedui; Aragorn's
// "Malbeth the Seer, in the days of Arvedui, last king at Fornost") and The Silmarillion (Arnor's realms).
// Brief: scripts/tmp-statsctx/153-mallor.md
// The four books name Mallor only in the Northern line of kings (no deed, no words); judged low as a king of a dwindling Dunadan realm.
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
