// Arena stats for Ar-Gimilzôr.
// Set from The Silmarillion ("Akallabêth", "Of the Downfall of Númenor") and Unfinished Tales by reading the text — brief: scripts/tmp-statsctx/138-ar-gimilzor.md
// Evidence: "the twenty-third king was the greatest enemy of the Faithful" — forbade the Elven-tongues, let the White Tree decline, drove the Elendili east; no deeds of arms recorded, a proud and wilful king. Age ~240 (of a Númenórean's 500): his younger son Gimilkhad, "strong and ungentle", died two years short of two hundred.
import type { Row } from "../types.js";

export const row: Row = [
  "Ar-Gimilzôr",   // name — exactly as the brief has it
  "Gimilzôr",      // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  70,              // strength
  72,              // mental
  60,              // weapon
  52,              // agility
  56,              // experience
  240,             // age
  "Twenty-third King; he persecuted the Faithful and forbade the Eldarin tongues.", // blurb
  [500, "T"],      // vigour is "I", "T" or "M"
];
