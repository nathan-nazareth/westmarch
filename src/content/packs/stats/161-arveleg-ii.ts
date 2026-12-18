// Arena stats for Arveleg II.
// Set from The Lord of the Rings (Appendix A: the Northern line "came to an end with Arvedui three hundred years later"; Malbeth's verse, "in the days of Arvedui, last king at Fornost") by reading the text — brief: scripts/tmp-statsctx/161-arveleg-ii.md
// Arveleg II is not named in the four canon books; they give only the Northern line's end. The numbers follow his house and realm: a Dúnedain king of a shrinking Arnor, a little under Argeleb I, with the Dúnedain lifespan (LotR Appendix A: "twice the age of the oldest of other Men") so maxAge 220 M.
import type { Row } from "../types.js";

export const row: Row = [
  "Arveleg II",    // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  66,              // strength
  72,              // mental
  70,              // weapon
  64,              // agility
  64,              // experience
  60,              // age
  "Eleventh King of Arthedain.", // blurb
  [220, "M"],      // vigour is "I", "T" or "M"
];
