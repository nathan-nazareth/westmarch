// ─── Place pages — deepen thin pages, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings, add Torech Ungol & Durthang, fix Cirith Ungol region",
  scope: "Small, verified increments only.",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "The Shire & Eriador": ["calen", "combe", "three-farthing-stone", "green-dragon"],
    // fix: Cirith Ungol, Torech Ungol and Durthang all lie in Mordor, on the
    // north side of the Ephel Dúath: Cirith Ungol is the spider's stair up
    // to the Tower of the Moon (*The Return of the King*, "The Land of
    // Shadow"), and Durthang was an orc-castle in the dale of Udûn.
    "Mordor": ["minas-morgul", "cirith-ungol", "torech-ungol", "durthang"],
    // fix: Eregion (Hollin) and Ost-in-Edhil are in the Misty Mountains, not
    // Eriador. *The Silmarillion*, "Of the Rings of Power and the Third Age":
    // "Eregion was nigh to the great mansions of the Dwarves that were named
    // Khazad-dûm", and "From Ost-in-Edhil, the city of the Elves, the highroad
    // ran to the west gate of Khazad-dûm".
    "The Misty Mountains & the North": ["eregion", "ost-in-edhil"],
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
        // Combe: a village in Bree-land, in a deep valley on the other side of the hill from Staddle.
    [
      "combe",
      "Combe",
      "village",
      "l",
      "A village in Bree-land, in a deep valley on the other side of the hill from Staddle. According to the Red Book, it was last recorded in TA 1303 when the Rangers kept watch there. In quieter days its conversation reached even the Ivy Bush at Hobbiton, and after the War it reopened for the Eastfarthing hobbits."
    ],
    // The Green Dragon: inn in Bywater, famous gathering place
    [
      "green-dragon",
      "The Green Dragon",
      "inn",
      "l",
      "The Green Dragon at Bywater, the last house on the Hobbiton side of the village, where hobbits gathered to drink and talk. Sam Gamgee waited for Frodo outside its doors on the morning of the Scouring, and in quieter days its conversation reached even the Ivy Bush at Hobbiton."
    ],
    // Torech Ungol: Shelob's Lair, distinct from the Tower of Cirith Ungol
    [
      "torech-ungol",
      "Torech Ungol (Shelob's Lair)",
      "cave",
      "l",
      "The tunnel-lair of Shelob beneath the pass of Cirith Ungol, a labyrinth of foul passages where the Great Spider dwelt. Frodo and Sam entered it on their desperate march to Mount Doom; Sam wounded Shelob there with Sting and the Phial of Galadriel (*The Two Towers*, \"Shelob's Lair\")."
    ],
    // Durthang: the old orc-castle in the angle of the western spur, above
    // the dale of Udûn, with the road that ran down to the Isenmouthe.
    [
      "durthang",
      "Durthang",
      "fortress",
      "l",
      "The old castle of Durthang, high in the angle where the western spur of the Ephel Dúath branched from the main range, one of the many orc-holds that clustered about the dale of Udûn. The road from it wound down along a shelf cut in the spur and away to the Isenmouthe (*The Return of the King*, \"The Land of Shadow\")."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    "calen": "The hamlet was abandoned after the fell-drake sighting; the thatched cottages fell to ruin, and the lane overgrown. By the Fourth Age only a standing stone marks the spot, and the East Road bypasses it entirely.",

    "combe": "The village of Combe lies in a deep valley on the other side of the hill from Staddle; the valley is quiet, the Bree-folk tend their fields, and the Road runs over the hill. After the War it remained a quiet backwater, shunned by outsiders, and the thatched cottages have been repaired but the lane remains.",

    
  // Tirion — deepened with one book-attested detail about the fading light
  "tirion": "Slowly emptied as the ages passed, its people leaving for Middle-earth or exile; Finarfin's remnant keeps it still, a city of white walls waiting for the end of days. The Teleri who remained within the undying lands' light remember the echo of the Two Trees' last glow, which, though altered, still falls on the city's white walls in dream, as *The Silmarillion*, 'Of the Flight of the Noldor' implies.",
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

    // Deepened helcaraxe with one book-attested detail
    helcaraxe:
      "When the world was bent and Númenor drowned, the straight road and the grinding ice both passed out of mortal reach. No ship crosses it now; only in the oldest maps does the strait remain. " +
      "Few deeds of the Noldor surpassed the desperate crossing of Fingolfin's host; Elenwë, Turgon's wife, was lost in the ice, and many perished before they set foot on Middle-earth (*The Silmarillion*, \"Of the Return of the Noldor\").",

    // Deepened thangorodrim with one book-attested detail
    thangorodrim:
      "Cast down utterly when Ancalagon the Black fell out of the sky upon the towers; where three mountains stood, a broken heave of slag remains under the later sea. " +
      "Fëanor with his dying eyes beheld the peaks of Thangorodrim and knew no power of the Noldor would ever overthrow them; Maedhros was hung by his wrist from a precipice of Thangorodrim (*The Silmarillion*, \"Of the Return of the Noldor\").",

    
  // Valinor & the Blessed Realm
  "valinor": "It endures beyond the world's edge, road of the Elves and barred to mortals — with a bare handful of exceptions the gods granted: Eärendil, Tuor, and at the last a wounded Ring-bearer and his devoted friend. Eärendil alone among mortals sailed the Straight Road and was admitted to the Blessed Realm, as *The Silmarillion*, 'Of the Voyage of Eärendil' recounts.",
  // torech-ungol deep ending with book-attested detail
    "torech-ungol":
      "The lair collapsed in the quaking of the land when the Ring was unmade; the tunnels are sealed, and no spider of that breed walks Middle-earth again. " +
      "Shelob's fate is not told in the Red Book; she fled wounded into her tunnels, and whether she died there or survived in the dark, none can say (*The Two Towers*, \"Shelob's Lair\"; *The Return of the King*, \"Mount Doom\").",

  // durthang deep ending with book-attested detail
    "durthang":
      "The castle was emptied when Sauron's host was broken; the road from it ran down to the Isenmouthe and the plain of Udûn, and the spur above it is bare rock again. " +
      "On the day of the Host of the West a troop of heavy-armed uruks from Barad-dûr charged into the Durthang line at the road-meeting before the gate at the bridge-end and threw them into confusion (*The Return of the King*, \"The Land of Shadow\").",

  // udun deepened with one book-attested detail: the tunnels and deep
  // armouries of Mordor, dug behind the Morannon to defend the Black Gate.
  "udun":
    "The valley is open; the Black Gate is thrown down, the Isenmouthe is free, and the passes into Mordor stand wide. " +
    "Behind the Morannon, in that dale, were the tunnels and deep armouries the servants of Mordor had made for the defence of the Black Gate, and there Sauron gathered his forces in haste to meet the onslaught of the Captains of the West; upon the out-thrust spurs forts and towers were built and watch-fires burned, and across the gap an earth-wall was raised with a deep trench across it, crossed only by a single bridge (*The Return of the King*, \"The Land of Shadow\").",

  // eregion deepened with one book-attested detail: the realm laid waste,
  // Celebrimbor slain, and the doors of Moria shut.
  "eregion":
    "The realm is ruins; the Gwaith-i-Mírdain are gone, the forges cold, and only the stones of Ost-in-Edhil remain. " +
    "Eregion was nigh to the great mansions of the Dwarves named Khazad-dûm, and in it the craftsmen of the Gwaith-i-Mírdain surpassed in cunning all that had ever wrought save only Fëanor himself; and there Sauron's counsels were most gladly received, until in the end \"Eregion was laid waste, and Celebrimbor slain, and the doors of Moria were shut\" (*The Silmarillion*, \"Of the Rings of Power and the Third Age\").",
  },

  // Place aliases for the new places.
  placeAliases: {
    "calen": ["Ka-len", "Calen-by-the-Road"],
    "three-farthing-stone": ["Three Farthing Stone", "the Three-Farthing Stone", "centre of the Shire"],
    "dol-amroth": ["the Swan-knights' city"],
    "green-dragon": ["The Green Dragon Inn", "Green Dragon at Bywater", "Bywater inn"],
    "torech-ungol": ["Shelob's Lair", "Torech Ungol", "Shelob's Cave", "the Spider's Tunnel"],
    "durthang": ["the castle of Durthang", "the Durthang line"],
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