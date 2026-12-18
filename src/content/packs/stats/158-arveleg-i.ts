// Arena stats for Arveleg I.
// Set from The Lord of the Rings, The Silmarillion and Unfinished Tales (the Tale of Years) by reading the text — brief: scripts/tmp-statsctx/158-arveleg-i.md
// Tale of Years (home-5): Arveleg I, King of Fornost, slain in battle by the Witch-king in 1409 while the Heirs of Isildur held Fornost with Lindon's aid; LotR Prologue: the last battle at Fornost with the Witch-lord of Angmar.
// Standing of a Dúnedain king of Arnor in the long war: a peer of Barahir (Man, age 50), not a Valar-level figure; age 50 at his death in battle.
import type { Row } from "../types.js";

export const row: Row = [
  "Arveleg I",               // name — exactly as the brief has it
  "Arveleg",                 // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                     // species — exactly as the brief has it
  "Arnor",                   // faction — exactly as the brief has it
  78,                        // strength
  80,                        // mental
  82,                        // weapon
  74,                        // agility
  78,                        // experience
  50,                        // age
  "Eighth King of Arthedain, slain with the burning of Amon Sûl.", // blurb
  [90, "M"],                 // vigour is "I", "T" or "M"
];
