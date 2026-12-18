// Arena stats for Findis.
// Set from The Silmarillion ("Of the Noldor"; "Finwë took Indis the Fair, a Vanya") by reading the text — brief: scripts/tmp-statsctx/191-findis.md
// The book names Indis as a Vanya and Finwë's second wife, and only Galadriel as a sister of Fingolfin's and Finarfin's line; Findis is not named in the published text. She has no deeds: a Vanyar-blooded Elf of Valinor, judged from her house and the Vanyar's peaceful standing, placed below Elenwë's band.
import type { Row } from "../types.js";

export const row: Row = [
  "Findis",        // name — exactly as the brief has it
  "",              // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",           // species — exactly as the brief has it
  "Valinor",       // faction — exactly as the brief has it
  35,              // strength
  72,              // mental
  30,              // weapon
  42,              // agility
  28,              // experience
  3500,            // age
  "Eldest child of Finwë and Indis.", // blurb — reuse the brief's blurb unchanged
  [4500, "I"],     // vigour is "I", "T" or "M"
];
