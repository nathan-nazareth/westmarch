// Arena stats for Tar-Ciryatan.
// Set from The Silmarillion (Akallabêth, "Of the Downfall of Númenor") by reading the text — brief: scripts/tmp-statsctx/129-tar-ciryatan.md
// "These things took place in the days of Tar-Ciryatan the Shipbuilder... they were proud men, eager for wealth, and they laid the men of Middle-earth under tribute, taking now rather than giving." No battle or deed of arms is told of him; the Pride-and-Glory age that began the forging of arms is only a background, so the numbers sit in the mid-band, a shade under the warrior-kings.
// Age 240 is a judgement (a grown king in a long-lived line); vigour T and max 500 match the Númenórean kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Ciryatan",  // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  66,              // strength
  62,              // mental
  62,              // weapon
  58,              // agility
  60,              // experience
  240,             // age
  "Twelfth King, the Ship-builder who began to tax Middle-earth.",  // blurb
  [500, "T"],      // maxAge, vigour
];
