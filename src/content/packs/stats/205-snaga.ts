// Arena stats for Snaga.
// Set from The Lord of the Rings (Book IV) by reading the text — brief: scripts/tmp-statsctx/205-snaga.md
// In "The War of the Ring" Uglúk berates Snaga — "you and the other scouts ought to have your ears cut off" — a small orc scout of Shagrat's company, a bow-man of the Northerners.
// In "The Black Gate is Closed" he is "the smaller orc" who comes flying out of the turret, answers his captain's threats with "I'll put an arrow in your guts", ducks him round the roof, and is found with the whip over Frodo: insolent, quick, a veteran soldier of the Tower, never a captain.
import type { Row } from "../types.js";

export const row: Row = [
  "Snaga", // name
  "", // aliases
  "Orc", // species
  "Cirith Ungol", // faction
  64, // strength — the runt of the garrison, wiry rather than big
  45, // mental — talks back to two captains, judges the danger, holds his nerve
  66, // weapon — scout's bow, whip and knife; no captain's sword-work
  70, // agility — small, quick, darts and eludes
  56, // experience — fought for the Tower, scouted for Uglúk, survived the war
  100, // age — a runt, but long in Mordor's service
  "The small orc of the tower-fight in Cirith Ungol.",
  [200, "T"],
];
