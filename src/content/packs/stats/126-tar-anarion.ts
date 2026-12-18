// Arena stats for Tar-Anárion.
// Set from The Silmarillion (Akallabêth, the kings of Númenor) by reading the text — brief: scripts/tmp-statsctx/126-tar-anarion.md
// The books never name an eighth king; the Akallabêth gives the realm's confident middle centuries (the kings "proud", at the "zenith of bliss", the Elf-friends still a lesser party). No deeds, so err low, just under the Tar-Ancalimon/Tar-Atanamir band.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Anárion",   // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  70,              // strength
  72,              // mental
  72,              // weapon
  66,              // agility
  62,              // experience
  250,             // age
  "Eighth King of Númenor.", // one short line — reuse the brief's blurb unchanged
  [500, "T"],      // vigour is "I", "T" or "M"
];
