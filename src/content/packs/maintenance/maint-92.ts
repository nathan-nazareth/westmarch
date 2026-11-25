// Maintenance pack: deepen two thin place pages and add Tower Hills.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   green-hill-country: "made for the Green Hill Country" — in the Tookland,
//     south-east of the Brandywine Bridge (LotR Appendices).
//   withywindle: Old Man Willow on the Withywindle, Tom Bombadil dwells in
//     its valley (The Fellowship of the Ring, "The Old Forest").
//   tower-hills: "Emyn Beraid" (Tower Hills), west of the Shire beyond the
//   Far Downs; Elendil's Stone stood there (LotR Appendices).
//
// NOTE: maint-01.ts already deepens trollshaws and quarry, and adds
// glittering-caves — maint-92 does not touch those entries to avoid override
// conflicts (maintenance packs merge last and override earlier ones wholesale).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-92",
  title: "Deepen Green Hill Country & Withywindle; add Tower Hills",
  scope:
    "Deepen two thin place endings with one book-attested detail each, and add the missing place Tower Hills with a full ending, region and aliases.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // Green Hill Country: in the Tookland, south-east of the Brandywine Bridge.
    "green-hill-country":
      "The hills roll on; the Bagginses and Tooks still walk them, and the Party Tree's mallorn grows. They lie in the Tookland, south-east of the Brandywine Bridge, where the hobbits made for them on their way out of the Shire.",
    // Withywindle: Old Man Willow's river where Tom Bombadil dwells.
    "withywindle":
      "Old Man Willow leans over the water still; Tom Bombadil sings, and the hobbits avoid the valley. The Withywindle flows down out of the Downs past Old Man Willow to the Brandywine, in whose valley Tom Bombadil dwelt.",
    // Tower Hills: Elendil's Stone stood there; the Fairbairns of the Towers dwelt at Undertowers.
    "tower-hills":
      "The Tower Hills stand west of the Shire beyond the Far Downs, where Elendil's Stone was set on Emyn Beraid. The Fairbairns of the Towers dwelt at Undertowers, and from there the last Ring-bearer was seen for the last time, passing over the Sea.",
  },

  // ── Add one missing place: Tower Hills ──
  places: [
    [
      "tower-hills",
      "Tower Hills (Emyn Beraid)",
      "landmark",
      "l",
      "The hills west of the Shire beyond the Far Downs, where Elendil's Stone stood and the White Towers once gleamed.",
    ],
  ],

  placeRegions: {
    "The Shire & Eriador": ["tower-hills"],
  },

  placeAliases: {
    "tower-hills": ["Emyn Beraid", "White Towers", "Tower Hills"],
  },

  // Empty collections for fields this pack does not touch.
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
