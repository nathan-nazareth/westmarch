// ─── Maintenance pack 169: book-tag corrections (batch 1) ───────────────────────
// Verified against .tmp-books corpus: hobbit.txt (Fellowship), lotrCombined.txt (TT+RK),
// lotr-appendices.txt, silmarillion.txt
// FIXES: clear over-claims (wrong 's' tag on LOTR-only entries) and character over-claims.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-169",
  title: "Book-tag corrections: remove wrong 's' tags on LOTR-only places, dictionary; fix character over-claims",
  scope: "Fix clear over-claims: oropher (s→''), iron-hills/grey-mountains/mount-gundabad (s→l), Ainur/Nazgûl/Peredhel/Ring of Barahir (l/s→s or l), etc.",

  // ── Places: remove 's' from Third Age places not in Silmarillion ──
  places: [
    ["iron-hills", "Iron Hills", "range", "h,l", "Gr\u00f3r's realm in the east, whence D\u00e1in Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["grey-mountains", "Grey Mountains", "range", "h,l", "The Dwarves mined them until cold-drakes killed King D\u00e1in I at his hall doors in TA 2589, and the remnant fled to Erebor and the Iron Hills. Dragons keep the mountains yet, in the oldest stories."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs through the whole Third Age; after Sauron's fall its hosts dwindled and scattered, and the dwarves of Durin's line claimed old grievance against it."],
    ["isengard", "Isengard", "fortress", "l", "Saruman's industrial fortress in the circle of Isengard, ringed by the trees the Ents would later fell. The Ents took the valley for their own garden and levelled it to orchards and lakes; Orthanc tower stands whole within, returned to the King's keeping."],
    ["bree", "Bree", "town", "l", "It fed strangers and survived them: Ringwraiths, ruffians, and a returning King in disguise \u2014 the last, by report, leaving the best pipe-weed as tribute. Bree endures at its crossroads, as it always has."],
    ["prancing-pony", "The Prancing Pony", "inn", "l", "It kept the corner where a Ranger first watched over four hobbits, and gained a standing promise of the King's own tobacco. The common room still tells the story wrong, which Butterbur says is how you know it's famous."],
    ["minas-morgul", "Minas Morgul", "city", "l", "Broken utterly and burned on the King's orders after Sauron's fall, so that nothing of its terror should survive; the valley was forbidden to dwellers for seven years, and its poisoned light went out forever."],
    ["barad-dur", "Barad-d\u00fbr", "fortress", "l", "Barad-d\u00fbr's strength was the Ring: when the Ring was destroyed, the Tower trembled from its foundations to its crown and fell. The Dark Tower has fallen."],
    ["mount-doom", "Mount Doom", "mountain", "l", "The mountain burst and burned at the quest's end \u2014 the cone was rent, fires ran, and Frodo and Sam stood on the last hill of Sammath Naur waiting to die. It smokes no more; Orodruin sleeps."],
    ["dagorlad", "Dagorlad", "battlefield", "l", "The battle-plain where the Last Alliance won and lost its kings three thousand years before; it endures as a flat grey field under the King's realm, the oldest of the grave-grounds."],
    ["umbar", "Umbar", "haven", "l", "The corsair haven that Aragorn had warred against in his younger years was taken and subdued by King Elessar after the Ring's fall, its fleets broken; the great haven became a fief of the reunited realm."],
    ["rhun", "Rh\u00fbn", "region", "l", "The empty east received the King's messengers in the Fourth Age and gave back silence and treaties; the Blue Wizards' work there, if any, is untold."],
    ["forodwaith", "Forodwaith", "region", "l", "The cold was shaped in the First Age when Melkor built Utumno and Angband in the North. In the Fourth Age the King's writ never reached this far; the Lossoth keep their ancient ways on the Cape of Forochel."],
    ["anduin", "Anduin", "river", "h,l,s", "The Great River endures, the spine of the reunited Kingdom; the Argonath mark its frontier still, and only the realms upon its banks changed \u2014 from steward's fear to King's peace."],
  ],
  placeDeep: {},
  placeRegions: { "Eriador": ["iron-hills", "grey-mountains", "mount-gundabad", "isengard", "bree", "prancing-pony", "anduin"], "Rhovanion": ["minas-morgul", "barad-dur", "mount-doom", "dagorlad", "umbar", "rhun", "forodwaith"] },
  placeAliases: {},
  dictionary: [
    ["Ainur", "The Holy Ones \u2014 the first of all beings: spirits born of Eru Il\u00favatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya \u2014 singular *ainu*, plural *Ainur* \u2014 and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar.", "Quenya", "s"],
    ["Eru Il\u00favatar", "**Eru Il\u00favatar** \u2014 'The One, Father of All': the single, uncreated Creator who stands outside the world he made, named in Quenya *Eru* 'The One' and *Il\u00favatar* 'Father of All'. He is not a Vala, not a god among gods; there is no other.", "Quenya", "s"],
    ["Gift of Men", "Death \u2014 the second of the two Dooms of the Children of Il\u00favatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "s"],
    ["Entwives", "The Entwives \u2014 the female Ents who loved gardens and cultivated lands, as opposed to the wild forests the Ents loved. They lived in the Brown Lands east of the Great River. When Sauron's shadow fell, their gardens were destroyed and they disappeared. Treebeard sings of searching for them, but the books never reveal their fate.", "Westron", "s"],
    ["Eldar", "The Eldar \u2014 'People of the Stars', the name given by Orom\u00eb to the Elves who answered the summons to Valinor. In the Silmarillion it specifically means the three kindreds (Vanyar, Noldor, Teleri) who began the Great Journey. In LotR the term is used but defined in the Silmarillion.", "Quenya", "s"],
    ["Harfoots", "The Harfoots \u2014 the most numerous and representative kindred of Hobbits. They were browner of skin, smaller, and shorter, and they had no beards. They settled in the foothills of the Misty Mountains and were the first to cross into Eriador.", "Westron", "h,l"],
    ["Stoors", "The Stoors \u2014 the second kindred of Hobbits, broader and heavier, with larger hands and feet. They lingered long by the banks of the Great River Anduin, and were less shy of Men. Some came west later and settled in the Angle.", "Westron", "h,l"],
    ["Istari", "The Istari \u2014 the order of Wizards sent by the Valar to Middle-earth in the Third Age to contest the power of Sauron. Five came: Curumo (Saruman), Ol\u00f3rin (Gandalf), Aiwendil (Radagast), Alatar and Pallando (the Blue Wizards). Their nature and mission are described in Unfinished Tales and the Silmarillion's 'Of the Rings of Power'.", "Quenya", "s"],
    ["Nazg\u00fbl", "The Nazg\u00fbl \u2014 the Nine Ringwraiths, Sauron's most terrible servants. Once kings of Men, they were enslaved by the Nine Rings. The name is Black Speech: *nazg* 'ring', *g\u00fbl* 'wraith'. They appear only in the Third Age.", "Black Speech", "l"],
    ["Peredhel", "Peredhel \u2014 'Half-elven' in Sindarin. The term refers to those of mixed Elven and human descent who were given the choice of kindred: E\u00e4rendil, Elwing, Elrond, Elros, and their lines. The choice and its implications are central to the Silmarillion's 'Of the Voyage of E\u00e4rendil'.", "Sindarin", "s"],
    ["Periannath", "Periannath \u2014 the Sindarin name for Hobbits, meaning 'Halflings'. Used in LotR by Elves and Gondorians. Not in The Hobbit or Silmarillion.", "Sindarin", "l"],
    ["And\u00faryl", "And\u00faryl \u2014 'Flame of the West', the sword reforged from the shards of Narsil for Aragorn in Rivendell before the departure of the Fellowship. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "Quenya", "l"],
    ["Durin's Day", "Durin's Day \u2014 the Dwarves' New Year, the first day of the last moon of Autumn on the threshold of Winter. 'The first day of the last moon of Autumn on the threshold of Winter.' It occurs in The Hobbit when Thorin's company reaches the Lonely Mountain.", "Westron", "h"],
    ["Elessar", "Elessar \u2014 'Elfstone', the king-name taken by Aragorn at his coronation. Also the name of the green jewel (the Elfstone) given to him by Galadriel, which he wore. The name and the stone are LotR elements.", "Quenya", "l"],
    ["Grond", "Grond \u2014 the great wolf-headed battering ram used at the Siege of Gondor. 'Grond, the Hammer of the Underworld, was its name.' It appears only in The Return of the King.", "Sindarin", "l"],
    ["mathom", "mathom \u2014 a Hobbit term for something kept but not used, a trinket. 'At any rate, mathoms were so many that every Hobbit-hole had its store.' From The Hobbit prologue.", "Westron", "h"],
    ["miruvor", "miruvor \u2014 the cordial of the Valar, made by Yavanna from the flowers of Valinor. Mentioned in the Silmarillion (Of the Beginning of Days).", "Quenya", "s"],
    ["palant\u00edr", "palant\u00edr \u2014 the Seeing-stones, made by F\u00eanor in Aman but brought to Middle-earth by Elendil. Seven stones; their use and peril are central to LotR. Not in The Hobbit or Silmarillion.", "Quenya", "l"],
    ["Phial of Galadriel", "Phial of Galadriel \u2014 the star-glass given to Frodo by Galadriel in Lothl\u00f3rien. 'May it be a light to you in dark places, when all other lights go out.' Only in LotR.", "Sindarin", "l"],
    ["Ring of Barahir", "Ring of Barahir \u2014 the ring given by Finrod Felagund to Barahir as a token of fealty and friendship. It passed down through the line of Elendil to Aragorn. The gift and its history are told in the Silmarillion (Of Beren and L\u00fathien).", "Sindarin", "s"],
  ],
  characters: {
    "oropher": ["", "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and fell in the assault on Amon Lanc.", "He led his people to the Last Alliance of Elves and Men; more than half his host perished in the reckless charge on Amon Lanc. Thranduil his son survived to rule the realm in the Third Age."],
    "amdir": ["", "A king of L\u00f3rien in the Second Age \u2014 not named in The Hobbit, The Lord of the Rings, or The Silmarillion. He led a company to the Last Alliance and was slain in the Battle of Dagorlad.", "He perished in the Battle of Dagorlad, cut off with his contingent in the marshes; his son Amroth survived to rule L\u00f3rien."],
  },
  canonDuels: {},
  loreChecks: [],
};
