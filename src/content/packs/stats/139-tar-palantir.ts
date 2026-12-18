// Arena stats for Tar-Palantir.
// Set from The Silmarillion (Akallabêth, the Kings of Númenor) by reading the text — brief: scripts/tmp-statsctx/139-tar-palantir.md
// Silmarillion, Akallabêth: Inziladûn took the name Tar-Palantir, "far-sighted both in eye and in mind"; even his foes "feared his words as those of a true-seer".
// He tended the White Tree and watched from Oromet, but no deeds of arms are told of him, so the numbers stay mid-band. Age 210 is a judgement; vigour T and max 500 match his daughter Tar-Míriel.
import type { Row } from "../types.js";

export const row: Row = [
  "Tar-Palantir",  // name — exactly as the brief has it
  "Ar-Inziladûn,Inziladûn",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Númenor",  // faction — exactly as the brief has it
  62,  // strength
  90,  // mental
  58,  // weapon
  50,  // agility
  50,  // experience
  210,  // age
  "Twenty-fourth King; he repented of his fathers' pride and was called the Far-sighted.",  // blurb
  [500, "T"],  // vigour is "I", "T" or "M"
];
