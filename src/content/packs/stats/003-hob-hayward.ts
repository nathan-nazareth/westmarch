// Arena stats for Hob Hayward.
// Set from The Lord of the Rings (Book VI, "The Scouring of the Shire") by reading the text — brief: scripts/tmp-statsctx/003-hob-hayward.md
// Merry knows him as "a Bucklander ... You used to be on the Hay Gate": "old Hob", a gate-keeper turned Shirriff, who refuses to take them in ("it isn't allowed") and speaks out hotly against the Chief's men. No battle or combat deed in the books, so the numbers are an aged, honest hobbit guard, not a fighter.
import type { Row } from "../types.js";

export const row: Row = [
  "Hob Hayward", // name
  "Hob", // aliases
  "Hobbit", // species
  "Bree", // faction
  45, // strength — a stout old gate-keeper, not a fighter
  45, // mental — honest and outspoken, holds his ground against Merry and the Chief's men
  35, // weapon — a guard's staff and horn; no war-craft in the books
  35, // agility — old, slow on the gate
  30, // experience — gate-duty and Shirriff work, no battles
  66, // age — "old Hob", long past his prime
  "A hobbit guard of Archet who fights in the Bree defence.",
  [130, "M"],
];
