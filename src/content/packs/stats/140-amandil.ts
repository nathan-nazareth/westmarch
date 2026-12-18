// Arena stats for Amandil.
// Set from The Silmarillion (Akallabêth, the Downfall of Númenor) by reading the text — brief: scripts/tmp-statsctx/140-amandil.md
// Silmarillion: Amandil was "councillor of the King" and "so noble, and had been so mighty a captain of the sea"; the one councillor who would not fawn on Sauron, the chief of the Faithful, who sailed alone into the West to plead for Men.
// No feats of arms are told of him, so the numbers sit under his son Elendil; age 350 is a judgement (the books give none), vigour T and max 500 match the Númenórean kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Amandil",  // name — exactly as the brief has it
  "Amandil of Númenor",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Númenor",  // faction — exactly as the brief has it
  62,  // strength
  84,  // mental
  68,  // weapon
  62,  // agility
  76,  // experience
  350,  // age
  "Lord of Andúnië, last of the Faithful; he sailed West to plead for mercy.",  // blurb
  [500, "T"],  // vigour is "I", "T" or "M"
];
