// Arena stats for Aranwë.
// Set from The Silmarillion (Of Tuor and the Fall of Gondolin; Index of Names) by reading the text — brief: scripts/tmp-statsctx/184-aranwe.md
// Aranwë is named only as "Elf of Gondolin, father of Voronwé" who sailed in the last of the seven ships Turgon sent into the West; the mariner's son is "Voronwé, son of Aranwé" and the sea and the mariners are his whole picture. No deeds of arms are given; he is set just below the son as a seasoned Gondolin mariner.
import type { Row } from "../types.js";

export const row: Row = [
  "Aranwë",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",           // species — exactly as the brief has it
  "Gondolin",      // faction — exactly as the brief has it
  56,              // strength
  72,              // mental
  58,              // weapon
  68,              // agility
  64,              // experience
  3200,            // age
  "Father of Voronwë, of Círdan's mariners.",  // one short line — reuse the brief's blurb unchanged
  [4500, "I"],     // vigour is "I", "T" or "M"
];
