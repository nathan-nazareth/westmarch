// Arena stats for Tarcil.
// Set from the Northern king-list (.tmp-books/home/home-5.txt, "The Northern Line of Arnor": 6. Tarkil, T.A. 280, lived 235, died 515) and The Silmarillion ("the heirs of Isildur... their line... remained unbroken") by reading the text — brief: scripts/tmp-statsctx/147-tarcil.md
// The king-list gives him no deed; the book's Tarkil in Rivendell is Aragorn, not this king. Sits with Tarondor of Arnor (66/74/70/66/60) and Elendil's line, a notch under him for the earlier reign, with the Númenórean [500, "T"] override.
import type { Row } from "../types.js";

export const row: Row = [
  "Tarcil",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  64,              // strength
  72,              // mental
  68,              // weapon
  64,              // agility
  58,              // experience
  235,             // age
  "Sixth King of Arnor.", // blurb
  [500, "T"],      // vigour is "I", "T" or "M"
];
