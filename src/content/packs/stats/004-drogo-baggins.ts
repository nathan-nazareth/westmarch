// Arena stats for Drogo Baggins.
// Set from The Lord of the Rings (Fellowship, "A Long-expected Party") by reading the text — brief: scripts/tmp-statsctx/004-drogo-baggins.md
// Gaffer Gamgee: "Mr. Drogo Baggins ... there was never much to tell of him, till he was drownded"; he married Primula Brandybuck and "went out boating on the Brandywine River" — a sociable, well-fed hobbit (Noakes: "it was Drogo's weight as sunk the boat"), no deeds in arms.
// Age is not given in the books; judged at 38, a married man with a small son (Frodo, "only a child") at his death.
import type { Row } from "../types.js";

export const row: Row = [
  "Drogo Baggins", // name
  "Drogo", // aliases
  "Hobbit", // species
  "the Shire", // faction
  40, // strength — heavy of build ("Drogo's weight"), but no labourer or fighter
  50, // mental — respectable and sociable, a married hobbit of good standing; not remarked for wit
  16, // weapon — no practice in arms recorded anywhere in the books
  34, // agility — a hobbit's quickness on the water, but nothing of note
  10, // experience — a quiet life of dinners and boats; no campaigns, no fights
  38, // age — a married man with a young son when drowned; not given in the books
  "Frodo Baggins' father; a well-to-do Baggins who loved boats and food.",
  [130, "M"],
];
