// Arena stats for Tarannon Falastur.
// Set from The Silmarillion (Akallabêth; Pelargir as the Elf-friends' haven) and the Gondor king-list in History of Middle-earth (.tmp-books/home) by reading the text — brief: scripts/tmp-statsctx/085-tarannon-falastur.md
// The Silmarillion: the King's Men of Númenor "sailed far away to the south" and built their lordships; the Ship-king line, Falastur on, extended Gondor's shore-lands. No deeds or age are given for him; placed just under Eärnil II.
// Age 40 is a chosen plausible age (the books give none): a king in his prime who won the shore-lands.
import type { Row } from "../types.js";

export const row: Row = [
  "Tarannon Falastur",        // name — exactly as the brief has it
  "Tarannon,Falastur",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                      // species — exactly as the brief has it
  "Gondor",                   // faction — exactly as the brief has it
  68,                         // strength
  66,                         // mental
  66,                         // weapon
  58,                         // agility
  62,                         // experience
  40,                         // age
  "Twelfth King; first of the Ship-kings, builder of the great fleets.", // blurb
  [90, "M"],                  // vigour is "I", "T" or "M"
];
