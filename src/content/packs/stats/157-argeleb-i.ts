// Arena stats for Argeleb I.
// Set from The Lord of the Rings and The Silmarillion by reading the text — brief: scripts/tmp-statsctx/157-argeleb-i.md
// Book evidence: Strider on Weathertop (LotR): the Men of the West "defended the hills for a while against the evil that came out of Angmar", and the Amon Sûl watch-tower was built "in the first days of the North Kingdom" (Silmarillion index: Amon Sûl "in the Kingdom of Arnor").
// Argeleb I is not named in the four books; the numbers follow his house and realm. The Dúnedain of the North lived to twice the age of other Men (LotR Appendix A), so maxAge 220 M; he is a king of a shrinking realm, placed a little under Aragorn.
import type { Row } from "../types.js";

export const row: Row = [
  "Argeleb I",        // name — exactly as the brief has it
  "Argeleb",          // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",              // species — exactly as the brief has it
  "Arnor",            // faction — exactly as the brief has it
  68,                 // strength
  74,                 // mental
  74,                 // weapon
  66,                 // agility
  68,                 // experience
  60,                 // age
  "Seventh King of Arthedain; he claimed the whole North-kingdom and died for it.",  // blurb
  [220, "M"],         // vigour is "I", "T" or "M"
];
