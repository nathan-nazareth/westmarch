// ─── Place pages — deepen thin endings, add missing edhellond ───────────────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward17",
  title: "Place pages — deepen thin endings (aelin-uial, aglon, andram, crissaegrim, ered-gorgoroth, ered-wethrin), add edhellond",
  scope: "Small, verified increments only: deepen 6 thin pages with one book-attested detail each, add 1 missing place (edhellond) with placeDeep, placeRegions, placeAliases.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  // Fix: cuivienen and helcar were filed under invalid "The Far East" heading.
  // They lie in the far east of Middle-earth, north of Rhûn beneath the Orocarni —
  // file under "Harad, Khand & Rhûn" (valid BASE_PLACE_REGIONS key).
  // Add: edhellond under "Beleriand — the Drowned West".
  placeRegions: {
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Beleriand — the Drowned West": ["edhellond"],
    "Rohan & Gondor": ["ered-nimrais"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    // Edhellond: the ancient Elven haven at the mouth of the Morthond in Belfalas.
    // Mentioned in LotR appendices as a haven whence ships sailed for Valinor
    // in the days of Amroth and Nimrodel. *The Lord of the Rings*, Appendix A.
    [
      "edhellond",
      "Edhellond",
      "haven",
      "l",
      "The ancient Elven haven at the mouth of the Morthond in Belfalas, also called the Elven-haven of Belfalas. In the Third Age it was long abandoned, its quays rotted and its towers fallen. The name means 'Elf-haven' in Sindarin. It is remembered in the LotR appendices as a haven of the Elves of old, whence ships sailed for Valinor in the days of Amroth and Nimrodel."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // edhellond deep ending with book-attested detail
    "edhellond":
      "The white quays are gone; the Morthond flows on, and no Elven-ship has sailed from Edhellond since Amroth's day. " +
      "Amroth of Lórien waited here for Nimrodel's ship that never came; he cast himself into the sea and was lost, " +
      "and the last Elven-ships of Belfalas departed from these shores (*The Lord of the Rings*, Appendix A).",

    // aelin-uial deepened with one book-attested detail: the Twilight Meres
    // where Beren passed through Doriath unhindered. *The Silmarillion*, "Of Beren and Lúthien".
    "aelin-uial":
      "The mists still cling; the enchantment of Doriath held, and no creature of Morgoth crossed the Meres. " +
      "Beren passed through Doriath unhindered, and came at length to the region of the Twilight Meres, and the Fens of Sirion; " +
      "leaving Thingol's land he climbed the hills above the Falls of Sirion (*The Silmarillion*, \"Of Beren and Lúthien\").",

    // aglon deepened with one book-attested detail: the Pass of Aglon,
    // chief gate of the March of Maedhros, held by Celegorm and Curufin.
    // *The Silmarillion*, "Of the Return of the Noldor".
    "aglon":
      "A bitter wind blew ever through it from the north; the Pass of Aglon was forced, though with great cost to the hosts of Morgoth. " +
      "Celegorm and Curufin fortified Aglon and held it with great strength, and all the land of Himlad southward between the River Aros " +
      "and his tributary Celon that came from Himring (*The Silmarillion*, \"Of the Return of the Noldor\").",

    // andram deepened with one book-attested detail: the Long Wall from
    // Nargothrond to Ramdal, the dividing fall of Sirion.
    // *The Silmarillion*, "Of the Return of the Noldor".
    "andram":
      "This dividing fall was named Andram, the Long Wall, from Nargothrond to Ramdal, the Wall's End, in East Beleriand. " +
      "South of the Andram, between Sirion and Gelion, was a wild land of tangled forest in which no folk went, " +
      "save here and there a few Dark Elves wandering; Taur-im-Duinath it was named, the Forest between the Rivers (*The Silmarillion*, \"Of the Return of the Noldor\").",

    // crissaegrim deepened with one book-attested detail: abode of eagles,
    // Thorondor's eyries, whence he rescued Fingolfin's body.
    // *The Silmarillion*, "Of the Ruin of Beleriand and the Fall of Fingolfin".
    "crissaegrim":
      "Thorondor King of Eagles brought the tidings to Gondolin, and to Hithlum afar off. And Morgoth took the body of the Elven-king " +
      "and would cast it to his wolves; but Thorondor came hasting from his eyrie among the peaks of the Crissaegrim, " +
      "and he stooped upon Morgoth and marred his face (*The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\").",

    // ered-gorgoroth deepened with one book-attested detail: Mountains of Terror,
    // where Ungoliant fled and her foul offspring lurked.
    // *The Silmarillion*, "Of the Return of the Noldor".
    "ered-gorgoroth":
      "The sheer precipices of Ered Gorgoroth, Mountains of Terror, fell down from high Dorthonion. " +
      "Thither, as was earlier told, Ungoliant had fled from the whips of the Balrogs, and there she dwelt a while, " +
      "filling the ravines with her deadly gloom; and there still, when she had passed away, her foul offspring lurked " +
      "and wove their evil nets (*The Silmarillion*, \"Of the Return of the Noldor\").",

    // ered-wethrin deepened with one book-attested detail: Shadowy Mountains
    // that withstood the torrent of fire in the Dagor Bragollach.
    // *The Silmarillion*, "Of the Ruin of Beleriand and the Fall of Fingolfin".
    "ered-wethrin":
      "The strength and height of the Shadowy Mountains, which withstood the torrent of fire, " +
      "and by the valour of the Elves and the Men of the North, which neither Orc nor Balrog could yet overcome, " +
      "Hithlum remained unconquered, a threat upon the flank of Morgoth's attack (*The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\").",
  },

  // Place aliases for the new place.
  placeAliases: {
    "edhellond": ["Haven of the Elves", "Elven-haven of Belfalas", "the Mouths of Morthond"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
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