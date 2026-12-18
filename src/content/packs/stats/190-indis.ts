// Arena stats for Indis.
// Set from The Silmarillion (the house of Finwë, the Noldor's princes, and the Vanyar) by reading the text — brief: scripts/tmp-statsctx/190-indis.md
// Book evidence: "Finwë took as his second wife Indis the Fair. She was a Vanya, close kin of Ingwé... golden-haired and tall"; the Vanyar are "the Fair Elves", beloved of Manwë and Varda, and she is never shown in arms — she stays in Valinor.
import type { Row } from "../types.js";

export const row: Row = [
  "Indis",        // name — exactly as the brief has it
  "",             // aliases, comma-separated, or "" — exactly as the brief has it
  "Elf",          // species — exactly as the brief has it
  "Valinor",      // faction — exactly as the brief has it
  40,             // strength
  80,             // mental
  36,             // weapon
  48,             // agility
  36,             // experience
  3900,           // age
  "Finwë's second wife, of the Vanyar; grandmother of Galadriel.", // one short line — reuse the brief's blurb unchanged
  [4500, "I"],    // vigour is "I", "T" or "M"
];
