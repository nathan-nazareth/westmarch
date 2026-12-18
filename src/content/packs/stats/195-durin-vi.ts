// Arena stats for Durin VI.
// Set from The Lord of the Rings (Fellowship II.4 "A Journey in the Dark": Gandalf on the mithril, "they delved too greedily and too deep, and disturbed that from which they fled, Durin's Bane"; II.5 "The Bridge of Khazad-dûm") and The Silmarillion ("Of the Dwarves": Durin "renowned in after ages") by reading the text - brief: scripts/tmp-statsctx/195-durin-vi.md
// The books give Durin VI no deed or age of his own; the Moria line is mighty ("The world was fair in Durin's Day") and he is set in the Balin/Thrór band, low under the Durin the Deathless ceiling.
import type { Row } from "../types.js";

export const row: Row = [
  "Durin VI",      // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Dwarf",         // species - exactly as the brief has it
  "Moria",         // faction - exactly as the brief has it
  74,              // strength
  72,              // mental
  78,              // weapon
  70,              // agility
  70,              // experience
  300,             // age - no age in the books; a long-lived king of the Moria line, near Balin and Thrór
  "The Durin whom the Balrog killed, ending Moria's oldest kingdom.",
  [700, "T"],      // vigour is "I", "T" or "M"
];
