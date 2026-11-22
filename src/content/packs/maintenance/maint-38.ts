// ─── Maintenance pack 38 — Place pages: deepen two thin endings, fix one region, add Helevorn ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      barad-eithel (81 chars) — "The Tower of the Well is rubble; the well
//      is choked, and the orcs hold the ruins."
//      The Silmarillion: "Fingon looked out from the walls of Eithel Sirion,
//      and his host was arrayed in the valleys and the woods upon the east
//      of Ered Wethrin... From its walls they kept watch upon the plain of
//      Ard-galen, and their riders rode upon that rich grass even to the
//      shadow of Thangorodrim. There the mighty river Sirion had its rise."
//      Also: "Hador the Golden-haired fell in the Bragollach, guarding the
//      rearguard of his lord Fingolfin, and with him his son Gundor."
//      Added: that this was Fingolfin's chief fortress, the wellspring of
//      Sirion, where Hador fell defending it, and Fingon watched the
//      approaching host of Morgoth from its walls before the Nirnaeth.
//
//      arvernien (81 chars) — "The sea has swallowed the coast; only the
//      memory of Elwing's white birds remains."
//      The Silmarillion: "by Sirion and the sea there grew up an Elven-folk,
//      the gleanings of Doriath and Gondolin; and from Balar the mariners
//      of Círdan came among them, and they took to the waves and the
//      building of ships, dwelling ever nigh to the coasts of Arvernien,
//      under the shadow of Ulmo's hand." And: "Ulmo came to Valinor out of
//      the deep waters, and spoke there to the Valar of the need of the
//      Elves; and he called on them to forgive them, and rescue them from
//      the overmastering might of Morgoth, and win back the Silmarils."
//      Added: the refugee Elven-folk of Doriath and Gondolin who dwelt
//      there, the mariners of Círdan who joined them, and that Ulmo spoke
//      to the Valar from these coasts pleading for the Elves.
//
// 2. ONE BAD REGION FILING — rhun-sea (Sea of Rhûn). The merged regions
//    carry an invalid heading "The Far East, Far South & Outer World"
//    introduced by session-06. Eleven places remain under it. rhun-sea
//    is the Sea of Rhûn, around which the Easterlings dwelt — it belongs
//    in "Harad, Khand & Rhûn" (which already files rhun and khand).
//    The re-filing is a MOVE: rhun-sea is removed from the Far East
//    heading in session-06 and added to the Harad heading here, so it is
//    still filed exactly once and the seed's two-regions check stays green.
//
// 3. ONE MISSING PLACE — Helevorn (Lake Helevorn). The books describe it
//    fully: "in the angle between Rerir and Ered Lindon there was a lake,
//    shadowed by mountains on all sides save the south. That was Lake
//    Helevorn, deep and dark, and beside it Caranthir had his abode."
//    Later: "they defiled Lake Helevorn." It is in Thargelion, East
//    Beleriand. Filed under "Beleriand — the Drowned West".
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("Beleriand — the Drowned West"), placeAliases (the
//    phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-38",
  title: "Place pages: deepen barad-eithel & arvernien, fix rhun-sea region, add Helevorn",
  scope:
    "Deepen two thin placeDeep entries with book-attested detail from the Silmarillion, re-file rhun-sea to Harad/Khand/Rhûn, and add the missing Helevorn page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "barad-eithel":
      "The Tower of the Well is rubble; the well is choked, and the orcs hold the ruins. " +
      "This was Fingolfin's chief fortress on the eastern slopes of Ered Wethrin, " +
      "where the mighty river Sirion had its rise. Hador the Golden-haired fell " +
      "in the Bragollach guarding the rearguard of his lord Fingolfin, and his son " +
      "Gundor with him. From its walls Fingon High King watched the approaching " +
      "host of Morgoth before the Nirnaeth Arnoediad, and there the heralds of " +
      "Morgoth were met at the outworks of the Barad Eithel.",

    "arvernien":
      "The sea has swallowed the coast; only the memory of Elwing's white birds remains. " +
      "By Sirion and the sea there grew up an Elven-folk, the gleanings of Doriath " +
      "and Gondolin; and from Balar the mariners of Círdan came among them, and they " +
      "took to the waves and the building of ships, dwelling ever nigh to the coasts " +
      "of Arvernien, under the shadow of Ulmo's hand. From these coasts Ulmo came " +
      "to Valinor out of the deep waters and spoke to the Valar of the need of the " +
      "Elves, pleading for their rescue from the overmastering might of Morgoth.",

    "helevorn":
      "The lake is dark and still; the mountains that shadowed it are drowned. " +
      "Caranthir's abode is gone, and the defilement of Morgoth's forces is " +
      "no more than a memory in the deep water.",
  },

  // ── One bad region filing: move rhun-sea from invalid heading to Harad/Khand/Rhûn ──
  placeRegions: {
    "Harad, Khand & Rhûn": ["rhun-sea"],

    "Beleriand — the Drowned West": ["helevorn"],
  },

  // ── One new place: Helevorn ──
  places: [
    ["helevorn", "Helevorn (Lake Helevorn)", "lake", "s",
      "The deep, dark lake in the angle between Mount Rerir and the Blue Mountains " +
      "in East Beleriand, shadowed by mountains on all sides save the south. " +
      "Beside it Caranthir son of Fëanor had his abode, and the land about it was " +
      "called Thargelion, the Land beyond Gelion. Morgoth's forces defiled the lake " +
      "when they ravaged Thargelion and overran the fortress on Rerir."],
  ],

  placeAliases: {
    "helevorn": ["Lake Helevorn", "Helevorn"],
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