// ─── Night-shift pack 14 ──────────────────────────────────────
// The Dark Land: Barad-dûr, Gorgoroth, Nurn and the servants of the Lidless Eye.
// This pack is the Mordor analyst's own file. Do not edit it from another
// session; the merge in index.ts picks it up automatically.
import type { Pack } from "./types.js";

export const pack: Pack = {
  id: "session-14",
  title: "The Dark Land: the holds and highways of Mordor",
  scope: "The fortresses, plains and roads of Mordor, and the works the Enemy raised in them.",
  places: [
    ["tower-of-cirith-ungol", "Tower of Cirith Ungol", "fortress", "l",
      "The orc-hold above the pass, standing in three great tiers on a shelf of the mountain-wall with its back against a great cliff, its sheer sides of cunning masonry looking north-east and south-east, and a stair climbing back through the whole height of it. It was a work of Gondor in the days of the Last Alliance, an eastern outpost of the defences of Ithilien; but the vigilance failed there as it had failed at the Towers of the Teeth, and treachery yielded the place to the Lord of the Ringwraiths, and Sauron found it useful, for he had few servants but many slaves of fear. Its old purpose was no longer to keep enemies out of Mordor but to keep them in. Two Watchers of many eyes sit in the shadow of its gate, a harsh bell hangs in the topmost turret, and the broad road from the gate runs along the brink of a precipice before it winds down to join the road that came over the Morgul Pass."],
  ],
  placeRegions: {
    "Mordor": [
      "mordor", "barad-dur", "mount-doom", "black-gate", "dagorlad", "dead-marshes",
      "ered-lithui", "gorgoroth", "lithlad", "nurn", "udun", "saurons-road",
      "tower-of-cirith-ungol"
    ]
  },
  placeDeep: {
    "tower-of-cirith-ungol": "In March of the year 3019 Samwise Gamgee came down the road from the Cleft with the Phial of Galadriel lifted before him, and the will of the Watchers broke before the light like a cord snapping. Gorbag was dead by Shagrat's knife, and the Snaga broke his own neck in his hurry down the trap-door; Shagrat fled out of the gate with the spoil, and Frodo was found alive in the round chamber under the western window, whipped and stripped but whole. When the two hobbits left, the keystone of the arch crashed down behind them and the wall above it fell in ruin, the bell clanged, and a winged shape dropped out of the black sky. The books do not say what became of the hold itself: its captains are dead or fled, the Watchers keep their stone seats in the shadow of the gate, and no captain of the Tower is named again.",
  },
  placeAliases: {
    "tower-of-cirith-ungol": [],
  },
};
