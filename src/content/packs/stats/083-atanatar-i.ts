// Arena stats for Atanatar I.
// Set from the Gondor king-list and Tale of Years (.tmp-books/home/home-5.txt, Appendix A notes) by reading the text — brief: scripts/tmp-statsctx/083-atanatar-i.md
// "10. Atanatar I. born 480 lived 268 years died 748" — no deed of his own is recorded. He held the realm his father Turambar won ("avenged his father, and conquered much territory eastwards"), so he sits as a steady king at Gondor's height, like his son Siriondil and the Atanatar II peer (age 60 at the Man default of 90, mortal curve).
import type { Row } from "../types.js";

export const row: Row = [
  "Atanatar I",    // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  62,              // strength
  66,              // mental
  60,              // weapon
  56,              // agility
  48,              // experience — a long inherited realm, few campaigns recorded
  60,              // age — a king in his prime; the books give 268 years, so judged at 60 as Atanatar II
  "Tenth King of Gondor.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
