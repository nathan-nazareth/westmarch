// Arena stats for Eärnil I.
// Set from the Gondor king-list in the History of Middle-earth corpus (.tmp-books/home/home-5.txt, king 13 "Earnil I") by reading the text — brief: scripts/tmp-statsctx/086-earnil-i.md
// "born 736 lived 200 years ... repaired the ancient havens of Pelargir [added: and seized and fortified Umbar, 933]... lost with many ships and men in a great storm off Umbar"; Appendix A: "it was Earnil who captured Umbar".
// Age 100 is mid-life: the taking of Umbar (933) falls in his last years (drowned 936, age 200), where a mortal's vigour has already fallen away, so the arena sets him in the prime of his navy-building. Judged a little below Eärnil II's land-victories.
import type { Row } from "../types.js";

export const row: Row = [
  "Eärnil I",        // name — exactly as the brief has it
  "",                // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",             // species — exactly as the brief has it
  "Gondor",          // faction — exactly as the brief has it
  72,                // strength
  68,                // mental
  74,                // weapon
  66,                // agility
  68,                // experience
  100,               // age — mid-life, in the prime of the navy-building (see note above)
  "Thirteenth King; he took Umbar by sea.", // blurb — reused from the brief
  [200, "M"],        // vigour is "I", "T" or "M"
];
