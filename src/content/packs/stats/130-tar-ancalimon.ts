// Arena stats for Tar-Ancalimon.
// Set from The Silmarillion (Akallabêth) by reading the text — brief: scripts/tmp-statsctx/130-tar-ancalimon.md
// Silmarillion: "Then Tar-Ancalimon, son of Atanamir, became King, and he was of like mind"; the people divided into King's Men and Faithful.
// No deeds of arms are told of him, so the numbers sit in the mid-band, a little under his father Atanamir; age 250 is a judgement (a grown king in his father's long reign), vigour T and max 500 match the Númenórean kings.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Ancalimon",  // name — exactly as the brief has it
  "",               // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",            // species — exactly as the brief has it
  "Númenor",        // faction — exactly as the brief has it
  72,               // strength
  70,               // mental
  74,               // weapon
  66,               // agility
  70,               // experience
  250,              // age
  "Fourteenth King; under him the island split into King's Men and Faithful.",  // blurb
  [500, "T"],       // maxAge, vigour
];
