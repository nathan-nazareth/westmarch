// ─── Maintenance pack 16 — Place pages forward: deepen thin endings, add narog ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      taur-im-duinath (84 chars → ~200 chars). The forest between Sirion and Gelion
//      where no folk went save Dark Elves wandering; the Orcs came not into Ossiriand,
//      nor to Taur-im-Duinath and the wilds of the south.
//
//      aglon (85 chars → ~200 chars). The Pass of Aglon between Himring and Dorthonion,
//      a gate unto Doriath, where a bitter wind blew ever from the north. Celegorm and
//      Curufin fortified it and held it with great strength; Maedhros closed it once
//      more after the Dagor Bragollach so that Orcs could not enter Beleriand by that road.
//
// 2. ADD ONE MISSING PLACE — narog (Narog). The river that rose in the falls of Ivrin
//      in the southern face of Dor-lómin, flowed some eighty leagues, and joined Sirion
//      in Nan-tathren. Upon its western bank rose the wooded highlands of Taur-en-Faroth
//      where Finrod established Nargothrond. The books give its full course from Ivrin
//      to Sirion, and its role as the boundary of Finrod's realm. Filed under
//      "Beleriand — the Drowned West" per its course through Beleriand.
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("Beleriand — the Drowned West"), placeAliases (the phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward16",
  title:
    "Place pages: deepen taur-im-duinath & aglon, add narog",
  scope:
    "Deepen two thin placeDeep entries with one book-attested detail each, add the missing narog river page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "taur-im-duinath":
      "No folk went in that wild land of tangled forest between Sirion and Gelion, " +
      "save here and there a few Dark Elves wandering. The Orcs came not into Ossiriand, " +
      "nor to Taur-im-Duinath and the wilds of the south, for the Green-elves kept watch " +
      "and the forest was too wild even for Morgoth's servants.",

    "aglon":
      "The Pass of Aglon was the gate unto Doriath, exceeding steep upon the west, " +
      "where a bitter wind blew ever from the north. Celegorm and Curufin fortified " +
      "Aglon and held it with great strength, and all the land of Himlad southward. " +
      "After the Dagor Bragollach Maedhros closed it once more, so that the Orcs could " +
      "not enter Beleriand by that road; but in the end the hosts of Morgoth forced it.",

    "narog":
      "The river has returned to its ancient course; the falls of Ivrin run clear again, " +
      "and the wooded highlands of Taur-en-Faroth stand silent above the empty halls of " +
      "Nargothrond. Finrod's realm is gone, but the river remembers the eighty leagues " +
      "from Ivrin to Nan-tathren, where it joined Sirion in the Land of Willows. The " +
      "falls are stilled no longer, and the gorge of Nargothrond echoes only with water.",
  },

  // ── Add the missing narog river ──
  places: [
    [
      "narog",
      "Narog",
      "river",
      "s",
      "The river Narog rose in the falls of Ivrin in the southern face of Dor-lómin, " +
      "and flowed some eighty leagues southward through a deep gorge beneath the High Faroth, " +
      "where Finrod built Nargothrond, before joining Sirion in Nan-tathren, the Land of Willows. " +
      "It was the eastern boundary of Finrod's realm, and the western border of the Guarded Plain " +
      "where the Elves of Nargothrond kept unceasing watch.",
    ],
  ],

  // ── Region filing ──
  placeRegions: {
    "Beleriand — the Drowned West": ["narog"],
  },

  // ── Aliases for linking ──
  placeAliases: {
    "narog": ["River Narog", "Narog River"],
    "taur-im-duinath": ["Forest between the Rivers", "Taur im Duinath"],
    "aglon": ["Pass of Aglon", "Aglon Pass"],
  },

  // Empty collections for the fields this pack does not touch.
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