// ─── Maintenance pack 38 — Place pages: deepen two thin endings, re-file Forochel, add Ered Engrin ───────────────────────────────────────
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
//      Also: "Before the walls of Eithel Sirion fell Hador the Golden-haired,
//      defending the rearguard of his lord Fingolfin, being then sixty and six
//      years of age, and with him fell Gundor his younger son."
//      And at the Nirnaeth: "the heralds of Morgoth were met at the outworks
//      of the Barad Eithel."
//      Added: that this was Fingolfin's chief fortress and the wellspring of
//      Sirion, where Hador and Gundor fell in the Bragollach, and that
//      Morgoth's heralds were met at its outworks before the Nirnaeth.
//
//      arvernien (81 chars) — "The sea has swallowed the coast; only the
//      memory of Elwing's white birds remains."
//      The Silmarillion: "yet by Sirion and the sea there grew up an
//      Elven-folk, the gleanings of Doriath and Gondolin; and from Balar the
//      mariners of Círdan came among them, and they took to the waves and
//      the building of ships, dwelling ever nigh to the coasts of Arvernien,
//      under the shadow of Ulmo's hand." And: "it is said that in that time
//      Ulmo came to Valinor out of the deep waters, and spoke there to the
//      Valar of the need of the Elves; and he called on them to forgive
//      them, and rescue them from the overmastering might of Morgoth, and
//      win back the Silmarils."
//      Added: the refugee Elven-folk of Doriath and Gondolin who dwelt
//      there, the mariners of Círdan who joined them, and that Ulmo spoke
//      to the Valar from these coasts pleading for the Elves' rescue.
//
// 2. ONE BAD REGION FILING — icebay-of-forochel. Every place must be filed
//    under exactly one contents-page region, and the seed throws if a place
//    is filed under two. The Icebay of Forochel is the Arctic bay at the
//    end of the world, where Arvedui Last-king perished in the shipwreck
//    of 1974 and the palantíri of Annúminas and Amon Sûl were lost. It is
//    filed by session-03 under "The Shire & Eriador" — beside the hobbits'
//    own country, hundreds of leagues away — while its own near neighbour
//    forodwaith ("The icy waste of the far north... Their remnant, the
//    Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel
//    that shuts the immense bay") is filed under "The Misty Mountains & the
//    North". The bay belongs with the Forodwaith, under the North.
//
//    The re-filing is a MOVE, not an addition: icebay-of-forochel is
//    removed from session-03's "The Shire & Eriador" list and added to
//    "The Misty Mountains & the North" here, so it is still filed exactly
//    once and the seed's two-regions check stays green.
//
// 3. ONE MISSING PLACE — Ered Engrin (the Iron Mountains). The great
//    curving range Melkor reared in the north of the world "as a fence to
//    his citadel of Utumno", "upon the borders of the regions of everlasting
//    cold, in a great curve from east to west". From their reeking tops
//    came the smokes and vapours of Angband; they "defended it upon
//    either side, and were impassable to the Noldor, because of their snow
//    and ice". Beneath them Melkor cut the great tunnel whose southern gate
//    he piled with the Thangorodrim. The books give its end: in the War of
//    the Powers the Valar broke Utumno, though in their haste they "did
//    not wholly destroy Angband nor search out all its deep places".
//    Filed under "The Misty Mountains & the North".
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("The Misty Mountains & the North"), placeAliases (the
//    phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-38",
  title: "Place pages: deepen barad-eithel & arvernien, re-file Forochel, add Ered Engrin",
  scope:
    "Deepen two thin placeDeep entries with book-attested detail from the Silmarillion, re-file the Icebay of Forochel under the North, and add the missing Ered Engrin page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "barad-eithel":
      "The Tower of the Well is rubble; the well is choked, and the orcs hold the ruins. " +
      "This was Fingolfin's chief fortress on the eastern slopes of Ered Wethrin, " +
      "where the mighty river Sirion had its rise. Before its walls Hador the " +
      "Golden-haired fell in the Bragollach, defending the rearguard of his lord " +
      "Fingolfin, being then sixty and six years of age, and with him fell Gundor " +
      "his younger son. From its walls Fingon High King watched the approaching " +
      "host of Morgoth before the Nirnaeth Arnoediad, and there the heralds of " +
      "Morgoth were met at the outworks of the Barad Eithel.",

    "arvernien":
      "The sea has swallowed the coast; only the memory of Elwing's white birds remains. " +
      "By Sirion and the sea there grew up an Elven-folk, the gleanings of Doriath " +
      "and Gondolin; and from Balar the mariners of Círdan came among them, and they " +
      "took to the waves and the building of ships, dwelling ever nigh to the coasts " +
      "of Arvernien, under the shadow of Ulmo's hand. It is said that in that time " +
      "Ulmo came to Valinor out of the deep waters, and spoke there to the Valar " +
      "of the need of the Elves, calling on them to forgive them and rescue them " +
      "from the overmastering might of Morgoth.",

    "ered-engrin":
      "The Iron Mountains stand yet, their great curving wall around the north " +
      "of the world, but the gate Melkor made beneath them is broken and the " +
      "towers of Thangorodrim were cast down upon it. In the War of the Powers " +
      "the Valar came against Utumno and broke it; in their haste, however, they " +
      "did not wholly destroy Angband nor search out all its deep places, and " +
      "there are told no more of what lies in the pits of the Iron Hills.",
  },

  // ── One bad region filing: the Icebay of Forochel is Arctic, not Shire ──
  placeRegions: {
    // ── The region re-filing: the Icebay of Forochel belongs with the
    //    Forodwaith under the North. It is removed from the "The Shire &
    //    Eriador" list in session-03 and added here, so it stays filed once.
    // ── The new place, Ered Engrin, is filed under the North as well.
    "The Misty Mountains & the North": ["icebay-of-forochel", "ered-engrin"],
  },

  // ── One new place: Ered Engrin ──
  places: [
    [
      "ered-engrin",
      "Ered Engrin (the Iron Mountains)",
      "mountains",
      "s",
      "The great curving range Melkor reared in the north of the world as a fence " +
      "to his citadel of Utumno, standing upon the borders of the regions of " +
      "everlasting cold in a great curve from east to west. From their reeking " +
      "tops came the smokes and vapours of Angband, and they defended Morgoth's " +
      "stronghold on either side, impassable to the Noldor because of their snow " +
      "and ice. Beneath them Melkor cut a great tunnel that issued south of the " +
      "mountains, and made a mighty gate; above that gate he piled the towers of " +
      "Thangorodrim.",
    ],
  ],

  placeAliases: {
    "ered-engrin": ["Ered Engrin", "the Iron Mountains", "Iron Mountains"],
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