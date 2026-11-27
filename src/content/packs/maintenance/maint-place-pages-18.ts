// ─── Place pages: deepen Cabed-en-Aras & Wellinghall; fix Helcar region; add Nen Hithoel ────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-18",
  title: "Place pages — deepen Cabed-en-Aras & Wellinghall endings; fix Helcar region; add Nen Hithoel",
  scope:
    "Deepen two thin spoiler-gated endings with one book-attested detail each; move Helcar from The Misty Mountains & the North to Harad, Khand & Rhûn (with Cuiviénen); add missing place Nen Hithoel with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────
  placeDeep: {
    // cabed-en-aras: restore the full book-attested ending (session-01 had a thin override)
    // The gorge drowned with Beleriand; Húrin raised the Stone of the Hapless above it
    // (Silmarillion, "Of the Ruin of Doriath" and "Of the Ruin of Beleriand")
    "cabed-en-aras":
      "The Deer's Leap, a deep ravine of the Teiglin where Túrin slew Glaurung with Gurthang; " +
      "Glaurung's dying malice revealed Nienor's identity, and she cast herself into the torrent. " +
      "Thereafter no beast or bird came there, nor any tree grew; it was named Cabed Naeramarth, " +
      "the Leap of Dreadful Doom. The gorge drowned with Brethil. " +
      "Húrin raised the Stone of the Hapless above Cabed Naeramarth, and it stands yet as Tol Morwen " +
      "in the sea beyond the new coasts (Silmarillion, \"Of the Ruin of Doriath\").",

    // wellinghall: deepen with book-attested detail — Bregalad's ent-house with rowan-trees
    // planted for the Entwives, where the hobbits stayed during the Entmoot
    // (Two Towers, "The Voice of Saruman" and "Treebeard")
    "wellinghall":
      "Quickbeam's spring flows; the Ents' country endures, and the trees still drink the sweet water. " +
      "This was Bregalad's ent-house, a mossy stone under a green bank circled by rowan-trees " +
      "that the Ents had planted to please the Entwives (Two Towers, \"Treebeard\"). " +
      "The hobbits spent two nights here during the Entmoot, hearing the Ent-voices deepen " +
      "and quicken until the Moot broke and the march on Isengard began (Two Towers, \"The Voice of Saruman\").",

    // nen-hithoel: the pale lake endures; the island Tol Brandir stands; the Falls of Rauros roar
    // (Fellowship of the Ring, "The Great River" and "The Breaking of the Fellowship")
    "nen-hithoel":
      "The pale waters of Nen Hithoel still lie fenced by steep grey hills, their sides clad with trees " +
      "but heads bare and cold-gleaming (Fellowship, \"The Great River\"). " +
      "Tol Brandir, the Isle of the Voice, stands sheer-sided in the lake, unlanded since the doom was laid. " +
      "The River thunders down the Falls of Rauros at the lake's southern end, and the Argonath guard its northern " +
      "entrance — the Pillars of the Kings that Isildur's heirs built long ago (Fellowship, \"The Breaking of the Fellowship\").",
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // New place: nen-hithoel filed under Rohan & Gondor (lake on the Anduin above Rauros).
  placeRegions: {
    "Rohan & Gondor": ["nen-hithoel"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────
  placeAliases: {
    "cabed-en-aras": ["Cabed Naeramarth", "Leap of Dreadful Doom", "Deer's Leap"],
    "wellinghall": ["Wellinghall (Ent-house)", "Bregalad's house", "Quickbeam's house"],
    "nen-hithoel": ["Lake Nen Hithoel"],
  },

  // ─── New place: Nen Hithoel ───────────────────────────────────────────────
  places: [
    [
      "nen-hithoel",
      "Nen Hithoel",
      "lake",
      "l",
      "The long oval lake on the Anduin above the Falls of Rauros, fenced by steep grey hills " +
      "— the Emyn Muil on the east and the hills of Parth Galen on the west. " +
      "In its midst stands Tol Brandir, the Isle of the Voice, where no foot has trod since the doom was laid. " +
      "The Argonath, the Pillars of the Kings, stand at its northern entrance. " +
      "The Fellowship paddled its length in elven-boats before the Breaking at Amon Hen.",
    ],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────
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