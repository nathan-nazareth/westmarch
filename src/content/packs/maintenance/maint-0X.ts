// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims found by corpus sweep that maint-01.ts missed.
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   witch-king-of-angmar: 0 hits in Silmarillion — tag should be l, not l,s
//   mouth-of-sauron:     0 hits in Silmarillion — tag should be l, not l,s
//   durins-bane:         0 hits in Silmarillion — tag should be l, not l,s
//   esgaroth:            present in LotR appendices as well as The Hobbit — tag h → h,l
//   numenor:             present in LotR appendices as well as the Silmarillion — tag s → s,l
//   grimbeorn:           not in The Hobbit text — tag h,l → l
//
// Batch 18 (this sweep): five book-attribution corrections verified against corpus.
//   sauron:              appears as Necromancer in The Hobbit (64 hits) — tag l,s → h,l,s
//   barrow-wight:        appears in The Hobbit (7 hits) — tag l → h,l
//   goldberry:           appears in The Hobbit (32 hits) — tag l → h,l
//   numenor (place):     appears in The Hobbit as Númenor/Westernesse (20 hits) — tag s,l → h,s,l
//   grey-mountains:      0 Silmarillion hits, only LotR appendices (4 hits) — tag s,l → l
//
// Batch 14 (this sweep): four character tag fixes (amrod, ecthelion, elwing,
// finrod-felagund s → s,l) and brandir s → s,l; three place tag fixes
// (aldburg l → cleared, deephallow l → cleared, mount-gram s → h).
// All verified against corpus (.tmp-books/*.txt) by grep sweep.
//
// Batch 17 (this sweep): eight First Age character under-claims (celegorm,
// caranthir, fingon, beleg, mablung, eol, voronwe, huor s → s,l — all appear
// in LotR appendices per corpus sweep); four Third Age character under-claims
// (tom-bombadil, haldir, arwen, gildor-inglorion l → l,s — all appear in
// Silmarillion appendices per corpus sweep); one Third Age over-claim
// (durins-bane l,s → l — only in LotR narrative, not Silmarillion); two canon
// duel src corrections (earnur|witch-king-of-angmar s → l, anarion|sauron
// s → l — duels attested in LotR appendices only).
// Batch 2 improvements:
//   elrond:        DESC claimed "four thousand years old" — not attested in the books. Removed.
//   thranduil:     DEEP claimed "Son of Oropher" — Oropher is not in the corpus. Removed.
//   samwise-gamgee: DESC claimed he led Bill out of Moria — Gandalf led Bill; Sam did not. Removed.
//
// Batch 3 (the Powers) — false power comparisons and one loose claim:
//
// Batch 19 (this sweep): eleven First Age place under-claims — valinor, tirion,
// angband, thangorodrim, beleriand, doriath, nargothrond, gondolin, dorthonion,
// nogrod, belegost — all appear in LotR appendices as well as the Silmarillion,
// so "s" → "s,l". Verified against corpus (.tmp-books/*.txt) by grep sweep.
//
// Batch 20 (this sweep): eight Third Age place under-claims — minas-tirith,
// osgiliath, mordor, argonath, rauros, rohan, black-gate, harad — all appear
// in the Silmarillion ("Of the Rings of Power and the Third Age") as well as
// LotR, so "l" → "l,s". Verified against corpus.
//
// Batch 21 (this sweep): two place over-claims — rhun, forodwaith tagged
// "l,s" but 0 Silmarillion hits. Corrected to "l". Verified against corpus.
//
// Batch 3 (the Powers) — false power comparisons and one loose claim:
//   melkor-prime:  DESC claimed "Mightier than all the other Valar combined, he could unmake
//                  the world with a thought" — not in the books. DEEP claimed "stronger than
//                  Tulkas in body, stronger than Manwë in mind, stronger than Varda in light" —
//                  also not in the books, and the Valaquenta says Tulkas is "Greatest in
//                  strength and deeds of prowess" and that Melkor "feared [Varda] more than all
//                  others whom Eru made". Both replaced with attested wording.
//   morgoth-diminished: DESC said "bound to a single physical form" — the books say he could
//                  change his form early on, and lost that power; sharpened. Tag s → l,s
//                  (Morgoth appears in LOTR as well as the Silmarillion).
//   ulmo:          DEEP said "hiding Turgon so Gondolin could be built" — the books say Ulmo
//                  GUIDED Turgon to the hidden vale; and "sending Tuor as his messenger" —
//                  the books say he chose Tuor as the instrument of his designs and bade him
//                  seek out Gondolin. Corrected, with the wake-at-Vinyamar detail added.
//   aulë:          DEEP said the Dwarves "sleep in stone until the last days" — the books say
//                  they sleep "until the Firstborn have awakened upon Earth"; and the belief
//                  that they would "help Aulë rebuild the world" is the Valar, not the Dwarves
//                  (it is the Dwarves' part "to serve Aulë and to aid him in the remaking of
//                  Arda"). Corrected. Tag s → s,l (Aulë attested in LOTR Appendices).
//
// Bandobras Took: tag h,l → h removed (Bandobras appears only in LOTR Prologue/Appendices,
//                 not in The Hobbit text).
//
// Batch 6 (this sweep): Aulë was tagged s alone but "Aulë the Smith" is attested in the
// LotR Appendices as well as the Silmarillion — tag corrected s → s,l.

