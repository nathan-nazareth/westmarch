// ─── Maintenance pack 71 — Place depth & a missing place ────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. Deepen tarn-aeluin — its deep text duplicated its description (no real
//      ending behind the lamp). Add Beren's cairn and oath, and the drowning.
//   2. Deepen ered-wethrin — thin (87 chars). Add Eithel Sirion and Húrin &
//      Huor's last stand beside the Fen of Serech, then the drowning.
//   3. Add the missing place rivil (Rivil's Well): place row + placeDeep +
//      placeRegions + placeAliases, all book-attested.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-71",
  title: "Deepen Tarn Aeluin and Ered Wethrin; add Rivil's Well",
  scope:
    "Two thin place endings deepened with book-attested detail, and one missing place added with a full ending, region and aliases.",

  places: [
    // Rivil's Well — a named spring above the Fen of Serech, attested in the
    // Silmarillion (Beren & Lúthien; the Nirnaeth Arnoediad).
    ["rivil", "Rivil's Well", "well", "s",
      "A spring above the Fen of Serech in the northern marches of Beleriand, where the stream Rivil rose. Húrin and Huor made their last stand beside its waters, bridging the stream with their dead against Morgoth's host."],
  ],

  placeDeep: {
    // tarn-aeluin: previously deep == description (no ending). Now a real
    // ending behind the lamp: Beren's cairn and oath, then the drowning.
    "tarn-aeluin": "The ruined fastness where Barahir's outlaws made their last stand, and where Beren buried his father's bones beneath a cairn of boulders beside the tarn, swearing his oath of vengeance on its shore. The Orcs found the lair and slew the company save Beren, who escaped. Tarn Aeluin went under the sea with Dorthonion and all Beleriand; its waters, once clear and blue and a mirror for the stars, are now seabed.",

    // ered-wethrin: thin ending thickened with Eithel Sirion and Húrin &
    // Huor's last stand, then the drowning.
    "ered-wethrin": "The great range separating Hithlum from Ard-galen, pierced by the Pass of Sirion; its eastern slopes held Eithel Sirion, chief fortress of Fingolfin's host. Here Húrin and Huor made their last stand beside the Fen of Serech, where the shadow of Ered Wethrin grew dark and Huor fell pierced in the eye. The range drowned with Beleriand; its peaks stand beneath the sea now.",

    // rivil: the ending behind the lamp — the last stand, then the drowning.
    "rivil": "Rivil's Well, where the stream Rivil rose above the Fen of Serech. Here the remnant of the House of Hador made its last stand: Huor fell, pierced in the eye, and the Men of Dor-lómin were slain in a heap. Dorthonion and the Fen drowned with Beleriand; the well is seabed now.",
  },

  placeRegions: {
    "Beleriand — the Drowned West": ["rivil"],
  },

  placeAliases: {
    "rivil": ["Rivil", "the stream of Rivil"],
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
