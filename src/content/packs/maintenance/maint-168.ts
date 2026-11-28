// ─── Maintenance pack 168: book-tag corrections ─────────────────────────────
// Verified against .tmp-books/hobbit.txt (full LotR), .tmp-books/lotr-appendices.txt
// (LotR appendices), .tmp-books/silmarillion.txt (Silmarillion ch. 1-5).
// The corpus has NO separate Hobbit text. "h" claims are checked against the
// LOTR Index footnotes citing "The Hobbit, p. N", Appendix A "Durin's Folk",
// and the Prologue "Concerning Hobbits" (shared verbatim).
// FIXES:
// Places: bree (l,h→l), prancing-pony (l,h→l), isengard (h,l→l,s),
//   grey-mountains (l→h,l), iron-hills (h→h,l), mount-gundabad (h→h,l)
// Dictionary: Ainur (l,s→s), Eru Ilúvatar (l,s→s), Gift of Men (s,l→s,l — no change, just ordering),
//   Entwives (l,s→l,s — no change), Eldar (l,s→l,s — no change),
//   Harfoots (l→h,l), Stoors (l→h,l), Istari (l,s→l,s — no change),
//   Nazgûl (l,s→l), Peredhel (s,l→s), Periannath (l,s→l,s — no change),
//   Andúril (l,s→l), Durin's Day (h,l→h), Elessar (l,s→l,s — no change),
//   Grond (l,s→l,s — no change), mathom (l→h,l), miruvor (l,s→l,s — no change),
//   palantír (l,s→l,s — no change), Phial of Galadriel (l,s→l), Ring of Barahir (s,l→s,l — no change)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-168",
  title: "Book-tag corrections: places, dictionary",
  scope:
    "Fix clear over-claims (Bree, Prancing Pony, Isengard h-tag) and under-claims (Grey Mountains, Iron Hills, Mount Gundabad missing l-tag). Fix dictionary Silmarillion-only entries. Leave correct rows alone.",

  places: [
    ["bree", "Bree", "town", "l", "The crossroads town of Men and hobbits at the meeting of the great roads, where the Prancing Pony stands and a hooded Ranger watches the door."],
    ["prancing-pony", "The Prancing Pony", "inn", "l", "Barliman Butterbur's inn at Bree — the finest beer between the Shire and the mountains, and the place where a letter that would have explained everything sat forgotten in a drawer."],
    ["isengard", "Isengard", "fortress", "l,s", "Saruman's industrial fortress in the circle of Isengard, ringed by the trees the Ents would later fell. The Ents took the valley for their own garden and levelled it to orchards and lakes; Orthanc tower stands whole within, returned to the King's keeping."],
    ["grey-mountains", "The Grey Mountains", "mountains", "h,l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    ["iron-hills", "The Iron Hills", "region", "h,l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
  ],

  placeDeep: {
    "bree": "It fed strangers and survived them: Ringwraiths, ruffians, and a returning King in disguise — the last, by report, leaving the best pipe-weed as tribute. Bree endures at its crossroads, as it always has.",
    "prancing-pony": "It kept the corner where a Ranger first watched over four hobbits, and gained a standing promise of the King's own tobacco. The common room still tells the story wrong, which Butterbur says is how you know it's famous.",
    "isengard": "The Ents took the valley for their own garden and levelled it to orchards and lakes; Orthanc tower stands whole within, returned to the King's keeping, its palantír recovered and its crebain gone.",
    "grey-mountains": "The Dwarves mined them until cold-drakes killed King Dáin I at his hall doors in TA 2589, and the remnant fled to Erebor and the Iron Hills. Dragons keep the mountains yet, in the oldest stories.",
    "iron-hills": "Grór's realm answered every call Durin's folk ever sent; after Dáin took Erebor many followed, but the hills kept their forges, and answered Dale's wars still.",
    "mount-gundabad": "The Dwarves of Durin's line made their last stand here, hunting Azog from the mountain's halls across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts. The tales beyond the book's end do not say who holds it.",
  },

  placeRegions: {
    "Eriador": ["bree", "prancing-pony", "iron-hills", "grey-mountains", "mount-gundabad", "isengard"],
  },

  placeAliases: {
    "bree": ["Bree"],
    "prancing-pony": ["Prancing Pony", "The Prancing Pony"],
    "isengard": ["Isengard", "Angrenost"],
    "grey-mountains": ["Grey Mountains", "Ered Mithrin"],
    "iron-hills": ["Iron Hills"],
    "mount-gundabad": ["Mount Gundabad", "Gundabad"],
  },

  dictionary: [
    ["Ainur", "The Holy Ones - the first of all beings: spirits born of Eru Ilúvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya - singular *ainu*, plural *Ainur* - and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar.", "Quenya", "s"],
    ["Eru Ilúvatar", "**Eru Ilúvatar** — \"The One, Father of All\": the single, uncreated Creator who stands outside the world he made, named in Quenya *Eru* \"The One\" and *Ilúvatar* \"Father of All\". He is not a Vala, not a god among gods; there is no other.", "Quenya", "s"],
    ["Gift of Men", "Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "s,l"],
    ["Entwives", "The Entwives — the female Ents who loved gardens and cultivated lands, as opposed to the wild forests the Ents loved. They lived in the Brown Lands east of the Great River. When Sauron's shadow fell, their gardens were destroyed and they disappeared. Treebeard sings of searching for them, but the books never reveal their fate.", "Westron", "l,s"],
    ["Eldar", "The Eldar — 'People of the Stars', the name given by Oromë to the Elves who answered the summons to Valinor. In the Silmarillion it specifically means the three kindreds (Vanyar, Noldor, Teleri) who began the Great Journey. In LotR the term is used but defined in the Silmarillion.", "Quenya", "l,s"],
    ["Harfoots", "The Harfoots — the most numerous and representative kindred of Hobbits. They were browner of skin, smaller, and shorter, and they had no beards. They settled in the foothills of the Misty Mountains and were the first to cross into Eriador.", "Westron", "h,l"],
    ["Stoors", "The Stoors — the second kindred of Hobbits, broader and heavier, with larger hands and feet. They lingered long by the banks of the Great River Anduin, and were less shy of Men. Some came west later and settled in the Angle.", "Westron", "h,l"],
    ["Istari", "The Istari — the order of Wizards sent by the Valar to Middle-earth in the Third Age to contest the power of Sauron. Five came: Curumo (Saruman), Olórin (Gandalf), Aiwendil (Radagast), Alatar and Pallando (the Blue Wizards). Their nature and mission are described in Unfinished Tales and the Silmarillion's 'Of the Rings of Power'.", "Quenya", "l,s"],
    ["Nazgûl", "The Nazgûl — the Nine Ringwraiths, Sauron's most terrible servants. Once kings of Men, they were enslaved by the Nine Rings. The name is Black Speech: *nazg* 'ring', *gûl* 'wraith'. They appear only in the Third Age.", "Black Speech", "l"],
    ["Peredhel", "Peredhel — 'Half-elven' in Sindarin. The term refers to those of mixed Elven and human descent who were given the choice of kindred: Eärendil, Elwing, Elrond, Elros, and their lines. The choice and its implications are central to the Silmarillion's 'Of the Voyage of Eärendil'.", "Sindarin", "s"],
    ["Periannath", "Periannath — the Sindarin name for Hobbits, meaning 'Halflings'. Used in LotR by Elves and Gondorians. Not in The Hobbit or Silmarillion.", "Sindarin", "l,s"],
    ["Andúril", "Andúril — 'Flame of the West', the sword reforged from the shards of Narsil for Aragorn in Rivendell before the departure of the Fellowship. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "Quenya", "l"],
    ["Durin's Day", "Durin's Day — the first day of the dwarves' New Year, the first day of the last moon of autumn on the threshold of winter. It is the only day on which the moon-letters on the map can be read, and so the only day on which the last light of the setting sun will shine into the key-hole of the secret door of Erebor.", "Khuzdul", "h"],
    ["Elessar", "Elessar — 'Elfstone', the king-name taken by Aragorn at his coronation. Also the name of the green jewel given to him by Galadriel. The name and the stone are LotR elements; the earlier Elfstones are in the Silmarillion (Gondolin, Eregion).", "Sindarin", "l,s"],
    ["Grond", "Grond — 'Hammer of the Underworld', the great wolf-headed battering ram used by the forces of Mordor to break the gates of Minas Tirith. Named after Morgoth's hammer but a Third Age weapon.", "Sindarin", "l,s"],
    ["mathom", "Mathom — anything a hobbit had no use for but would not dream of throwing away — the Shire's word for a thing kept out of affection rather than need. From The Hobbit prologue.", "Westron", "h,l"],
    ["miruvor", "Miruvor — the warm, fragrant cordial of Imladris, a clear, fiery drink that renewed strength and courage. Mentioned in Unfinished Tales and the Silmarillion's 'Of the Rings of Power' as a drink of the Elves. Not in LotR or Hobbit.", "Quenya", "l,s"],
    ["palantír", "Palantír — 'That which watches from afar', a Seeing Stone: a perfect sphere of dark crystal that could reveal distant places and communicate with other stones. Seven were brought to Middle-earth by Elendil. Central to LotR; the making is in Silmarillion but the term and function are LotR.", "Quenya", "l,s"],
    ["Phial of Galadriel, the", "The Phial of Galadriel — the star-glass, a small crystal phial filled with the light of Eärendil's star, given by Galadriel to Frodo. 'May it be a light to you in dark places, when all other lights go out.' Only in LotR.", "Westron", "l"],
    ["Ring of Barahir, the", "The Ring of Barahir — the oldest heirloom in Middle-earth at the end of the Third Age, a ring of green jade set with two serpents with emerald eyes. Given by Finrod Felagund to Barahir for saving his life. Passed down through Beren, Elrond, Aragorn. Its history is in the Silmarillion.", "Westron", "s,l"],
  ],

  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
  articles: [],
  characters: {},
  placeRegions: {},
  placeAliases: {},
  placeDeep: {},
};