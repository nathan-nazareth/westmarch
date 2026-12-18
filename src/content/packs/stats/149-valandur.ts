// Arena stats for Valandur.
// Set from The Lord of the Rings (Appendix A, "The Heirs of Elendil": eight high kings in Arnor after Elendil and Isildur, ending with Earendur) and the Northern roll of kings in .tmp-books/home/home-5.txt ("The Northern Line of Arnor": 8. Valandur, T.A. 462, reigned 190 years, +slain 652) by reading the text — brief: scripts/tmp-statsctx/149-valandur.md
// The Fellowship (Bk II ch. 2) says the Men of Westernesse "were diminished, and their foes devoured them, and their lordship passed"; the books record no deed of his own, so he sits a little below Tarondor in the same Isildurian band, with the Númenórean [500, "T"] override.
import type { Row } from "../types.js";

export const row: Row = [
  "Valandur",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  64,              // strength
  72,              // mental
  68,              // weapon
  64,              // agility
  58,              // experience
  190,             // age
  "Eighth King of Arnor, slain in battle.", // one short line — reuse the brief's blurb unchanged
  [500, "T"],      // vigour is "I", "T" or "M"
];
