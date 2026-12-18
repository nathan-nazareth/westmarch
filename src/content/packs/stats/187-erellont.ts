// Arena stats for Erellont.
// Set from The Silmarillion (Of the Voyage of Eärendil and the War of Wrath) by reading the text - brief: scripts/tmp-statsctx/187-erellont.md
// Named only once, among the three mariners who sailed all the seas beside Eärendil (Falathar, Erellont, Aerandir) and landed with him and Elwing in Eldamar: a seafaring Elf of the Havens, trusted on a long voyage, not a lord or a war-captain.
import type { Row } from "../types.js";

export const row: Row = [
  "Erellont",      // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Elf",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  64,              // strength
  70,              // mental
  68,              // weapon
  72,              // agility
  66,              // experience
  3000,            // age
  "One of Eärendil's three mariners on Vingilot.",  // one short line - reuse the brief's blurb unchanged
  [4500, "I"],     // vigour is "I", "T" or "M"
];
