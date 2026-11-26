// Maintenance pack: place pages forward (batch 1)
// Deepen thin place endings, add missing place Aman.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-109",
  title: "Place pages forward: deepen thin endings, add Aman",
  scope: "Deepen linhir and forlond with book-attested details; add Aman (continent) with placeDeep, placeRegions, placeAliases.",

  // No character changes this batch.
  characters: {},

  // Add the missing place Aman (the continent containing Valinor).
  places: [
    ["aman", "Aman (the Blessed Realm)", "continent", "s", "The land of the Valar beyond the Great Sea, west of the Pelóri mountains — the Undying Lands where the Deathless dwell. Valinor is its guarded heart; Eldamar its green coast; Tol Eressëa the Lonely Isle in its bay."],
  ],

  // Deepen thin place endings with book-attested details.
  placeDeep: {
    // linhir: current 100 chars. Append: Aragorn and the Dead Men passed here; men of Lamedon
    // contested the fords with Haradrim/Umbar forces who fled at the Grey Host's coming.
    // Source: ROTK / Appendices (Tale of Years).
    "linhir": "The port town thrives; the Gilrain and Serni meet, the road crosses, and the ships of Lebennin sail. On the third day of the Grey Company's ride they came to Linhir above the mouth of Gilrain, where men of Lamedon contested the fords with fell folk of Umbar and Harad; both sides fled at the coming of the Dead, and only Angbor Lord of Lamedon had the heart to abide.",

    // forlond: current 106 chars. Append: Eärnur's great fleet filled both Harlond and Forlond
    // when he sailed to challenge the Witch-king. Source: Appendices (Tale of Years).
    "forlond": "The haven still receives the Elven-ships; Círdan's folk tend the quays, and the Straight Road begins here. So many were the ships of Eärnur's fleet in TA 1974 that both Harlond and Forlond were filled to capacity when he rode north to the ruin of Arthedain.",

    // aman: new place deep text.
    "aman": "The world was bent and the Straight Road made; Aman was removed from the circles of the world and no mortal ship can find it. Only the Elven-ships on the Straight Road, and the few mortals the Valar permitted — Eärendil, Tuor, and at the last Frodo and Bilbo — ever reach its shores. There the Two Trees once shone, and the Valar still dwell in their mansions beyond the Pelóri.",
  },

  // Region filing for the new place.
  // aman is the continent containing Valinor, filed under Valinor & the Blessed Realm.
  placeRegions: {
    "Valinor & the Blessed Realm": ["aman"],
  },

  // Aliases for the new place.
  placeAliases: {
    "aman": ["the Blessed Realm", "the Undying Lands", "the Land of Aman", "the West"],
  },

  // No other changes this batch.
};