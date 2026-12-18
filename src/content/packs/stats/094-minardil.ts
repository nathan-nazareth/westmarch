// Arena stats for Minardil.
// Set from The Lord of the Rings Appendix A (the kings of Gondor) and the Tale of Years in The History of Middle-earth, Unfinished Tales ("Note on the Kings") by reading the text — brief: scripts/tmp-statsctx/094-minardil.md
// Roll of kings: "25. Minardil. born 1454 lived 180 years +slain 1634 ... Learning through spies that Minardil was at Pelargir ... slew the king, ravaged Pelargir" — a long-lived Numenorean-blooded king; the books give his age (180) and no deed of arms of his own, so his stats are a king's, not a captain's.
import type { Row } from "../types.js";

export const row: Row = [
  "Minardil",  // name — exactly as the brief has it
  "",  // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",  // species — exactly as the brief has it
  "Gondor",  // faction — exactly as the brief has it
  74,  // strength — a Gondorian king of the Dúnedain line, well-built and hardy
  78,  // mental — a king who held the realm in order, with a steward (Hurin) at his side
  76,  // weapon — trained in arms as a king's heir in the wars with Harad and Umbar
  66,  // agility — a king in his full years, not a ranger
  56,  // experience — the crushing of Harad and Umbar was his father's work; his own war was small
  180,  // age — the books give his life as 180 years (born 1454, slain 1634)
  "Twenty-fifth King, slain at Pelargir by the Corsairs.",  // one short line — reuse the brief's blurb unchanged
  [220, "M"],  // vigour is "I", "T" or "M" — Dúnedain lifespan (220), the book's own length of his line
];
