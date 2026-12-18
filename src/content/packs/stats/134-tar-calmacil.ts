// Arena stats for Tar-Calmacil.
// Set from The Silmarillion (Akallabêth, "Of the Downfall of Númenor") and The Letters (no. 211 note 2) by reading the text — brief: scripts/tmp-statsctx/134-tar-calmacil.md
// Evidence: Tar-Calmacil is named only as the king before Ar-Adûnakhôr (Letters 211 n.2); the Akallabêth gives no deeds for him, but describes the King's Men of his line as proud and sea-borne, with the people's fear of death growing. No age is recorded, so he sits between Tar-Ancalimon and Ar-Adûnakhôr in the 60s band, age 240 a judgement.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Calmacil",  // name — exactly as the brief has it
  "",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Númenor",  // faction — exactly as the brief has it
  68,  // strength
  66,  // mental
  68,  // weapon
  62,  // agility
  64,  // experience
  240,  // age
  "Eighteenth King; the first to take an Adûnaic throne-name as well.",  // blurb
  [500, "T"],  // maxAge, vigour
];
