// Arena stats for Tar-Alcarin.
// Set from The Silmarillion (Akallabêth, "Of the Downfall of Númenor") by reading the text — brief: scripts/tmp-statsctx/133-tar-alcarin.md
// The books name him only in the king-list (no aliases, no deeds). Between Tar-Ancalimon (14th) and Tar-Palantir (24th) the
// kings grow proud and wealthy while the Faithful are persecuted, so the stats sit in a kingly, mid-60s band, err-low for no recorded deeds.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Alcarin",   // name
  "",              // aliases
  "Man",           // species
  "Númenor",       // faction
  66,              // STR
  70,              // MENT
  68,              // WEAPON
  60,              // AGI
  62,              // EXP
  40,              // age
  "Seventeenth King of Númenor.", // blurb
  [90, "M"],       // maxAge, vigour
];
