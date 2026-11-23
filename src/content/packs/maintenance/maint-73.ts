// ─── Maintenance pack 73 — Gelion, deepen two thin First-Age endings, re-file Thorin's Halls ─────
// OWN THIS FILE ALONE. Do not edit any other source file — except where noted below.
// (session-03.ts: one slug removed from its region list so thorin-halls is filed exactly once.)
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN BALAR — one book-attested detail. The Silmarillion: the Bay of Balar was the chief
//      of the lesser bays made when the Great Sea grew wide, into which the Sirion flowed down,
//      and after the Nirnaeth Círdan's remnant sailed south to Balar and made a refuge there.
//   2. DEEPEN VINYAMAR — one book-attested detail. The Silmarillion: Turgon dwelt there beside
//      the sea until Ulmo bade him depart for Gondolin; Tuor later found Turgon's arms in its
//      deserted halls.
//   3. ADD ONE MISSING PLACE — Gelion (River): place row + placeDeep + placeRegions +
//      placeAliases, all book-attested. The great river of East Beleriand, rising in Ered Luin,
//      crossing with Ascar at Sarn Athrad, beyond whose upper waters Caranthir's folk dwelt.
//   4. FIX ONE BAD REGION FILING — thorin-halls: Thorin's Halls are in the Blue Mountains where
//      the Dwarves of Durin's Folk dwelt in exile after Smaug took Erebor; they belong with the
//      northern mountain-lands (Erebor, Dale, Esgaroth), not The Shire & Eriador. Removed from
//      session-03.ts's Shire & Eriador list and filed here under The Misty Mountains & the North.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-73",
  title: "Gelion; deepen Balar & Vinyamar; re-file Thorin's Halls",
  scope:
    "Deepened two thin First-Age place endings with book-attested detail each; added missing place Gelion (River); re-filed thorin-halls to The Misty Mountains & the North.",

  places: [
    // Gelion — the great river of East Beleriand (The Silmarillion).
    [
      "gelion",
      "Gelion (River)",
      "river",
      "s",
      "The great river of East Beleriand, rising in Ered Luin and flowing south to Sirion; at Sarn Athrad, the Ford of Stones, the River Ascar crossed it, and beyond its upper waters dwelt Caranthir's folk.",
    ],
  ],

  // Deepen two thin endings with one book-attested detail each.
  placeDeep: {
    "balar":
      "The Isle of Balar is a reef now; Círdan's ships are gone, and the gulls are its only lords. The Bay of Balar was the chief of the lesser bays made when the Great Sea grew wide, into which the mighty river Sirion flowed down from the new-raised highlands northwards; and after the Nirnaeth Círdan's remnant sailed south to Balar and made a refuge there for all that could come thither.",

    "vinyamar":
      "Turgon's first city is ruins; the sea has taken the coast, and the gulls nest in the stones. Turgon dwelt there beside the sea until Ulmo bade him depart for Gondolin, and in its deserted halls Tuor later found the shield, hauberk, sword and helm that Turgon had left there at Ulmo's command.",

    // Gelion: the ending behind the lamp — the river drowned with Beleriand.
    "gelion":
      "The great river of East Beleriand went down with all the land at the end of the First Age; its course lies beneath the sea now, and the Ford of Stones where the Dwarves' road crossed it at Sarn Athrad is gone with the Blue Mountains' western wall.",
  },

  placeRegions: {
    "Beleriand — the Drowned West": ["gelion"],
    "The Misty Mountains & the North": ["thorin-halls"],
  },

  placeAliases: {
    "gelion": ["the Gelion", "River Gelion"],
  },

  dictionary: [],
  articles: [],
  characters: {},
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
