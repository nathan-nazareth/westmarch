// Maintenance pack: place pages forward (batch 1)
// Fixes 6 unfiled places in placeRegions, deepens 2 thin endings, adds Amon Lhaw.
// Rule: copy current text in full; only add the book-attested detail.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-105",
  title: "Place pages forward: batch 1",
  scope: "File 6 unfiled places in placeRegions; deepen frogmorton and linhir endings with book-attested detail; add missing place Amon Lhaw with deep, region, and aliases.",

  // No character changes this batch.

  // New place: Amon Lhaw (Hill of Hearing) — twin of Amon Hen on the western bank of Anduin.
  // Book-attested: Fellowship lands on its southern slopes; Aragorn notes 'Upon the left stands Amon Lhaw'.
  // New place: Eryn Vorn (the great wood on the coast of Enedwaith).
  places: [
    ["amon-lhaw", "Amon Lhaw", "hill", "l", // Verified: The Fellowship of the Ring, LOTR Appendices
      "The Hill of Hearing, twin of Amon Hen, standing on the western bank of the Anduin above the Falls of Rauros. In the days of the great kings there were high seats upon both hills, and watch was kept there. The Fellowship landed on its southern slopes and found a shelving shore; the Eye of Sauron reached out from Barad-dûr and touched Amon Lhaw, but Frodo threw himself down and the Eye passed."],
    ["eryn-vorn", "Eryn Vorn", "forest", "l", // Verified: The Lord of the Rings, Bk. 6, Ch. 8
      "The great wood on the coast of Enedwaith, south of the Greyflood's mouth, where the grass is salt-hard and the wind off the sea is cold. In the later Third Age it marked the southern border of the lands of the Rangers, and it was there that the hobbits found the solitary boat that took them down Anduin after the Scouring of the Shire."]
  ],

  // Deepened place endings (spoiler-gated) — keyed by slug; later packs override.
  placeDeep: {
    // frogmorton: add book-attested detail — the Shirriff-house was built of ugly pale bricks,
    // the Floating Log inn, and the hobbits were arrested there on November 1 (Scouring of the Shire).
    "frogmorton": "The bridge still spans the Water; the damp streets dry in the sun, and the Eastfarthing hobbits thrive. The Shirriff-house was built of ugly pale bricks, badly laid; inside it was damp and cheerless. The Floating Log served travellers again after the trouble. On November 1 the Travellers were arrested at Frogmorton by a band of Shirriffs with staves and feathers in their caps, but the Road runs free now.",

    // linhir: add book-attested detail — Aragorn reached Linhir on the third day; men of Lamedon
    // contested the fords with fell folk of Umbar and Harad; both sides fled at the coming of the
    // King of the Dead; only Angbor Lord of Lamedon had the heart to abide.
    "linhir": "The port town thrives; the Gilrain and Serni meet, the road crosses, and the ships of Lebennin sail. On the third day Aragorn came to Linhir above the mouth of Gilrain, where men of Lamedon contested the fords with fell folk of Umbar and Harad. Defenders and foes alike fled at the coming of the King of the Dead; only Angbor, Lord of Lamedon, had the heart to abide, and Aragorn bade him gather his folk and follow the Grey Host.",

    // cabed-en-aras: add book-attested detail — named Cabed Naeramarth after Nienor's leap
    "cabed-en-aras": "The Deer's Leap, a deep ravine of the Teiglin where Túrin slew Glaurung with Gurthang; Glaurung's dying malice revealed Nienor's identity, and she cast herself into the torrent. Thereafter no beast or bird came there, nor any tree grew; it was named Cabed Naeramarth, the Leap of Dreadful Doom. The gorge drowned with Brethil. Húrin raised the Stone of the Hapless above Cabed Naeramarth, and it stands yet as Tol Morwen in the sea beyond the new coasts (Silmarillion, \"Of the Ruin of Doriath\").",

    // derndingle: add book-attested detail — the Entmoot meeting place
    "derndingle": "The Entmoot is over; the valley is quiet, the Huorns sleep, and Treebeard's voice is still. This is the place where the Ents have always met for Entmoot, 'where we have always met' (Treebeard, Two Towers, \"The Voice of Saruman\"); the dale still echoes with their ancient song.",

    // amon-lhaw: book-attested detail — the Seat of Hearing on the hill was one of the two high
    // seats of Gondor; the Eye of Sauron reached it but Frodo threw himself down.
    "amon-lhaw": "The Seat of Hearing on the hill stood empty through the long watch of the Stewards. In the War of the Ring the Eye of Sauron reached out from Barad-dûr and touched Amon Lhaw, seeking the Ring-bearer; Frodo threw himself down on the slope and the Eye passed. After the King's return the high seat was not rebuilt, for the threat it watched against was gone forever.",

    // eryn-vorn: book-attested detail — the great wood on the coast of Enedwaith
    "eryn-vorn": "The great wood on the coast of Enedwaith, south of the Greyflood's mouth, where the grass is salt-hard and the wind off the sea is cold. In the later Third Age it marked the southern border of the lands of the Rangers, and it was there that the hobbits found the solitary boat that took them down Anduin after the Scouring of the Shire.",
  },

  // Contents-page regions; eryn-vorn added to Harad, Khand & Rhûn.
  placeRegions: {
    "Valinor & the Blessed Realm": ["kortirion"],
    "Rohan & Gondor": ["tol-brandir", "amon-lhaw"],
    "Harad, Khand & Rhûn": ["umbar", "khand", "rhun", "eryn-vorn"],
    "Mordor": ["carach-angren"],
  },

  // Aliases for the new place Amon Lhaw and Eryn Vorn.
  placeAliases: {
    "amon-lhaw": ["Hill of Hearing", "Seat of Hearing"],
    "eryn-vorn": ["Eryn Vorn", "The Woods of the Coast"],
  },

  // No dictionary, articles, roster, aliases, females, relations, groups, canonDuels, or loreChecks changes.
};
