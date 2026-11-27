// Maintenance pack: book-attribution corrections (batch 11)
// Corpus-verified fixes for clear over-claims and under-claims.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-124",
  title: "Book-attribution corrections: batch 11",
  scope: "Fix character tags: thuringwethil (l→s), finduilas-of-dol-amroth (l,s→l), alatar (l→''), pallando (l→''), orome (s→l,s), varda (s→l,s). Fix place tags: grey-mountains (h,l→l), rhun (l,s→l), mount-gundabad (h,l→l), iron-hills (h,l→l). Dictionary Arkenstone (h→h,l) fixed in base dictionary.",

  // ── Characters: copy full [books, desc, deep] ─────────────────────────
  characters: {
    // Thuringwethil: only in Silmarillion (as ThurIngwëthil), 0 hits in LOTR corpus
    "thuringwethil": ["s",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."],

    // Finduilas of Dol Amroth: Third Age character (Denethor's wife), only in LOTR
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."],

    // Alatar: Blue Wizard, only in Unfinished Tales (not in published Hobbit, LOTR, or Silmarillion)
    "alatar": ["",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."],

    // Pallando: Blue Wizard, only in Unfinished Tales (not in published Hobbit, LOTR, or Silmarillion)
    "pallando": ["",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    // Oromë: appears as Aldaron in LOTR (Galadriel's song, Fellowship II.8) and in LOTR appendices
    "orome": ["l,s",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromë nigh to Andúnië' (Akallabêth). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."],

    // Varda: invoked as Elbereth throughout LOTR
    "varda": ["l,s",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days."],
  },

  // ── Places: copy full PlaceRow [slug, name, type, books, description] ──
  places: [
    // Grey Mountains: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["grey-mountains", "The Grey Mountains", "mountains", "l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // Rhûn: 0 hits in Silmarillion; appears in LOTR (Fellowship, Return of the King)
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark, but from which came the forces that crushed King Ondoher and his sons."],

    // Mount Gundabad: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["mount-gundabad", "Mount Gundabad", "mountain", "l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // Iron Hills: 0 hits in Silmarillion; appears in LOTR appendices (not in The Hobbit)
    ["iron-hills", "The Iron Hills", "region", "l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
  ],

  // Empty for other pack types
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},

  // Dictionary: no changes (dictionary overrides not supported via packs; Arkenstone fixed in base)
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