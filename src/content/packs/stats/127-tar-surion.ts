// Arena stats for Tar-Súrion.
// Set from The Silmarillion (Akallabêth, "Of the Downfall of Númenor") by reading the text — brief: scripts/tmp-statsctx/127-tar-surion.md
// The books never name Tar-Súrion; the corpus has no hit for him. The Akallabêth's middle kings are "proud" and at the "zenith of bliss", but no deeds of arms are told, so he sits a shade under Tar-Anárion, in the mid-band of the sea-kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Súrion",    // name — exactly as the brief has it
  "Tar-Súrion",    // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  68,              // strength
  72,              // mental
  70,              // weapon
  64,              // agility
  60,              // experience
  240,             // age
  "Ninth King of Númenor.", // one short line — reuse the brief's blurb unchanged
  [500, "T"],      // vigour is "I", "T" or "M"
];
