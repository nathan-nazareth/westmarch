// Arena stats for Mirabella Brandybuck.
// Set from The Lord of the Rings (Prologue: the Old Took's daughters, Master Gorbadoc of Brandy Hall) and the Prologue genealogy by reading the text — brief: scripts/tmp-statsctx/033-mirabella-brandybuck.md
// Book evidence: one of the Old Took's daughters, wed to old Master Gorbadoc of Brandy Hall (LotR Prologue, Gaffer's account of Drogo's drowning); the Prologue genealogy gives her life as 1260–1360, so she is a dead matron at about 100 — a household lady, not a fighter. No deeds of arms are recorded.
import type { Row } from "../types.js";

export const row: Row = [
  "Mirabella Brandybuck",        // name — exactly as the brief has it
  "Mirabella",                   // aliases, comma-separated, or "" — exactly as the brief has it
  "Hobbit",                      // species — exactly as the brief has it
  "the Shire",                   // faction — exactly as the brief has it
  34,                            // strength
  50,                            // mental
  22,                            // weapon
  32,                            // agility
  20,                            // experience
  100,                           // age
  "The Old Took's daughter who married Gorbadoc Brandybuck.", // blurb
  [130, "M"],                    // vigour is "I", "T" or "M"
];
