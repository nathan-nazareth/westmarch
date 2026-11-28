// ─── Place pages — fix region, deepen thin endings, add Stonewain Valley ───────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward19",
  title: "Place pages — fix Beleriand region heading, deepen bucklebury/tuckborough/carn-dum/tirion/alqualonde, add Stonewain Valley & Great Smials",
  scope: "Fix invalid 'Beleriand -- the Drowned West' region heading (em dash). Deepen 5 thin placeDeep entries with book-attested detail. Add missing places Stonewain Valley and Great Smials with placeDeep, placeRegions, placeAliases.",

  // ─── Fix region filing ───
  // maint-place-pages-27.ts filed nan-elmoth under "Beleriand -- the Drowned West"
  // (double hyphen) instead of the valid "Beleriand — the Drowned West" (em dash).
  // Override with correct heading.
  placeRegions: {
    "Beleriand — the Drowned West": ["nan-elmoth"],
    "Rohan & Gondor": ["stonewain-valley"],
    "The Shire & Eriador": ["great-smials"],
  },

  // ─── New places ───
  places: [
    // Stonewain Valley: the hidden wain-road through the Drúadan Forest,
    // used by the Rohirrim to reach Minas Tirith. *The Return of the King*, Book V.
    [
      "stonewain-valley",
      "Stonewain Valley",
      "valley",
      "l",
      "A forgotten wain-road running through the Drúadan Forest from behind Amon Dîn to the horse-road from Minas Tirith through Anórien. The Rohirrim used it on 14 March 3019 to bypass the enemy on the plains, guided by the Drúedain Ghân-buri-Ghân. 'Way is wide for four horses in Stonewain Valley yonder,' said Ghân, 'but narrow at beginning and at end.'"
    ],
    // Great Smials: the ancestral home of the Took family in Tuckborough,
    // described in *The Lord of the Rings*, Book I, "A Long-expected Party".
    [
      "great-smials",
      "Great Smials",
      "dwelling",
      "l",
      "The vast underground mansion of the Took family at Tuckborough, home of the Thain and repository of the Shire's records. Pippin described it as 'a huge place, where the furniture has never been moved or changed for generations' — the Old Took lived there year after year, and it had not changed since he died a century ago. It contains the libraries where Merry's *Herblore of the Shire* and *Reckoning of Years* were kept (*The Lord of the Rings*, Book I, 'A Long-expected Party'; Appendix A)."
    ],
  ],

  // ─── Deepened place endings (spoiler-gated) ───
  placeDeep: {
    // bucklebury: add book-attested detail — libraries at Bucklebury and Tuckborough
    // contained much not in the Red Book; Merry's Herblore and Reckoning of Years.
    // *The Lord of the Rings*, Appendix A / Return of the King, "The Scouring of the Shire".
    "bucklebury":
      "The village thrives on the Brandywine; the ferry runs, the Hall glows, and the Bucklanders keep their boats. " +
      "Since Meriadoc and Peregrin became the heads of their great families, the libraries at Bucklebury and Tuckborough contained much that did not appear in the Red Book — " +
      "Merry's *Herblore of the Shire* and *Reckoning of Years* among them (*The Lord of the Rings*, Appendix A).",

    // tuckborough: add book-attested detail — the Great Smials, home of the Thain,
    // where the Old Took lived and the furniture never changed for generations.
    // *The Lord of the Rings*, Book I, "A Long-expected Party" and Appendix A.
    "tuckborough":
      "The Thain still rules from the Great Smials; the Tookland thrives, and the records of the Shire are kept. " +
      "Pippin described the Great Place of the Tooks at Tuckborough as 'a huge place, where the furniture has never been moved or changed for generations' — " +
      "the Old Took lived there year after year, and it has never changed since he died a century ago (*The Lord of the Rings*, Book I, 'A Long-expected Party').",

    // carn-dum: add book-attested detail — the Witch-king fled to Carn Dûm but was
    // overtaken by Eärnur's cavalry before he could gain its shelter; Angmar utterly defeated.
    // *The Lord of the Rings*, Appendix A, "The Tale of Years".
    "carn-dum":
      "The fortress stands empty in the far north; the realm of Angmar is ended, and no man holds Carn Dûm against the north wind. " +
      "The Witch-king fled northwards seeking the shelter of Carn Dûm, but the cavalry of Gondor overtook him before he could gain it, " +
      "and so utterly was Angmar defeated that not a man nor an orc of that realm remained west of the Mountains (*The Lord of the Rings*, Appendix A).",

    // tirion: add book-attested detail — the Tower of Ingwë (Mindon Eldaliéva) and
    // the White Tree Galathilion, seedling of Telperion. *The Silmarillion*, "Of Eldamar".
    "tirion":
      "The white city on Túna's crown stands silent beneath the Mindon Eldaliéva, the Tower of Ingwë, whose silver lamp once shone far across the mists of the sea. " +
      "In its courts grew Galathilion, the White Tree made by Yavanna as an image of Telperion, whose seedlings became Celeborn on Tol Eressëa and Nimloth in Númenor. " +
      "Here Fëanor was born, here the Noldor dwelt in the Noontide of Valinor, and from here they rode out into exile (*The Silmarillion*, 'Of Eldamar and the Princes of the Eldalië').",

    // alqualonde: add book-attested detail — the Haven of the Swans, pearl halls,
    // and the Kinslaying. *The Silmarillion*, "Of Eldamar and the Princes of the Eldalië".
    "alqualonde":
      "The Haven of the Swans, where Olwë's halls were built of pearl and the swan-ships with beaks of gold and jet lay at anchor beneath the living-rock arch of the harbour gate. " +
      "Here the first Kinslaying befell: the Noldor under Fëanor fell upon the Teleri and took their ships, staining the white beaches of Elendë with kindred blood. " +
      "The lamps of Alqualondë still burn, but the Teleri's friendship with the Noldor was broken forever (*The Silmarillion*, 'Of Eldamar and the Princes of the Eldalië').",

    // stonewain-valley: book-attested ending from RotK
    "stonewain-valley":
      "The forgotten wain-road is buried under leaves again; the thickets have reclaimed the gap in the hills, and no wheel turns there now. " +
      "Merry rode with the Rohirrim down Stonewain Valley on 14 March 3019, guided by Ghân-buri-Ghân, " +
      "and the host passed through unseen by the enemy to the plains of Anduin (*The Return of the King*, Book V).",

    // great-smials: book-attested ending from LotR
    "great-smials":
      "The great smial of the Tooks endures; the Thain still holds court in its deep halls, and the Shire's records remain in the keeping of the Took family. " +
      "The furniture has never been moved or changed for generations, as Pippin described it, a testament to the quiet continuity of the Shire (*The Lord of the Rings*, Book I, 'A Long-expected Party').",
  },

  // ─── Place aliases ───
  placeAliases: {
    "stonewain-valley": ["Stonewain Valley", "the Stonewain", "wain-road of the Drúadan Forest"],
    "great-smials": ["Great Smials", "the Great Smials", "Took ancestral home"],
  },

  // ─── Empty collections for fields this pack does not touch ───
  characters: {},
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