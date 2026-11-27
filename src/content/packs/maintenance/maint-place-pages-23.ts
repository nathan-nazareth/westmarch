// ─── Place pages: fix cape-of-forochel region; deepen Withered Heath & Icebay; add Arossiach ─────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-23",
  title: "Place pages — fix Cape of Forochel region; deepen Withered Heath & Icebay of Forochel; add Arossiach (Fords of Aros)",
  scope:
    "Move cape-of-forochel from Harad to The Misty Mountains & the North (corrected region); deepen two thin endings with book-attested details (Appendix B); add the missing Arossiach (Fords of Aros) with deep ending, region, and aliases.",

  // ─── Places: new Arossiach ────────────────────────────────────────────────────────────
  places: [
    [
      "arossiach",
      "Arossiach (Fords of Aros)",
      "ford",
      "s",
      "The Fords of Aros, called Arossiach in Sindarin, where the road from Himlad crossed the river Aros into the north marches of Beleriand, held by the sons of Fëanor. Aredhel and Maeglin crossed here fleeing Nan Elmoth; Eöl was waylaid by Curufin's riders at these fords; later Húrin returned over them seeking Morwen.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ───────────────────────────────────────────────────
  placeDeep: {
    // withered-heath: current deep is 101 chars. Add book-attested detail:
    // Dáin I was slain by a cold-drake at the door of his hall in the Grey Mountains (TA 2589),
    // and the Dwarves fled to Erebor and the Iron Hills (Appendix B, "The Kings of Durin's Folk").
    "withered-heath":
      "The cold-drakes are dead; the heath is cold, the dragons' bones are dust, and Smaug's shadow is gone. " +
      "Dáin I was slain by a cold-drake at the door of his hall in the Grey Mountains (TA 2589), " +
      "and the Dwarves fled thence to Erebor and the Iron Hills (Appendix B).",

    // icebay-of-forochel: current deep is 102 chars. Add book-attested detail:
    // The palantíri of Annúminas and Amon Sûl were lost in the shipwreck (Appendix B, "Eriador, Arnor, and the Heirs of Isildur").
    "icebay-of-forochel":
      "The ice still grips the bay; the Lossoth dwell on the floes, and Arvedui's crown is lost in the deeps. " +
      "The palantíri of Annúminas and Amon Sûl were lost in the shipwreck of Arvedui (Appendix B).",

    // arossiach: new deep ending for the missing place Arossiach
    "arossiach":
      "The Fords of Aros lie drowned with Beleriand; their stones are fathoms deep. " +
      "Here Aredhel and Maeglin crossed fleeing Eöl; Curufin's riders waylaid Eöl at the fords; " +
      "and Húrin returned over them to find Morwen at Cabed Naeramarth. " +
      "*The Silmarillion*, \"Of Aredhel and Maeglin\"; \"Of Túrin Turámbar\".",
  },

  // ─── Contents-page regions ───────────────────────────────────────────────────────────────
  placeRegions: {
    "Beleriand — the Drowned West": ["arossiach"],
    "The Misty Mountains & the North": ["cape-of-forochel"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────────────────────
  placeAliases: {
    "arossiach": ["Arossiach", "Fords of Aros", "the Arossiach"],
    "cape-of-forochel": ["Cape of Forochel", "Forochel Cape"],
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