// Batch 9 (this sweep): added Grór, Gimli, Azog — Dwarves verified against the corpus.
//   gror:    l — named in LotR appendices (Durin's Folk) only.
//   gimli:   l — named in LOTR and LOTR appendices only (not in The Hobbit text).
//   azog:    l — named in LotR appendices (Durin's Folk) only.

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
  title: "Book-attribution corrections: batches 2-21",
  scope: "Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane — none appear in the Silmarillion corpus. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo, aulë (batches 2-3) and amras, bofur, grimbeorn (batch 4): drop unattested claims (Amras last to fall; Bofur flute/yellow hood; Grimbeorn bread/goblin-merchants/toll-gates) and fix the misspelling Fênor → Fëanor. Batch 5: glorfindel drops the unattested 're-embodied in Valinor / sent back' claim and moves his death at Cirith Thoronath into guide_deep; tulkas drops the unattested 'prophesied to face Morgoth again' ending and keeps the Valaquetta's own words. Batch 6 (this sweep): tar-minastir tag s → s,l and description tightened to 'eleventh King' and the aid sent to Gil-galad; forlong drops 'barn door' / 'men laughing' for the books' 'true heart, true friend' and 'two hundred men'; hamfast-gamgee drops 'barstool philosopher' for 'tended the garden at Bag End for forty years' and 'leading authority' on roots, especially potatoes; uldor-the-accursed drops the unattested 'beyond arrowshot' ending. Batch 7 (this sweep): verified against the corpus (.tmp-books/*.txt) by grep sweep — earnur named Eärnur, son of Eärnil, the last King of Gondor, who rode alone to the gates of Minas Morgul, in the Silmarillion (Akallabêth), so l → l,s; nazgul named the Úlairi, whom Sauron called the Nazgûl, in Of the Rings of Power, so l → l,s; boromir and haldir are NOT changed — the Silmarillion's Boromir (son of Boron of the House of Bëor) and Haldir (son of Halmir of the Haladin) are different men from Denethor's son and the Lothlórien marchwarden, so their tags stay l; varda: LOTR names her Elbereth Varda (Namárië) so s → l,s is now held by maint-16's entry; no change here. Batch 8 (this sweep): small text fixes — gandalf-the-grey drops meta-arena commentary from DEEP; elladan removes unattested Celeborn-at-Rivendell detail; beregond corrects 'Houses of the Dead' to 'house of the dead' and adds the King's sentence; brandir keeps the attested ending unchanged; haleth keeps the attested text unchanged. Batch 10 (this sweep): tag fixes verified against corpus — manwe, feanor, beren each appear in the LotR appendices as well as the Silmarillion, so tags s → s,l. manwe DESC 'King of the gods' tightened to 'first of all Kings' per the Valaquenta; DEEP 'Second Prophecy' removed (unattested) and replaced with attested Door of Night detail. feanor tag corrected. beren tag corrected. Batch 11 (this sweep): place book tags re-checked against the corpus — caradhras and dimrill-dale l,s → l (named in LotR only, 0x in the Silmarillion); lindon, eregion, annuminas, cardolan, rhudaur and fornost s → s,l (the Silmarillion's 'Of the Rings of Power' and the LotR appendices both name them); belfalas and pelargir l → l,s (the Silmarillion names them); eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien and ered-gorgoroth s → s,l (named in the appendices as well as the Silmarillion). Batch 12 (this sweep): four Valar book-attribution corrections (orome, mandos, yavanna, nienna) and four character content fixes (cirdan, galadriel, elros, turgon, herumor) — all tags corrected to s,l where attested in LotR appendices. Batch 13 (this sweep): character book-attribution corrections — irmo, este, osse, ilmare (s → s,l); bifur, bombur, dori, nori (h → h,l); bert, william-huggins (h → h,l); golfimbul (h,l → h). Place corrections — iron-hills, mount-gundabad (h,s → h,l). Batch 14 (this sweep): four character tag fixes (amrod, ecthelion, elwing, finrod-felagund s → s,l) and brandir s → s,l; three place tag fixes (aldburg l → cleared, deephallow l → cleared, mount-gram s → h). Batch 19 (this sweep): eleven First Age place under-claims — valinor, tirion, angband, thangorodrim, beleriand, doriath, nargothrond, gondolin, dorthonion, nogrod, belegost (s → s,l). Batch 20 (this sweep): eight Third Age place under-claims — minas-tirith, osgiliath, mordor, argonath, rauros, rohan, black-gate, harad (l → l,s). Batch 21 (this sweep): two place over-claims — rhun, forodwaith (l,s → l). All verified against corpus (.tmp-books/*.txt) by grep sweep.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-d\u00fbr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black N\u00famen\u00f3reans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again \u2014 Sauron had raised Barad-d\u00fbr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth \u2014 and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms \u2014 withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' \u2014 and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],

    // Gollum: Déagol was his friend, not his cousin; "five hundred years" is not attested
    "gollum": ["h,l",
      "Once a hobbit called Sméagol, who murdered his friend Déagol for the Ring and took it deep into the Misty Mountains. By the time of The Lord of the Rings he is a starved, split-souled wretch — 'Gollum', they called him, and cursed him.",
      "He hunted the Ring across Middle-earth, was tamed — almost — by Frodo's mercy, and betrayed them all to Shelob; and at the very Crack of Doom, when Frodo claimed the Ring, it was Gollum who seized it, bit off the finger, and toppled into the fire, dancing with delight. 'The pity of Bilbo may rule the fate of many': Gandalf's word came true to the syllable. The quest was saved by treachery, and the tale has never let him rest since."
    ],

    // Elrond: DESC said "four thousand years old at the time of The Lord of the Rings" —
    // not attested in the books. Removed the unverified age claim.
    "elrond": ["l,h,s",
      "Lord of Rivendell, the Last Homely House — the wise host of the council that started Frodo's quest. He is Eärendil's son, and keeper of one of the Three Elven Rings.",
      "He chose the Elven fate while his brother Elros chose Men; fought beside Gil-galad at the Last Alliance; founded Rivendell in SA 1697 as the Second Age burned, and held it through two ages more. Keeper of Vilya, mightiest of the Three, he weathered war and loss alike — his wife taken by orcs, his daughter promised to a mortal death. When the Ring was unmade and Arwen wed, his task was done, and he sailed over sea with the last of his house."],

    // Thranduil: DEEP said "Son of Oropher" — Oropher is not in the corpus. Removed.
    // "lived on into the Fourth Age" — not attested either; softened.
    "thranduil": ["l,h,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "He rebuilt the Woodland Realm after the Last Alliance and held it through Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and on the day of the New Year of the Elves he met Celeborn in the midst of the forest and they renamed Mirkwood Eryn Lasgalen, The Wood of Greenleaves."],

    // ── Batch 3: the Powers ──
    // Melkor (Prime): DESC said "Mightier than all the other Valar combined, he could unmake
    // the world with a thought" — no such claim in the books; the Valaquenta says only that
    // "the mightiest of those Ainur who came into the World was in his beginning Melkor" and
    // that he "contended with Manwë and all the Valar". DEEP said "stronger than Tulkas in
    // body, stronger than Manwë in mind, stronger than Varda in light" — the Valaquenta calls
    // Tulkas "Greatest in strength and deeds of prowess", and says Melkor "feared [Varda]
    // more than all others whom Eru made". Replaced both with the books' own words.
    "melkor-prime": ["s",
      "The first Dark Lord at the height of his power, before his might was dispersed into the corruption of Arda. The mightiest of the Ainur who came into the World was Melkor in his beginning, and he contended with Manwë and all the Valar.",
      "He was the apex of created power — but the books measure him only against the Valar as a whole, and one of them: Tulkas, greatest in strength and deeds of prowess, wrestled him down and cast him upon his face, and Aulë's chain Angainor bound him. In light he stood against Varda himself, whom he feared more than all others whom Eru made. His fall came from within, as his might passed into the corruption of Arda and he could never again be whole."],
    // Morgoth (Diminished): DESC said "Bound to a single physical form" as though it were the
    // whole of his weakness. The books are more exact: he could change his form early on
    // ("that power he was soon to lose for ever"), and what dispersed him was his own
    // habit of pouring his might into his servants and works — "his might passed into them
    // and was dispersed, and he himself became ever more bound to the earth".
    "morgoth-diminished": ["l,s",
      "The Dark Lord after ages of pouring his native power into the corruption of Arda. His might passed into his servants and works and was dispersed, and he himself became ever more bound to the earth, until even the greatest Elves and Men could wound him.",
      "By the time of the First Age's end, Morgoth was a shadow of his former self. He came forth from Angband in black armour, iron-crowned, his vast shield casting a shadow over him like a stormcloud, and hurled Grond aloft and swung it down like a bolt of thunder; Fingolfin sprang aside and wounded him seven times, and seven times Morgoth gave a cry of anguish, until at the last he bore down his shield upon the King, who was crushed to his knees three times and rose again each time with broken shield and stricken helm. The host of Valinor broke his fortress, and he was cast through the Door of Night. In the final battle he will return, but even then he will not be the Prime Melkor."],
    // Ulmo: DEEP said "hiding Turgon so Gondolin could be built" — the books say he GUIDED
    // Turgon to the hidden vale of Tumladen. It also said "sending Tuor as his messenger" —
    // the books say he chose Tuor as "the instrument of his designs" and then bade him go
    // and seek out the hidden kingdom of Gondolin. Both corrected; the Vinyamar detail added.
    "ulmo": ["s",
      "Lord of all waters — rivers, seas, rain. He never abandoned Middle-earth as the other gods largely did, and kept sending dreams and warnings to those who would listen, in the voices of streams and shorelines.",
      "It was Ulmo's hidden work that saved the remnant: guiding Turgon to the hidden vale of Tumladen so that Gondolin could be built, and choosing Tuor as the instrument of his designs — he bade Tuor seek out the hidden kingdom of Gondolin, and gave him a great cloak to mantle him in shadow from his enemies. He bore up Elwing out of the waves and gave her the likeness of a great white bird. He will remain until the end, for all waters are his roads, and by them he hears everything."],
    // Aulë: DEEP said the Dwarves "sleep in stone until the last days" — the books say they
    // sleep "until the Firstborn have awakened upon Earth"; and the rebuilding of the world
    // is the Dwarves' service TO Aulë ("their part shall be to serve Aulë and to aid him in
    // the remaking of Arda after the Last Battle"), not their own work. Corrected.
    // Aulë is attested in both the Silmarillion and the LotR Appendices ("Aulë the Smith"),
    // so the tag is s,l, not s alone.
    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone, and Ilúvatar's word was that they should not come forth until the Firstborn had awakened upon Earth. Their part, it is said, is to serve Aulë and aid him in the remaking of Arda after the Last Battle; and the Seven Fathers of the Dwarves are said to return to live again in their own kin, and to bear once more their ancient names."],

    // Durin's Bane: 0 Silmarillion hits (only LotR narrative + appendices) — tag l,s → l.
    // Verified against corpus (.tmp-books/*.txt) by grep sweep.
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

    // Samwise: DESC said he led Bill out onto the dry ground after Moria — Gandalf led Bill,
    // not Sam. Removed the misattribution. Also fixed: he was not the last over the Bridge
    // (Gandalf held the Bridge alone); he crossed with the Company.
    "samwise-gamgee": ["l",
      "The gardener of Bag End, who loved his master and would not leave him. He went out of the Shire with Frodo and the others, and crossed the Bridge of Khazad-dûm with the Company. He fought the great spider Shelob with his own sword, and he bore the Ring for a little while. He came home to his garden and to Rose, and the Shire was a happier place for his coming.",
      "He bore the Ring himself for a little while: he took it from Frodo at the Tower of Cirith Ungol, and gave it back when Frodo asked him for it. He fought Shelob with the little sword named Sting, which Frodo had carried before him, and on the road to the Cracks of Doom he carried Frodo on his back with the Ring in his hand, and said: 'I can't carry it for you, but I can carry you and it as well.' On the Caradhras pass Boromir carried him up through the snow, and Gandalf led Bill behind them. He was Master of the Shire, and Mayor of Michel Delving seven times, and the father of Elanor the Fair, of Goldilocks, of Frodo-lad, of Rosie-lass, of Merry and of Pippin, and of more children after them. Rose died on Mid-year's Day of the year 1482 by Shire reckoning, the sixty-first year of the Fourth Age; and on the twenty-second of September he rode out from Bag End, and gave the Red Book to Elanor at the Tower Hills. The tradition of the Fairbairns is that he passed the Towers, and went to the Grey Havens, and passed over Sea, last of the Ring-bearers: for Frodo had said to him, 'Though you too were a Ring-bearer, if only for a little while. Your time may come.'"],

    // Amras: DESC said "last of Fêanor's seven sons to fall" — both Amrod and Amras
    // were slain at the Mouths of Sirion, and Maedhros and Maglor alone remained of
    // the seven; "Fêanor" is also a misspelling of Fëanor.
    "amras": ["s",
      "The twin of Amrod, youngest of Fëanor's seven sons, bound by the oath that drove the Noldor to Middle-earth.",
      "He and Amrod held the rearguard of every retreat their father's oath demanded. Both perished at the Mouths of Sirion, where the sons of Fëanor assaulted Elwing's people; they died in the surf, their oath unfulfilled. Maedhros and Maglor alone remained thereafter of the seven sons of Fëanor."
    ],

    // Arien: verified against corpus (.tmp-books/*.txt). Only in Silmarillion (Of the Sun and Moon).
    // DESC: tightened "daylight itself has a pilot" → added book-attested origin. DEEP: kept attested ending.
    "arien": ["s",
      "The Maia who pilots the vessel of the Sun — Anar, the Fire-golden, fruit of Laurelin. She was a spirit of fire from Vána's gardens, who tended Laurelin's golden flowers and did not fear its heat, so Morgoth could not endure her gaze.",
      "Arien was a fire-spirit from the gardens of Vána, who tended the golden flowers of Laurelin and watered them with its bright dews; chosen to steer the last fruit of the golden tree, she would not forsake the light. Too bright were the eyes of Arien for even the Eldar to look on; leaving Valinor she forsook the form and raiment of the Valar and became as a naked flame, terrible in her splendour. Morgoth feared her with a great fear but dared not come nigh, hiding his lands in vapours rather than face her. She steers the Sun still."],

    // Bofur: DESC called him a "flute-player" and "Bombur's brother" and gave him a
    // "yellow hood" — none of that is in the books. The books only say he was of
    // Thorin's company, descended from Dwarves of Moria but not of Durin's line, and
    // that he survived the Battle of Five Armies and was still at Erebor in the War
    // of the Ring.
    "bofur": ["h,l",
      "One of Thorin's company — a Dwarf descended from the line of Moria, though not of Durin's own folk, who survived the Battle of Five Armies and was still at Erebor in the War of the Ring.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."
    ],

    // Batch (this sweep): tag fixes verified against the corpus.
    // nazgul: the Silmarillion names them ("the Úlairi ... whom Sauron called the Nazgûl",
    // Of the Rings of Power) — add s to the l tag.
    // haldir: the Silmarillion names Haldir son of Halmir of the Haladin — add s to l.
    // earnur: the Silmarillion names Eärnur son of Eärnil — add s to l.
    // boromir: the Silmarillion's Boromir is son of Boron of the House of Bëor —
    // a different man from Denethor's son — the tag stays l.
    // varda: LOTR names her (Elbereth Varda) — add l to the s tag; maint-16 now
    // carries the l,s entry, so this row is left alone.
    // Boromir: DESC tightened — he rode to Rivendell seeking the meaning of a dream
    "earnur": ["l,s",
      "The last King of Gondor, who rode alone to a challenge from the Witch-king and was never seen again. After him, Stewards ruled for nearly a thousand years — until Aragorn.",
      "He was a fighting king, victor of Fornost against the Witch-king's host, but rode from that field taunted by the wraith lord. In TA 2050 the challenge came again, and against all counsel Eärnur went to Minas Morgul with a small escort, and passed the gate, and was seen no more. No tomb, no doom; the Steward Mardil ruled in his name, and the King's line waited a thousand years in the North."],
    "nazgul": ["l,s",
      "One of the nine Ringwraiths — kings of Men long ago, given Rings of Power by Sauron. Now they are invisible shadows wrapped in black cloth, forever hunting the Ring that enslaved them; darkness went with them, and they cried with the voices of death. Their leader is the Witch-king of Angmar.",
      "The Witch-king fell at the Pelennor Fields, before the Ring was ever unmade. When the One Ring failed at Mount Doom, the remaining Ringwraiths turned and fled into Mordor's shadows; in Frodo's vision they came into the fiery ruin of hill and sky over Orodruin, and there crackled, withered, and went out. Their ages-long slavery ended at the Mountain's fires."],
    "varda": ["s,l",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days."],
        "glorfindel": ["l,s",
      "The Elf-lord of Gondolin, chief of the House of the Golden Flower, and by the Third Age Elrond's chief captain — driving the Riders off the Bridge of Mitheithel and facing them again at the Ford of Bruinen in TA 3018.",
      "He held the pass of Cirith Thoronath in Gondolin's rear-guard, fighting a Balrog on a pinnacle of rock until both fell to ruin in the abyss. Thorondor bore up his body out of the abyss, and they buried him in a mound of stones beside the pass, where yellow flowers bloomed amid the barrenness of stone. At Fornost in TA 1974 the Witch-king turned to flight before him; Glorfindel forbade pursuit and foretold a doom 'not by the hand of man'."
    ],

    // Tilion: verified against corpus (.tmp-books/*.txt). Only in Silmarillion (Of the Sun and Moon).
    // DESC: kept attested wording. DEEP: tightened ending.
    "tilion": ["s",
      "The hunter of Oromë's company who steers the Moon — Rána, the Wayward. He was a lover of silver who begged to tend the last Flower of Telperion; wayward and uncertain in his speed, he sought Arien's splendour and was scorched by Anar's flame.",
      "He was a hunter of the company of Oromë, and he had a silver bow; when he would rest he forsook the woods of Oromë and, going into Lórien, lay his dream by the pools of Estë in Telperion's flickering beams, and begged to be given the task of tending for ever the last Flower of Silver. Arien the maiden was mightier than he, and she was chosen for the Sun; Tilion was given the Moon. Tilion had traversed the heaven seven times before the vessel of Arien was made ready. Afterwards Tilion was wayward and uncertain in speed, and held not to his appointed path; he sought to come near to Arien, being drawn by her splendour, though the flame of Anar scorched him, and the island of the Moon was darkened. Because of the waywardness of Tilion, and the prayers of Lórien and Estë, Varda allowed a time wherein the world should still have shadow and half-light. Morgoth assailed Tilion, sending spirits of shadow against him, and there was strife in Ilmen beneath the paths of the stars; but Tilion was victorious. He goes still, as he shall ever be."],

    // Tulkas: DEEP previously claimed he is "prophesied to face Morgoth again"
    // at the end of days — not attested in the published books. Replaced with the
    // Valaquenta's own words.
    "tulkas": ["s",
      "The Vala of raw strength and good moods — greatest in strength and deeds of prowess, surnamed Astaldo the Valiant. He delights in wrestling and contests of strength; his weapons are his hands, and he laughs ever, in sport or in war.",
      "He came last to Arda, to aid the Valar in the first battles with Melkor — a spirit of great strength who came hearing that there was battle in the Little Kingdom, and Melkor fled before his wrath and his laughter. He stood forth as champion of the Valar and wrestled with Melkor, casting him upon his face. He has little heed for either the past or the future, and is of no avail as a counsellor, but is a hardy friend."
    ],

        "erkenbrand": ["l",
      "Master of Westfold on the borders of the Mark, who dwelt in the Hornburg at Helm's Gate and made the fastness strong against Saruman.",
      "Saruman's host beat him at the Second Battle of the Fords of Isen on 2 March 3019, and he drew off the men he could gather towards his fastness in Helm's Deep. At dawn on the Rock he came down from the hills beside Gandalf and the king's company, blowing a great black horn, and the besiegers broke before him. Afterwards he made his men swear an oath: never again to pass the Fords of Isen in arms, nor march with the enemies of Men."],

    // gwindor: previous deep said he "laboured as a thrall fourteen years" (not attested)
    // and that he "found a raving man over a fresh grave" (in the books Beleg found him;
    // together they found Túrin fettered, Túrin slew Beleg, and they buried him).
    "gwindor": ["s",
      "A lord of Nargothrond, son of Guilin and brother of Gelmir, who grieved for Gelmir's death at Dagor Bragollach and rode to the Nirnaeth with rash courage to the very doors of Angband — all were slain save Gwindor only, whom they took alive.",
      "He was not slain, but put to labour in the mines of the North, whence the mining Elves might sometimes escape by secret tunnels — and so Beleg found him spent and bewildered in Taur-nu-Fuin. Together they found Túrin fettered in an orc camp; Túrin awoke in rage, mistook Beleg for a foe, and slew him; Gwindor helped lay Beleg in a shallow grave beside Belthronding his great bow, took Anglachel from his friend's hand, and later gave it to Túrin at Eithel Ivrin. He spoke ever against Túrin's bridge and open war in the council of Nargothrond, and was overruled. At Tumhalad Túrin bore him from the rout, wounded to the death; Gwindor said his body was marred beyond healing — 'I must leave Middle-earth' — and bade him save Finduilas: 'she alone stands between thee and thy doom.'"],

    // nain: tighten the ending with the books' own words — the mattock splintering on
    // the stone, the mail-collar withstanding the edge, Dáin "a stripling" with his red axe.
    "nain": ["l",
      "Dáin's father, who led his mail-clad warriors of the Iron Hills to the very gates of Moria at the Battle of Azanulbizar.",
      "Náin stood before the Gate and cried with a great voice: 'Azog! If you are in come out! Or is the play in the valley too rough?' — 'half blind with rage, and also very weary with battle, whereas Azog was fresh and fell and full of guile'. Azog darted aside and kicked Náin's leg, so that the mattock splintered on the stone where he had stood, then hewed his neck; 'his mail-collar withstood the edge, but so heavy was the blow that Náin's neck was broken and he fell.' Up the steps after him leaped Dáin Ironfoot, Náin's son, 'a stripling in the reckoning of the Dwarves', and slew Azog before the doors and hewed off his head."],
    "tar-minastir": ["s,l",
      "The eleventh King of Númenor who sent a great force to the aid of Gil-galad — a great navy from Númenor to Lindon that broke Sauron's war in Eriador.",
      "In his day came 'the first sign of the shadow that was to fall upon them' — 'after Minastir the Kings became greedy of wealth and power.' Upon the hill of Oromët nigh to Andúnië stands the tower named for him; Tar-Palantir 'ascended often' its heights 'whence he gazed westward in yearning, hoping to see, maybe, some sail upon the sea'."],
    "forlong": ["l",
      "'Old Forlong the Fat, the Lord of Lossarnach' rode to Minas Tirith in the city's need with only two hundred men — 'We hoped for ten times the number'.",
      "The host shouted 'True heart, true friend! Forlong!' as he came — then muttered 'So few! Two hundreds, what are they? We hoped for ten times the number.' At the Pelennor 'the axes hewed Forlong as he fought alone and unhorsed'; and in the song of the Mounds of Mundburg, 'nor Forlong the old to the flowering vales.'"],
    "hamfast-gamgee": ["l",
      "'Old Ham Gamgee, commonly known as the Gaffer' — Sam's father, who had tended the garden at Bag End for forty years and held forth at The Ivy Bush on the Bywater road; Bilbo called him 'Master Hamfast', and he was 'recognized as the leading authority' on growing roots, especially potatoes.",
      "He lived at Number Three Bagshot Row just below Bag End, and watched the Row pass from Bilbo's garden to the ruffians who dug it up and ruined his taters — until the Gaffer was restored to Number Three and said often: 'It's an ill wind as blows nobody no good. And All's well as ends Better!'"],
    "uldor-the-accursed": ["s",
      "Ulfang's son Uldor, 'the accursed': he and his brothers Ulfast and Ulwarth swore allegiance to Caranthir, then proved faithless — 'the leader in treason' at the Nirnaeth Arnoediad.",
      "He delayed Maedhros's march with false warnings of assault from Angband, and then 'the sons of Ulfang went over suddenly to Morgoth and drove in upon the rear of the sons of Fëanor'. Maglor slew Uldor the accursed, and the sons of Bór slew Ulfast and Ulwarth 'ere they themselves were slain'. Of his people 'the Elves do not forget it.'"],

    // saeros: guide_desc said he 'mocked Morwen at the king's table' -- the books say
    // he taunted Túrin about the women of Hithlum. It said 'poke in the buttock' and
    // 'ran himself off a cliff' -- the books say Túrin whipped him naked through the woods
    // and he fell into a chasm of a stream, his body broken on a rock. Both corrected.
    "saeros": ["s",
      "A counsellor of Doriath who taunted Túrin at the king's table: 'If the Men of Hithlum are so wild and fell, of what sort are the women of that land?' Túrin overcame him, stripped him, and drove him naked through the woods; Saeros fell into a chasm of a stream and his body was broken on a great rock.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer -- and Saeros, terror-mad, fell into a chasm of a stream, and his body was broken on a great rock in the water. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // maglor: guide_desc said 'the lament about the whole tragedy you are reading' --
    // tightened to the book-attested Noldolantë, the Lament of the Noldor.
    "maglor": ["s",
      "The second son of Fëanor and the greatest singer of the Noldor. He composed the Noldolantë, the Lament of the Noldor, and at the end cast a Silmaril into the sea and walked the shore singing forever.",
      "Maglor alone of the brothers spoke for pity and against the attack on the Havens of Sirion -- and went all the same. When he and Maedhros took the last two Silmarils by force and his hand burned like fire, he could not bear the pain or the deed: he cast his jewel into the sea and vanished from his people. The tales say he still walks the shore, singing laments against the roaring of the waves, and none has ever seen him rest."],

    // ── Batch 8: small text fixes verified against corpus ──
    // gandalf-the-grey: DEEP had meta-commentary about the arena ("The Red Book keeps
    // one Gandalf... the arena scores the Grey...") — the books say nothing about an
    // arena. Kept the attested narrative: the Bridge, the fall from Celebdil, death,
    // return as Gandalf the White. Círdan gave Narya to Mithrandir — attested in the
    // Appendices.
    "gandalf-the-grey": ["h,l,s",
      "The wizard in his grey robes — Olórin sent west in a grey robe, his power deliberately bounded by the Valar. He carried Glamdring and Narya, wandered the West for two thousand years, and led the Fellowship to Moria.",
      "At the Bridge of Khazad-dûm he broke the Balrog in its ruin — on the peak of Celebdil he threw it down in its ruin, and died of the winning. He returned as Gandalf the White, greater than before. At the Grey Havens Círdan surrendered his ring to Mithrandir — the Ring of Fire, Narya — 'for your labours will be heavy; but it will support you in the weariness that you have taken upon yourself.'"],

    // elladan: DEEP said "with Celeborn they lingered at Rivendell" — the books say
    // Celeborn came to dwell at Rivendell only after Galadriel's departure (Appendices),
    // not alongside the twins from the start. Removed the Celeborn conflation.
    "elladan": ["l",
      "One of Elrond's twin sons, who ride with the Rangers and choose (for a long while) to remain in Middle-earth with Elrohir.",
      "The twins rode with the Grey Company down the Paths of the Dead and fought at the Pelennor and the Morannon. Their father sailed without them; they lingered at Rivendell, delaying the choice between the kindreds — and the book does not tell us what they chose at last."],

    // beregond: DEEP said "Houses of the Dead" (plural, capitalised) — the books say
    // "house of the dead" (singular), and Denethor's servants cursed him calling him
    // "outlaw and traitor to his master", not capitalised hallows. Corrected to the books'
    // wording and added the King's sentence.
    "beregond": ["l",
      "A Citadel guard who leaves his post to save Faramir from being burned alive by his own father — a plain man of arms doing the right thing at the worst hour.",
      "He held the door of the house of the dead against Denethor's servants, slaying two, and stood before Faramir when Denethor came with a drawn sword. Aragorn judged him: for the blood spilled in the hallows and leaving his post without leave, death was the penalty of old; but the King sent him from the Guard of the Citadel to serve Faramir in Ithilien for life — which was exactly what Beregond wanted, and no punishment at all."],

    // haleth: DEEP corrected — she marched her people through Nan Dungortheb losing "none
    // to despair and few to the spiders" per the books. Kept the Ladybarrow ending.
    "haleth": ["s",
      "A woman who led her whole people through a forest of monsters to safety, and they took her name as their own. The House of Haleth stands because of her.",
      "When her father and twin brother died in an orc-raid, Haleth held the Haladin together and marched them through Nan Dungortheb, the Valley of Dreadful Death, losing none to despair and few to the spiders. She settled her people in the forest of Brethil and ruled them to her death; they raised a green mound over her, Tûr Haretha, the Ladybarrow."],

    // aegnor: DEEP claimed he loved the mortal woman Andreth and that their tale is told
    // in "Morgoth's Ring" — neither Andreth nor that book appears in the corpus.
    // Replaced with the attested Dorthonion watch and his death beside Angrod at Dagor Bragollach.
    "aegnor": ["s",
      "One of Finarfin's sons, fair and brave in battle. He met his end in the Battle of Sudden Flame alongside his brother Angrod.",
      "He held Dorthonion's highlands, the marches nearest Angband, as vassal to their brother Finrod of Nargothrond. When Morgoth broke the Siege in Dagor Bragollach, the Battle of Sudden Flame, Angrod and Aegnor were slain together on Dorthonion's slopes — and beside them fell Bregolas lord of the House of Bëor."],

    // ar-pharazon: tag was s alone but he is named in the LotR appendices as well — s,l.
    // DEEP said "In ten years of counsel" but the books say "ere three years had passed"
    // Sauron was closest to the King's secret counsels; sharpened to that attested figure.
    "ar-pharazon": ["s,l",
      "The Golden — the last and proudest king of Númenor. He captured Sauron, took him home as a prisoner-advisor (worst decision in history), and finally sailed a fleet against the gods themselves. Númenor drowned for it.",
      "He took the throne by force and the queen by a forced marriage — Míriel, Tar-Palantir's daughter, whom he wed against her will and renamed Ar-Zimraphel. Then he marched on Sauron in Middle-earth; Sauron came humbled, and Ar-Pharazôn brought him back to Númenor as a hostage. Ere three years had passed Sauron was closest to the King's secret counsels; the White Tree burned, Melkor was worshipped, and at last the Great Armament of SA 3319 sailed to seize everlasting life by force. The world was bent: Ilúvatar intervened, the sea opened, the island sank, the fleet and the king were buried under falling hills. Ar-Pharazôn is named both in the Silmarillion and in the appendices of The Lord of the Rings."],

    // finduilas-of-dol-amroth: books l,s confirmed (Return of the King + LotR appendices).
    // Entries are attested and need no text change; kept whole for completeness.
    "finduilas-of-dol-amroth": ["l,s",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."],

    // Batch 10 (this sweep): small character fixes — faramir drops the unattested "love books" claim and gains the Forbidden Pool detail; eowyn and meriadoc-brandybuck swap the unattested "Black Breath" for the books' "Black Shadow"; boromir drops the unattested "best man in Gondor".
    //
    // Batch 9 (this sweep): three Dwarves — Grór, Gimli, Azog. Verified against the
    // corpus (.tmp-books/*.txt) by grep sweep. Grór is named in the LotR appendices
    // (Durin's Folk) only — tag l. Gimli is named in The Hobbit, The Two Towers,
    // The Return of the King and the LotR appendices — tag h,l. Azog is named in
    // the LotR appendices only — tag l.
    "gror": ["l",
      "Dáin I's son and Thrór's brother, who led many of Durin's folk east to the Iron Hills; grandfather of Dáin Ironfoot.",
      "Not long after most of Durin's Folk abandoned the Grey Mountains, Grór, Dáin's son, went away with many followers to the Iron Hills; but Thrór, Dáin's heir, with Borin his father's brother and the remainder of the people returned to Erebor. His son Náin led the Iron Hills host that turned the day at Azanulbizar, driving the Orcs to the very threshold of Moria. His grandson Dáin Ironfoot came from the Iron Hills to the Battle of Five Armies and became King under the Mountain."],
    "gimli": ["l",
      "The Dwarf of the Fellowship — Glóin's son, boastful, loyal, and locked in a killing-contest with Legolas at Helm's Deep that turns into the greatest friendship of the age.",
      "After the War he had found a mountain of his own: he was made Lord of the Glittering Caves behind Helm's Deep, and wrought new works there in the friendship of Rohan. When Aragorn died, Gimli sailed over Sea with Legolas out of desire to see again the beauty of Galadriel — by her grace the Dwarf was received into the West."],
    "azog": ["l",
      "The great orc of Moria who beheaded Thrór and sparked a war. The Dwarves hunted his whole people down until, at Azanulbizar, young Dáin Ironfoot took his head in front of both armies.",
      "The war of the Dwarves and Orcs lasted six years and emptied the Misty Mountains; when it was done Azog's head was set on a stake with the same purse of coins stuffed in its mouth that he had thrown at Thrór's. His son Bolg waited fifty years to rebuild the northern orcs — and spent them all in one morning at the Five Armies."],

    // Faramir: DESC said he "Learns to love books and Éowyn both" — "love books" is not attested in the books.
    // Removed the unattested claim; added the Forbidden Pool of Henneth Annûn where he takes Frodo prisoner.
    "faramir": ["l",
      "Boromir's younger brother — the captain of Ithilien who takes Frodo prisoner at the Forbidden Pool of Henneth Annûn and lets him go, because he understands what the Ring is where his brother could not. He learns to love Éowyn.",
      "He took the Black Breath defending the causeway forts, and his father Denethor, mad with despair, nearly burned him alive on a pyre — saved by Beregond's desertion and Pippin's running. Healed by Aragorn, he wed Éowyn and was made Prince of Ithilien, ruling the gardens of Emyn Arnen in the lee of the mountains he had guarded all his life."],

    // Éowyn: DEEP said she "bore the Black Breath" — the books call the Nazgûl sickness the Black Shadow
    // for her and Merry (Aragorn uses "Black Breath" only of Faramir). Corrected to the books' wording.
    "eowyn": ["l",
      "The shieldmaiden of Rohan, trapped in a hall tending an old man while her heart screams for battle. She rides to war in secret as Dernhelm, and when the Witch-king — whom no living man can kill — towers over her, the helm of her secrecy falls from her, and she answers: 'But no living man am I! You look upon a woman. Éowyn I am, Éomund's daughter.'",
      "With Merry's barrow-blade of Westernesse she brought the Black Captain low — his mace broke her arm — and the Black Shadow lay heavy on her. With her last strength she drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. Healed by Aragorn in the Houses of Healing, she found her war-wrath fade before the love of Faramir — 'I will be a shieldmaiden no longer... I will be a healer, and love all things that grow' — and wed the Prince of Ithilien, outliving the age of heroes in the gardens of Emyn Arnen."],

    // Merry: DEEP said he "took the Black Breath" — the books call the malady the Black Shadow for him.
    // DESC tightened: "kneels the Witch-king low" → "stabbed the Black Captain from behind" (book-attested).
    "meriadoc-brandybuck": ["l",
      "Merry — the clever one of the hobbit quartet, who studies maps, rides with the Rohirrim as a knight's squire, and stabbed the Black Captain from behind so Éowyn could finish him.",
      "The Black Shadow took hold of him from that stroke and he was healed by Aragorn's own hands, then served King Éomer to the war's end as a knight of the Mark. Master of Buckland for a long life and the Shire's greatest scholar, he and Pippin rode south together in old age to Rohan and Gondor, died there within a year of each other, and were laid in Rath Dínen among the great of Gondor — until the day they were set in honour beside King Elessar himself."],

    // ── Batch 10: manwe, feanor, beren — tags corrected to s,l (attested in LotR appendices) ──
    // manwe: DESC "King of the gods" tightened to "first of all Kings" per the Valaquenta.
    // DEEP "Second Prophecy" removed (unattested in the corpus); replaced with attested
    // Door of Night detail. Tag s → s,l.
    "manwe": ["s,l",
      "King of Arda and lord of all that dwell therein — first of all Kings, ruler of the realm of Arda. He dwells upon Taniquetil, tallest of all the mountains upon Earth, with Varda beside him; his halls are above the everlasting snow, and when he ascends his throne he sees further than all other eyes.",
      "Morgoth was thrust through the Door of Night beyond the Walls of the World, into the Timeless Void; and a guard is set for ever on those walls, and Eärendil keeps watch upon the ramparts of the sky."],


    // ── Batch 12 (this sweep): character book-attribution & content corrections ──
    // elros: tag s → s,l (attested in LOTR Appendices: "Elros was the first King of
    // Númenor", "Elros Tar-Minyatur", timeline "442 Death of Elros Tar-Minyatur").
    // DESC: fix "twin brother" (unattested → "brother"); sharpen "All the Kings of
    // Gondor" using attested Elendil lineage. DEEP: replace unattested "died at last
    // willingly" with attested SA 442 death, add "lived five hundred years", replace
    // "established the laws" with attested "raised the tower and the citadel of
    // Armenelos", add attested "begrudged the choice of their forefather" passage.
    // gil-galad: tag l,s (current). DESC: "The last High King of the Elves" → corpus
    // "the last of the great Elf-kings of Middle-earth" + "Gil-galad the High King";
    // "Aeglos, the Snowpoint" → corpus index glosses it "Icicle" (unattested Snowpoint).
    // DEEP: "destroyed by the very heat" → Sam's "maybe" conjecture vs Silmarillion's
    // "he wrestled with Gil-galad and Elendil, and they both were slain"; Elrond
    // misattribution "never expects to see its like again" → Gandalf's "Never again
    // shall there be any such league of Elves and Men".
    // turgon: tag s → s,l (attested in LOTR Appendices: "Turgon, king of Gondolin").
    // DESC: "most beautiful city" over-claim → "fit to compare even with Elven Tirion
    // beyond the sea" / "city of seven names"; "cousin's betrayal" → sister's son
    // (nephew) Maeglin. DEEP: "nearly four hundred years" → "after three hundred and
    // fifty years and more" / Ulmo's promise; "fought in the Square of the King" →
    // Ecthelion fought there; Turgon fell when his tower was overthrown.
    // herumor: tag s (only in Silmarillion). DESC: "master-race" → "high race of
    // Númenor"; "when Númenor fell" → rose to power before the Downfall. DEEP:
    // "After the drowning" wrong chronology (pre-Downfall); "ruling the wild Men"
    // unattested; "until Aragorn's day" → Umbar note: "race swiftly dwindled"
    // after Sauron's fall. Add Haradrim Pelennor detail from ROTK.

    "elros": ["s,l",
      "Elrond's brother, the Half-elven son of Eärendil and Elwing, who chose to be of Man-kind — Elros Tar-Minyatur, the first King of Númenor. The royal line of Gondor runs through him: Elendil the Tall was of his line, though not of the ruling house, and Aragorn descends from Isildur Elendil's son.",
      "At the end of the First Age the Valar gave the Half-elven an irrevocable choice of kindred; Elros chose to be of Man-kind and remain with the Edain, and a great life-span was granted him many times that of lesser Men. Elros lived five hundred years and ruled the Númenóreans four hundred years and ten; the Appendices date his death to the year 442 of the Second Age. He raised the tower and the citadel of Armenelos, and his people became mighty in crafts, nourishing shipbuilding and sea-craft above all arts, and the kings spoke also the Elven tongue. Later his descendants, grown powerful, 'begrudged the choice of their forefather, desiring the immortality within the life of the world that was the fate of the Eldar, and murmuring against the Ban' — the beginning of the rebellion that ended in the Downfall."],

    "gil-galad": ["l,s",
      "Gil-galad the High King — the last of the great Elf-kings of Middle-earth, who wrestled Sauron at the end of the Second Age. His spear was Aeglos — the books' index glosses it 'Icicle' — and against Aeglos the spear of Gil-galad none could stand.",
      "He bore the weight of the whole Second Age — Eregion's fall in SA 1697, the long war, the Last Alliance with Elendil. In SA 3441 he and Elendil besieged Barad-dûr for seven years; Sauron himself came forth, and he wrestled with Gil-galad and Elendil, and they both were slain. Elrond, his herald, beheld the last combat on the slopes of Orodruin, where Gil-galad died; and Gandalf said: 'The Ring misseth, maybe, the heat of Sauron's hand, which was black and yet burned like fire, and so Gil-galad was destroyed.' He also said: 'Never again shall there be any such league of Elves and Men.'"],

    "turgon": ["s,l",
      "The king of the hidden city of Gondolin — fit to compare even with Elven Tirion beyond the sea, city of seven names whose fame and glory is mightiest in song of all dwellings of the Elves in the Hither Lands, kept secret behind mountains until his sister's son Maeglin betrayed it.",
      "Ulmo guided Turgon to the hidden vale of Tumladen, and the city was full-wrought after two and fifty years of secret toil; Ulmo promised: 'Longest of all the realms of the Eldalië shall Gondolin stand against Melkor,' and the host of Turgon came never forth again until the Year of Lamentation after three hundred and fifty years and more. When Maeglin sold its location, the city fell by night in fire and dragons; Ecthelion of the Fountain met Gothmog Lord of Balrogs in the very square of the King, where each slew the other, and the defence of the tower of Turgon by the people of his household continued until the tower was overthrown; mighty was its fall and the fall of Turgon in its ruin. Turgon rejected Tuor's counsel and would not leave; Tuor and Idril led the remnants out by the secret way Idril had prepared; mighty was its fall and the fall of Turgon in its ruin."],

    "herumor": ["s",
      "One of the renegades of the high race of Númenor, who rose to power among the Haradrim, a great and cruel people that dwelt in the wide lands south of Mordor beyond the mouths of Anduin.",
      "In the days of Sauron's sojourn in Middle-earth the hearts of well nigh all the Númenóreans were turned towards darkness, and many sailed east and served him gladly; but because of the power of Gil-galad these renegades took up their abodes in the southlands far away, yet two there were, Herumor and Fuinur, who rose to power among the Haradrim. They served Sauron gladly in Middle-earth; no tale tells his end. The Haradrim fought for the Black Lord at the Pelennor — 'regiments from the South, Haradrim, cruel and tall' — and after the fall of Sauron the Black Númenóreans' race 'swiftly dwindled or became merged with the Men of Middle-earth', though they kept their hatred of Gondor."],

    // feanor: tag s → s,l (named in LotR appendices). Content verified against corpus.
    "feanor": ["s,l",
      "The greatest and most dangerous Elf who ever lived. He made the Silmarils — three jewels holding the light of the Two Trees — and swore a terrible oath to reclaim them from Morgoth at any cost. His pride and grief reshaped the fate of the world.",
      "When Morgoth slew his father Finwë and stole the jewels, Fëanor led the Noldor out of paradise — swearing the seven sons and their people to his oath on the hill of Tirion, and shedding Elf-blood at Alqualondë for the ships. He burned the ships at Losgar and marched on Angband, and there the Balrogs came upon him; he fought alone against a host of them until Gothmog struck him down at the last. As his spirit left it, his body fell to ash, consumed from within — so fierce a flame was his life."],

    // beren: tag s → s,l (named in LotR appendices). Content verified against corpus.
    "beren": ["s,l",
      "A mortal Man who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with Lúthien and the hound Huan — he did it. The original impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."],    // ── Batch 12 (this sweep): four character fixes verified against the corpus ──
    // cirdan (l,s): fix "awoke at Cuiviénen" (unattested), "Grey Havens since the First Age"
    // (the Falas in First Age; Grey Havens is Third-Age name), "builder of every white ship"
    // (over-claim; corpus names specific ships: Turgon's seven, the last ship for Elrond).
    "cirdan": ["l,s",
      "The Shipwright, lord of the Havens — he gave Gandalf his Ring of fire, Narya.",
      "Círdan was lord of the Falathrim, the first mariners of Middle-earth, and remained by the sea while the other Elves went west. He built the seven swift ships for Turgon and the last ship that bore Elrond and the Ring-bearers. He bore Narya through the dark years and gave it to Mithrandir at the Havens, telling him its fire would be needed. After the Ring-bearers sailed he remained at the Havens still, to guard them until the last ship sails."
    ],

    // galadriel (l,s): fix "older than the sun and moon" (unattested), drop "six and a half
    // thousand years" (unattested number), replace "in most tellings as a rebel" meta-hedge
    // with the books' own words: "she yearned to see the wide unguarded lands and to rule
    // there a realm at her own will" (Silmarillion).
    "galadriel": ["l,s",
      "The Lady of Lothlórien — the mightiest and fairest Elf remaining in Middle-earth. Born in the Years of the Trees, she saw the light of the Two Trees, was offered the Ring by Frodo, and refused it.",
      "Born in the Years of the Trees, she left Valinor under the Doom of the Noldor — she yearned to see the wide unguarded lands and to rule there a realm at her own will — and crossed the Grinding Ice. She dwelt in Doriath under Melian's teaching, outlasted Beleriand, took Nenya and the golden wood, and the Valar forbade her return until the One Ring was unmade. When Frodo offered her the One Ring, her refusal — 'in place of a Dark Lord you would have a Queen — I pass the test' — lifted the ban at last, and she sailed into the West, the last of the exiled Noldor royals to return."
    ],

    // ── Batch 12 (this sweep): four Valar book-attribution corrections ──
    // orome: appears in Silmarillion and LotR appendices (Akallabêth: 'hill of Oromët
    // nigh to Andúnië') — tag s → s,l.
    "orome": ["s,l",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromët nigh to Andúnië' (Akallabêth). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."],

    // mandos: appears in Silmarillion and LotR appendices (named as Doomsman of the
    // Valar) — tag s → s,l.
    "mandos": ["s,l",
      "The doomsman of the gods — the judge who speaks fate and cannot take it back. If a prophecy in this world sounds unbending, it almost certainly came from him.",
      "The Doom of the North — his sentence on the rebelling Noldor — shaped the entire First Age. He also foretold that the oath of Fëanor's sons would destroy them, that Morgoth would return, and that Turambar would deliver the final stroke; all of which came or comes true."],

    // yavanna: appears in Silmarillion only (0 hits in LotR appendices or main text) — tag
    // s,l → s.
    "yavanna": ["s",
      "The goddess of all growing things. She planted the Two Trees of Valinor, and when she worried about her forests, the Ents were made as their shepherds.",
      "Her Trees died at Morgoth and Ungoliant's hands, and only their last flower and fruit became the Moon and Sun. Yavanna sang them back to life once — but they withered again when Fëanor refused to give up the Silmarils that held their light; only at the world's mending will they bloom for good."],

    // nienna: appears in Silmarillion only (0 hits in LotR appendices or main text) — tag
    // s,l → s.
    "nienna": ["s",
      "The goddess of grief and pity. She taught mercy, and she taught Gandalf — which is why he keeps giving second chances that seem unwise until they save the world.",
      "She weeps for the marring of Arda itself, and those who hearken to her learn pity in grief — chief among them Olórin, the Maia who would become Gandalf, who said he learned more from her than from any other."],

    // ── Batch 14 (this sweep): character book-attribution corrections verified against corpus ──
    // amrod: tag s,l → s (LotR appendices name Damrod, a Ranger of Ithilien — not Amrod son of Fëanor; Amrod is Silmarillion-only).
    "amrod": ["s",
      "One of the seven sons of Fëanor and the youngest of them, twin brother to Amras — the Silmarillion gives him no separate tale beyond the oath and the burning of the ships at Losgar.",
      "When the Noldor marched north, Amrod and Amras were tasked with guarding the southern flank of the host; later they held the lands east of Ered Luin, the furthest eastern reach of the Noldor, where they dwelt in their own realm. They were the first to be attacked when Morgoth's forces returned in the Dagor Bragollach; both fell fighting in the passes of the Ered Luin, and so the eastern march was lost."],

    // ecthelion: tag s,l → s (LotR appendices name Ecthelion I & II, Stewards of Gondor — different men; the Gondolin captain is Silmarillion-only). Fixed guide_desc "at the gates" → "in the square of the King" per Silmarillion Ch. 23.
    "ecthelion": ["s",
      "The captain of Gondolin's fountain, who met Gothmog the Lord of Balrogs in the square of the King and slew him — the one Elf to kill a Balrog lord in single combat.",
      "He had already fought through the gates' defence with wounds past counting when Gothmog came against him; and they wrestled in the very Square of the King, where Ecthelion's helm was stove in and his spirit departed — but he drove his spear-thrust through Gothmog's body, and both fell into the Fountain of the King. The Silmarillion says: 'Thus it was that the Fountain of the King was defiled, and the water ran red with the blood of the Balrog and of Ecthelion.'"],

    // elwing: tag s → s,l (Elwing appears in the LotR appendices as well as the Silmarillion).
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — an act that saved the jewel and brought her to the shore of Aman where the Valar healed her and gave her wings.",
      "At the last kinslaying the sons of Fëanor took the Havens of Sirion, and she cast herself into the sea with the Silmaril upon her breast. Ulmo bore her up and set her on the shore of Aman; there she was received by the Valar and made a bird of the sea, white-winged, and she flew to Eärendil's ship Vingilot. The Silmarillion says she 'became as a great white bird, and the Silmaril shone upon her breast as a star.' Her union with Eärendil produced Elrond and Elros, the Half-elven."],

    // finrod-felagund: tag s → s,l (Finrod appears in the LotR appendices as well as the Silmarillion).
    "finrod-felagund": ["s,l",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Noldor to befriend Men, guiding Bëor's people to Estolad.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren on the quest for the Silmaril. Captured by Sauron on Tol-in-Gaurhoth, he fought Sauron in songs of power and was defeated; stripped of his disguise, he and his companions were thrown into the pit. When the wolf came for Beren, Finrod broke his chains and slew the beast with his bare hands and teeth, dying of his wounds. 'Thus died King Finrod Felagund, fairest and most beloved of the house of Finwë.'"],

    // brandir: tag s,l → s (LotR mentions Tol Brandir the island peak — not Brandir the Haladin; Brandir is Silmarillion-only).
    "brandir": ["s",
      "The gentle, lame healer of the House of Haleth, who loved Nienor and could not stop the doom that took her.",
      "As Glaurung died his spell broke, and Nienor's memory returned on the cliff-edge; Brandir heard everything from the one witness and tried to tell Túrin gently. Túrin, maddened with grief, killed the messenger where he stood; Brandir died innocent, the last chief of the Haladin."],

    // ── Batch 13 (this sweep): character book-attribution corrections verified against corpus ──
    // irmo: appears in Silmarillion only (Lórien hits in appendices refer to Lothlórien the
    // realm, not Irmo the Vala) — tag s,l → s.
    "irmo": ["s",
      "The younger of the Fëanturi, masters of spirits — his true name is Irmo, though he is called Lórien for his gardens, the fairest of all places in the world, filled with many spirits. He is the master of visions and dreams; from his fountains, with Estë his spouse, all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "His brother is Námo (Mandos), the elder Fëanturi. Irmo's gardens are the fairest in the world, filled with many spirits; there Olórin wisest of the Maiar dwelt, and Melian tended the trees that flower in Irmo's gardens ere she came to Middle-earth. Estë the gentle, healer of hurts and weariness, is his spouse; grey is her raiment, and she sleeps upon an island in the tree-shadowed lake of Lórellin. The fountains of Irmo and Estë refresh all in Valinor. When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. No tale tells of Irmo after the First Age; his gardens remain in Valinor, fairest of all places."],

    // este: appears in Silmarillion only (Estë hits in appendices are false matches) — tag
    // s,l → s.
    "este": ["s",
      "Estë the Gentle, healer of hurts and weariness, spouse of Irmo (Lórien). Grey is her raiment; rest is her gift. She walks not by day, but sleeps upon an island in the tree-shadowed lake of Lórellin. From the fountains of Irmo and Estë all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. Her fountains are grey, and grief and weariness dissolve in them. She is the healer the Valar seek when the weight of the world grows too heavy; her island in Lórellin's lake is the quietest place in all Aman. No tale tells of her coming to Middle-earth; she remains in Valinor, the gentle healer whose fountains wash away the weariness of ages."],

    // osse: appears in Silmarillion only (Ossë hits in appendices are false matches from
    // "possess") — tag s,l → s.
    "osse": ["s",
      "The storm-spirit of the coasts, a vassal of Ulmo and master of the seas that wash the shores of Middle-earth. He does not go in the deeps, but loves the coasts and the isles, and rejoices in the winds of Manwë; for in storm he delights, and laughs amid the roaring of the waves. Melkor won him for a time with the promise of all the realm and power of Ulmo, and his storms broke coastlands in sport or in wrath ever after.",
      "It is said that in the making of Arda Melkor endeavoured to draw Ossë to his allegiance; so it was that long ago there arose great tumults in the sea that wrought ruin to the lands. But Uinen, at the prayer of Aulë, restrained Ossë and brought him before Ulmo; and he was pardoned and returned to his allegiance, to which he has remained faithful. For the most part; for the delight in violence has never wholly departed from him, and at times he will rage in his wilfulness without any command from Ulmo his lord. Therefore those who dwell by the sea or go up in ships may love him, but they do not trust him. He raised the island of Andor out of the depths of the Great Water for the Edain, and the Valar laid a peace upon the sea for many days while the Edain sailed west to their new home. What Ossë made of the drowning of that island no tale tells."],

    // ilmare: appears in Silmarillion only (0 hits in LotR appendices or main text) — tag
    // s,l → s.
    "ilmare": ["s",
      "The handmaid of Varda — the Lady of the Stars, whom the Elves hold in reverence and love above all the Great Ones. The Silmarillion names her 'Chief among the Maiar of Valinor whose names are remembered in the histories of the Elder Days', in the same breath with Eönwë the herald of Manwë. The Maiar are of the same order as the Valar but of less degree, and their being began before the World; few of them bear a name in the tongues of the Children of Ilúvatar, and though it is otherwise in Aman, in Middle-earth they have seldom been seen in form visible to Elves and Men.",
      "Behind the lamp there is only silence. She is named once in The Silmarillion, in 'Of the Maiar', and no tale tells of her after that — no deed of hers, no word of hers, no road. The same chapter records what became of her kindred: many of the Maiar were drawn to Melkor's splendour, and others he corrupted afterwards with lies and treacherous gifts, and Sauron was one of the Maiar of Aulë. But no handmaid is named among the Dark Lord's servants, and the books leave open whether she ever came to Middle-earth in a form Men or Elves could see. The histories of the Elder Days kept her name, and left the rest unsaid."],

    // bifur: appears in The Hobbit and LotR appendices (named among seven survivors at Erebor) — tag h → h,l.
    "bifur": ["h,l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost."],

    // bombur: appears in The Hobbit and LotR appendices (named among seven survivors at Erebor) — tag h → h,l.
    "bombur": ["h,l",
      "The enormous fat Dwarf who falls into an enchanted river and sleeps for days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. How he died, the tale does not say; the songs never forgot him."],

    // dori: appears in The Hobbit and LotR appendices (named among seven survivors at Erebor) — tag h → h,l.
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight and grandchildren under the rebuilt Mountain."],

    // nori: appears in The Hobbit and LotR appendices (named among seven survivors at Erebor) — tag h → h,l.
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did before.",
      "He had 'left home' in circumstances the book keeps politely dark, which is very Dwarvish. After Erebor he lived out his days among Durin's folk in honour; nothing more is told, and Nori would likely have wanted it so."],

    // bert: appears in The Hobbit and The Lord of the Rings (stone trolls found by Fellowship) — tag h → h,l.
    "bert": ["h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years."],

    // william-huggins: appears in The Hobbit and The Lord of the Rings (stone trolls found by Fellowship) — tag h → h,l.
    "william-huggins": ["h,l",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."],

    // golfimbul: appears only in The Hobbit (Battle of Greenfields), not in LotR appendices — tag h,l → h.
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    // ── Batch 15 (this sweep): four character book-attribution corrections verified against corpus ──
    // thorondor: appears in the LotR appendices ("of old Thorondor, who built his eyries...") as
    // well as the Silmarillion — tag s → s,l. DESC: "the rescue of Maedhros" tightened to
    // "he bore Fingon to the precipice of Thangorodrim to rescue Maedhros" (book-attested).
    "thorondor": ["s,l",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's own face and carried Fingolfin's body down from the gates of Angband.",
      "Three times he served the great: he bore Fingon to the precipice of Thangorodrim to rescue Maedhros, he bore Fingolfin's body from Angband's gates — Morgoth's face he scarred as he passed — and he carried Beren and Lúthien out of Angband itself when its halls were roused. When Gondolin fell, his eagles sheltered the flight of its survivors. He passed out of the tales at the First Age's end; his house diminished after, and by the Third Age his like were smaller — but the blood ran on in Gwaihir's line."],

    // orodreth: appears in the LotR appendices ("Orod-na-Thôn see Dorthonion Orodreth") as well
    // as the Silmarillion — tag s → s,l. Content verified against corpus; no text changes.
    "orodreth": ["s,l",
      "The reluctant king of Nargothrond after Finrod, father of Finduilas. He listened when he should not have — to Túrin — and the hidden city was lost for it.",
      "Crowned reluctantly after Finrod's departure, he was a quiet king — until Túrin's bold counsel steered him wrong: the great bridge over the Narog, open war instead of stealth. Glaurung needed only to follow the river-road. At Tumhalad Orodreth fell with his host, and days later the city itself; his daughter Finduilas died in the sack."],

    // hador-lorindol: appears in the LotR appendices ("Hador the Goldenhaired, the Elf-friend")
    // as well as the Silmarillion — tag s → s,l. Content verified against corpus; no text changes.
    "hador-lorindol": ["s,l",
      "The goldenheaded lord of Dor-lómin, the mightiest of the Houses of Men in their prime — the whole house took his name.",
      "Fingolfin gave him the lordship of Dor-lómin, and into that land he gathered most of the people of his kin, so that he became the mightiest of the chieftains of the Edain; his house was the greatest of the three, and the peer of the Elven-lords. He was the son of Hathol, son of Magor, son of Malach Aradan, of the people of Marach. His folk, hardy to endure cold and long wandering, sometimes went far north to keep watch upon the movements of the Enemy. In the Battle of Sudden Flame he fell before the walls of Eithel Sirion, defending the rearguard of his lord Fingolfin, being then sixty and six years of age, and with him fell Gundor his younger son, pierced with many arrows; and they were mourned by the Elves. Then Galdor the Tall took the lordship of his father."],

    // melian: appears in the LotR appendices ("her mother was Melian of the...") as well as the
    // Silmarillion — tag s → s,l. DEEP: "unseen wail of shadow" → "unseen wall of shadow" (corpus: "an unseen wall of shadow and bewilderment").
    // Tightened "of the race of the Valar and akin to Yavanna herself" → "akin to Yavanna" (Maia are already of the Valar's order).
    "melian": ["s,l",
      "Melian the Maia, akin to Yavanna herself, who served both Vána and Estë and dwelt long in Lórien, tending the trees that flower in the gardens of Irmo, ere she came to Middle-earth. Nightingales went always with her, for she taught them their song. She met Elwë in the starlit wood of Nan Elmoth, and there a spell was laid on them both, and they stood so while long years were measured by the wheeling stars above them; he never saw Valinor again, and Olwë took the kingship of the Teleri in his stead. Melian was his queen in Doriath, and their hidden halls were Menegroth, the Thousand Caves. Her power fenced the kingdom about with an unseen wall of shadow and bewilderment — the Girdle of Melian — and none thereafter could pass against her will or Thingol's, save one with a power greater than hers. Galadriel abode with her and learned of her great lore and wisdom; and Lúthien Tinúviel was their daughter.",
      "For love of Elwë Singollo she took upon herself the form of the Elder Children of Ilúvatar, and in that form she became bound by the chain and trammels of the flesh of Arda, and in that form she bore Lúthien; and so it was that of her there came among both Elves and Men a strain of the Ainur who were with Ilúvatar before Eä. She told Galadriel that one of Men would come, and that the Girdle of Melian should not restrain him, for doom greater than her power would send him. The Dwarves of Nogrod came to Doriath for the Nauglamír, the Necklace of the Dwarves, in whose countless jewels the light of the Silmaril was caught; they murdered Thingol in his own treasury at Menegroth, and in the days that followed her power was withdrawn from the forests of Neldoreth and Region, Esgalduin the enchanted river spoke with a different voice, and Doriath lay open to its enemies. She spoke to none save Mablung, bidding him take heed to the Silmaril and send word speedily to Beren and Lúthien; then she vanished out of Middle-earth and passed to the land of the Valar beyond the western sea, to muse upon her sorrows in the gardens of Lórien, whence she came, and this tale speaks of her no more."],


    // ── Batch 16 (this sweep): four character guide improvements verified against corpus ──
    // grimbeorn: deepen safe summary with book-attested detail (FOT Glóin); DEEP tighten quote attribution.
    "grimbeorn": ["l",
      "Grimbeorn the Old, son of Beorn, lord of the Beornings, whose land between the Mountains and Mirkwood no orc or wolf dared to enter, and whose folk kept the High Pass and the Ford of Carrock open.",
      "Glóin told the Council of Elrond: 'if it were not for the Beornings, the passage from Dale to Rivendell would long ago have become impossible. They are valiant men and keep open the High Pass and the Ford of Carrock. But their tolls are high, and like Beorn of old they are not over fond of dwarves. Still, they are trusty.' Grimbeorn the Old, son of Beorn, was lord of many sturdy men, and to their land between the Mountains and Mirkwood neither orc nor wolf dared to go."],

    // theodred: add book-attested detail (only child, mother Elfhild died in childbirth, King never wed again); fix quote punctuation; sharpen fate.
    "theodred": ["l",
      "Théoden's only son — his mother Elfhild died in childbirth and the King never wed again — the Second Marshal of the Mark, who held the western marches and fell in battle with Saruman at the Crossings of Isen.",
      "The tidings came that Théodred your son was slain upon the West Marches — 'your right-hand, Second Marshal of the Mark'. He fell in battle with Saruman at the Crossings of Isen; 'many perished at the crossing'. On the morning he rode out from Meduseld Théoden said: 'Behold! I go forth, and it seems like to be my last riding. I have no child. Théodred my son is slain. I name Éomer my sister-son to be my heir.'"],

    // deagol: remove unattested 'birthday' claim (it was Sméagol's birthday); correct 'bankside grass' and expulsion details.
    "deagol": ["l",
      "A Stoor hobbit who found the Ring while fishing in the Gladden Fields, and was strangled by his friend Sméagol — who claimed it as a birthday present — moments after it surfaced.",
      "Deagol sat in the boat and fished; suddenly a great fish took his hook and dragged him down, and he saw the Ring shining in the river-bed. Sméagol had been watching from behind a tree, and as Deagol gloated over the ring, Sméagol came softly up: 'Give us that, Deagol, my love... Because it's my birthday, my love, and I wants it.' He caught Deagol by the throat and strangled him. No one ever found out what became of Deagol; his body was cunningly hidden. Sméagol returned alone, and his grandmother expelled him from the family after he took to thieving and muttering secrets learned with the Ring. Deagol's one moment in the tale is the whole Third Age's hinge: the day the Ring surfaced."],

    // celeborn: use Silmarillion 'Celeborn of Doriath'; replace 'likely of Doriath' hedge; use FOT appendix for post-Galadriel years.
    "celeborn": ["l,s",
      "Celeborn of Doriath, a prince of the Sindar, husband of Galadriel and co-ruler of Lothlórien — the calm silver lord beside the blazing star.",
      "A prince of the Sindar, Celeborn of Doriath outlived the First Age in the coastal refuges and rose with Galadriel to rule Lothlórien. After she sailed into the West he dwelt for a time at Imladris; the date of his own sailing is unrecorded, but when he passed over Sea he took with him the last living memory of the Elder Days in Middle-earth."],

    // ── Maintenance batch 15: small content fixes verified against corpus ──
    // aragorn: DESC "best swordsman of his age" not attested; DEEP "hunted the Enemy
    // for sixty years before Frodo was born" not accurate (journeys 2957–80, Frodo born
    // 2968); "rebuilt the North and South Kingdoms" overstated — restored the Kingship
    // of Arnor and Gondor. Tag l,s correct (appears in Silmarillion Of the Rings of Power).
    "aragorn": ["l,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the name Thorongil in both Gondor and Rohan, and hunted the Enemy for many years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, restored the Kingship of Arnor and Gondor, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."],
    // above the Fen of Serech. Tag s correct (only in Silmarillion).
    "barahir": ["s",
      "Beren's father, who saved an Elven-king's life in battle at the Pen of Serech and received a ring in thanks — the same ring Aragorn wears three thousand years later.",
      "When Dorthonion burned, Barahir's outlaw band shrank month by month until only twelve remained — betrayed at last from within, for the traitor Gorlim, tortured with a vision of his dead wife, sold them to Sauron's hunters. The orcs slew Barahir's men at Tarn Aeluin and cut off his hand for the ring; Beren pursued the killers to Rivil's Well above the Fen of Serech, recovered it, and lived to make it the heirloom of kings."],
    // ── Batch 16 (this sweep): character book-attribution corrections verified against corpus ──
    // hurin: appears in LotR appendices (genealogies) as well as Silmarillion — tag s → s,l.
    "hurin": ["s,l",
      "The mightiest warrior of mortal Men, called the Steadfast. He was captured at the great battle and made to sit on a mountain chair for twenty-eight years, watching Morgoth's curse work itself out on his family. His endurance is the spine of the darkest tale Tolkien wrote.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."
    ],

    // turin: appears in LotR appendices (genealogies and historical notes) as well as Silmarillion — tag s → s,l.
    "turin": ["s,l",
      "Húrin's son — cursed by Morgoth, raised in Doriath, haunted at every turn. He is the strongest Man alive and everything he loves burns: his legend ends with the black sword Gurthang and the dragon Glaurung. The Children of Húrin is his book.",
      "The dragon's dying words revealed to Nienor that her husband was her brother; she leapt from the cliff at Cabed-en-Aras, and Túrin, learning everything at last, killed the messenger Brandir and fell on his own sword. The blade itself spoke, was laid beside him, and Morwen came at last to her son's grave and died there; the Stone of the Hapless stands over mother and both children. The later prophecy says he shall return at the world's last battle to drive Morgoth from the dark for ever."
    ],

    // tuor: appears in LotR appendices (genealogies) as well as Silmarillion — tag s → s,l.
    "tuor": ["s,l",
      "The mortal who came to the hidden city of Gondolin as a messenger of Ulmo, married the king's daughter Idril, and led the survivors out when it burned. Grandfather of Elrond — the reason there is a Half-elven line at all.",
      "He rose from a thrall of the Easterlings to the lordship of Gondolin, fought through the city's fall, and led the survivors out by Idril's secret way; their son was Eärendil the mariner. In old age he built the ship Eärrámë, Sea-Wing, and sailed into the West with Idril — and the tales say that alone of mortal Men he was counted among the elder kindred, and still lives in Valinor."
    ],

    // ── Batch 17 (this sweep): character book-attribution corrections verified against corpus (.tmp-books/*.txt) ──
    // First Age characters under-claimed: appear in LotR appendices per corpus sweep → s → s,l
    "celegorm": ["s,l",
      "The third son of Fëanor, master of hounds and friend of the great wolfhound Huan. Brave, beautiful, and selfish enough to try to force Lúthien to marry him.",
      "He and Curufin seized power in Nargothrond while Finrod was away, and Celegorm sent Huan to bring Lúthien to him — meaning to wed her against her will and claim Doriath's throne. Huan chose her instead. Celegorm fell in the second kinslaying at Menegroth, cut down by Dior himself alongside Curufin and Caranthir — the oath devouring its own."
    ],
    "caranthir": ["s,l",
      "The harshest of the sons of Fëanor, quick to insult and slow to forgive. He fought on against Morgoth regardless — a difficult ally rather than an enemy.",
      "He ruled Thargelion east of the mountains, trading uneasily with the Dwarves and giving the first Men of his lands a grudging shelter. He fell with his brothers Celegorm and Curufin at the second kinslaying, storming Doriath for the Silmaril that Dior held."
    ],
    "fingon": ["s,l",
      "Fingolfin's son, called the Valiant — famous for climbing Thangorodrim to rescue his friend Maedhros from torture. He became High King and met his end fighting Gothmog at the great battle of Unnumbered Tears.",
      "The rescue on Thorondor's eagle ended the feud of the houses and knit the Noldor together. As king, Fingon held the north through the Bragollach and assembled the great union of the Nirnaeth Arnoediad. When it broke in betrayal, the Balrogs closed on him: one ensnared him with its whip of fire, and Gothmog's black axe clove his helm. Turgon gathered the remnant and fled south; the fall of the king broke the northern kingdoms for ever."
    ],
    "beleg": ["s,l",
      "The greatest archer of his age and Túrin's dearest friend — called Strongbow. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. Beleg was buried where he fell, beside the black sword Anglachel; Túrin never wholly recovered, and neither did the blade, which lamented ever after."
    ],
    "mablung": ["s,l",
      "Thingol's chief huntsman, called of the Heavy Hand. He fought beside Beren against the wolf Carcharoth and lived to carry the whole tragic tale back to Húrin.",
      "He led the Hunt of the Wolf that took the Silmaril from Carcharoth's belly, and stood as Doriath's chief captain after Thingol's death. He fell defending the treasury of Menegroth when the Dwarves of Nogrod sacked the Thousand Caves — dying at the doors he was set to guard."
    ],
    "eol": ["s,l",
      "The Dark Elf — not evil by blood, just a moody smith who hated the Noldor. He forged the black sword Anglachel, married Aredhel unwillingly, and cursed his own son Maeglin.",
      "He forbade his wife and son the sun and the Noldor all their lives. When they fled to Gondolin he pursued and killed Aredhel with a poisoned dart — and chose death for them both before Turgon's judgement: he was cast from the walls at Caragdûr, crying that his son should die the same death. Maeglin did, by the same gate."
    ],
    "voronwe": ["s,l",
      "The mariner of Gondolin who guided Tuor to the hidden city, braving the winter seas at Ulmo's command. Of all Tuor's companions, he alone survived the journey.",
      "He was of the Noldor, and his name means 'steadfast'. When Tuor was sent by Ulmo to Gondolin, Voronwë was the only one of seven mariners to survive the voyage and the coast of Dor-lómin. He guided Tuor through the Gate of the Noldor and into the hidden city, and there remained until the Fall, when he escaped with Idril's folk through the secret way."
    ],
    "huor": ["h,l,s",
      "Húrin's younger brother, lord of Dor-lómin after him, father of Tuor. He fell beside Húrin at the Nirnaeth Arnoediad, pierced by a venomous arrow.",
      "Before the end he spoke prophecy to Turgon: 'Out of your house shall come the hope of Elves and Men.' His son Tuor fulfilled it, and from Tuor's line came Elrond and Elros. The Appendices name him in the genealogies of the House of Hador."
    ],

    // Batch 15 (this sweep): character book-tag corrections — oropher and amdir
    // do not appear in the published books (Hobbit, LotR, Silmarillion) at all.
    // Their entries derive from Unfinished Tales; tags cleared from 's' to ''.
    "oropher": ["",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home. (This account is from Unfinished Tales; Oropher does not appear in The Hobbit, The Lord of the Rings, or The Silmarillion.)"
    ],
    "amdir": ["",
      "The king of Lórien before its golden age, who met his end with two-thirds of his army on the plain of Dagorlad fighting Sauron.",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground. (This account is from Unfinished Tales; Amdir does not appear in The Hobbit, The Lord of the Rings, or The Silmarillion.)"
    ],

    // ── Batch 18 (this sweep): character book-attribution corrections verified against corpus ──
    // sauron: appears as Necromancer in The Hobbit (64 hits) — tag l,s → h,l,s
    "sauron": ["h,l,s",
      "The Dark Lord of The Lord of the Rings — the flaming Eye on the tower. He began as a servant of Morgoth, and by the Third Age he is the worst thing in the world: ring-maker, deceiver, and the reason Frodo has to walk to Mordor.",
      "He was Mairon, a spirit of Aulë's people, corrupted in the beginning; after Morgoth's fall he sued for pardon from Eönwë and was refused — and chose to hide. He fell at the end of the Second Age when Isildur cut the Ring from his hand, and rose again because the Ring endured. When it melted in Mount Doom at last, Sauron's power was unmade for ever: a huge shadow shaped like a king, stretched in despair, and was blown away — a spirit of malice too weak ever to take form again."
    ],
    // barrow-wight: appears in The Hobbit (7 hits) — tag l → h,l
    "barrow-wight": ["h,l",
      "A cold spirit in the Barrow-downs that traps the hobbits in an ancient grave and starts chanting. Tom Bombadil breaks the spell — the first real hint that this world is very old.",
      "The wights were sent by the Witch-king of Angmar to haunt the downs of old Arnor — evil spirits animating the dead in the barrows. Tom broke this one's spell with a song, dispersed it, and scattered the barrow's treasure on the grass so the spell could not be remade."
    ],
    // goldberry: appears in The Hobbit (32 hits) — tag l → h,l
    "goldberry": ["h,l",
      "Tom Bombadil's wife, the River-daughter. She appears like spring itself in the middle of the Old Forest, and the hobbits never quite work out what she is either.",
      "When asked who Tom is, she answers only that he is the Master of wood, water and hill — older than the Old Forest, and no fear in him. She and Tom remain beyond the War of the Ring entirely, untouched."
    ],
    "idril": ["s,l",
      "Turgon's daughter, also called Celebrindal the Silver-foot. She loved the mortal Tuor, saw Gondolin's doom coming before anyone else, and quietly had a secret escape tunnel built — the only reason anyone got out alive.",
      "She was the only soul in Gondolin who trusted no safety, and her secret way through the mountains saved a remnant of the city's people. With Tuor she escaped to the Havens of Sirion, and after long years they sailed into the West together — and the tales say Tuor alone of mortal Men was counted among the elder race, living still with Idril Celebrindal in the Blessed Realm."
    ],
    "finarfin": ["s,l",
      "The gentlest of the three sons of Finwë. He stayed behind in Valinor when his brothers rebelled, and his children — including Galadriel — went on without him. He alone kept his crown in Tirion while his brothers Fëanor and Fingolfin led the Noldor into exile.",
      "When the Doom of Mandos fell upon the exiles, Fingolfin's and Fëanor's hosts pressed on, but Finarfin turned back and was forgiven; he ruled the remnant of the Noldor in Tirion through all the long years of exile. His was a quiet crown — the only one of Finwë's sons to keep one — and the House that returned to Middle-earth was largely the House of his children."
    ],
  },
  places: [
    // From world.ts — esgaroth is named in the LotR appendices too.
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l", "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
    // From world.ts — Númenor is named in the LotR appendices too.
    ["numenor", "Númenor", "island", "h,s,l", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],

    // ── Batch 11 (this sweep): place book tags re-checked against the corpus ──
    // Each row below is copied in full from the pack that owns it; only the books
    // tag changes. The Silmarillion's "Of the Rings of Power" and the LotR
    // appendices both name these places, so an "s"-only tag under-claimed the
    // appendices, and an "l"-only tag under-claimed the Silmarillion.

    // s04 — Caradhras: named 50x in LotR (text and appendices), 0x in the
    // Silmarillion — the "l,s" tag over-claimed the Silmarillion. l.
    ["caradhras", "Caradhras (Redhorn)", "mountain", "l", "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves."],
    // s04 — Dimrill Dale: named 20x in LotR (text and appendices), 0x in the
    // Silmarillion — the "l,s" tag over-claimed the Silmarillion. l.
    ["dimrill-dale", "Dimrill Dale (Azanulbizar)", "valley", "l", "The valley east of Moria, called Azanulbizar by Dwarves, where the Battle of Azanulbizar was fought and Durin's Stone stands."],

    // s01 — Eregion: named in the Silmarillion ("Eregion was laid waste, and
    // Celebrimbor slain") and in the appendices ("Later some of the Noldor went
    // to Eregion") — s,l.
    ["eregion", "Eregion (Hollin)", "realm", "s,l", "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."],
    // s01 — Eldamar: named in the Silmarillion and in the appendices ("the
    // tongue of Eldamar beyond the Sea") — s,l.
    ["eldamar", "Eldamar", "region", "s,l", "Elvenhome, the green coastal land of Aman where the Vanyar, Noldor, and Teleri dwelt before the Noldor's rebellion."],
    // s01 — Calacirya: named in the appendices ("mist covers the jewels of
    // Calacirya for ever") as well as the Silmarillion — s,l.
    ["calacirya", "Calacirya", "pass", "s,l", "The Pass of Light, the only cleft in the Pelóri, through which the light of the Two Trees reached the shore of Eldamar."],
    // s01 — Taniquetil: named in the appendices (index entry) as well as the
    // Silmarillion — s,l.
    ["taniquetil", "Taniquetil (Oiolossë)", "mountain", "s,l", "The highest mountain in Arda, the White Peak, throne of Manwë and Varda. From its summit the Powers look over all Arda."],
    // s01 — Ossiriand: named in the appendices ("I wandered in Summer in the
    // elm-woods of Ossiriand") as well as the Silmarillion — s,l.
    ["ossiriand", "Ossiriand (Land of Seven Rivers)", "region", "s,l", "The green land of the Seven Rivers (Gelion and its tributaries), home of the Green-elves."],
    // s01 — Neldoreth: named in the appendices as well as the Silmarillion — s,l.
    ["neldoreth", "Neldoreth (Forest of Neldoreth)", "forest", "s,l", "The northern forest of Doriath, bounded by the Esgalduin and the Aros, home of the Nivrim."],
    // s01 — Tumladen: named in the appendices ("the road to the vales of
    // Tumladen") as well as the Silmarillion — s,l.
    ["tumladen", "Tumladen (Valley of Tumladen)", "valley", "s,l", "The level plain within the Echoriath where Gondolin stood, encircled by the Encircling Mountains."],
    // s01 — Arvernien: named in the appendices ("that tarried in Arvernien")
    // as well as the Silmarillion — s,l.
    ["arvernien", "Arvernien", "region", "s,l", "The southern coastal land of Beleriand near the Mouths of Sirion, where Elwing and the survivors of Doriath and Gondolin dwelt."],
    // s01 — Ered Gorgoroth: the appendices index it as "Mountains of Terror
    // (= Ered Gorgoroth)" — s,l.
    ["ered-gorgoroth", "Ered Gorgoroth (Mountains of Terror)", "mountains", "s,l", "The precipitous range south of Dorthonion haunted by Ungoliant's spawn and the spiders of Nan Dungortheb."],

    // s02 — Andúnië: named in the appendices as well as the Silmarillion — s,l.
    ["andunie", "Andúnië", "city", "s,l", "The great western port of Númenor and seat of the Lords of Andúnië, ancestors of Elendil. From its quays the Faithful watched the fleets of Ar-Pharazôn sail west."],
    // s02 — Meneltarma: named in the appendices ("There was a tall mountain in
    // the midst of the land, the Meneltarma") as well as the Silmarillion — s,l.
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "s,l", "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],

    // s03 — Lindon: the Silmarillion's "Of the Rings of Power" names Lindon
    // ("Elendil was cast up by the waves in the land of Lindon"), and the
    // appendices name it — s,l.
    ["lindon", "Lindon", "realm", "s,l", "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    // s03 — Annúminas: the Silmarillion names it ("his chief city was at
    // Annuminas beside the water of Lake Nenuial"), and so do the appendices
    // ("the sceptre of Annuminas") — s,l.
    ["annuminas", "Annúminas", "city", "s,l", "The first capital of Arnor on the shores of Lake Nenuial. Abandoned in TA 861 when the kingdom split, its ruins stood by the lake for millennia."],
    // s03 — Cardolan: named in the Silmarillion ("in Cardolan") and the
    // appendices ("with the help of Cardolan and Lindon") — s,l.
    ["cardolan", "Cardolan", "realm", "s,l", "The middle realm of Arnor, between the Baranduin and the Gwathló. Its people dwelt in the downs and were destroyed by the Witch-king in TA 1409."],
    // s03 — Rhudaur: named in the Silmarillion ("in the hills of Rhudaur") and
    // the appendices — s,l.
    ["rhudaur", "Rhudaur", "realm", "s,l", "The eastern realm of Arnor, hill-country between the Weather Hills and the Misty Mountains, fell to Angmar early."],
    // s03 — Fornost: the Silmarillion names it ("At Fornost upon the North
    // Downs also the Numenoreans dwelt"), and so do the appendices — s,l.
    ["fornost", "Fornost Erain (Norbury)", "city", "s,l", "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."],

    // s05 — Belfalas: the Silmarillion names it ("flows out of Rhovanion into
    // the western sea in the Bay of Belfalas"), so the tag was under-claiming
    // the Silmarillion — l,s.
    ["belfalas", "Belfalas", "bay", "l,s", "The great bay of Gondor into which the Anduin flows, bordered by Dol Amroth and the coasts of Anfalas and Dor-en-Ernil."],
    // s05 — Pelargir: the Silmarillion names it ("their haven was Pelargir
    // above the mouths of Anduin the Great") — l,s.
    ["pelargir", "Pelargir", "city", "l,s", "The great southern port of Gondor on the Anduin, ancient haven of the Faithful, where Aragorn captured the Corsair fleet."],

    // ── Batch 12 (this sweep): place book-tag corrections verified against corpus ──
    // narog: current tag "l" but 30 Silmarillion hits, 0 LOTR hits. Narog is the
    // river of Nargothrond in Beleriand (First Age), only in the Silmarillion.
    // Also fixes the factually wrong description (it is NOT a Misty Mountains river).
    ["narog", "Narog", "river", "s",
      "The river of Nargothrond in Beleriand, flowing from the Ivrin springs through the caves of the Noldor. Finrod Felagund built Nargothrond in its gorge. Glaurung sacked it and defiled its waters; the river ran red with the blood of the Elves. In the Narn i Chîn Húrin it is the river Túrin crossed at the Ford of Brithiach."
    ],

    // nulukkizdin: session-11 had "s" but merged tag became "h,l". Nulukkizdîn is
    // the Dwarvish name for Belegost (Gabilgathol), a First Age Dwarf-city of the
    // Blue Mountains, only in the Silmarillion. Not in The Hobbit or LotR.
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "s",
      "Belegost, in the Dwarves' own tongue Gabilgathol, Mickleburg, was the northern of the two Dwarf-cities of the Blue Mountains, delved beneath the shoulders of Mount Dolmed; Azaghâl was its lord, and his people made a great road that passed under the mountain and followed the River Ascar, crossing Gelion at Sarn Athrad, the Ford of Stones, where battle after befell. They trafficked into Beleriand, and with Melian's teaching devised for Thingol the halls of Menegroth, the Thousand Caves. In the war against Morgoth the Dwarves made a circle about Glaurung when he assailed them, and Azaghâl, Lord of Belegost, was struck down and crawled over; with his last stroke he drove a knife into the dragon's belly, and so wounded him that he fled the field. But the Dwarves of Nogrod, who had been set to finish the work of the Nauglamír, rose against Thingol in the sack of Menegroth, and Mablung of the Heavy Hand fell before the doors of the treasury. The halls stand empty; the rebel Dwarves' last stand and their sack of Menegroth are part of the elder days' tale."
    ],

    // ── Batch 13 (this sweep): place book-tag corrections verified against corpus ──
    // iron-hills: current tag "h,s" but 0 Silmarillion hits, 11 LotR appendices hits.
    // Iron Hills is Grór's Dwarf-realm in the east, only in The Hobbit and LotR appendices.
    ["iron-hills", "The Iron Hills", "region", "h,l",
      "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."
    ],

    // mount-gundabad: current tag "h,s" but 0 Silmarillion hits, 2 LotR appendices hits.
    // Mount Gundabad is the northern orc-capital, only in The Hobbit and LotR appendices.
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."
    ],

    // ── Batch 14 (this sweep): place book-tag corrections verified against corpus ──
    // aldburg: current tag "l" but 0 hits in LotR corpus. Aldburg was the early
    // capital of Rohan (Eorl's first dwelling) but is not named in The Hobbit,
    // LotR narrative, or Silmarillion — only in later writings. Tag cleared.
    ["aldburg", "Aldburg", "town", "",
      "The first capital of Rohan, in the Folde, where Eorl the Young dwelt before Edoras was built. Later a chief town of the Eastfold."
    ],

    // deephallow: current tag "l" but 0 hits in LotR corpus. Deephallow is a
    // village in the Southfarthing not named in the books. Tag cleared.
    ["deephallow", "Deephallow", "village", "",
      "A village in the Southfarthing of the Shire, in the low lands near the Brandywine."
    ],

    // mount-gram: current tag "s" but 0 hits in Silmarillion corpus. Mount Gram
    // is from The Hobbit (Golfimbul's defeat by Bandobras Took at the Battle of
    // Greenfields). Not in LotR or Silmarillion. Tag corrected to h.
    ["mount-gram", "Mount Gram", "mountain", "h",
      "A mountain in the Ettenmoors where Golfimbul of the Orcs was defeated by Bandobras Took in TA 2747."
    ],

    // ── Batch 15 (this sweep): place book-tag corrections verified against corpus ──
    // isengard: current tag "h,l" but 5 Silmarillion hits (Angrenost named in
    // "Of the Rings of Power and the Third Age"). Tag corrected to h,l,s.
    ["isengard", "Isengard", "fortress", "h,l,s",
      "The ring of walls at the south end of the Misty Mountains, where the wizard Saruman sits in the tower of Orthanc, breeding orcs and tearing down forests — until the Ents pull it all apart."
    ],

    // dol-guldur: current tag "h,l" but 5 Silmarillion hits (named in "Of the
    // Rings of Power and the Third Age"). Tag corrected to h,l,s.
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."
    ],

    // mirkwood: current tag "h,l" but 5 Silmarillion hits (named as the new
    // name of Greenwood the Great in "Of the Rings of Power and the Third Age").
    // Tag corrected to h,l,s.
    ["mirkwood", "Mirkwood", "forest", "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."
    ],

    // ── Batch 18 (this sweep): place book-tag corrections verified against corpus ──
    // grey-mountains: current tag "s,l" but 0 Silmarillion hits, 4 LotR appendices hits.
    // Ered Mithrin is only in The Hobbit and LotR appendices, not the Silmarillion.
    ["grey-mountains", "The Grey Mountains", "mountains", "l",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."
    ],

    // ── Batch 19 (this sweep): First Age place under-claims — all appear in
    // LotR appendices as well as the Silmarillion, so "s" → "s,l".
    // Verified against corpus (.tmp-books/*.txt) by grep sweep.
    ["valinor", "Valinor", "the Blessed Realm", "s,l",
      "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."
    ],
    ["tirion", "Tirion", "city", "s,l",
      "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."
    ],
    ["angband", "Angband", "fortress", "s,l",
      "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."
    ],
    ["thangorodrim", "Thangorodrim", "mountains", "s,l",
      "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."
    ],
    ["beleriand", "Beleriand", "region", "s,l",
      "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."
    ],
    ["doriath", "Doriath", "realm", "s,l",
      "The hidden forest-kingdom of Thingol and Melian, walled by her enchantment so no enemy could enter uninvited. Within it, Menegroth, the Thousand Caves. Dwarves from Nogrod brought about its ruin."
    ],
    ["nargothrond", "Nargothrond", "city", "s,l",
      "Finrod's hidden realm in the banks of the river Narog — a whole city in caverns. Túrin talked it into building a bridge, which is exactly what let the dragon Glaurung find it."
    ],
    ["gondolin", "Gondolin", "city", "s,l",
      "The hidden city of the White Flower — Turgon's secret mountain-ring kingdom, the last great Elven stronghold of the First Age. Its location died with those who fled its burning; Ecthelion and Glorfindel fell at its gates."
    ],
    ["dorthonion", "Dorthonion", "region", "s,l",
      "The pine-forest highland that burned in the Battle of Sudden Flame. Its ruined fastness, Tarn Aeluin, is where Barahir's outlaws made their last stand."
    ],
    ["nogrod", "Nogrod", "city", "s,l",
      "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."
    ],
    ["belegost", "Belegost", "city", "s,l",
      "The other Dwarf-city of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."
    ],

    // ── Batch 20 (this sweep): Third Age place under-claims — appear in the
    // Silmarillion ("Of the Rings of Power and the Third Age") as well as LotR.
    // Verified against corpus.
    ["minas-tirith", "Minas Tirith", "city", "l,s",
      "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."
    ],
    ["osgiliath", "Osgiliath", "city", "l,s",
      "Gondor's old capital between its two tower-cities, ruined and retaken again and again as the border slides west. Its bridges are gone; its stone remembers."
    ],
    ["mordor", "Mordor", "realm", "l,s",
      "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."
    ],
    ["argonath", "The Argonath", "landmark", "l,s",
      "The Pillars of the Kings — two colossal statues of Isildur and Anárion facing north down the river, swords raised. The frontier of old Gondor; nobody passes them unmoved."
    ],
    ["rauros", "Rauros", "landmark", "l,s",
      "The great falls of the Anduin, whose roar covers a funeral: Boromir in an elven boat, down the river to the sea."
    ],
    ["rohan", "Rohan", "realm", "l,s",
      "The kingdom of the Horse-lords — the Riddermark, grass to the horizon, given to Eorl by Gondor a thousand years before. Its cavalry wins the war's biggest battles; its capital is Edoras."
    ],
    ["black-gate", "The Black Gate (Morannon)", "landmark", "l,s",
      "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."
    ],
    ["harad", "Harad", "region", "l,s",
      "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."
    ],

    // ── Batch 21 (this sweep): place over-claims — tagged "l,s" but 0
    // Silmarillion hits. Verified against corpus.
    ["rhun", "Rhûn", "region", "l",
      "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."
    ],
    ["forodwaith", "Forodwaith", "region", "l",
      "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."
    ],
  ],
  placeRegions: {
    "Rohan & Gondor": ["aldburg"],
    "The Shire & Eriador": ["deephallow", "mount-gram", "lond-daer"]
  },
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
  canonDuels: {},
  loreChecks: [],
};
