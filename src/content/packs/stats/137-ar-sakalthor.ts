// Arena stats for Ar-Sakalthôr.
// Set from The Silmarillion (Akallabêth: the kings of Númenor; the Index) by reading the text — brief: scripts/tmp-statsctx/137-ar-sakalthor.md
// The text names him only as the twenty-second king and "Father of Ar-Gimilzör", reigning while the Lords of Andunié were still loyal to the sceptre; he has no deed.
// Long life (T 500) follows the Númenórean kings already on the roster: Gimilkhad of Elros' line died "before his two hundredth year", "an early death".
import type { Row } from "../types.js";

export const row: Row = [
  "Ar-Sakalthôr",  // name — exactly as the brief has it
  "Sakalthôr",     // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  64,              // strength
  62,              // mental
  62,              // weapon
  56,              // agility
  58,              // experience
  150,             // age — no age in the books; a king in the decline, father of a grown king, placed before Ar-Gimilzôr's rule
  "Twenty-second King.",  // one short line — reuse the brief's blurb unchanged
  [500, "T"],      // vigour is "I", "T" or "M"
];
