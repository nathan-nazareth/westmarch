// Arena stats for Iorlas.
// Set from The Lord of the Rings (Return of the King, "Minas Tirith") by reading the text — brief: scripts/tmp-statsctx/217-iorlas.md
// Iorlas appears only once, as "my uncle Iorlas": Bergil, Beregond's son, says Pippin's twenty-nine years make him "old as my uncle Iorlas". No deed of his own, so he sits just below his brother Beregond and well below the captains.
import type { Row } from "../types.js";

export const row: Row = [
  "Iorlas",        // name
  "",              // aliases
  "Man",           // species
  "Gondor",        // faction
  62,              // strength — a grown man of the City's guard-stock, well below his brother Beregond
  52,              // mental — steady and sensible; no deeds to mark him out
  58,              // weapon — a trained man of arms of the City, not a captain
  56,              // agility — an ordinary soldier's quickness, in his prime
  32,              // experience — a City man who has seen some service, but no great fields
  29,              // age — "as old as my uncle Iorlas", set against Pippin's twenty-nine
  "Beregond's brother, a soldier of the city.",
  [90, "M"],
];
