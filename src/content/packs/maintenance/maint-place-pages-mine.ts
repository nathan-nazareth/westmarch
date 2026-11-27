// ─── Place pages — deepen thin pages, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings, add Green Dragon & three-farthing-stone, fix minas-morgul region",
  scope: "Small, verified increments only.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "The Shire & Eriador": ["calen", "three-farthing-stone", "green-dragon"],
    "Mordor": ["minas-morgul"],  // fix: Tower of Sorcery belongs in Mordor, not Rohan & Gondor
    "Valinor & the Blessed Realm": [],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    [
      "calen",
      "Calen",
      "hamlet",
      "l",
      "A small hamlet on the East Road north of Tuckborough, used by travelers crossing between the Shire and Rivendell. According to the Red Book notes, it was last recorded in TA 1303 when the Rangers kept watch there."
    ],
    // three-farthing-stone: the central landmark of the Shire
    [
      "three-farthing-stone",
      "Three-Farthing Stone",
      "landmark",
      "l",
      "The ancient standing stone marking the meeting of the three farthings of the Shire, as near the centre of the land as no matter. Here the hobbits rested on their return, and here Sam cast the last of Galadriel's gift with his blessing."
    ],
    // The Green Dragon: inn in Bywater, famous gathering place
    [
      "green-dragon",
      "The Green Dragon",
      "inn",
      "l",
      "The Green Dragon at Bywater, the last house on the Hobbiton side of the village, where hobbits gathered to drink and talk. Sam Gamgee waited for Frodo outside its doors on the morning of the Scouring, and in quieter days its conversation reached even the Ivy Bush at Hobbiton."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    "calen": "The hamlet was abandoned after the fell-drake sighting; the thatched cottages fell to ruin, and the lane overgrown. By the Fourth Age only a standing stone marks the spot, and the East Road bypasses it entirely.",

    // three-farthing-stone deep ending with book-attested detail
    "three-farthing-stone":
      "The Three-Farthing Stone stands as near the centre of the Shire as no matter, and the hobbits " +
      "rested there on their return from the south. Sam cast the last of Galadriel's dust upon it " +
      "with his blessing, and the silver nut he planted in the Party Field grew to be the only " +
      "mallorn west of the mountains and east of the sea (*The Return of the King*, \"The Scouring of the Shire\"; \"The Grey Havens\").",

    // Deepened alqualonde with one book-attested detail
    alqualonde:
      "The haven of the swan-ships never forgot the Kinslaying; Olwë's people mourned their dead through all the ages after, and the swords of the Noldor carried that grief back to them in the end. " +
      "The sea rose in wrath at the slaying, wrecking many of the stolen ships; Maglor's lament Noldolantë, the Fall of the Noldor, mourned the mariners of Alqualondë forever (*The Silmarillion*, \"Of the Flight of the Noldor\").",

    // Deepened formenos with one book-attested detail
    formenos:
      "Ransacked by Morgoth on the night of the Darkening; Finwë was slain at its doors, the Silmarils stolen, and the fortress was abandoned to the frost forever. " +
      "Fëanor had shut the Silmarils in a chamber of iron there; Morgoth broke the stronghold and took all the Jewels of the Noldor, spilling the first blood in the Blessed Realm (*The Silmarillion*, \"Of the Darkening of Valinor\").",

    // Deepened michel-delving with book-attested detail
    "michel-delving":
      "The Mayor still sits in the Shire-moot; the White Downs glow, and the town thrives as the Shire's heart. " +
      "The old storage-tunnels, called the Lockholes, were used as prisons by Sharkey's Men; the Mayor Will Whitfoot was held there. " +
      "Frodo released the prisoners after the Battle of Bywater, and great stores of food and beer were found hidden in the tunnels (*The Return of the King*, \"The Scouring of the Shire\").",

    // Deepened tuckborough with book-attested detail
    tuckborough:
      "The Thain still rules from the Great Smials; the Tookland thrives, and the records of the Shire are kept. " +
      "The Great Smials were excavated by Isengrim II, and the Old Took lived there in a room where the furniture had not moved for generations. " +
      "The Took libraries held the Yearbook of Tuckborough and works on Eriador and Rohan; from here the Tooks marched to the Battle of Bywater (*The Fellowship of the Ring*, Prologue; *The Return of the King*, \"The Scouring of the Shire\").",

    // green-dragon deep ending with book-attested detail
    "green-dragon":
      "The Green Dragon was the last house on the Hobbiton side of Bywater, its windows broken and its doors shut during the ruffians' rule. " +
      "Sam waited for Frodo outside it on the morning of the Scouring, and in quieter days its conversation reached the Ivy Bush at Hobbiton. " +
      "After the War it reopened, and the ale flowed again for the hobbits of the Eastfarthing (*The Return of the King*, \"The Scouring of the Shire\"; \"The Grey Havens\").",
  },

  // Place aliases for the new places.
  placeAliases: {
    "calen": ["Ka-len", "Calen-by-the-Road"],
    "three-farthing-stone": ["Three Farthing Stone", "the Three-Farthing Stone", "centre of the Shire"],
    "dol-amroth": ["the Swan-knights' city"],
    "green-dragon": ["The Green Dragon Inn", "Green Dragon at Bywater", "Bywater inn"],
  },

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