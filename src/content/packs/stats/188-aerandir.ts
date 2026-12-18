// Arena stats for Aerandir.
// Set from The Silmarillion ("Of Eärendil and the War of Wrath") and the Index entry "Aerandir 'Sea-wanderer'" by reading the text - brief: scripts/tmp-statsctx/188-aerandir.md
// One of the three mariners who "had sailed all the seas beside" Eärendil; he is named with Falathar and Erellont, sent off with the great wind, and taken into the West with Vingilot. No battle or single deed is recorded: a seaman's long experience of the voyages, a companion of the captain rather than a champion.
import type { Row } from "../types.js";

export const row: Row = [
  "Aerandir",      // name - exactly as the brief has it
  "",              // aliases, comma-separated, or "" - exactly as the brief has it
  "Elf",           // species - exactly as the brief has it
  "the First Age", // faction - exactly as the brief has it
  55,              // strength - a seaman's body, no feat of arms recorded
  70,              // mental - steadfast enough to sail beyond the confines of the world with Eärendil
  55,              // weapon - a mariner's craft, not a warrior's
  62,              // agility - quick on a sea-going ship
  60,              // experience - "sailed all the seas beside him" over long voyages
  1500,            // age - an Elf of the First Age who sailed with Eärendil through many years
  "One of Eärendil's three mariners on Vingilot.", // blurb
  [4500, "I"],     // vigour is "I", "T" or "M"
];
