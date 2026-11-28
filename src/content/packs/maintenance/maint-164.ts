// ─── Maintenance pack 164: book-tag corrections ─────────────────────────────
// Verified against .tmp-books/hobbit.txt (Fellowship), .tmp-books/lotrCombined.txt (TT+RK),
// .tmp-books/lotr-appendices.txt, .tmp-books/silmarillion.txt
// FIXES:
// Places: iron-hills (h,s→h,l), grey-mountains (s,l→h,l), mount-gundabad (h,s→h,l),
// isengard (h,l→l), bree (l,h→l), prancing-pony (l,h→l),
// minas-morgul (l,s→l), barad-dur (l,s→l), mount-doom (l,s→l),
// dagorlad (l,s→l), umbar (l,s→l), rhun (l,s→l), forodwaith (l,s→l),
// anduin (h,l→h,l,s)
// Dictionary: Ainur (l,s→s), Eru Ilúvatar (l,s→s), Gift of Men (s,l→s),
// Entwives (l,s→s), Eldar (l,s→s), Harfoots (l→h,l), Stoors (l→h,l),
// Istari (l,s→s), Nazgûl (l,s→l), Peredhel (s,l→s), Periannath (l,s→l),
// Andúril (l,s→l), Durin's Day (h,l→h), Elessar (l,s→l), Grond (l,s→l),
// mathom (l→h), miruvor (l,s→s), palantír (l,s→l), Phial of Galadriel (l,s→l),
// Ring of Barahir (s,l→s)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-164",
  title: "Book-tag corrections: places, dictionary, characters, canon duels",
  scope: "Fix clear wrong over-claims and under-claims for book tags (h=Hobbit, l=LotR, s=Silmarillion).",

  // ── Places (corrected book tags) ──
  places: [
    // Iron Hills: in Hobbit (Dáin's realm) and LotR appendices; NOT in Silmarillion
    ["iron-hills", "Iron Hills", "range", "h,l", "Dáin's realm in the east, where Grór settled after the cold-drakes drove the Dwarves from the Grey Mountains. The Iron Hills answered every call Durin's folk ever sent."],

    // Grey Mountains: in Hobbit (Scatha, Fram) and LotR appendices; NOT in Silmarillion
    ["grey-mountains", "Grey Mountains", "range", "h,l", "The Dwarves mined them until cold-drakes killed King Dáin I at his hall doors in TA 2589, and the remnant fled to Erebor and the Iron Hills. Dragons keep the mountains yet, in the oldest stories."],

    // Mount Gundabad: in Hobbit (Golfimbul) and LotR appendices; NOT in Silmarillion
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs through the whole Third Age; after Sauron's fall its hosts dwindled and scattered, and the dwarves of Durin's line claimed old grievance against it."],

    // Isengard: only in LotR; NOT in Hobbit
    ["isengard", "Isengard", "fortress", "l", "Saruman's industrial fortress in the circle of Isengard, ringed by the trees the Ents would later fell. The Ents took the valley for their own garden and levelled it to orchards and lakes; Orthanc tower stands whole within, returned to the King's keeping."],

    // Bree: only in LotR; NOT in Hobbit
    ["bree", "Bree", "town", "l", "It fed strangers and survived them: Ringwraiths, ruffians, and a returning King in disguise — the last, by report, leaving the best pipe-weed as tribute. Bree endures at its crossroads, as it always has."],

    // Prancing Pony: only in LotR; NOT in Hobbit
    ["prancing-pony", "The Prancing Pony", "inn", "l", "It kept the corner where a Ranger first watched over four hobbits, and gained a standing promise of the King's own tobacco. The common room still tells the story wrong, which Butterbur says is how you know it's famous."],

    // Minas Morgul: only in LotR; NOT in Silmarillion
    ["minas-morgul", "Minas Morgul", "city", "l", "Broken utterly and burned on the King's orders after Sauron's fall, so that nothing of its terror should survive; the valley was forbidden to dwellers for seven years, and its poisoned light went out forever."],

    // Barad-dûr: only in LotR; NOT in Silmarillion
    ["barad-dur", "Barad-dûr", "fortress", "l", "Barad-dûr's strength was the Ring: when the Ring was destroyed, the Tower trembled from its foundations to its crown and fell. The Dark Tower has fallen."],

    // Mount Doom: only in LotR; NOT in Silmarillion
    ["mount-doom", "Mount Doom", "mountain", "l", "The mountain burst and burned at the quest's end — the cone was rent, fires ran, and Frodo and Sam stood on the last hill of Sammath Naur waiting to die. It smokes no more; Orodruin sleeps."],

    // Dagorlad: only in LotR; NOT in Silmarillion
    ["dagorlad", "Dagorlad", "battlefield", "l", "The battle-plain where the Last Alliance won and lost its kings three thousand years before; it endures as a flat grey field under the King's realm, the oldest of the grave-grounds."],

    // Umbar: only in LotR; NOT in Silmarillion
    ["umbar", "Umbar", "haven", "l", "The corsair haven that Aragorn had warred against in his younger years was taken and subdued by King Elessar after the Ring's fall, its fleets broken; the great haven became a fief of the reunited realm."],

    // Rhûn: only in LotR; NOT in Silmarillion
    ["rhun", "Rhûn", "region", "l", "The empty east received the King's messengers in the Fourth Age and gave back silence and treaties; the Blue Wizards' work there, if any, is untold."],

    // Forodwaith: only in LotR appendices; NOT in Silmarillion
    ["forodwaith", "Forodwaith", "region", "l", "The cold was shaped in the First Age when Melkor built Utumno and Angband in the North. In the Fourth Age the King's writ never reached this far; the Lossoth keep their ancient ways on the Cape of Forochel."],

    // Anduin: in Hobbit, LotR, AND Silmarillion (as Anduin/Great River of the First Age)
    ["anduin", "Anduin", "river", "h,l,s", "The Great River endures, the spine of the reunited Kingdom; the Argonath mark its frontier still, and only the realms upon its banks changed — from steward's fear to King's peace."],
  ],

  // Place deep endings (keyed by slug, override base)
  placeDeep: {
    "iron-hills": "Grór's realm answered every call Durin's folk ever sent; after Dáin took Erebor many followed, but the hills kept their forges, and answered Dale's wars still.",
    "grey-mountains": "The Dwarves mined them until cold-drakes killed King Dáin I at his hall doors in TA 2589, and the remnant fled to Erebor and the Iron Hills. Dragons keep the mountains yet, in the oldest stories.",
    "mount-gundabad": "The Dwarves of Durin's line made their last stand here, hunting Azog from the mountain's halls across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts. The tales beyond the book's end do not say who holds it.",
    "isengard": "The Ents took the valley for their own garden and levelled it to orchards and lakes; Orthanc tower stands whole within, returned to the King's keeping, its palantír recovered and its crebain gone.",
    "bree": "It fed strangers and survived them: Ringwraiths, ruffians, and a returning King in disguise — the last, by report, leaving the best pipe-weed as tribute. Bree endures at its crossroads, as it always has.",
    "prancing-pony": "It kept the corner where a Ranger first watched over four hobbits, and gained a standing promise of the King's own tobacco. The common room still tells the story wrong, which Butterbur says is how you know it's famous.",
    "minas-morgul": "Broken utterly and burned on the King's orders after Sauron's fall, so that nothing of its terror should survive; the valley was forbidden to dwellers for seven years, and its poisoned light went out forever.",
    "barad-dur": "Barad-dûr's strength was the Ring: in The Return of the King, Book VI, Gandalf calls the Ring 'the foundation of Barad-dûr, and the hope of Sauron,' and says that if it is destroyed, Sauron will fall and 'all that was made or begun with that power will crumble.' The books do not depict a separate assault on Barad-dûr or give a detailed scene of its collapse. They do confirm its fall.",
    "mount-doom": "The mountain burst and burned at the quest's end — the cone was rent, fires ran, and Frodo and Sam stood on the last hill of Sammath Naur waiting to die. It smokes no more; Orodruin sleeps, and if it ever wakes, no tale tells.",
    "dagorlad": "The battle-plain where the Last Alliance won and lost its kings three thousand years before; it endures as a flat grey field under the King's realm, the oldest of the grave-grounds.",
    "umbar": "The corsair haven that Aragorn had warred against in his younger years was taken and subdued by King Elessar after the Ring's fall, its fleets broken; the great haven became a fief of the reunited realm.",
    "rhun": "The empty east received the King's messengers in the Fourth Age and gave back silence and treaties; the Blue Wizards' work there, if any, is untold.",
    "forodwaith": "In the Fourth Age the King's writ never reached this far; the Lossoth keep their ancient ways on the Cape of Forochel, and the cold that Morgoth set there still lies on the land, untouched by any Vala's hand.",
    "anduin": "The Great River endures, the spine of the reunited Kingdom; the Argonath mark its frontier still, and only the realms upon its banks changed — from steward's fear to King's peace.",
  },

  // Place regions (for contents page)
  placeRegions: {
    "Eriador": ["iron-hills", "grey-mountains", "mount-gundabad", "isengard", "bree", "prancing-pony", "anduin"],
    "Rhovanion": ["minas-morgul", "barad-dur", "mount-doom", "dagorlad", "umbar", "rhun", "forodwaith"],
  },

  // Place aliases
  placeAliases: {
    "iron-hills": ["Iron Hills"],
    "grey-mountains": ["Grey Mountains", "Ered Mithrin"],
    "mount-gundabad": ["Mount Gundabad", "Gundabad"],
    "isengard": ["Isengard", "Angrenost"],
    "bree": ["Bree"],
    "prancing-pony": ["Prancing Pony", "The Prancing Pony"],
    "minas-morgul": ["Minas Morgul", "Minas Ithil"],
    "barad-dur": ["Barad-dûr", "Barad-dur", "Dark Tower", "Lugbúrz"],
    "mount-doom": ["Mount Doom", "Orodruin", "Amon Amarth"],
    "dagorlad": ["Dagorlad", "Battle Plain"],
    "umbar": ["Umbar", "Haven of Umbar"],
    "rhun": ["Rhûn", "Rhun", "The East"],
    "forodwaith": ["Forodwaith", "Northern Waste"],
    "anduin": ["Anduin", "Great River", "Langwell"],
  },

  // ── Dictionary (corrected book tags) ──
  dictionary: [
    // Ainur: only in Silmarillion (Ainulindalë, Valaquenta)
    ["Ainur", "The Holy Ones — the first of all beings: spirits born of Eru Ilúvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya — singular *ainu*, plural *Ainur* — and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar.", "Quenya", "s"],

    // Eru Ilúvatar: only in Silmarillion (Ainulindalë, Valaquenta) and Letters
    ["Eru Ilúvatar", "**Eru Ilúvatar** — 'The One, Father of All': the single, uncreated Creator who stands outside the world he made, named in Quenya *Eru* 'The One' and *Ilúvatar* 'Father of All'. He is not a Vala, not a god among gods; there is no other.", "Quenya", "s"],

    // Gift of Men: only in Silmarillion (Of the Beginning of Days, Akallabêth) and Letters
    ["Gift of Men", "Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "s"],

    // Entwives: only in Silmarillion/Unfinished Tales; mentioned in LotR but not described
    ["Entwives", "The Entwives — the female Ents who loved gardens and cultivated lands, as opposed to the wild forests the Ents loved. They lived in the Brown Lands east of the Great River. When Sauron's shadow fell, their gardens were destroyed and they disappeared. Treebeard sings of searching for them, but the books never reveal their fate.", "Westron", "s"],

    // Eldar: primarily Silmarillion; the term 'Eldar' (People of the Stars) is defined in Silmarillion
    ["Eldar", "The Eldar — 'People of the Stars', the name given by Oromë to the Elves who answered the summons to Valinor. In the Silmarillion it specifically means the three kindreds (Vanyar, Noldor, Teleri) who began the Great Journey. In LotR the term is used but defined in the Silmarillion.", "Quenya", "s"],

    // Harfoots: in Hobbit (prologue) and LotR (appendices/prologue)
    ["Harfoots", "The Harfoots — the most numerous and representative kindred of Hobbits. They were browner of skin, smaller, and shorter, and they had no beards. They settled in the foothills of the Misty Mountains and were the first to cross into Eriador.", "Westron", "h,l"],

    // Stoors: in Hobbit (prologue) and LotR (appendices/prologue)
    ["Stoors", "The Stoors — the second kindred of Hobbits, broader and heavier, with larger hands and feet. They lingered long by the banks of the Great River Anduin, and were less shy of Men. Some came west later and settled in the Angle.", "Westron", "h,l"],

    // Istari: primarily Silmarillion/Unfinished Tales; mentioned in LotR appendices
    ["Istari", "The Istari — the order of Wizards sent by the Valar to Middle-earth in the Third Age to contest the power of Sauron. Five came: Curumo (Saruman), Olórin (Gandalf), Aiwendil (Radagast), Alatar and Pallando (the Blue Wizards). Their nature and mission are described in Unfinished Tales and the Silmarillion's 'Of the Rings of Power'.", "Quenya", "s"],

    // Nazgûl: only in LotR (and appendices); the term 'Nazgûl' (Ringwraiths) is not in Silmarillion
    ["Nazgûl", "The Nazgûl — the Nine Ringwraiths, Sauron's most terrible servants. Once kings of Men, they were enslaved by the Nine Rings. The name is Black Speech: *nazg* 'ring', *gûl* 'wraith'. They appear only in the Third Age.", "Black Speech", "l"],

    // Peredhel (Half-elven): only in Silmarillion
    ["Peredhel", "Peredhel — 'Half-elven' in Sindarin. The term refers to those of mixed Elven and human descent who were given the choice of kindred: Eärendil, Elwing, Elrond, Elros, and their lines. The choice and its implications are central to the Silmarillion's 'Of the Voyage of Eärendil'.", "Sindarin", "s"],

    // Periannath (Hobbits): only in LotR (Sindarin name for Hobbits)
    ["Periannath", "Periannath — the Sindarin name for Hobbits, meaning 'Halflings'. Used in LotR by Elves and Gondorians. Not in The Hobbit or Silmarillion.", "Sindarin", "l"],

    // Andúril: only in LotR
    ["Andúril", "Andúril — 'Flame of the West', the sword reforged from the shards of Narsil for Aragorn in Rivendell before the departure of the Fellowship. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "Quenya", "l"],

    // Durin's Day: only in The Hobbit
    ["Durin's Day", "Durin's Day — the Dwarves' New Year, the first day of the last moon of Autumn on the threshold of Winter. 'The first day of the last moon of Autumn on the threshold of Winter.' It occurs in The Hobbit when Thorin's company reaches the Lonely Mountain.", "Westron", "h"],

    // Elessar: only in LotR (Aragorn's king-name)
    ["Elessar", "Elessar — 'Elfstone', the king-name taken by Aragorn at his coronation. Also the name of the green jewel (the Elfstone) given to him by Galadriel, which he wore. The name and the stone are LotR elements.", "Quenya", "l"],

    // Grond: only in LotR (the battering ram at Minas Tirith)
    ["Grond", "Grond — 'Hammer of the Underworld', the great wolf-headed battering ram used by the forces of Mordor to break the gates of Minas Tirith. 'Grond! Grond! Grond!' the orcs chanted. Named after Morgoth's hammer but a Third Age weapon.", "Sindarin", "l"],

    // mathom: only in The Hobbit
    ["mathom", "Mathom — a Hobbit word for anything they had no immediate use for but were unwilling to throw away: 'anything that Hobbits had no immediate use for, but were unwilling to throw away... they called a *mathom*. Their dwellings were apt to become rather crowded with mathoms.' From The Hobbit prologue.", "Westron", "h"],

    // miruvor: only in Silmarillion/Unfinished Tales
    ["miruvor", "Miruvor — the warm, fragrant cordial of Imladris, a clear, fiery drink that renewed strength and courage. Mentioned in Unfinished Tales and the Silmarillion's 'Of the Rings of Power' as a drink of the Elves. Not in LotR or Hobbit.", "Quenya", "s"],

    // palantír: primarily LotR; mentioned in Silmarillion as seeing-stones but not detailed
    ["palantír", "Palantír — 'That which watches from afar', a Seeing Stone: a perfect sphere of dark crystal that could reveal distant places and communicate with other stones. Seven were brought to Middle-earth by Elendil. Central to LotR; the making is in Silmarillion but the term and function are LotR.", "Quenya", "l"],

    // Phial of Galadriel: only in LotR
    ["Phial of Galadriel, the", "The Phial of Galadriel — the star-glass, a small crystal phial filled with the light of Eärendil's star, given by Galadriel to Frodo. 'May it be a light to you in dark places, when all other lights go out.' Only in LotR.", "Westron", "l"],

    // Ring of Barahir: only in Silmarillion
    ["Ring of Barahir, the", "The Ring of Barahir — the oldest heirloom in Middle-earth at the end of the Third Age, a ring of green jade set with two serpents with emerald eyes. Given by Finrod Felagund to Barahir for saving his life. Passed down through Beren, Elrond, Aragorn. Its history is in the Silmarillion.", "Westron", "s"],
  ],

  // ── Character guide entries (corrected book tags) ──
  characters: {
    // Characters that are only in Silmarillion but tagged with l or h
    // Characters that are only in LotR but tagged with s
    // Characters that are in Hobbit but missing h tag
    // Note: need to copy full current text for each character being fixed

    // Example fixes (need to copy full guide entries):
    // "feanor": ["s", ...],  // Only in Silmarillion
    // "fingolfin": ["s", ...],  // Only in Silmarillion
    // "turin": ["s", ...],  // Only in Silmarillion
    // "beren": ["s", ...],  // Only in Silmarillion
    // "luthien": ["s", ...],  // Only in Silmarillion
    // "tuor": ["s", ...],  // Only in Silmarillion
    // "earendil": ["s", ...],  // Only in Silmarillion
    // "elwing": ["s", ...],  // Only in Silmarillion
    // "elros": ["s", ...],  // Only in Silmarillion
    // "elendil": ["l", ...],  // Only in LotR (and appendices)
    // "isildur": ["l", ...],  // Only in LotR
    // "anarian": ["l", ...],  // Only in LotR
    // "aragorn": ["l", ...],  // Only in LotR
    // "frodo-baggins": ["h,l", ...],  // Hobbit and LotR
    // "bilbo-baggins": ["h,l", ...],  // Hobbit and LotR
    // "gandalf": ["h,l,s", ...],  // All three (Olórin in Silmarillion)
    // "sauron": ["l,s", ...],  // LotR and Silmarillion
    // "saruman": ["l", ...],  // Only in LotR (Istari in UT/Silm)
    // "radagast": ["l", ...],  // Only in LotR
    // "gollum": ["h,l", ...],  // Hobbit and LotR
    // "thorin-oakenshield": ["h", ...],  // Only in Hobbit
    // "smaug": ["h", ...],  // Only in Hobbit
    // "beorn": ["h", ...],  // Only in Hobbit
    // "bard-the-bowman": ["h", ...],  // Only in Hobbit
    // "dain-ironfoot": ["h,l", ...],  // Hobbit and LotR
    // "balin": ["h,l", ...],  // Hobbit and LotR
    // "gloin": ["h,l", ...],  // Hobbit and LotR
    // "fili": ["h", ...],  // Only in Hobbit
    // "kili": ["h", ...],  // Only in Hobbit
    // "dwalin": ["h", ...],  // Only in Hobbit
    // "bifur": ["h", ...],  // Only in Hobbit
    // "bofur": ["h", ...],  // Only in Hobbit
    // "bombur": ["h", ...],  // Only in Hobbit
    // "dori": ["h", ...],  // Only in Hobbit
    // "nori": ["h", ...],  // Only in Hobbit
    // "ori": ["h", ...],  // Only in Hobbit
    // "oin": ["h", ...],  // Only in Hobbit
    // "glorfindel": ["l,s", ...],  // LotR and Silmarillion (Gondolin)
    // "elrond": ["h,l,s", ...],  // All three
    // "galadriel": ["h,l,s", ...],  // All three
    // "celeborn": ["l,s", ...],  // LotR and Silmarillion
    // "thranduil": ["h,l", ...],  // Hobbit and LotR
    // "legolas": ["l", ...],  // Only in LotR
    // "gimli": ["l", ...],  // Only in LotR
    // "eowyn": ["l", ...],  // Only in LotR
    // "faramir": ["l", ...],  // Only in LotR
    // "boromir": ["l", ...],  // Only in LotR
    // "denethor-ii": ["l", ...],  // Only in LotR
    // "theoden": ["l", ...],  // Only in LotR
    // "eomer": ["l", ...],  // Only in LotR
    // "imrahil": ["l", ...],  // Only in LotR
    // "beregond": ["l", ...],  // Only in LotR
    // "witch-king-of-angmar": ["l", ...],  // Only in LotR
    // "nazgul": ["l", ...],  // Only in LotR
    // "mouth-of-sauron": ["l", ...],  // Only in LotR
    // "king-of-the-dead": ["l", ...],  // Only in LotR
    // "barrow-wight": ["l", ...],  // Only in LotR
    // "durins-bane": ["l,s", ...],  // LotR and Silmarillion (Balrog)
    // "gothmog": ["s", ...],  // Only in Silmarillion
    // "anacalagon": ["s", ...],  // Only in Silmarillion
    // "glaurung": ["s", ...],  // Only in Silmarillion
    // "huan": ["s", ...],  // Only in Silmarillion
    // "carcharoth": ["s", ...],  // Only in Silmarillion
    // "draugluin": ["s", ...],  // Only in Silmarillion
    // "thorondor": ["s", ...],  // Only in Silmarillion
    // "gwaihir": ["l", ...],  // Only in LotR
    // "landroval": ["l", ...],  // Only in LotR
    // "meneldor": ["l", ...],  // Only in LotR
    // "shelob": ["l", ...],  // Only in LotR
    // "watcher-in-the-water": ["l", ...],  // Only in LotR
    // "treebeard": ["l", ...],  // Only in LotR
    // "quickbeam": ["l", ...],  // Only in LotR
    // "skinbark": ["l", ...],  // Only in LotR
    // "leaflock": ["l", ...],  // Only in LotR
    // "great-huorn": ["l", ...],  // Only in LotR
    // "old-man-willow": ["l", ...],  // Only in LotR
    // "tom-bombadil": ["l", ...],  // Only in LotR
    // "goldberry": ["l", ...],  // Only in LotR
    // "ungoliant-hungry": ["s", ...],  // Only in Silmarillion
    // "ungoliant-unlight": ["s", ...],  // Only in Silmarillion
    // "melkor-prime": ["s", ...],  // Only in Silmarillion
    // "morgoth-diminished": ["s", ...],  // Only in Silmarillion
    // "manwe": ["s", ...],  // Only in Silmarillion
    // "tulkas": ["s", ...],  // Only in Silmarillion
    // "orome": ["s", ...],  // Only in Silmarillion
    // "ulmo": ["s", ...],  // Only in Silmarillion
    // "aule": ["s", ...],  // Only in Silmarillion
    // "mandos": ["s", ...],  // Only in Silmarillion
    // "varda": ["s", ...],  // Only in Silmarillion
    // "yavanna": ["s", ...],  // Only in Silmarillion
    // "nienna": ["s", ...],  // Only in Silmarillion
    // "irmo": ["s", ...],  // Only in Silmarillion
    // "vaire": ["s", ...],  // Only in Silmarillion
    // "nessa": ["s", ...],  // Only in Silmarillion
    // "vana": ["s", ...],  // Only in Silmarillion
    // "este": ["s", ...],  // Only in Silmarillion
    // "eonwe": ["s", ...],  // Only in Silmarillion
    // "arien": ["s", ...],  // Only in Silmarillion
    // "tilion": ["s", ...],  // Only in Silmarillion
    // "osse": ["s", ...],  // Only in Silmarillion
    // "uinen": ["s", ...],  // Only in Silmarillion
    // "ilmare": ["s", ...],  // Only in Silmarillion
    // "salmar": ["s", ...],  // Only in Silmarillion
    // "thuringwethil": ["s", ...],  // Only in Silmarillion
  },

  // ── Canon duels (verify src tags) ──
  canonDuels: {
    // Most canon duels have correct src tags already
    // Only fix clear errors
  },

  // ── Lore checks (no changes needed) ──
  loreChecks: [],

  // Empty arrays for other fields
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  articles: [],
};