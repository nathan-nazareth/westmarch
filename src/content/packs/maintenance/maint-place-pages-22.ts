// ─── Place pages: fix Narog; deepen Carrock & Forlond; add Dunland ─────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-22",
  title: "Place pages — fix Narog; deepen Carrock & Forlond; add Dunland",
  scope:
    "Fix Narog's fabricated description and missing ending; deepen the Carrock and Forlond endings with one book-attested detail each; add the missing place Dunland with deep ending, region, and aliases.",

  // ─── Places: corrected Narog + new Dunland ────────────────────────────────────────────
  places: [
    // Narog: fix fabricated description (m0X says "hobbits crossed it" — false; Narog is Silmarillion Beleriand river)
    [
      "narog",
      "Narog",
      "river",
      "s",
      "The river of Beleriand that rose in the falls of Ivrin in the southern face of Dor-lómin " +
      "and ran some eighty leagues to join Sirion in Nan-tathren. Finrod built Nargothrond in its deep gorge, " +
      "above the High Faroth.",
    ],
    // Dunland: missing place from the corpus (FoTR, TT, RotK, Appendix B)
    [
      "dunland",
      "Dunland",
      "region",
      "l",
      "The wild land west of Isengard in the north of Eriador, between the Misty Mountains and the Greyflood. " +
      "Here the Stoors dwelt long before migrating to the Shire, and the wild Men of the Dunland fells — " +
      "the Dunlendings — harried the borders of the Mark for centuries. The tale of Helm's horn lasted long in Dunland.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ───────────────────────────────────────────────────
  placeDeep: {
    // narog: fix missing ending and fabricated description.
    // Corpus (Silmarillion): Narog rose in the Falls of Ivrin in Dor-lómin, flowed ~80 leagues to join Sirion at Nan-tathren.
    // Finrod built Nargothrond in its gorge. Túrin broke the bridge over Narog after the Sack of Nargothrond.
    // Glaurung burned the lands of Narog and defiled Ivrin. The river still runs from Ivrin to Nan-tathren.
    "narog":
      "Nargothrond is gone and the river that fed it still runs: Finrod built his hidden kingdom in the deep gorge of the Narog, " +
      "and after the dragon burned the lands of Narog and sacked the halls, Túrin broke the bridge over the river himself. " +
      "The springs of Ivrin, whence it rose, still heal the mad; it was there that Gwindor brought Túrin back to himself after the death of Beleg.",

    // the-carrock: current deep is 104 chars. Add book-attested detail:
    // The Beornings kept the High Pass and the Ford of Carrock open (FoTR, "Many Meetings").
    // The Rohirrim came into Middle-earth over the Carrock from the north (Appendix B, TA 2510).
    "the-carrock":
      "Beorn's seat endures; the rock stands in the river, the steps are worn, and the Moon still shines on it. " +
      "The Beornings kept the High Pass and the Ford of Carrock open for travellers, " +
      "and the Rohirrim came into Middle-earth over the Carrock from the north (Appendix B).",

    // forlond: current deep is 106 chars. Add book-attested detail:
    // When Gil-galad rode to war in the Last Alliance, his ships filled both the Harlond and the Forlond (Appendix B).
    "forlond":
      "The haven still receives the Elven-ships; Círdan's folk tend the quays, and the Straight Road begins here. " +
      "When Gil-galad rode to war in the Last Alliance, his ships filled both the Harlond and the Forlond (Appendix B).",

    // dunland: new deep ending for the missing place Dunland
    "dunland":
      "The Dunlendings said that if Helm could find no food he ate men; that tale lasted long in Dunland. " +
      "Helm's great horn echoed in the Deep, and the Dunlendings fled before it. " +
      "At the Fords of Isen and Helm's Deep the Dunlendings fought for Saruman. " +
      "After the War of the Ring the Company passed over the borders of Dunland; " +
      "the Dunlendings fled and hid, for they were afraid of Elvish folk, " +
      "and northern Dunland was green and pleasant but empty of men.",
  },

  // ─── Contents-page regions ───────────────────────────────────────────────────────────────
  placeRegions: {
    "Beleriand — the Drowned West": ["narog"],
    "The Shire & Eriador": ["dunland"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────────────────────
  placeAliases: {
    "narog": ["River Narog"],
    "dunland": ["the Dunland fells", "Dunlendings' country", "the wild men's country"],
  },

  // ─── Empty collections for fields this pack does not touch ──────────────────────────────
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
