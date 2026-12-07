// Maintenance pack: small guide improvements (batch 1)
// Fix one wrong book tag, tighten two thin entries with book-attested detail.
// Rule: copy current text in full; only change what needs fixing.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-137",
  title: "Guide improvements: Damrod, Mablung of Ithilien, Forlong",
  scope: "Fix Mablung of Ithilien's book tag (remove 's'); add book-attested detail to Damrod's safe summary; tighten Forlong's safe summary and deep text with book quotes.",

  characters: {
    // Damrod: add book-attested detail to safe summary — he named the old bounds
    // of Gondor south to Umbar, and his cry "Mûmak! Mûmak!" is the one the books keep.
    "damrod": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, and one of the two set to guard the hobbits in the ferns while the Harad column was taken in the trap. He named the old bounds of Gondor south to Umbar, and his cry 'Mûmak! Mûmak!' is the one the books keep.",
      "He and Mablung named themselves 'soldiers of Gondor, and they were Rangers of Ithilien; for they were descended from folk who lived in Ithilien at one time, before it was overrun.' From such men 'the Lord Denethor chose his forayers, who crossed the Anduin secretly (how or where, they would not say) to harry the Orcs and other enemies that roamed between the Ephel Dúath and the River.' Frodo, hearing them speak the Elven-tongue together, knew them for 'Dúnedain of the South, men of the line of the Lords of Westernesse.'\n\nDamrod it was who spoke of the old days: 'In those days our bounds were away south beyond the mouths of Anduin, and Umbar, the nearest of their realms, acknowledged our sway.' When the Harad broke from the trap and the great mûmak came crashing down the slope, his cry is the one the books keep: 'Ware! Ware!' cried Damrod to his companion. 'May the Valar turn him aside! Mûmak! Mûmak!' Afterwards Faramir could account for the Southrons all — 'All the Southrons had been accounted for, save only the great mûmak: what happened to him none could say.'\n\nWhat became of Damrod afterwards the books do not say. He is not heard of again after The Two Towers, and the index at the back of the volume gives him no page in The Return of the King, where his companion has one."],

    // Mablung of Ithilien: fix book tag from "l,s" to "l" — he appears only in The Lord of the Rings
    // (The Two Towers, Book IV; The Return of the King, Book V). The "s" tag belonged to the
    // elf Mablung of Doriath in The Silmarillion, a different character entirely.
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],

    // Forlong: tighten safe summary with book-attested detail — "Forlong the Fat, Lord of Lossarnach",
    // brought "two hundreds" of men, and the Mounds of Mundburg song names him.
    "forlong": ["l",
      "Forlong the Fat, Lord of Lossarnach, who rode to Minas Tirith with two hundred axe-men and fell in the sortie on the Pelennor; the Mounds of Mundburg song names him.",
      "Old and broad as a barn door, he rode in at the city's need with his axe on his shoulder and men laughing behind him — until they learned better: 'So few! Two hundreds, what are they? We hoped for ten times the number.' He fell in the sortie to the Pelennor's ruin, hewed by axes fighting alone and unhorsed, and the lament for the fallen asks after him by name. The Mounds of Mundburg bear his name in stone: 'nor Forlong the old to the flowering vales.'"],
  },
};