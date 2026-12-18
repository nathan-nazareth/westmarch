// Arena stats for Hallacar.
// Set from The Silmarillion (Akallabêth) by reading the text — brief: scripts/tmp-statsctx/225-hallacar.md
// Hallacar is not named in the four books; no deeds are told. Silmarillion (Akallabêth, line 10596): under Tar-Ancalimon the Númenóreans split into the King's Men (proud, estranged) and the Faithful; the Lords "wed late in their long lives" (line 10593).
// No deeds, so the numbers sit a shade under the Ruling Queen Tar-Ancalimë (roster 68.5): a proud lord of the realm's own house with a strong will; age 220 is a judgement; vigour T and max 500 match the Númenórean kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Hallacar",      // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",           // species — exactly as the brief has it
  "Númenor",       // faction — exactly as the brief has it
  58,              // strength
  70,              // mental
  64,              // weapon
  60,              // agility
  56,              // experience
  220,             // age
  "Husband of Tar-Ancalimë, son of Hallatan of Hyarastorni — the lord of sheep-country who would not bow to a Queen's pride.",  // blurb
  [500, "T"],      // maxAge, vigour
];
