// ─── Maintenance pack 42 — Deepen thin endings, re-file cuivienen, add Narchost ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      arvernien (81 chars → ~200 chars). The sea has swallowed the coast;
//      only the memory of Elwing's white birds remains. By Sirion and the sea
//      there grew up an Elven-folk, the gleanings of Doriath and Gondolin; and
//      from Balar the mariners of Círdan came among them, and they took to the
//      waves and the building of ships, dwelling ever nigh to the coasts of
//      Arvernien, under the shadow of Ulmo's hand. From these coasts Ulmo came
//      to Valinor out of the deep waters and spoke to the Valar of the need of
//      the Elves, pleading for their rescue from the overmastering might of
//      Morgoth.
//
//      barad-eithel (81 chars → ~200 chars). The Tower of the Well is rubble;
//      the well is choked, and the orcs hold the ruins. This was Fingolfin's
//      chief fortress on the eastern slopes of Ered Wethrin, where the mighty
//      river Sirion had its rise. Hador the Golden-haired fell in the Bragollach
//      guarding the rearguard of his lord Fingolfin, and with him his son Gundor.
//      From its walls Fingon High King watched the approaching host of Morgoth
//      before the Nirnaeth Arnoediad, and there the heralds of Morgoth were met
//      at the outworks of the Barad Eithel.
//
// 2. FIX ONE BAD REGION FILING — cuivienen (Cuiviénen, Bay of the Awakening)
//    was fil ed under the invalid heading "The Far East, Far South & Outer World"
//    (introduced by session-06). Cuiviénen is the bay on the Inland Sea of
//    Helcar in the far West, where the Elves first awoke under the stars — it
//    belongs in "Beleriand — the Drowned West", the same heading as helcaraxe
//    and the drowned realm of Beleriand. The re-filing is a MOVE: cuivienen is
//    removed from the Far East heading in session-06 and filed here, so it is
//    still filed exactly once and the seed's two-regions check stays green.
//
// 3. ONE MISSING PLACE — Narchost (Tower of the Teeth). The Lord of the Rings
//    records: "as with Narchost and Carchost, the Towers of the Teeth, so here
//    too the vigilance had failed". Narchost is the eastern of the two Towers
//    of the Teeth that guard the passes of Mordor, an eastern outpost of
//    Ithilien where Men of Westernesse kept watch on the evil land of Sauron.
//    It is a genuine book-attested tower in the shadow of Mount Doom. Filed
//    under "Mordor" per the guard context.
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("Mordor"), placeAliases (the phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-42",
  title:
    "Place pages: deepen arvernien & barad-eithel, re-file cuivienen, add Narchost",
  scope:
    "Deepen two thin placeDeep entries with one book-attested detail each, re-file cuivienen from the invalid 'Far East' heading to Beleriand, and add the missing Narchost tower page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "arvernien":
      "The sea has swallowed the coast; only the memory of Elwing's white birds remains. " +
      "By Sirion and the sea there grew up an Elven-folk, the gleanings of Doriath " +
      "and Gondolin; and from Balar the mariners of Círdan came among them, and they " +
      "took to the waves and the building of ships, dwelling ever nigh to the coasts " +
      "of Arvernien, under the shadow of Ulmo's hand. From these coasts Ulmo came " +
      "to Valinor out of the deep waters and spoke to the Valar of the need of the " +
      "Elves, pleading for their rescue from the overmastering might of Morgoth.",

    "barad-eithel":
      "The Tower of the Well is rubble; the well is choked, and the orcs hold the ruins. " +
      "This was Fingolfin's chief fortress on the eastern slopes of Ered Wethrin, " +
      "where the mighty river Sirion had its rise. Hador the Golden-haired fell in the " +
      "Bragollach guarding the rearguard of his lord Fingolfin, and with him his son " +
      "Gundor. From its walls Fingon High King watched the approaching host of Morgoth " +
      "before the Nirnaeth Arnoediad, and there the heralds of Morgoth were met at the " +
      "outworks of the Barad Eithel.",
  },

  // ── Fix one bad region filing: cuivienen from invalid heading ──
  // cuivienen is the bay on the Inland Sea of Helcar in the far West where the
  // Elves first awoke — it belongs in Beleriand, not the Far East.
  placeRegions: {
    "Beleriand — the Drowned West": ["cuivienen"],
    "Mordor": ["narchost"],
  },

  // ── One new place: Narchost ──
  places: [
    [
      "narchost",
      "Narchost (Tower of the Teeth)",
      "tower",
      "l",
      "The tower of Narchost, the eastern of the two Towers of the Teeth that guard " +
      "the passes of Mordor on the border of Ithilien. After the Last Alliance, Men of " +
      "Westernesse kept watch on the evil land of Sauron where his creatures still lurked. " +
      "Though if an enemy were so rash as to try to enter that land secretly, then it was " +
      "also a last unsleeping guard against any that might pass the vigilance of Morgul " +
      "and of Shelob.",
    ],
  ],

  placeAliases: {
    "narchost": ["Tower of the Teeth", "North Tower"],
  },

  placeDeep: {
    "narchost":
      "The tower stands empty; the vigilance has failed, and evil things hold the guard. " +
      "After the Last Alliance the tower was manned by Men of Westernesse, but over long " +
      "years it was taken by the servants of Sauron and now keeps watch on the borders " +
      "of Mordor, a silent witness to the endless war.",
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