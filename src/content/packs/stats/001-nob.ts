// Arena stats for Nob.
// Set from The Lord of the Rings (Fellowship, I.9 "At the Sign of The Prancing Pony") by reading the text — brief: scripts/tmp-statsctx/001-nob.md
// Nob is a hobbit servant of the inn: he serves the table, hauls the water, reports the Black Riders at the door, and with a lantern finds Merry in the road; a quick, willing lad of twenty, not a fighter.
import type { Row } from "../types.js";

export const row: Row = [
  "Nob",           // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",        // species — exactly as the brief has it
  "Bree",          // faction — exactly as the brief has it
  38,              // strength
  46,              // mental
  24,              // weapon
  52,              // agility
  14,              // experience
  20,              // age
  "A hobbit lad who helps serve at The Prancing Pony.",  // one short line — reuse the brief's blurb unchanged
  [130, "M"],      // vigour is "I", "T" or "M"
];
