// Arena stats for Meneldil.
// Set from The Silmarillion and The Lord of the Rings (Council of Elrond; Gondor's kings) by reading the text — brief: scripts/tmp-statsctx/076-meneldil.md
// Isildur "committed to him the realm of the south" as his brother's son; a Númenórean king of Anárion's line. No age is given, and no deeds — so a grown king's age, placed among the Gondor kings of his blood.
import type { Row } from "../types.js";

export const row: Row = [
  "Meneldil",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  78,              // strength
  76,              // mental
  84,              // weapon
  76,              // agility
  72,              // experience
  45,              // age
  "First King of Gondor; son of Anárion.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
