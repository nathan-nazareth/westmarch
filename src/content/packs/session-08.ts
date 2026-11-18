// ─── Night-shift pack 08 ───────────────────────────────────────
// Canon duel notes
// More book-attested duels — the note that appears under an arena verdict when the books record that fight.
//
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// index.ts picks this up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-08",
  title: "Canon duel notes",
  scope: "More book-attested duels — the note that appears under an arena verdict when the books record that fight.",
  canonDuels: {
    "frodo-baggins|gollum": {
      note: "At the Crack of Doom Gollum bit Frodo's finger and took the Ring; then he fell into the Fire with it. The arena gives Frodo the edge, but the book records the Ring taken by teeth, not a clean victory.",
      src: "l",
      // The arena's own order for this pairing, written down so the unit
      // tests can hold the note to it when the stats move.
      chronicle: "frodo-baggins",
    },
  },
};
