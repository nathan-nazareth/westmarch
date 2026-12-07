// ─── Maintenance pack 161: book-tag corrections ────────────────────────────
// Verified against .tmp-books/hobbit.txt, .tmp-books/lotrCombined.txt,
// .tmp-books/silmarillion.txt, .tmp-books/lotr-appendices.txt
// oropher: appears ONLY in Unfinished Tales; NOT in Silmarillion — tag s → ""
// gwaihir: appears in LotR only; NOT in Silmarillion — tag l,s → l
// landroval: appears in LotR only; NOT in Silmarillion — tag l,s → l

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-161",
  title: "Book-tag corrections: oropher, gwaihir, landroval",
  scope: "Fix book tags for characters not appearing in the tagged books.",

  characters: {
    // oropher — currently tagged "s" but does not appear in The Silmarillion
    // (only in Unfinished Tales). Empty tag since not in Hobbit, LotR, or Silmarillion.
    "oropher": ["",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."
    ],

    // gwaihir — currently tagged "l,s" but does not appear in The Silmarillion
    // (Thorondor is the First Age eagle-lord). Tag "l" only.
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."
    ],

    // landroval — currently tagged "l,s" but does not appear in The Silmarillion
    // Tag "l" only.
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."
    ],
  },

  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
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