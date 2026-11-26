// ─── Maintenance pack 64 — Book-attribution corrections (batch 3) ──────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep with word-boundary matching.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. MABLUNG OF ITHILIEN — tag "l,s" → "l"
//    - The Silmarillion's Mablung is the elf of Doriath ("of the Heavy Hand"), a First Age figure.
//    - Mablung of Ithilien is a Third Age Ranger of Gondor, appearing only in LOTR (Two Towers, Return of the King).
//    - The entry's own deep text confirms: "'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age."
//    - Corpus: "Mablung" appears in SIL (First Age elf) and LOTR (Ranger of Ithilien) — but they are distinct people.
//    - For this specific entry (Mablung of Ithilien), "s" is an over-claim.
//
// 2. FRODO BAGGINS — tag "l" → "l,s"
//    - The Silmarillion's "Of the Rings of Power and the Third Age" explicitly names Frodo:
//      "For Frodo the Halfling, it is said, at the bidding of Mithrandir took on himself the burden..."
//    - This is a genuine under-claim: Frodo appears in the Silmarillion's final chapter.
//    - Adding "s" corrects the attribution.
//
// 3. ARAGORN — tag "l,h" → "l,h,s"
//    - The Silmarillion's "Of the Rings of Power and the Third Age" explicitly names Aragorn:
//      "He was Aragorn son of Arathorn, the nine and thirtieth heir in the right line from Isildur..."
//    - This is a genuine under-claim: Aragorn appears in the Silmarillion's final chapter.
//    - Adding "s" corrects the attribution.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-64",
  title: "Book-attribution corrections: Mablung, Frodo, Aragorn",
  scope:
    "Fix three book-tag errors: one over-claim of 's' (Mablung of Ithilien), and two under-claims of 's' (Frodo, Aragorn). All verified against corpus.",

  characters: {
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],

    "frodo-baggins": ["l,s",
      "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."],

    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."],
  },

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