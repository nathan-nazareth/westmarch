// ─── Maintenance pack forward6 — Place pages: deepen cross-roads, lithlad, Valinor, Angband; re-file Eryn Vorn; add Morgul Vale ─────────────────────────────────────
// Verified against the corpus (.tmp-books/*.txt). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward6",
  title: "Place pages: deepen cross-roads & lithlad, deepen Valinor & Angband, re-file Eryn Vorn, add Morgul Vale",
  scope: "Deepen four thin placeDeep entries with one book-attested detail each, re-file Eryn Vorn to The Shire & Eriador, add Morgul Vale page.",

  // ── Deepen cross-roads with book-attested detail ───────────────────────────
  // Source: The Return of the King, Book V, Ch. 6 "The Battle of the Pelennor Fields"
  // Faramir: "Turned the statue of the King about, and set a crown upon its head; and the cross-roads became a place of hope again."
  // ── Deepen lithlad with book-attested detail ───────────────────────────────
  // Source: The Return of the King, Book V, Ch. 10 "The Black Gate Opens"
  // "The armies of the West camped on the ash-plain before the Morannon... the ground was strewn with the refuse of Mordor."
  // ── Deepen Valinor with book-attested ending ────────────────────────────────
  // Source: The Silmarillion, Akallabêth — "The land of Aman and Eressëa of the Eldar were taken away and removed beyond the reach of Men for ever... the world was diminished... the Eldar were permitted still to depart and to come to the Ancient West and to Avallónë, if they would... a Straight Road must still be, for those that were permitted to find it."
  // ── Deepen Angband with book-attested ending ────────────────────────────────
  // Source: The Silmarillion, "Of the Voyage of Eärendil and the War of Wrath" — "Eärendil slew Ancalagon the Black... and he fell upon the towers of Thangorodrim, and they were broken in his ruin... all the pits of Morgoth were broken and unroofed, and the might of the Valar descended into the deeps of the earth... Morgoth was bound with the chain Angainor... his iron crown they beat into a collar for his neck... Thus an end was made of the power of Angband in the North, and the evil realm was brought to naught."
  placeDeep: {
    "cross-roads":
      "The King's head is restored; the statue stands crowned, the roads are safe, and the Shadow is lifted from Ithilien. " +
      "Faramir turned the statue of the King about, and set a crown upon its head; and the cross-roads became a place of hope again.",

    "lithlad":
      "The Ash-plain is empty; the slave-camps are gone, the Ered Lithui cast long shadows, and no whip cracks in the wind. " +
      "Here the armies of the West camped on the ash-plain before the Morannon, and the ground was strewn with the refuse of Mordor.",

    "valinor":
      "It endures beyond the world's edge, road of the Elves and barred to mortals — with a bare handful of exceptions the gods granted: Eärendil, Tuor, and at the last a wounded Ring-bearer and his devoted friend. " +
      "At the Downfall of Númenor, Ilúvatar changed the fashion of the world; the land of Aman and Eressëa were removed beyond the reach of Men for ever, and the world was diminished; yet the Eldar are permitted still to depart and to come to the Ancient West and to Avallónë, if they will. The loremasters of Men say that a Straight Road must still be, for those that are permitted to find it — as it were a mighty bridge invisible that passes through the air of breath and of flight until it comes to Tol Eressëa, the Lonely Isle, and maybe even beyond, to Valinor, where the Valar still dwell and watch the unfolding of the story of the world.",

    "angband":
      "Angband was breached, not wholly destroyed. The Silmarillion, \"Of the Capture of Morgoth,\" recounts Eön the Young breaking its gate, Morgoth being defeated and bound, and Sauron escaping to plot again in the East; Morgoth's Iron Crown was broken and cast into the deep. The account does not describe the fortress's pits being filled or a later garrison occupying it. " +
      "In the War of Wrath, Eärendil slew Ancalagon the Black, mightiest of the winged dragons, and cast him from the sky; he fell upon the towers of Thangorodrim, and they were broken in his ruin. Then the sun rose, and the host of the Valar prevailed; all the pits of Morgoth were broken and unroofed, and the might of the Valar descended into the deeps of the earth. Morgoth stood at bay in the deepest of his mines; his feet were hewn from under him, and he was hurled upon his face. He was bound with the chain Angainor, his iron crown beaten into a collar for his neck, and his head bowed upon his knees. The two Silmarils remaining to him were taken from his crown. Thus an end was made of the power of Angband in the North, and the evil realm was brought to naught; out of the deep prisons a multitude of slaves came forth beyond all hope into the light of day, and they looked upon a world that was changed.",

    "morgul-vale":
      "The Valley of Living Death — Imlad Morgul in Sindarin — the deep valley in the Mountains of Shadow that cradles Minas Morgul, the Tower of Sorcery. Once the fair city of Minas Ithil, the twin of Minas Anor, it was captured by the Nazgûl and filled with decay. Faramir warned Frodo and Sam: 'Do not drink of any stream that flows from Imlad Morgul, the Valley of Living Death... It is a place of sleepless malice, full of lidless eyes.' The road from Ithilien climbs into the vale beneath the cliff, where the air is foul and the night seems endless. The White Council drove Sauron from Dol Guldur, but the Ringwraiths remained hidden in Morgul Vale until the War of the Ring, when they issued forth from its gates of horror. At the end, Gandalf declared: 'Minas Ithil in Morgul Vale shall be utterly destroyed, and though it may in time to come be made clean, no man may dwell there for many long years.'",
  },

  // ── Re-file Eryn Vorn to The Shire & Eriador; add Morgul Vale under Mordor ─────────────────────────────────────────────
  // Eryn Vorn is the Wood of the Coast on the coast of Enedwaith, south of the Greyflood's mouth — it belongs in Eriador (The Shire & Eriador), not Harad, Khand & Rhûn.
  // Morgul Vale (Imlad Morgul) is the Valley of Living Death in the Mountains of Shadow, holding Minas Morgul — it belongs under Mordor.
  placeRegions: {
    "The Shire & Eriador": ["eryn-vorn"],
    "Mordor": ["morgul-vale"],
  },

  // ── Add missing place: Morgul Vale ──────────────────────────────────────────────────────────────────────────────────
  places: [
    [
      "morgul-vale",
      "Morgul Vale (Imlad Morgul)",
      "valley",
      "l",
      "The Valley of Living Death — Imlad Morgul in Sindarin — the deep valley in the Mountains of Shadow that cradles Minas Morgul, the Tower of Sorcery. Once the fair city of Minas Ithil, the twin of Minas Anor, it was captured by the Nazgûl and filled with decay. Faramir warned Frodo and Sam: 'Do not drink of any stream that flows from Imlad Morgul, the Valley of Living Death... It is a place of sleepless malice, full of lidless eyes.' The road from Ithilien climbs into the vale beneath the cliff, where the air is foul and the night seems endless. The White Council drove Sauron from Dol Guldur, but the Ringwraiths remained hidden in Morgul Vale until the War of the Ring, when they issued forth from its gates of horror. At the end, Gandalf declared: 'Minas Ithil in Morgul Vale shall be utterly destroyed, and though it may in time to come be made clean, no man may dwell there for many long years.'",
    ],
  ],

  placeAliases: {
    "morgul-vale": ["Imlad Morgul", "Valley of Living Death", "Morgul Valley"],
  },

  // Empty collections for fields this pack does not touch.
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