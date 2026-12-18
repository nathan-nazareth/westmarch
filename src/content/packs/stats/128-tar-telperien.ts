// Arena stats for Tar-Telperiën.
// Set from The Silmarillion (Akallabêth) and Unfinished Tales by reading the text — brief: scripts/tmp-statsctx/128-tar-telperien.md
// No passage in .tmp-books names Tar-Telperiën or Tar-Súrion; the numbers follow the Sea-Kings' line (Akallabêth: kings "live many times the span of ordinary Men") and the roster's Ruling Queen Tar-Ancalimë (a proud, stubborn ruler), with the brief's "refused marriage and ruled alone" as her one act of will.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Telperiën",   // name — exactly as the brief has it
  "Telperiën",       // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",             // species — exactly as the brief has it
  "Númenor",         // faction — exactly as the brief has it
  60,                // strength
  84,                // mental
  62,                // weapon
  58,                // agility
  66,                // experience
  200,               // age
  "Tenth ruler; the second Ruling Queen of Númenor.",  // blurb — verbatim from the brief
  [500, "T"],        // vigour is "I", "T" or "M"
];
