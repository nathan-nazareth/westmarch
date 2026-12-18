// Arena stats for Tarondor of Arnor.
// Set from the Northern king-list (.tmp-books/home/home-5.txt, "The Northern Line of Arnor"): 7. Tarondor, T.A. 372, lived 230 years, died 602; the Tale of Years gives him no deed.
// Brief: scripts/tmp-statsctx/148-tarondor-of-arnor.md. Seventh of the Isildurian kings, reigning while Arnor was still whole; no action is recorded, so he sits with Elendil's line in the 60s at arms, with age at death (230) and the Númenórean [500, "T"] override as for Elendil and Isildur.
import type { Row } from "../types.js";

export const row: Row = [
  "Tarondor of Arnor",  // name — exactly as the brief has it
  "",                   // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "Arnor",              // faction — exactly as the brief has it
  66,                   // strength
  74,                   // mental
  70,                   // weapon
  66,                   // agility
  60,                   // experience
  230,                  // age
  "Seventh King of Arnor.", // one short line — reuse the brief's blurb unchanged
  [500, "T"],           // vigour is "I", "T" or "M"
];
