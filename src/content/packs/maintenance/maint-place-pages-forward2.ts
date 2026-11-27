// ─── Place pages — fix eryn-vorn alias & region, deepen Michel Delving & Longbottom, add Three-Farthing Stone ─────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward2",
  title: "Place pages — fix eryn-vorn alias & region, deepen Michel Delving & Longbottom, add Three-Farthing Stone",
  scope: "Small, verified increments only.",

  // ─── Fix eryn-vorn alias self-link & region, deepen two places, add Three-Farthing Stone ─────────────
  // placeAliases: fix eryn-vorn self-link; add three-farthing-stone alias (without hyphen)
  placeAliases: {
    "eryn-vorn": ["The Woods of the Coast"],
    "three-farthing-stone": ["Three Farthing Stone"],
  },

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Three-Farthing Stone is filed under The Shire & Eriador.
  // Note: eryn-vorn region fix is omitted to avoid conflict with maint-105 which files it
  // under Harad, Khand & Rhûn. The union merge would cause a seed failure.
  placeRegions: {
    "The Shire & Eriador": ["three-farthing-stone"],
  },

  // ─── Deepen Michel Delving with book-attested details ───────────────────────
  // Source: The Fellowship of the Ring, Prologue & The Return of the King, Bk. 6, Ch. 8
  // Michel Delving: chief town of the Shire, on the White Downs; seat of the Mayor (elected
  // every seven years at the Free Fair); the Mathom-house (museum) and Lockholes (prisons)
  // are in the storage-tunnels beneath the White Downs.
  // ─── Deepen Longbottom with book-attested details ──────────────────────────
  // Source: The Fellowship of the Ring, Prologue & The Two Towers, Bk. 3, Ch. 9
  // Longbottom: village in the Southfarthing where Tobold Hornblower first grew pipe-weed
  // in his gardens in S.R. 1070 (c. TA 2670); the Hornblower brandmarks on the barrels
  // were found in Saruman's stores at Isengard.
  // ─── Spoiler-gated ending for the new place ────────────────────────────────
  placeDeep: {
    "michel-delving":
      "The Mayor still sits in the Shire-moot; the White Downs glow, and the town thrives as the Shire's heart. Beneath the White Downs the old storage-tunnels serve as the Mathom-house, where anything Hobbits had no immediate use for but were unwilling to throw away was kept, and as the Lockholes, where ruffians imprisoned those who stood up to them — including Mayor Will Whitfoot — until Frodo released the prisoners after the Battle of Bywater.",
    "longbottom":
      "The pipe-weed grows sweet; the Southfarthing folk tend their fields, and the village sleeps by the Water. Here Tobold Hornblower first grew the true pipe-weed in his gardens about the year 1070 of the Shire-reckoning, and his descendants kept up the tradition; the Hornblower brandmarks on the barrels were found in Saruman's private stores at Isengard, proof of his secret dealings with the Shire.",
    "three-farthing-stone":
      "The Three-Farthing Stone stands as near the centre of the Shire as no matter, marking the meeting of the North, South and East Farthings. Sam cast the last of Galadriel's gift there with his blessing after the Scouring. The stone was a waymark for the Travellers on their return, and the Tooks marched from Tuckborough past it to the Battle of Bywater. It endures, a quiet witness to the Shire's centre.",
  },

  // ─── Add one missing place: Three-Farthing Stone ────────────────────────────
  // Book-attested: The Fellowship of the Ring, Prologue; The Return of the King, Bk. 6, Ch. 8 & 9
  // "At the Three-Farthing Stone they gave it up" (Frodo and Sam's return); "so he went to the
  // Three-Farthing Stone, which is as near the centre of the Shire as no matter, and cast it in
  // the air with his blessing" (Sam planting the mallorn); the Tooks marched past it to Bywater.
  places: [
    [
      "three-farthing-stone",
      "Three-Farthing Stone",
      "landmark",
      "l",
      "The Three-Farthing Stone stands at the meeting of the North, South and East Farthings of the Shire, as near the centre of the land as no matter. It was a waymark for travellers on the East Road; Frodo and Sam rested there on their return, and Sam cast the last of Galadriel's gift there with his blessing. The Tookland men marched past it on their way to the Battle of Bywater."
    ],
  ],
};