// ─── Place pages: deepen Fanuidhol & Chetwood; add Cabed Naeramarth ─────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-26",
  title: "Place pages — deepen Fanuidhol & Chetwood with book details; add Cabed Naeramarth (Leap of Dreadful Doom)",
  scope:
    "Deepen two thin endings with book-attested details: Fanuidhol as one of the three peaks of Moria (Appendix B); Chetwood as the wood the hobbits rode through on their return journey (RK). Add the missing Cabed Naeramarth (Leap of Dreadful Doom) with deep ending, region (Beleriand), and aliases.",

  // ─── Places: new Cabed Naeramarth ────────────────────────────────────────────────────────────
  places: [
    [
      "cabed-naeramarth",
      "Cabed Naeramarth (Leap of Dreadful Doom)",
      "ravine",
      "s",
      "The ravine of the River Teiglin where Túrin slew Glaurung — the Deer's Leap, renamed Cabed Naeramarth, the Leap of Dreadful Doom, after Nienor cast herself into the torrent upon learning the dragon's revelation. Húrin buried Morwen above it on the west side of the standing stone, and it was said the Stone of the Hapless would never be defiled by Morgoth, even when the sea drowned Beleriand.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ───────────────────────────────────────────────────
  placeDeep: {
    // fanuidhol: current deep is 102 chars. Add book-attested detail:
    // One of the three peaks of Moria: Caradhras, Celebdil, Fanuidhol (Appendix B).
    // Called Bundushathûr (Cloudyhead) by the Dwarves.
    "fanuidhol":
      "Cloudyhead stands beside the Redhorn and Silvertine; the Dwarves' name Bundushathûr is memory, and the snow never leaves its peak. " +
      "It is the third of the three peaks of Moria — Caradhras, Celebdil, and Fanuidhol — beneath which Durin's Tower stood on Celebdil's crown. " +
      "*The Lord of the Rings*, Appendix B, \"The Kings of Durin's Folk\".",

    // chetwood: current deep is 103 chars. Add book-attested detail:
    // The hobbits rode through Chetwood on their return journey to Bree (RK, "The Grey Havens").
    "chetwood":
      "The wood stands still; the Black Riders passed through, and the hunters of Archet still walk its paths. " +
      "On their return the hobbits rode through the Chetwood in the autumn rain, its boughs almost bare, the rain veiling Bree Hill from sight. " +
      "*The Return of the King*, \"The Grey Havens\".",

    // cabed-naeramarth: new deep ending for the missing place
    "cabed-naeramarth":
      "The Leap of Dreadful Doom lies drowned with Beleriand; the stone of the Hapless stands alone in the water beyond the new coasts. " +
      "Here Nienor cast herself into the torrent upon Glaurung's dying revelation; Morwen died and was buried by Húrin on the west side of the stone; " +
      "and Glirhuin of Brethil sang that the stone would never be defiled by Morgoth, not though the sea should drown all the land. " +
      "*The Silmarillion*, \"Of Túrin Turámbar\"; \"Of the Ruin of Doriath\".",
  },

  // ─── Contents-page regions ───────────────────────────────────────────────────────────────
  placeRegions: {
    "Beleriand — the Drowned West": ["cabed-naeramarth"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────────────────────
  placeAliases: {
    "cabed-naeramarth": ["Cabed Naeramarth", "Leap of Dreadful Doom", "the Leap of Dreadful Doom", "Cabed-en-Aras", "the Deer's Leap"],
    "fanuidhol": ["Fanuidhol the Grey", "Bundushathûr", "Cloudyhead"],
    "chetwood": ["Chetwood", "the Chetwood"],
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