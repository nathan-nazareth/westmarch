// ─── Book tag fix — Mablung of Ithilien ──────────────────────────────────
// Verified against .tmp-books/*.txt corpus.
// The Third Age Mablung (mablung-of-ithilien) appears only in LOTR (l),
// not in The Silmarillion (s). The First Age Mablung (mablung) is a separate character.
// Current tag "l,s" is an over-claim; correct tag is "l".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-148",
  title: "Book tag fix — Mablung of Ithilien (remove erroneous Silmarillion tag)",
  scope: "Fix over-claim: mablung-of-ithilien tagged l,s but appears only in LOTR.",

  // ─── Characters: Mablung of Ithilien ──────────────────────────────────
  // Current tag "l,s". Corpus confirms: appears in LOTR (multiple matches in lotrCombined.txt),
  // but NOT in The Silmarillion (0 matches for this character — the Silmarillion Mablung is the Doriath elf).
  // Correct tag is "l" only.
  characters: {
    "mablung-of-ithilien": [
      "l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."
    ],
  },

  // Empty collections for fields this pack does not touch
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};