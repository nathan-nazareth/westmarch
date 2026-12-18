// Arena stats for Rómendacil I.
// Set from The Lord of the Rings, Appendix A (the Tale of Years and the king-list, .tmp-books/home/home-5.txt) by reading the text — brief: scripts/tmp-statsctx/081-romendacil-i.md
// Tarostar, Eighth King: "500. Tarostar defeats the Easterlings and takes the name of Romendakil, East-slayer"; he was born 310 and slain 541 at 231, in battle with a second invasion. Age 190 is taken at the victory the books record.
// Stats follow the Gondorian royal line (Eldacar, Aldamir: maxAge 240, M); no deed beyond the victory, so placed between Aldamir and Eldacar.
import type { Row } from "../types.js";

export const row: Row = [
  "Rómendacil I",          // name — exactly as the brief has it
  "Tarostar,Rómendacil",   // aliases, comma-separated, or "" — exactly as the brief has it
  "Man",                   // species — exactly as the brief has it
  "Gondor",                // faction — exactly as the brief has it
  78,                      // strength
  74,                      // mental
  82,                      // weapon
  72,                      // agility
  78,                      // experience
  190,                     // age
  "Eighth King; he defeated the Easterlings and took the name Rómendacil.", // blurb
  [240, "M"],              // vigour is "I", "T" or "M"
];
