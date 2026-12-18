// Arena stats for Falathar.
// Set from The Silmarillion (Of Eärendil and the Silmaril; Of the Coming of the Elves) by reading the text — brief: scripts/tmp-statsctx/186-falathar.md
// Named only as one of Eärendil's three mariners who sailed "all the seas beside him" to Eldamar; a Telerin of the Falas (Cirdan's people, "the first mariners in Middle-earth").
// No age is given: a seasoned sea-elf of the First Age, set below Cirdan's shipwright age; seasoned by long voyages, not by battle.
import type { Row } from "../types.js";

export const row: Row = [
  "Falathar",        // name — exactly as the brief has it
  "",                // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",             // species — exactly as the brief has it
  "the First Age",   // faction — exactly as the brief has it
  58,                // strength
  74,                // mental
  62,                // weapon
  64,                // agility
  72,                // experience
  3500,              // age
  "One of Eärendil's three mariners on Vingilot.",  // blurb — reuse the brief's blurb unchanged
  [4500, "I"],       // vigour is "I", "T" or "M"
];
