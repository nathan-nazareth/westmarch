// Arena stats for Dora Baggins.
// Set from The Lord of the Rings (Fellowship I.1 "A Long-expected Party"; Appendix C genealogy) by reading the text — brief: scripts/tmp-statsctx/011-dora-baggins.md
// Bilbo's label for her: "Dora was Drogo's sister and the eldest surviving female relative ... she was ninety-nine, and had written reams of good advice for more than half a century." Genealogy: Dora 1302-1406. No deeds of arms; a mind and a pen, a frail old body.
import type { Row } from "../types.js";

export const row: Row = [
  "Dora Baggins",  // name — exactly as the brief has it
  "Dora",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "the Shire",     // faction — exactly as the brief has it
  24,              // strength
  62,              // mental
  16,              // weapon
  20,              // agility
  22,              // experience
  99,              // age
  "Bilbo's cousin; a prolific letter-writer of the Shire.", // blurb
  [130, "M"],      // vigour is "I", "T" or "M"
];
