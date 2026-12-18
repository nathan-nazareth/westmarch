// Arena stats for Valandil.
// Set from The Silmarillion and The Lord of the Rings (Fellowship, Bk II ch. 2) by reading the text — brief: scripts/tmp-statsctx/141-valandil.md
// Silmarillion ("Of the Rings of Power"): Valandil, Isildur's youngest son, was left in Imladris; Narsil came to his hand there and he took up Annúminas.
// LotR: Elrond recalls Ohtar bringing the shards to "Valandil, the heir of Isildur, who being but a child had remained here"; the heirs of Valandil keep the Sword in the North. No deeds of arms are recorded for him.
import type { Row } from "../types.js";

export const row: Row = [
  "Valandil",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Arnor",         // faction — exactly as the brief has it
  62,              // strength
  74,              // mental
  68,              // weapon
  62,              // agility
  42,              // experience
  24,              // age
  "Son of Isildur; the first King of Arnor to reign after the war.", // blurb
  [90, "M"],       // vigour is "I", "T" or "M"
];
