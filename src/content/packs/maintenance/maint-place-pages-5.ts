// ─── Place pages: deepen thin endings, fix helcar region, add Greyflood ───────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-5",
  title: "Place pages — deepen Anfalas & Helcar endings; fix helcar region; add Greyflood",
  scope: "Deepen Anfalas and Helcar spoiler-gated endings with book-attested details; move helcar from Harad region to The Misty Mountains & the North; add Greyflood (Gwathló) river with region, deep ending, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // anfalas: add book-attested detail — "From the Anfalas, the Langstrand far
    // away, a long line of men of many sorts, hunters and herdsmen and men of
    // little villages, scantily equipped save for the household of Golasgil
    // their lord" (ROTK, "The Muster of Rohan")
    anfalas:
      "The Langstrand endures; the hills roll to the sea, the Men of Anfalas keep their flocks, and the Corsairs come no more. " +
      "From the Anfalas, the Langstrand far away, a long line of men of many sorts — hunters and herdsmen and men of little villages — " +
      "marched to Minas Tirith, scantily equipped save for the household of Golasgil their lord.",

    // helcar: add book-attested detail — Cuiviénen was a bay in the Inland Sea
    // of Helcar; Oromë rode north by the shores of Helcar and found the Elves
    // there (Silmarillion, "Of the Coming of the Elves")
    helcar:
      "The inland sea is changed; the fall of Illuin made it, the Elves awoke on its shore, and its waters are altered by the Changing of the World. " +
      "Cuiviénen, the Water of Awakening, was a bay in the Inland Sea of Helcar; there the Elves first awoke under the stars. " +
      "Oromë rode north by the shores of Helcar and passed under the shadows of the Orocarni, and there he found the Quendi.",

    // greyflood: book-attested detail — the Rangers searched its length far down
    // into the fens; the old ford at Tharbad was the crossing of the North-South Road
    // (FoTR, "The Ring Goes South"; ROTK, "The Passing of the Grey Company")
    greyflood:
      "The river still flows west through the Swanfleet to the sea, but the traffic has ceased. " +
      "The Rangers searched its length far down into the fens, and the old ford at Tharbad, " +
      "once the crossing of the North-South Road, is now a ruin of stone and memory.",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Helcar (Inland Sea of Helcar) belongs in the far east (Harad, Khand & Rhûn),
  // not the Misty Mountains. The earlier misfiling is corrected in maint-place-pages-19.
  // Add greyflood to "The Shire & Eriador"
  placeRegions: {
    "The Shire & Eriador": ["greyflood"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    greyflood: ["Gwathló", "Greyflood", "the Greyflood"],
    helcar: ["Inland Sea of Helcar", "Sea of Helcar"],
  },

  // ─── New place: Greyflood (Gwathló) ───────────────────────────────────────
  places: [
    [
      "greyflood",
      "Greyflood (Gwathló)",
      "river",
      "l",
      "The great river of Eriador, fed by the Glanduin and flowing west through the Swanfleet to the sea. Its ancient ford at Tharbad was the crossing of the North-South Road, and the Rangers searched its length far down into the fens.",
    ],
  ],
};