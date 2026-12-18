// Arena stats for Tarondor.
// Set from The Silmarillion (Of the Rings of Power and the Third Age) by reading the text — brief: scripts/tmp-statsctx/095-tarondor.md
// The books name no deed of Tarondor (Telemnar is named only as the plague king; Tarondor is absent from LotR and Unfinished Tales).
// They give the decline he inherited: the plague, deserted forts, Osgiliath in ruin, "the blood of the Nümenóreans
// became much mingled... their power and wisdom was diminished". Err low, well below Eärnil II.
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
