// Arena stats for Hirluin.
// Set from The Lord of the Rings (Book V, ch. 4 muster at the Gate; ch. 5 Pelennor) by reading the text — brief: scripts/tmp-statsctx/072-hirluin.md
// Hirluin the Fair of the Green Hills brings three hundred green-clad men from Pinnath Gelin to the Gate, and rides with Imrahil and Eomer to the Pelennor;
// his deeds are not told, so he sits as a steady lord of the Gondor muster, just below Forlong and the great captains.
import type { Row } from "../types.js";

export const row: Row = [
  "Hirluin",          // name — exactly as the brief has it
  "Hirluin the Fair", // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",              // species — exactly as the brief has it
  "Gondor",           // faction — exactly as the brief has it
  74,                 // strength
  70,                 // mental
  76,                 // weapon
  72,                 // agility
  64,                 // experience
  45,                 // age
  "Lord of Pinnath Gelin who brought his green company to Minas Tirith.", // blurb
  [90, "M"],          // vigour is "I", "T" or "M"
];
