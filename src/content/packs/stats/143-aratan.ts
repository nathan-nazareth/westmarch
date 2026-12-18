// Arena stats for Aratan.
// Set from The Silmarillion ("Akallabêth" and the Isildur passage: "his three elder sons, Elendur, Aratan, and Ciryon") and the Index entry "Aratan: Second son of Isildur, slain with him at the Gladden Fields" by reading the text — brief: scripts/tmp-statsctx/143-aratan.md
// The books name him only as Isildur's second son, of the company of the three elder princes, with no deed or age of his own. Judged a grown prince of the Elendili, a little below his father, above the Mortal line of Men.
import type { Row } from "../types.js";

export const row: Row = [
  "Aratan",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  72,              // strength
  76,              // mental
  78,              // weapon
  72,              // agility
  76,              // experience
  70,              // age
  "Isildur's second son, slain at the Gladden Fields.", // blurb
  [500, "T"],      // vigour is "I", "T" or "M"
];
