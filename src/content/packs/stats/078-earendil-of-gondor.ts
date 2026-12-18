// Arena stats for Eärendil of Gondor.
// Set from The Lord of the Rings (Book II, "The Passing of the Grey Company") and The Silmarillion ("Of the Rings of Power") by reading the text — brief: scripts/tmp-statsctx/078-earendil-of-gondor.md
// Gandalf of the south-kingdom: "In the South the realm of Gondor long endured; and for a while its splendour grew, recalling somewhat of the might of Numenor, ere it fell. High towers that people built, and strong places, and havens of many ships; and the winged crown of the Kings of Men was held in awe by folk of many tongues." Eärendil is an early king of that line (the line "of Meneldil son of Anarion"), in the age of the Watchful Peace.
// Boromir of Gondor: "By our valour the wild folk of the East are still restrained, and the terror of Morgul kept at bay" — the arms and watch of a Gondorian king; the books record no battle of his own, so his experience is a king's, not a captain's.
// The Silmarillion: "they died, even their kings of the seed of Earendil; and the span of their lives was brief in the eyes of the Eldar" — the Dunedain's shortening span; hence an old king, 58 of 90.
import type { Row } from "../types.js";

export const row: Row = [
  "Eärendil of Gondor", // name — the Gondor king, not the mariner
  "Earendil King", // aliases
  "Man", // species
  "Gondor", // faction
  80, // strength — a Dunedain king of Gondor, tall and strong of his house
  76, // mental — a long, quiet reign; wise and self-commanded, but no great trial
  84, // weapon — trained in arms as a king's heir: sword, bow and horse
  72, // agility — a king in his prime, swift in the saddle
  56, // experience — the Watchful Peace: border war and watch, no great battle of his own
  58, // age — an old king, at the end of a long quiet reign in Gondor's early centuries
  "Fifth King of Gondor.",
  [90, "M"],
];
