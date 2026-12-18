// Arena stats for Tarondor.
// Set from The Silmarillion (Akallabêth, the decline of Gondor) by reading the text — brief: scripts/tmp-statsctx/095-tarondor.md
// The books name no deed of Tarondor. They give the decline he inherited: Telemnar's days, the plague, the deserted
// forts, Osgiliath in ruin, "the blood of the Nümenóreans mingled... their power and wisdom diminished". Err low, below Eärnil II.
import type { Row } from "../types.js";

export const row: Row = [
  "Tarondor",        // name — exactly as the brief has it
  "Tarondor of Gondor", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",             // species — exactly as the brief has it
  "Gondor",          // faction — exactly as the brief has it
  62,                // strength
  68,                // mental
  60,                // weapon
  56,                // agility
  52,                // experience
  30,                // age
  "Twenty-sixth King; he moved the king's seat from Osgiliath to Minas Anor.", // blurb
  [90, "M"],         // vigour is "I", "T" or "M"
];
