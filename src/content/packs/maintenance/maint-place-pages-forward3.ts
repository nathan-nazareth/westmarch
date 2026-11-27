// ─── Place pages — deepen Chetwood & Bucklebury, add Brockenbores ─────────────────────────────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward3",
  title: "Place pages — deepen Chetwood & Bucklebury, add Brockenbores",
  scope: "Small, verified increments only.",

  // ─── Contents-page regions ────────────────────────────────────────────────
  // Brockenbores is filed under The Shire & Eriador (hills near Scary in the Eastfarthing).
  placeRegions: {
    "The Shire & Eriador": ["brockenbores"],
  },

  // ─── Deepen Chetwood with book-attested details ────────────────────────────
  // Source: The Fellowship of the Ring, Bk. 1, Ch. 9–11; The Return of the King, Bk. 6, Ch. 7
  // Chetwood: the wood rounding Bree-hill and the Bree-land villages, some forty miles east
  // of the Shire; Archet stands on its edge. The Company entered it from Bree and travelled
  // through it for three days (Strider keeping them off the Road); the boughs were almost
  // bare in late October, 'the yellow leaves whirled like birds in the air'. On the return
  // journey the hobbits rode through it again, the rain veiling Bree-hill.
  // ─── Deepen Bucklebury with book-attested details ───────────────────────────
  // Source: The Fellowship of the Ring, Prologue & Bk. 1, Ch. 5
  // Bucklebury: the chief village of Buckland, clustering in the banks and slopes behind
  // Brandy Hall. The Bucklebury Ferry crosses the Brandywine here. The libraries at Bucklebury
  // and Tuckborough contained records of the Shire's history. Frodo's pretence was that he
  // was moving to Bucklebury permanently; the travellers aimed for Bucklebury Ferry on their
  // departure, and saw its windows gleaming with hundreds of lights at night.
  // ─── Spoiler-gated ending for the new place ────────────────────────────────
  placeDeep: {
    "chetwood":
      "The wood stands still; the Black Riders passed through, and the hunters of Archet still walk its paths. The Company travelled three days under its canopy, Strider keeping them off the Road; the boughs were almost bare in late October, the yellow leaves whirling like birds in the air. On the return journey the hobbits rode through it again, a great curtain of rain veiling Bree-hill from their sight. Forty miles east of the Shire it lies, rounding Bree-hill and the Bree-land villages, and Archet stands on its edge — a last fringe of tamed woodland before the wild.",
    "bucklebury":
      "The village thrives on the Brandywine; the ferry runs, the Hall glows, and the Bucklanders keep their boats. Bucklebury clusters in the banks and slopes behind Brandy Hall, the chief village of Buckland. Its library, with Tuckborough's, held the Shire's records. Frodo's cover was that he meant to settle here; the Bucklebury Ferry was the Company's first goal, and its lights shone across the water on the night they crossed. The Horn-call of Buckland still echoes from the Hall when need arises, and the High Hay keeps the Old Forest at bay.",
    "brockenbores":
      "The Brockenbores are the broken hills above Scary in the Eastfarthing, where Fredegar Bolger led a band of rebels in the Scouring. The ruffians smoked them out of their hidings; Fatty was taken to the Lockholes in Michel Delving, and only released after the Battle of Bywater. The old quarries at Scary below the Brockenbores yielded the ruffians' hidden stores — food, beer, and goods that fed the Shire through that Yule. The hills stand green now, and the stone is cut still; the Eastfarthing is quiet.",
  },

  // ─── Add one missing place: Brockenbores ──────────────────────────────────
  // Book-attested: The Return of the King, Bk. 6, Ch. 8 & 9; Appendix B (Tale of Years)
  // "He had been taken when the ruffians smoked out a band of rebels that he led from their
  // hidings up in the Brockenbores by the hills of Scary" (RK VI.8); "Great stores... were
  // found... especially in the tunnels at Michel Delving and in the old quarries at Scary"
  // (RK VI.8); Appendix B: "November 1. They are arrested at Frogmorton... Fredegar Bolger...
  // taken when the ruffians smoked out a band of rebels... in the Brockenbores by the hills
  // of Scary."
  places: [
    [
      "brockenbores",
      "Brockenbores",
      "hills",
      "l",
      "The Brockenbores are the broken, rocky hills above Scary in the Eastfarthing of the Shire. In the Scouring of the Shire, Fredegar Bolger led a band of rebels in hidings here; the ruffians smoked them out and took Fatty prisoner to the Lockholes at Michel Delving. The old quarries at Scary beneath the Brockenbores held the ruffians' hidden stores, which fed the Shire through the Yule after the Battle of Bywater."
    ],
  ],
};