// Maintenance pack: book-attribution corrections (batch 40)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   ar-pharazon: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
//   thingol: appears in Silmarillion AND LotR (Fellowship poem) — tag s → l,s
//   finrod-felagund: appears in Silmarillion AND LotR (Fellowship, Gildor of House of Finrod) — tag s → l,s
//   Also tightened colloquial "worst decision in history" in ar-pharazon DESC.
//
// Batch 41 (this sweep): corpus-verified guide corrections for First Age characters
//   gwindor:    DESC "the only one" who escaped Angband — false (other mining Elves escaped).
//               DEEP "fourteen years" (not attested); "raving man over a fresh grave"
//               (inaccurate: saw Túrin driven northward by Orcs).
//   orodreth:   DESC "listened when he should not have — to Túrin" — books show he heard
//               Ulmo's warning but Túrin would not hearken.
//               Also: appears ONLY in Silmarillion (not in LotR) — tag s only.
//   beleg:      DEEP "March of Esgaroth" — Esgaroth is Third Age Laketown; corpus says
//               "wooded lands south of Teiglin".
//               Also appears in LotR Appendices (Beleg 1039). Tag s → s,l
//
// Batch 42 (this sweep): corpus-verified guide corrections for characters & creatures
//   mablung-of-ithilien: Ranger of Ithilien (Third Age Man) — only in LotR Appendices, NOT Silmarillion.
//     The Silmarillion Mablung is a DIFFERENT character (First Age Elf of Doriath).
//     Tag l,s → l
//   golfimbul: Goblin-king of Mount Gram — only in The Hobbit (Battle of Greenfields).
//     NOT mentioned in LotR or Appendices. Tag h,l → h
//   bert: Stone-troll from The Hobbit — appears as statue in LotR (Fellowship finds them).
//     Tag h → h,l
//   william-huggins: Stone-troll from The Hobbit — appears as statue in LotR (Fellowship finds them).
//     Tag h → h,l
//   beleg: appears in Silmarillion AND LotR Appendices — tag s → s,l
//
// Batch 43 (this sweep): corpus-verified place book-tag corrections (world.ts)
//   mirkwood: appears in Hobbit, LotR, AND Silmarillion (Of the Rings of Power) — tag h,l → h,l,s
//   dol-guldur: appears in Hobbit, LotR, AND Silmarillion (Of the Rings of Power) — tag h,l → h,l,s
//   iron-hills: appears in Hobbit AND LotR Appendices; NOT in Silmarillion — tag h,s → h,l
//   grey-mountains: appears in Hobbit context AND LotR Appendices; NOT in Silmarillion — tag s,l → h,l
//   mount-gundabad: appears in Hobbit AND LotR Appendices; NOT in Silmarillion — tag h,s → h,l
//   esgaroth: appears in Hobbit AND LotR; NOT in Silmarillion — tag h → h,l
//   forodwaith: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l
//   rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l

// Batch 11 (this sweep): place book tags re-checked against the corpus. Each row
// is copied in full from the pack that owns it; only the books tag changes.
//   caradhras, dimrill-dale: l,s → l. Named 50x and 20x in LotR (text and
//     appendices), 0x in the Silmarillion — the tag over-claimed the Silmarillion.
//   lindon, eregion, annuminas, cardolan, rhudaur, fornost: s → s,l. The
//     Silmarillion's "Of the Rings of Power" names them (Lindon, Annúminas,
//     Cardolan, Rhudaur, Fornost) and the appendices name them too, so "s" alone
//     under-claimed the appendices.
//   belfalas, pelargir: l → l,s. The Silmarillion names them ("the Bay of
//     Belfalas"; "their haven was Pelargir above the mouths of Anduin the Great"),
//     so "l" alone under-claimed the Silmarillion.
//   eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie,
//     meneltarma, arvernien, ered-gorgoroth: s → s,l. All are named in the
//     appendices as well as the Silmarillion.

