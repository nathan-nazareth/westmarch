// Arena stats for Ciryon.
// Set from The Silmarillion and The Lord of the Rings by reading the text — brief: scripts/tmp-statsctx/144-ciryon.md
// Silmarillion (Akallabêth): Isildur's "three elder sons, Elendur, Aratan, and Ciryon", slain with him at the Gladden Fields; Ciryon is the third son.
// LotR II (Boromir's account): the ruin of the Gladden Fields, Valandil "being but a child"; Ciryon has no deeds of his own, so he is a prince of Isildur's house, a trained warrior of a line of kings, placed below Huor and Barahir.
import type { Row } from "../types.js";

export const row: Row = [
  "Ciryon",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  72,              // strength
  70,              // mental
  74,              // weapon
  70,              // agility
  52,              // experience
  30,              // age
  "Isildur's third son, slain at the Gladden Fields.",  // one short line — reuse the brief's blurb unchanged
  [90, "M"],       // vigour is "I", "T" or "M"
];
