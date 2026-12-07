// ─── Place pages: deepen Morthond & Erech; fix Cuiviénen region; add Barad Nimras ──────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward12",
  title: "Place pages — deepen Morthond & Erech endings; fix Cuiviénen region; add Barad Nimras",
  scope:
    "Deepen Morthond (deep identical to description) and Erech (thin ending) with one book-attested detail each; move Cuiviénen to Beleriand region (bay in the Inland Sea of Helcar); add the missing place Barad Nimras (Finrod's tower in the Falas) with deep ending, region, and aliases.",

  // ─── Places: new Barad Nimras ────────────────────────────────────────────────────────
  places: [
    [
      "barad-nimras",
      "Barad Nimras",
      "tower",
      "s",
      "The tower Finrod raised on the coast of the Falas near Eglarest to watch the western sea, though needlessly, as it proved; for at no time ever did Morgoth essay to build ships or to make war by sea.",
    ],
  ],

  // ─── Spoiler-gated endings ───────────────────────────────────────────────────────────
  placeDeep: {
    // morthond: deep identical to description — add book-attested fate of Duilin & Derufin
    morthond:
      "The long chill river of the south of Gondor, rising in the mountains and flowing at last to the sea that washes the walls of Dol Amroth. The great Blackroot Vale through which it runs was the muster-point for Duinhir's bowmen marching to Minas Tirith. The Morthond Vale made a great bay that beat up against the sheer southern faces of the mountains. From the uplands of Morthond came Duinhir with his sons Duilin and Derufin and five hundred bowmen to the Pelennor; both Duilin and Derufin were trampled to death by mûmakil as they led their bowmen close to shoot at the eyes of the monsters (*The Return of the King*, \"The Last Debate\").",

    // erech: thin ending (115 chars) — add Stone of Erech detail
    erech:
      "The Stone of Erech stands; the Dead are at rest, the Blackroot Vale is green, and the oath-breakers sleep in peace. For at Erech there stands yet a black stone that was brought, it was said, from Númenor by Isildur; and it was set upon a hill, and upon it the King of the Mountains swore allegiance to him in the beginning of the realm of Gondor (*The Return of the King*, \"The Passing of the Grey Company\").",
  },

  // ─── Contents-page regions ───────────────────────────────────────────────────────────
  placeRegions: {
    // cuivienen: fix bad region filing — it is a bay in the Inland Sea of Helcar (Beleriand)
    "Beleriand — the Drowned West": ["cuivienen", "barad-nimras"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────────────────
  placeAliases: {
    "barad-nimras": ["Nimras", "the tower of Barad Nimras"],
  },

  // ─── Empty collections ────────────────────────────────────────────────────────────────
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