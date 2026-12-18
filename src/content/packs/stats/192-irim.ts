// Arena stats for Irim.
// Set from silmarillion.txt by reading the text — brief: scripts/tmp-statsctx/192-irim.md
// Irim is not named in the four books; she is a daughter of Finwë and Indis the Vanya, sister of
// Fingolfin and Finarfin ("the children of Indis were great and glorious", Silmarillion ch. 5).
// No deeds are recorded for her, so she sits in the low band of the house, below Aredhel and Elenwë.
import type { Row } from "../types.js";

export const row: Row = [
  "Irim",          // name — exactly as the brief has it
  "Lalwen",        // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",           // species — exactly as the brief has it
  "Valinor",       // faction — exactly as the brief has it
  42,              // strength
  70,              // mental
  40,              // weapon
  52,              // agility
  44,              // experience
  1500,            // age
  "Finwë's daughter, called Lalwen; she went with her brother Fingolfin into exile.", // blurb
  [4500, "I"],     // vigour is "I", "T" or "M"
];
