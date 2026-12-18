// Arena stats for Hathaldir.
// Set from The Silmarillion (the Dagor Bragollach passage: Barahir's twelve, "Hathaldir the young", "Outlaws without hope") by reading the text - brief: scripts/tmp-statsctx/221-hathaldir.md
// The books name him once, among the twelve men left to Barahir after the Dagor Bragollach, and index him as "Hathaldir Called the Young"; no deed is recorded. He is the youngest of a hunted outlaw band, so the numbers are a young man trained in the house's service and seasoned only by the wild, below his elders such as Baragund and Belegund.
import type { Row } from "../types.js";

export const row: Row = [
  "Hathaldir",         // name - exactly as the brief has it
  "Hathaldir the Young", // aliases, comma-separated, or "" - exactly as the brief has it
  "Man",               // species - exactly as the brief has it
  "the First Age",     // faction - exactly as the brief has it
  42,                  // strength - a young man of the house; no feats recorded
  40,                  // mental - held to the band's desperate resolve, but young
  44,                  // weapon - a faithful servant of Barahir's house, trained to arms
  50,                  // agility - quick on the moors, as the band's hunted life demanded
  30,                  // experience - a season or two of the hunt on Dorthonion, the youngest of the twelve
  17,                  // age - "the young"; a youth among grown men, not yet a warrior of standing
  "The youngest of Barahir's outlaw band.", // blurb - verbatim from the brief
  [90, "M"],           // vigour is "I", "T" or "M" - Man default
];
