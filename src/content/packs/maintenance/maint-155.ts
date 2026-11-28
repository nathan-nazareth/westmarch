// ─── Maintenance pack 155 ─────────────────────────────────────────────────
// Book-tag corrections and small text improvements for four characters.
//
// Verified against .tmp-books corpus (LOTR, Appendices, Silmarillion):
//   • Bolg: appears in The Hobbit (Battle of Five Armies) AND LOTR Appendices
//     (App. A: "led by Bolg, son of that Azog whom Dáin slew") → "h,l"
//   • Golfimbul: appears in The Hobbit (Battle of Greenfields); name absent
//     from LOTR corpus (only the battle is mentioned) → "h"
//   • Mablung-of-ithilien: Third Age Ranger of Ithilien; the "Heavy Hand"
//     epithet belongs to the First Age elf Mablung of Doriath → "l"
//   • Thorondor: appears in Silmarillion (First Age) AND LOTR (mentioned
//     as ancestor of Gwaihir: "descendants of old Thorondor") → "l,s"
//
// Also removed unverified "Mount Gram" claim for Golfimbul (not in corpus).
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-155",
  title: "Book-tag corrections: Bolg, Golfimbul, Mablung, Thorondor",
  scope:
    "Fix four books tags to match corpus: Bolg h→h,l; Golfimbul h,l→h; Mablung-of-ithilien l,s→l; Thorondor s→l,s. Remove unverified 'Mount Gram' from Golfimbul deep.",

  characters: {
    // Bolg: add 'h' tag (The Hobbit Battle of Five Armies) alongside 'l' (LOTR Appendices)
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],

    // Golfimbul: remove 'l' tag (name not in LOTR corpus; only Battle of Greenfields is mentioned)
    // Also remove unverified "Mount Gram" detail from deep text
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    // Mablung-of-ithilien: remove 's' tag (the First Age Mablung of Doriath is a different person)
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],

    // Thorondor: add 'l' tag (mentioned in LOTR as ancestor of Gwaihir)
    "thorondor": ["l,s",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's own face and carried Fingolfin's body down from the gates of Angband.",
      "Three times he served the great: the rescue of Maedhros from Thangorodrim, the bearing of Fingolfin's body from Angband's gates — Morgoth's face he scarred as he passed — and the carrying of Beren and Lúthien out of Angband itself when its halls were roused. When Gondolin fell, his eagles sheltered the flight of its survivors. He passed out of the tales at the First Age's end; his house diminished after, and by the Third Age his like were smaller — but the blood ran on in Gwaihir's line."],
  },
};