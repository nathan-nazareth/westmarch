// Arena stats for Narmacil II.
// Set from the Gondor king-list in the History of Middle-earth notes (.tmp-books/home/home-5.txt, entry 29) by reading the text — brief: scripts/tmp-statsctx/097-narmacil-ii.md
// Evidence: "Men out of the East appeared of a new sort, stronger, better armed, journeying in huge wains, and fighting in chariots... Narmakil was slain in battle with their host beyond Anduin" (born 1684, slain 1856). He is a fighting king at the Wainrider war's start, a little below Ondoher; no deed beyond the battle and his son Calimehtar's later victory on Dagorlad.
// Age 60 as Ondoher: the notes give 172 years, beyond the 90-year Man span, so an old king at war is set.
import type { Row } from "../types.js";

export const row: Row = [
  "Narmacil II",   // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Gondor",        // faction — exactly as the brief has it
  74,              // strength
  70,              // mental
  78,              // weapon
  62,              // agility
  70,              // experience
  60,              // age
  "Twenty-ninth King, slain by the Wainriders.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
