// ─── Maintenance pack 37 — Place pages: deepen two thin endings, add Sarn Athrad ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. DEEPEN TWO THIN ENDINGS with one book-attested detail each:
//
//      taniquetil (80 chars) — "The White Peak stands eternal; from its
//      summit the Powers still watch the world."
//      The Silmarillion: "Their halls are above the everlasting snow, upon
//      Oiolossë, the uttermost tower of Taniquetil, tallest of all the
//      mountains upon Earth. When Manwë there ascends his throne and looks
//      forth, if Varda is beside him, he sees further than all other eyes,
//      through mist, and through darkness, and over the leagues of the sea."
//      And: "The Vanyar he loved best of all the Elves, and of him they
//      received song and poetry; for they abode thereafter at the feet of
//      Manwë upon Taniquetil."
//      Added: the Vanyar's dwelling at the feet of Manwë, and that from its
//      tower Manwë's sight pierces mist and darkness across the sea.
//
//      ossiriand (81 chars) — "The Seven Rivers run clear; the Green-elves
//      have sailed, and the music is memory."
//      The Silmarillion: "From Ered Luin flowed the six tributaries of
//      Gelion: Ascar (that was after named Rathlóriel), Thalos, Legolin,
//      Brilthor, Duilwen, and Adurant, swift and turbulent streams, falling
//      steeply from the mountains; and between Ascar in the north and
//      Adurant in the south, and between Gelion and Ered Luin, lay the far
//      green country of Ossiriand, the Land of Seven Rivers."
//      And: "The woodcraft of the Elves of Ossiriand was such that a
//      stranger might pass through their land from end to end and see none
//      of them. They were clad in green in spring and summer, and the sound
//      of their singing could be heard even across the waters of Gelion;
//      wherefore the Noldor named that country Lindon, the land of music,
//      and the mountains beyond they named Ered Lindon, for they first saw
//      them from Ossiriand."
//      Added: the six tributaries from Ered Luin (Ascar, Thalos, Legolin,
//      Brilthor, Duilwen, Adurant), the Green-elves' woodcraft and green
//      raiment, and that the Noldor named it Lindon for the music heard
//      across Gelion.
//
// 2. ONE MISSING PLACE — Sarn Athrad (Ford of Stones). The Ford of Stones
//    on the River Gelion where the Dwarf-road from the Blue Mountains
//    crossed into Beleriand. The books describe it fully: the Dwarf-road
//    "passed under the shoulders of Mount Dolmed and followed the course
//    of the River Ascar, crossing Gelion at Sarn Athrad, the Ford of
//    Stones, where battle after befell." Finrod crossed it seeking the
//    mountains of Ered Lindon. Beren fought his last battle there against
//    the Dwarves of Nogrod returning from Menegroth. The Shepherds of the
//    Trees drove the Dwarves into the shadowy woods beneath Mount Dolmed.
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("Beleriand — the Drowned West"), placeAliases (the
//    phrases the books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-37",
  title: "Place pages: deepen taniquetil & ossiriand endings, add Sarn Athrad",
  scope:
    "Deepen two thin placeDeep entries with book-attested detail from the Silmarillion, and add the missing Sarn Athrad page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "taniquetil":
      "The White Peak stands eternal; from its summit the Powers still watch the world. " +
      "The Vanyar dwelt at the feet of Manwë upon Taniquetil, receiving song and poetry from him. " +
      "From the tower of Oiolossë, Manwë's sight pierces mist and darkness across the leagues of the sea, " +
      "when Varda sits beside him on the throne.",

    "ossiriand":
      "The Seven Rivers run clear; the Green-elves have sailed, and the music is memory. " +
      "The six tributaries from Ered Luin — Ascar, Thalos, Legolin, Brilthor, Duilwen, and Adurant — " +
      "fed Gelion between the mountains and the river. The Green-elves' woodcraft was such that a " +
      "stranger might pass unseen from end to end, clad in green, their singing heard across Gelion, " +
      "so the Noldor named the land Lindon, the land of music, and the mountains Ered Lindon.",

    "sarn-athrad":
      "The Ford of Stones on the Gelion, where the Dwarf-road crossed into Beleriand " +
      "under the shoulders of Mount Dolmed. Finrod Felagund crossed it seeking Ered Lindon. " +
      "Beren fought his last battle here against the Dwarves of Nogrod returning from Menegroth " +
      "with the Nauglamír, and the Shepherds of the Trees drove the Dwarves into the shadowy woods " +
      "beneath Mount Dolmed.",
  },

  // ── One new place: Sarn Athrad ──
  places: [
    [
      "sarn-athrad",
      "Sarn Athrad (Ford of Stones)",
      "landmark",
      "s",
      "The Ford of Stones on the River Gelion, where the Dwarf-road from the Blue Mountains crossed into Beleriand. " +
      "The road passed under the shoulders of Mount Dolmed and followed the River Ascar, crossing Gelion at this ford, " +
      "where battle after befell. Finrod Felagund crossed it on the Dwarf-road seeking the mountains of Ered Lindon. " +
      "Beren fought his last battle here against the Dwarves of Nogrod returning from Menegroth with the Nauglamír, " +
      "and the Shepherds of the Trees drove the Dwarves into the shadowy woods beneath Mount Dolmed.",
    ],
  ],

  placeRegions: {
    // ── The new place ──
    "Beleriand — the Drowned West": ["sarn-athrad"],
  },

  placeAliases: {
    "sarn-athrad": ["Ford of Stones", "Sarn Athrad"],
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