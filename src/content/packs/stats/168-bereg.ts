// Arena stats for Bereg.
// Set from The Silmarillion (Of the Coming of Men into Beleriand; Men of Estolad) by reading the text — brief: scripts/tmp-statsctx/168-bereg.md
// Bereg of the house of Béor was a leader of discontent in Estolad, who answered the Elf-friends in council and then "led a thousand of the people of Béor away southwards". The books give him words and a following, not a battle.
import type { Row } from "../types.js";

export const row: Row = [
  "Bereg",              // name — exactly as the brief has it
  "",                   // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                // species — exactly as the brief has it
  "the First Age",      // faction — exactly as the brief has it
  54,                   // strength
  58,                   // mental
  52,                   // weapon
  50,                   // agility
  46,                   // experience
  40,                   // age
  "The chieftain of the Bëorians who led a people away south rather than await the shadow.", // one short line — reuse the brief's blurb unchanged
  [90, "M"],            // vigour is "I", "T" or "M"
];