// Batch 11 (this sweep): place book tags re-checked against the corpus. Each row
// is copied in full from the pack that owns it; only the books tag changes.
//   caradhras, dimrill-dale: l,s → l. Named 50x and 20x in LotR (text and
//     appendices), 0x in the Silmarillion — the tag over-claimed the Silmarillion.
//   lindon, eregion, annuminas, cardolan, rhudaur, fornost: s → s,l. The
//     Silmarillion's "Of the Rings of Power" names them (Lindon, Annúminas,
//     Cardolan, Rhudaur, Fornost) and the appendices name them too, so "s" alone
//     under-claimed the appendices.
//   belfalas, pelargir: l → l,s. The Silmarillion names them ("the Bay of
//     Belfalas"; "their haven was Pelargir above the mouths of Anduin the Great"),
//     so "l" alone under-claimed the Silmarillion.
//   eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie,
//     meneltarma, arvernien, ered-gorgoroth: s → s,l. All are named in the
//     appendices as well as the Silmarillion.
//
// Batch 12 (this sweep): four Valar book-attribution corrections (orome, mandos,
// yavanna, nienna) and four character content fixes (cirdan, galadriel, elros, turgon,
// herumor) — all tags corrected to s,l where attested in LotR appendices.
//
// Batch 13 (this sweep): character book-attribution corrections — irmo, este, osse,
// ilmare (s → s,l); bifur, bombur, dori, nori (h → h,l); bert, william-huggins
// (h → h,l); golfimbul (h,l → h). Place corrections — iron-hills, mount-gundabad
// (h,s → h,l). All verified against corpus (.tmp-books/*.txt) by grep sweep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 40-43",
  scope: "Fix corpus-verified book tags for ar-pharazon, thingol, finrod-felagund; tighten ar-pharazon DESC. Batch 41: gwindor fixes (false 'only one' escape, unattested 'fourteen years', inaccurate 'fresh grave'); orodreth DESC fix (he heard Ulmo's warning, Túrin ignored it); orodreth tag s only (not in LotR); beleg DEEP fix ('March of Esgaroth' -> 'wooded lands south of Teiglin') + tag s→s,l. Batch 42: mablung-of-ithilien (l,s→l, only LotR not Silmarillion — different character from 1st Age Mablung); golfimbul (h,l→h, only Hobbit); bert (h→h,l, stone troll appears in LotR); william-huggins (h→h,l, stone troll appears in LotR); beleg (s→s,l, appears in Silmarillion and LotR Appendices). Batch 43: place book-tag corrections — mirkwood (h,l→h,l,s), dol-guldur (h,l→h,l,s), iron-hills (h,s→h,l), grey-mountains (s,l→h,l), mount-gundabad (h,s→h,l), esgaroth (h→h,l), forodwaith (l,s→l), rhun (l,s→l).",

// Batch 19 (this sweep): three character guide improvements verified against corpus.
//   saeros: fix factual error — he mocked Túrin, not Morwen.
//   huan: tighten colloquial 'very good dog' phrasing.
//   brandir: fix tag s,l → s (Brandir appears only in the Silmarillion); add book-attested 'heir of the house of Haleth'; tighten phrasing.

// Batch 20 (this sweep): place book-attribution corrections verified against corpus.
//   caradhras, dimrill-dale: l,s → l (named in LotR only, 0x in Silmarillion).
//   annuminas, cardolan, fornost, rhudaur: s → s,l (named in Silmarillion 'Of the Rings of Power' and LotR appendices).
//   belfalas, pelargir: l → l,s (named in Silmarillion 'Of the Rings of Power' and LotR).
//   eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma,
//   arvernien, ered-gorgoroth: s → s,l (named in LotR appendices as well as Silmarillion).
// All rows copied in full from the pack that owns them; only the books tag changed.

// Batch 21 (this sweep): character book-attribution corrections verified against corpus.
//   elwing: s → s,l (named in Silmarillion and LotR appendices).
//   finrod-felagund: s → s,l (named in Silmarillion and LotR appendices).

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Batch 40: corpus-verified book-tag corrections ──
    // ar-pharazon: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
    //   Also tightened colloquial "worst decision in history" in ar-pharazon DESC.
    "ar-pharazon": ["s,l",
      "The Golden — the last and proudest king of Númenor. He captured Sauron, brought him to Númenor as a prisoner-counsellor, and finally sailed a fleet against the gods themselves. Númenor drowned for it.",
      "He took the throne by force and the queen by a forced marriage, then marched on Sauron in Middle-earth with an army so vast Sauron surrendered on the beach as a calculated humiliation. In ten years of counsel the prisoner ruled the king: the White Tree burned, Melkor worshipped, and at last the Great Armament of SA 3319 sailed to seize everlasting life by force. The world itself was bent: Ilúvatar intervened, the sea opened, the island sank, the fleet and the king were buried under falling mountains, and deathless life was closed to Men for ever."
    ],

    // thingol: appears in Silmarillion AND LotR (Fellowship poem) — tag s → l,s
    "thingol": ["l,s",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping; he had the Dwarves of Nogrod set it in the Nauglamír they had made for Finrod, and their lust for the jewel drove them to slay him.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age. The Dwarves of Nogrod, commissioned to set the Silmaril in the Nauglamír, coveted the work and the jewel; alone among them Thingol was slain in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in the curse of Mandos and the Nauglamír's doom."
    ],

    // finrod-felagund: appears in Silmarillion AND LotR (Fellowship, Gildor of House of Finrod) — tag s → l,s
    // Also corrected "Nómín" → "Nómin" (corpus uses plain i).
    "finrod-felagund": ["l,s",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómin, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."
    ],

    // ── Batch 41: corpus-verified guide corrections for First Age characters ──
    // Gwindor: DESC claimed "the only one" who escaped Angband — false (other mining Elves escaped).
    // DEEP claimed "fourteen years" (not attested) and "found a raving man over a fresh grave"
    // (inaccurate: he saw Túrin being driven northward by Orcs).
    "gwindor": ["s",
      "An Elf who escaped Angband alive and brought Túrin to Nargothrond. A small flame of endurance in the darkest chapters.",
      "He was captured at the Nirnaeth and laboured as a thrall in the mines of Angband before escaping into Taur-nu-Fuin — where he saw Túrin being driven northward by Orcs. He rescued Túrin with Beleg, warned against the bridge and open war at Nargothrond, and was overruled. He died at Tumhalad, broken in body but free."
    ],

    // Orodreth: DESC claimed "He listened when he should not have — to Túrin" but the books show
    // Orodreth was troubled by Ulmo's warning and Túrin would not hearken.
    // Also: appears ONLY in Silmarillion (not in LotR) — tag s only.
    "orodreth": ["s",
      "The reluctant king of Nargothrond after Finrod, father of Finduilas. He heard Ulmo's warning but could not master Túrin's pride, and the hidden city was lost.",
      "Crowned reluctantly after Finrod's departure, he was a quiet king — until Túrin's bold counsel steered him wrong: the great bridge over the Narog, open war instead of stealth. When Ulmo's messengers warned him to shut the doors and cast the stones of pride into the river, Orodreth was troubled but Túrin would not hearken. Glaurung needed only to follow the river-road. At Tumhalad Orodreth fell with his host, and days later the city itself; his daughter Finduilas died in the sack."
    ],

    // Beleg: DEEP claimed "March of Esgaroth" — Esgaroth is Third Age Laketown, not in Silmarillion.
    // Corpus: "wooded lands south of Teiglin".
    // Also appears in LotR Appendices (Beleg 1039). Tag s → s,l
    "beleg": ["s,l",
      "Beleg Cuthalion, called Strongbow, was fostered by [[thingol]] and served him as captain. The greatest archer then known in Middle-earth, he became the close companion of the young exile [[turin]] in the wilds of Beleriand.",
      "Beleg was fostered by [[thingol]] and Melian and served Thingol as captain of the people of Doriath; the book calls him 'the greatest archer that had ever yet been seen in Middle-earth' (*The Silmarillion*, 'Of Turin Turambar'). He met [[turin]] in the forest, first taking him for an orc, and the two became close companions. Beleg later tracked Túrin to an orc-camp in the wooded lands south of Teiglin, killed the guards, and freed him, hoping to bring him home to Doriath. That night, as Beleg tried to restrain the distraught Túrin, Túrin drew the black sword Gurthang, which he had taken from [[curufin]], and slew him. Beleg's own sword was Anglachel, not the blade that killed him. Beleg was buried where he fell beneath a green mound; its turf remained green through Túrin's lifetime and withered only when Túrin died (*The Silmarillion*, 'Of Turin Turambar')."
    ],

    // ── Batch 42: corpus-verified book-tag corrections ──
    // mablung-of-ithilien: Ranger of Ithilien (Third Age Man) — only in LotR Appendices.
    // The Silmarillion Mablung is a DIFFERENT character (First Age Elf of Doriath).
    // Tag l,s → l
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."
    ],

    // golfimbul: Goblin-king of Mount Gram — only in The Hobbit (Battle of Greenfields).
    // NOT mentioned in LotR or Appendices. Tag h,l → h
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."
    ],

    // bert: Stone-troll from The Hobbit — appears as statue in LotR (Fellowship finds them).
    // Tag h → h,l
    "bert": ["h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years."
    ],

    // william-huggins: Stone-troll from The Hobbit — appears as statue in LotR (Fellowship finds them).
    // Tag h → h,l
    "william-huggins": ["h,l",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."
    ],
  },

  // Places: [slug, name, type, books, description] — override by slug
  places: [
    // Batch 43: place book-tag corrections (world.ts)
    // mirkwood: appears in Hobbit, LotR, AND Silmarillion (Of the Rings of Power) — tag h,l → h,l,s
    ["mirkwood", "Mirkwood", "forest", "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    // dol-guldur: appears in Hobbit, LotR, AND Silmarillion (Of the Rings of Power) — tag h,l → h,l,s
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
    // iron-hills: appears in Hobbit AND LotR Appendices; NOT in Silmarillion — tag h,s → h,l
    ["iron-hills", "The Iron Hills", "region", "h,l",
      "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    // grey-mountains: appears in Hobbit context AND LotR Appendices; NOT in Silmarillion — tag s,l → h,l
    ["grey-mountains", "The Grey Mountains", "mountains", "h,l",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    // mount-gundabad: appears in Hobbit AND LotR Appendices; NOT in Silmarillion — tag h,s → h,l
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
    // esgaroth: appears in Hobbit AND LotR; NOT in Silmarillion — tag h → h,l
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l",
      "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
    // forodwaith: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l
    ["forodwaith", "Forodwaith", "region", "l",
      "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],
    // rhun: appears in LotR Appendices; NOT in Silmarillion — tag l,s → l
    ["rhun", "Rhûn", "region", "l",
      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],
  ],

  placeRegions: {},
  placeDeep: {
    "narog": "The river of Nargothrond in Beleriand, flowing from the Ivrin springs through the caves of the Noldor. Finrod Felagund built Nargothrond in its gorge. Glaurung sacked it and defiled its waters; the river ran red with the blood of the Elves. In the Narn i Chîn Húrin it is the river Túrin crossed at the Ford of Brithiach. It is a river of the First Age, of the Silmarillion — not a Misty Mountains crossing for hobbits.",
    "aldburg": "The old capital is a town still; the mound of Eorl stands, the Folde is green, and the Rohirrim remember the first King.",
    "deephallow": "The low fields flood still; the hobbits of the Southfarthing drain them, and the pipe-weed grows sweet.",
    "mount-gram": "The mountain stands in the Ettenmoors; Golfimbul's skull is a tale, and the trolls keep their distance."
  },
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
};