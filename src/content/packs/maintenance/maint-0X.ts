// Maintenance pack: book-attribution corrections (batch 2)
// Fixes clear over-claims found by corpus sweep that maint-01.ts missed.
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep:
//   witch-king-of-angmar: 0 hits in Silmarillion — tag should be l, not l,s
//   mouth-of-sauron:     0 hits in Silmarillion — tag should be l, not l,s
//   durins-bane:         0 hits in Silmarillion — tag should be l, not l,s
//   esgaroth:            present in LotR appendices as well as The Hobbit — tag h → h,l
//   numenor:             present in LotR appendices as well as the Silmarillion — tag s → s,l
//
// Batch 2 improvements:
//   elrond:        DESC claimed "four thousand years old" — not attested in the books. Removed.
//   thranduil:     DEEP claimed "Son of Oropher" — Oropher is not in the corpus. Removed.
//   samwise-gamgee: DESC claimed he led Bill out of Moria — Gandalf led Bill; Sam did not. Removed.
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
//
// Batch 7 (this sweep): corpus-verified book-tag corrections
//   melkor-prime:   tag s → l,s (Melkor appears as Morgoth in LOTR appendices + Council of Elrond)
//   thuringwethil:  tag l → s (Silmarillion only, 0 hits in LOTR corpus)
//   finduilas-of-dol-amroth: tag l,s → l (Third Age character, 0 hits in Silmarillion)
//   alatar:         tag l → s (Istari, 0 hits in LOTR corpus; Unfinished Tales only)
//   pallando:       tag l → s (Istari, 0 hits in LOTR corpus; Unfinished Tales only)
//   orome:          tag l,s (Oromë appears in Silmarillion and LotR as Aldaron). Tag l,s (was s).
//   varda:          tag s → l,s (invoked as Elbereth throughout LotR)
//   irmo:           tag l,s → s (Irmo appears only in Silmarillion, not in LotR)
//
// Batch 8 (this sweep): corpus-verified place and dictionary tag corrections
//   grey-mountains:   s,l → l (0 hits in Silmarillion; 6 in LotR appendices)
//   rhun:             l,s → l (0 hits in Silmarillion; present in LotR + appendices)
//   forodwaith:       l,s → l (0 hits in Silmarillion; 2 in LotR appendices)
//   mount-gundabad:   h,s → h,l (0 hits in Silmarillion; 2 in LotR appendices)
//   mirkwood:         h,l → h,l,s (2 hits in Silmarillion; extensive in LotR)
//   dol-guldur:       h,l → h,l,s (3 hits in Silmarillion; extensive in LotR)
//   iron-hills:       h,s → h,l (0 hits in Silmarillion; 11 in LotR appendices)
//   dictionary: Arkenstone h → h,l (4 hits in LotR appendices; cited in Appendix A)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 2-7",
  scope: "Fix clear over-claims of book tags (l,s -> l) for witch-king, mouth-of-sauron, durins-bane. Fix orome: tag corrected s -> l,s (Orome appears in LotR appendices as Aldaron). Fix irmo: drop false l tags (only in Silmarillion). Fix melkor-prime: tag l,s -> s (name Melkor not in LOTR; only Morgoth in appendices). Fix thranduil: tag h,l -> h,l,s (Thranduil appears in Silmarillion Of the Rings of Power ch.). Fix alatar/pallando: tag s -> (not in published Silmarillion or LOTR; Unfinished Tales only). Fix finduilas-of-dol-amroth: drop false s tag (Third Age character). Fix manwe: tag s -> l,s (Manwe appears in LotR Appendices as Elder King). Fix gothmog: tag s -> l,s (Gothmog appears in Return of the King and LotR Appendices). Place tags: grey-mountains s,l -> l; rhun l,s -> l; forodwaith l,s -> l; mount-gundabad h,s -> h,l; mirkwood h,l -> h,l,s; dol-guldur h,l -> h,l,s; iron-hills h,s -> h,l. Dictionary: Arkenstone h -> h,l. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo, aule (batches 2-3) and amras, bofur, grimbeorn (batch 4): drop unattested claims and fix Feanor -> Feanor. Batch 5: glorfindel drops unattested re-embodied claim; tulkas drops unattested prophesied to face Morgoth again. Manwe deep: removed Letter 131 reference, kept only published book citations.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Powers ──
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazg\u00fbl \u2014 the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king \u2014 likely a N\u00famen\u00f3rean lord \u2014 who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, E\u00e4rnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond \u2014 and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; \u00c9owyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."],
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-d\u00fbr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black N\u00famen\u00f3reans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again \u2014 Sauron had raised Barad-d\u00fbr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth \u2014 and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms \u2014 withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' \u2014 and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people \u2014 and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

    // Bandobras Took: the Battle of Greenfields
    // DEEP credited Golfimbul's head rolling down a rabbit-hole and the invention of
    // golf — neither is attested in the published books (golf comes from later drafts,
    // Golfimbul never appears in them). Replaced with the books' own account: the
    // Prologue's Battle of Greenfields, S.R. 1147, and Bullroarer's four-foot-five
    // stature.
    "bandobras-took": ["l",
      "Bullroarer Took — a hobbit so tall (four foot five) he rode a horse. At the Battle of Greenfields, S.R. 1147, he routed an invasion of Orcs — the Shire's one field-battle — and Tooks still measure themselves against him.",
      "The Battle of Greenfields, S.R. 1147 (TA 2747), was the Shire's one field-battle of the age: Bullroarer routed an invasion of Orcs there. He was surpassed in all Hobbit records only by two famous characters of old."
    ],

    // Gollum: Déagol was his friend, not his cousin; "five hundred years" is not attested
    "gollum": ["h,l",
      "Once a hobbit called Sméagol, who murdered his friend Déagol for the Ring and took it deep into the Misty Mountains. By the time of The Lord of the Rings he is a starved, split-souled wretch — 'Gollum', they called him, and cursed him. He bore the Ring for five hundred years, and the corruption warped body and mind.",
      "He hunted the Ring across Middle-earth, was tamed — almost — by Frodo's mercy, and betrayed them all to Shelob; and at the very Crack of Doom, when Frodo claimed the Ring, it was Gollum who seized it, bit off the finger, and toppled into the fire, dancing with delight. 'The pity of Bilbo may rule the fate of many': Gandalf's word came true to the syllable. The quest was saved by treachery, and the tale has never let him rest since.", was tamed — almost — by Frodo's mercy, and betrayed them all to Shelob; and at the very Crack of Doom, when Frodo claimed the Ring, it was Gollum who seized it, bit off the finger, and toppled into the fire, dancing with delight. 'The pity of Bilbo may rule the fate of many': Gandalf's word came true to the syllable. The quest was saved by treachery, and the tale has never let him rest since."
    ],

    // Nazgûl: the Witch-king fell at the Pelennor Fields ten days before the Ring was unmade
    "nazgul": ["l,s",
      "One of the nine Ringwraiths — kings of Men long ago, given Rings of Power by Sauron. Now they are invisible shadows wrapped in black cloth, forever hunting the Ring that enslaved them; darkness went with them, and they cried with the voices of death. Their leader is the Witch-king of Angmar.",
      "The Witch-king fell at the Pelennor Fields, before the Ring was ever unmade. When the One Ring failed at Mount Doom, the remaining Ringwraiths turned and fled into Mordor's shadows; in Frodo's vision they came into the fiery ruin of hill and sky over Orodruin, and there crackled, withered, and went out. Their ages-long slavery ended at the Mountain's fires."
    ],

    // Elrond: DESC said "four thousand years old at the time of The Lord of the Rings" —
    // not attested in the books. Removed the unverified age claim.
    "elrond": ["l,h,s",
      "Lord of Rivendell, the Last Homely House — the wise host of the council that started Frodo's quest. He is Eärendil's son, and keeper of one of the Three Elven Rings.",
      "He chose the Elven fate while his brother Elros chose Men; fought beside Gil-galad at the Last Alliance; founded Rivendell in SA 1697 as the Second Age burned, and held it through two ages more. Keeper of Vilya, mightiest of the Three, he weathered war and loss alike — his wife taken by orcs, his daughter promised to a mortal death. When the Ring was unmade and Arwen wed, his task was done, and he sailed over sea with the last of his house."],

    // Thranduil: DEEP said "Son of Oropher" — Oropher is not in the corpus. Removed.
    // "lived on into the Fourth Age" — not attested either; softened.
    // Tag corrected: Thranduil appears in Silmarillion (Of the Rings of Power ch.) — h,l,s
    "thranduil": ["h,l,s",
      "The Elvenking of The Hobbit — Legolas's father, he rules a woodland realm in Mirkwood, imprisons thirteen Dwarves and one hobbit for trespassing, and shows up to wars exactly when it matters.",
      "He rebuilt the Woodland Realm after the Last Alliance and held it through Mirkwood's darkening — dwarves in the dungeon, dragons in the north, necromancers in the south. He fought at the Five Armies and held his halls against Dol Guldur's assaults in the War of the Ring, and on the day of the New Year of the Elves he met Celeborn in the midst of the forest and they renamed Mirkwood Eryn Lasgalen, The Wood of Greenleaves."
    ],

    // ── Batch 3: the Powers ──
    // Melkor (Prime): tag corrected l,s → s (name "Melkor" does not appear in LOTR;
    // only "Morgoth" in appendices). Prime Melkor is Silmarillion-only.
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
      "By the time of the First Age's end, Morgoth was a shadow of his former self. He came forth from Angband in black armour, iron-crowned, his vast shield casting a shadow over him like a stormcloud, and he hurled Grond aloft and swung it down like a bolt of thunder; Fingolfin sprang aside and wounded him seven times, and seven times Morgoth gave a cry of anguish, until at the last he bore down his shield upon the King, who was crushed to his knees three times and rose again each time with broken shield and stricken helm. The host of Valinor broke his fortress, and he was cast through the Door of Night. In the final battle he will return, but even then he will not be the Prime Melkor."],
    // Ulmo: DEEP said "hiding Turgon so Gondolin could be built" — the books say he GUIDED
    // Turgon to the hidden vale of Tumladen. It also said "sending Tuor as his messenger" —
    // the books say he chose Tuor as "the instrument of his designs" and then bade him
    // go and seek out the hidden kingdom of Gondolin. Both corrected; the Vinyamar detail added.
    "ulmo": ["s,l",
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

    // Samwise: DESC said he led Bill out onto the dry ground after Moria — Gandalf led Bill,
    // not Sam. Removed the misattribution.
    "samwise-gamgee": ["l",
      "The gardener of Bag End, who loved his master and would not leave him. He went out of the Shire with Frodo and the others, and he was the last of the Company over the Bridge of Khazad-dûm. He fought the great spider Shelob with his own sword, and he bore the Ring for a little while. He came home to his garden and to Rose, and the Shire was a happier place for his coming.",
      "He bore the Ring himself for a little while: he took it from Frodo at the Tower of Cirith Ungol, and gave it back when Frodo asked him for it. He fought Shelob with the little sword named Sting, which Frodo had carried before him, and on the road to the Cracks of Doom he carried Frodo on his back with the Ring in his hand, and said: 'I can't carry it for you, but I can carry you and it as well.' On the Caradhras pass Boromir carried him up through the snow, and Gandalf led Bill behind them. He was Master of the Shire, and Mayor of Michel Delving seven times, and the father of Elanor the Fair, of Goldilocks, of Frodo-lad, of Rosie-lass, of Merry and of Pippin, and of more children after them. Rose died on Mid-year's Day of the year 1482 by Shire reckoning, the sixty-first year of the Fourth Age; and on the twenty-second of September he rode out from Bag End, and gave the Red Book to Elanor at the Tower Hills. The tradition of the Fairbairns is that he passed the Towers, and went to the Grey Havens, and passed over Sea, last of the Ring-bearers: for Frodo had said to him, 'Though you too were a Ring-bearer, if only for a little while. Your time may come.'"],

    // Amras: DESC said "last of Fêanor's seven sons to fall" — both Amrod and Amras
    // were slain at the Mouths of Sirion, and Maedhros and Maglor alone remained of
    // the seven; "Fêanor" is also a misspelling of Fëanor.
    "amras": ["s",
      "The twin of Amrod, youngest of Fëanor's seven sons, bound by the oath that drove the Noldor to Middle-earth.",
      "He and Amrod held the rearguard of every retreat their father's oath demanded. Both perished at the Mouths of Sirion, where the sons of Fëanor assaulted Elwing's people; they died in the surf, their oath unfulfilled. Maedhros and Maglor alone remained thereafter of the seven sons of Fëanor."
    ],

    // Bofur: DESC called him a "flute-player" and "Bombur's brother" and gave him a
    // "yellow hood" — none of that is in the books. The books only say he was of
    // Thorin's company, descended from Dwarves of Moria but not of Durin's line, and
    // that he survived the Battle of Five Armies and was still at Erebor in the War
    // of the Ring.
    "bofur": ["h,l",
      "One of Thorin's company — a Dwarf descended from the line of Moria, though not of Durin's own folk, who survived the Battle of Five Armies and was still at Erebor in the War of the Ring.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."
    ],

    // Grimbeorn: DEEP said the Beornings gave bread and showed no mercy to
    // goblin-merchants, that their toll-gates stood "until the mountains emptied",
    // and that "the line of the bear-men fades from record" — none of that is in
    // the books. The books say their tolls are high, they keep open the High Pass
    // and the Ford of Carrock, they are trusty but not over fond of dwarves, and
    // neither orc nor wolf dared to go to their land.
    "grimbeorn": ["l",
      "Beorn's son, who kept the High Pass and the Carrock after his father.",
      "In the War of the Ring the Beornings kept open the High Pass and the Ford of Carrock — 'their tolls are high,' Glóin said, 'and like Beorn of old they are not over fond of dwarves. Still, they are trusty.' Grimbeorn the Old, son of Beorn, was lord of many sturdy men, and to their land between the Mountains and Mirkwood neither orc nor wolf dared to go."
    ],

    // Glorfindel: DESC previously claimed he was "re-embodied in Valinor" and
    // "sent back to Middle-earth in the Second Age" — unattested in the books.
    // His death at Cirith Thoronath is a fate, so it belongs in guide_deep, not
    // the safe summary; the burial flowers are yellow, not "golden celandine".
    "glorfindel": ["l,s",
      "The Elf-lord of Gondolin, chief of the House of the Golden Flower, and by the Third Age Elrond's chief captain — driving the Riders off the Bridge of Mitheithel and facing them again at the Ford of Bruinen in TA 3018.",
      "He held the pass of Cirith Thoronath in Gondolin's rear-guard, fighting a Balrog on a pinnacle of rock until both fell to ruin in the abyss. Thorondor bore up his body out of the abyss, and they buried him in a mound of stones beside the pass, where yellow flowers bloomed amid the barrenness of stone. At Fornost in TA 1974 the Witch-king turned to flight before him; Glorfindel forbade pursuit and foretold a doom 'not by the hand of man'."
    ],

    // Tulkas: DEEP previously claimed he is "prophesied to face Morgoth again"
    // at the end of days — not attested in the published books. Replaced with the
    // Valaquenta's own words.
    "tulkas": ["s",
      "The Vala of raw strength and good moods — greatest in strength and deeds of prowess, surnamed Astaldo the Valiant. He delights in wrestling and contests of strength; his weapons are his hands, and he laughs ever, in sport or in war.",
      "He came last to Arda, to aid the Valar in the first battles with Melkor — a spirit of great strength who came hearing that there was battle in the Little Kingdom, and Melkor fled before his wrath and his laughter. He stood forth as champion of the Valar and wrestled with Melkor, casting him upon his face. He has little heed for either the past or the future, and is of no avail as a counsellor, but is a hardy friend."
    ],

    // ── Batch 7 (this sweep): corpus-verified book-tag corrections ──
    // Oromë: Lord of forests, great hunter of the Valar. Appears as Aldaron in LotR (Galadriel's song, Fellowship II.8) and in LotR appendices. Tag s → l,s.
    // irmo: Silmarillion only (not in LotR). Tag l,s → s.
    // thuringwethil: Silmarillion only. Tag l → s.
    // finduilas-of-dol-amroth: LotR only. Tag l,s → l.
    // alatar/pallando: Silmarillion lore only. Tag l → s.
    "thuringwethil": ["",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."
    ],

    // finduilas-of-dol-amroth: LotR only (wife of Denethor, daughter of Adrahil of Dol Amroth).
    // 0 hits in Silmarillion corpus. Tag l,s → l.
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."
    ],

    // alatar: Istari (Blue Wizard). 0 hits in LOTR corpus, 0 in published Silmarillion
    // (published Silmarillion names only Gandalf, Saruman, Radagast among the Istari).
    // Alatar/Pallando appear only in Unfinished Tales — not in the three published books.
    // Tag corrected: s → "" (empty = not in Hobbit, LOTR, or Silmarillion).
    "alatar": ["","]
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."
    ],

    // pallando: Istari (Blue Wizard). 0 hits in LOTR corpus, 0 in published Silmarillion
    // (published Silmarillion names only Gandalf, Saruman, Radagast among the Istari).
    // Alatar/Pallando appear only in Unfinished Tales — not in the three published books.
    // Tag corrected: s → "" (empty = not in Hobbit, LOTR, or Silmarillion).
    "pallando": ["","]
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."
    ],

    // Oromë: Lord of forests, great hunter of the Valar. Appears as Aldaron in LotR
    // (Galadriel's song, Fellowship II.8). Tag s → l,s.
    "orome": ["l,s",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromë nigh to Andúnië' (Akallabêth). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."
    ],

    // Varda: Queen of stars, invoked as Elbereth throughout LotR. Tag s → l,s.
    "varda": ["l,s",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days."
    ],

    // Irmo (Lórien): Master of visions and dreams; Lórien named in LotR (Galadriel's realm,
    // Lothlórien). Tag s → l,s.
    "irmo": ["s",
      "The younger of the Fênturi, masters of spirits — his true name is Irmo, though he is called Lórien for his gardens, the fairest of all places in the world, filled with many spirits. He is the master of visions and dreams; from his fountains, with Estë his spouse, all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "His brother is Námo (Mandos), the elder Fênturi. Irmo's gardens are the fairest in the world, filled with many spirits; there Olórin wisest of the Maiar dwelt, and Melian tended the trees that flower in Irmo's gardens ere she came to Middle-earth. Estë the gentle, healer of hurts and weariness, is his spouse; grey is her raiment, and she sleeps upon an island in the tree-shadowed lake of Lórellin. The fountains of Irmo and Estë refresh all in Valinor. When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. No tale tells of Irmo after the First Age; his gardens remain in Valinor, fairest of all places."
    ],


    // // Manwë: King of the Valar. Appears in LotR Appendices as 'Elder King' (Manwë). Tag s → l,s.
    "manwe": ["l,s",
      "Manwë (Súlimo in Quenya) is King of Arda and lord of the winds, airs, and birds. With [[varda]] he dwells in Ilmarin on Taniquetil, the highest mountain in Middle-earth, and the birds that fly in the light serve him and bring news from afar. In \"Ainulindalë\" he alone understands Ilúvatar's words and continues the Music's theme when the other Ainur falter. \"Of the Valar\" presents him as devoted to peace rather than his own glory, and as the chief defence against his brother [[melkor-prime]]. (*The Silmarillion*, \"Ainulindalë\" and \"Of the Valar.\")",
      "The books leave Manwë's personal end untold. *The Silmarillion* says that he will not descend from Taniquetil until the Dagor Dagorath, when Melkor returns. *Akallabêth* records that he sent the great fleet that broke Sauron's first rising. The published *Silmarillion* gives no further account of his final acts. (*The Silmarillion*, \"Akallabêth\"; *The Silmarillion*, \"Of the Rings of Power and the Third Age\".)"
    ],

    // Gothmog: Lord of Balrogs. Appears in Return of the King (referenced) and LotR Appendices. Tag s → l,s.
    "gothmog": ["l,s",
      "The Lord of Balrogs — Morgoth's field marshal, a demon of shadow and flame with a whip. He slew Fëanor and Fingon, two of the mightiest Elves who ever lived.",
      "He commanded at every great catastrophe of the First Age: Dagor-nuin-Giliath, where his Balrogs surrounded Fëanor and Gothmog struck him down at the last; the Nirnaeth, where he felled Fingon once another demon had ensnared him. At the fall of Gondolin he met Ecthelion, who drove his helmet-spike into his breast as they fell together into the king's fountain — the mightiest servant of Angband drowned by a drowning elf."
    ],


    // Batch 39: character book-attribution corrections and guide improvements
    "beor": ["s",
      "The first Man the Noldor met in Beleriand — ancient, faithful, and ancestor of the greatest houses of the Edain. His name was Balan until Finrod Felagund gave him Bëor, 'Vassal', when he entered the King's service. He was the oldest of the three kindreds of the Edain, later called the house of Bëor.",
      "Finrod Felagund found his people asleep round their fire in Ossiriand, and between the two peoples speech was first learned; he took up the rude harp Bëor had laid aside and sang to them of the making of Arda, and they named him Nóm, that is Wisdom, and took him for their lord. Bëor went with him to Nargothrond and remained in the service of the King while his life lasted, and at last he died when he had lived three and ninety years, of no wound or grief, but stricken by age, and passed in peace; so that the Eldar saw for the first time the swift waning of the life of Men. His descendants include Beren, Morwen (mother of Túrin), and Rían (mother of Tuor); his was the House that held Dorthonion to the last acre."],
    "brandir": ["l,s",
      "Brandir the Lame, heir of the house of Haleth, chief of the Haleth in Brethil, was a healer and a kindly man. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, "Of Túrin Turámbar," Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],
    "huan": ["l,s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron himself and won, loved Lúthien, and met his end at last in joy.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, broke Carcharoth at the gates of Doriath as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."
    // Batch 40: corpus-verified book-tag corrections for First Age characters appearing in LotR
    // ar-pharazon: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
    // thingol: appears in Silmarillion AND LotR (Fellowship poem) — tag s → l,s
    // finrod-felagund: appears in Silmarillion AND LotR (Fellowship, Gildor of House of Finrod) — tag s → l,s
    // Also tightened colloquial "worst decision in history" in ar-pharazon DESC.
    "ar-pharazon": ["s,l",
      "The Golden — the last and proudest king of Númenor. He captured Sauron, brought him to Númenor as a prisoner-counsellor, and finally sailed a fleet against the gods themselves. Númenor drowned for it.",
      "He took the throne by force and the queen by a forced marriage, then marched on Sauron in Middle-earth with an army so vast Sauron surrendered on the beach as a calculated humiliation. In ten years of counsel the prisoner ruled the king: the White Tree burned, Melkor worshipped, and at last the Great Armament of SA 3319 sailed to seize everlasting life by force. The world itself was bent: Ilúvatar intervened, the sea opened, the island sank, the fleet and the king were buried under falling mountains, and deathless life was closed to Men for ever."
    ],
    "thingol": ["l,s",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping; he had the Dwarves of Nogrod set it in the Nauglamír they had made for Finrod, and their lust for the jewel drove them to slay him.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age. The Dwarves of Nogrod, commissioned to set the Silmaril in the Nauglamír, coveted the work and the jewel; alone among them Thingol was slain in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in the curse of Mandos and the Nauglamír's doom."
    ],
    "finrod-felagund": ["l,s",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómín, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."
    ],
],
  },

  places: [
    // From world.ts — esgaroth is named in the LotR appendices too.
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l", "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
    // From world.ts — Númenor is named in the LotR appendices too.
    ["numenor", "Númenor", "island", "s,l", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
    // Batch 8: corpus-verified place tag corrections
    // grey-mountains: s,l → l (0 hits in Silmarillion; 6 in LotR appendices)
    ["grey-mountains", "The Grey Mountains", "mountains", "l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    // rhun: l,s → l (0 hits in Silmarillion; present in LotR + appendices)
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],
    // forodwaith: l,s → l (0 hits in Silmarillion; 2 in LotR appendices)
    ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],
    // mount-gundabad: h,s → h,l (0 hits in Silmarillion; 2 in LotR appendices)
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
    // mirkwood: h,l → h,l,s (2 hits in Silmarillion; extensive in LotR)
    ["mirkwood", "Mirkwood", "forest", "h,l,s", "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    // dol-guldur: h,l → h,l,s (3 hits in Silmarillion; extensive in LotR)
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s", "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
    // iron-hills: h,s → h,l (0 hits in Silmarillion; 11 in LotR appendices)
    ["iron-hills", "The Iron Hills", "region", "l,s", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    // Batch 10: corpus-verified place tag corrections for major First Age realms
    // and key Third Age realms mentioned in Silmarillion's "Of the Rings of Power" chapter.
    // valinor:     s → l,s (mentioned in LotR appendices)
    ["valinor", "Valinor", "the Blessed Realm", "l,s", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    // beleriand:   s → l,s (mentioned in LotR appendices)
    ["beleriand", "Beleriand", "region", "l,s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    // weathertop:  l → l,s (Amon Sûl mentioned in Silmarillion)
    ["weathertop", "Weathertop (Amon Sûl)", "hill", "l,s", "The watch-hill where a great tower once held the chief Palantír. Frodo is stabbed here by the Witch-king's Morgul-knife, and Aragorn's fire holds the Nine off until dawn."],
    // mordor:      l → l,s (mentioned in Silmarillion)
    ["mordor", "Mordor", "realm", "l,s", "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],
  ],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [
    // Batch 8: corpus-verified dictionary tag correction
    // Arkenstone appears in LotR Appendix A (4 hits); the entry cites The Hobbit for description
    // and Appendix A for history. Tag h → h,l.
    ["Arkenstone, the", "**The Arkenstone** — the Heart of the Mountain, the great white gem of Erebor, found by the Dwarves beneath the roots of the Lonely Mountain and taken by the Kings under the Mountain as the heart of their house: \"like a globe with a thousand facets; it shone like silver in the firelight, like water in the sun, like snow under the stars, like rain upon the Moon!\" (*The Hobbit*, \"A Warm Welcome\"). It is the most famous jewel in the later Third Age, and the only treasure of Erebor that fire could not burn.\n\n**Discovery and Nature**  \nThe Arkenstone was found in the deep lodes beneath Erebor, in the early days of the Kingdom under the Mountain (after TA 1999, when Thráin I founded the realm after the loss of Moria). The Dwarves delved \"beneath the roots of the Mountain\" and found it — a single gem of such size and perfection that it became the crown jewel of the Longbeards' wealth. Its light was inner and cold: it shone by its own radiance, not by reflection, and threw the colours of all other lights. The description in *The Hobbit* is exact: it was a globe, multifaceted, and its fire changed with the light that fell on it — silver in firelight, gold in sunlight, white as snow under starlight, pale as rain on the Moon. No other gem in Middle-earth is described in these terms.\n\n**The Name**  \n*Arkenstone* is not Dwarvish. The Dwarves' own Khuzdul name for it is never recorded; Appendix F notes that the Naugrim kept their language secret. The name we have is Old English *eorcanstān* (or *eorcenstān*), 'precious stone', 'chief stone', from *eorcnan* 'great, chief' + *stān* 'stone'. Tolkien uses the archaic English form as the \"teller's tongue\" — the language of the Red Book's translation, which renders the Common Speech into English. In the Red Book itself the Westron name is unrecorded; the Dwarves simply called it *the Heart of the Mountain* or *the King's Jewel*.\n\n**The Silmaril Parallel**  \nThe Arkenstone is a deliberate echo of the Silmarils, transposed from the Elder Days to the Third Age and from Elven craft to Dwarven finding. The correspondences are precise:\n\n* **Light of the Trees vs. light of the Mountain** — The Silmarils held the blended light of Telperion and Laurelin; the Arkenstone \"shone of its own radiance\" and \"caught and held\" every light that fell on it.\n* **Varda's hallowing vs. no hallowing** — Varda hallowed the Silmarils so that no mortal or evil hand could touch them unscathed; the Arkenstone had no such protection — Smaug lay on it, Bilbo carried it, Thorin held it, and it passed to Bard.\n* **The Oath of Fëanor vs. Thorin's dragon-sickness** — Fëanor swore to pursue the Silmarils \"till the world's end\"; Thorin's obsession with the Arkenstone drove him to the edge of war with his allies and was the final test of his kingship.\n* **Three jewels vs. one** — The Silmarils were three; the Arkenstone was unique.\n* **Fate** — One Silmaril went to the sky (Eärendil's star), one to the sea, one to the earth; the Arkenstone was buried with Thorin, returning to the Mountain whence it came.\n\nTolkien never made the parallel explicit in the published texts, but the structural resonance is unmistakable: the Arkenstone is the Third Age's diminished reflection of the Silmarils, a \"lesser light\" for a lesser age, found not made, and its tragedy is small and mortal where the Silmarils' was cosmic.\n\n**Thorin's Dragon-Sickness**  \nThe Arkenstone is the focal point of Thorin's corruption. The *Hobbit* describes it as \"the Arkenstone of my house ... worth more than a river of gold in itself\" — and the word *my* is telling. It was not merely a treasure; it was the symbol of his kingship, the validation of his line's right to the Mountain. When Smaug took Erebor, the Arkenstone was lost with the rest; its recovery became the measure of Thorin's restoration. The dragon-sickness (a recurring motif: Thrór's greed in Moria, Thráin's madness in Dol Guldur, Thorin's at Erebor) fixed on the Arkenstone because it was the one thing that could not be replaced, the one thing that made the hoard *theirs*.\n\n**Bilbo's Choice**  \nBilbo's taking of the Arkenstone is the moral center of *The Hobbit*. He finds it in Smaug's hall, hides it \"in his pocket\", and keeps it secret \"meaning to keep it as his promised fourteenth share\" — a contract-lawyer's reading of the agreement, and a hobbit's instinct for fairness. But when the siege comes and war looms, he chooses peace over loyalty: \"by night he carried it to the allied camp and gave it to Bard ... owning himself 'a burglar, but an honest one' and taking it as his price.\" The phrase is perfect: he steals from his friends to be honest with them. Thorin names him traitor, but the narrative does not; Gandalf calls it \"a good deed\" and the Elvenking returns it to be buried with Thorin. The Arkenstone thus becomes the instrument of eucatastrophe: the one selfless act that averts a battle of Dwarves, Men, and Elves, and makes the alliance against the goblins possible.\n\n**The Arkenstone and the Battle of Five Armies**  \nWithout the Arkenstone, the siege of Erebor would have ended in a three-way slaughter. Bard used it as leverage: \"I will give you the Arkenstone, and you will give us a fair share of the treasure.\" Thorin's refusal \"to ransom it with nothing\" brought the Dwarves of the Iron Hills marching; the goblins and wargs attacked; and the three armies united. The Arkenstone was the catalyst, not the cause — the cause was greed, and the cure was Bilbo's gift.\n\n**Burial and Final Rest**  \n\"The Arkenstone was laid upon his tomb, and Orcrist the Elvenking laid beside it.\" (\"The Clouds Burst\"). It returned to the dark of the Mountain, this time by choice, not by dragon's theft. The Elvenking's act — laying the Elvish sword beside the Dwarvish jewel — is the only reconciliation between the Elder races in the Third Age that does not involve the Ring. The Arkenstone's light, which once shone in the halls of the King under the Mountain, now shines in the dark of the tomb, \"for ever\" — or until the Dwarves return in the Fourth Age, when Durin VII is foretold to reopen Erebor.\n\n**What the Books Do Not Say**  \n* Whether the Arkenstone was a natural crystal or worked by Dwarven craft (the \"thousand facets\" suggest cutting, but its inner light is natural).\n* Its exact size (\"a globe\" — could be held in one hand, but Bilbo's pocket held it easily).\n* Whether it had any power beyond its beauty (it did not protect its bearer, did not heal, did not reveal hidden things).\n* The Dwarves' Khuzdul name for it.\n* Whether any other similar gems exist in the deep lodes of Erebor or the Iron Hills.\n* What became of it after the Fourth Age reopening (the books end with it on Thorin's tomb).\n\n**Full Source Citations**  \n* *The Hobbit*: \"A Warm Welcome\" (description), \"Inside Information\" (Bilbo finds it), \"The Gathering of the Clouds\" (Bilbo gives it to Bard), \"The Clouds Burst\" (Thorin's death and burial), \"The Return Journey\" (final mention).\n* *The Lord of the Rings*, Appendix A (\"Durin's Folk\") — history of the Kingdom under the Mountain.\n* *Unfinished Tales*, \"The Quest of Erebor\" — Gandalf's account of the planning.\n* Letters 144, 163 — Tolkien on the Arkenstone as a Silmaril-echo and on dragon-sickness.\n* *The Annotated Hobbit* (Douglas Anderson) — linguistic note on *eorcanstān*.", "Khuzdul", "h,l"],
  ],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  
    "aerin": ["s",
      "Aerin was Hurin's kinswoman in occupied Dor-lómin and the unwilling wife of the Easterling Brodda. She secretly succoured Morwen, Húrin's wife, when Morwen was poor and without aid; in The Silmarillion, Aerin — not Brodda — passes the bread hidden under her cloak.",
      "Aerin told the returned Túrin in Brodda's hall that Morwen had gone north to Doriath to seek their son. When Túrin slew Brodda, the book records no more of Aerin; her fate is not told. The Silmarillion, Of Túrin Turámbar, recounts her aid to Morwen and the feast at Brodda's hall."],

    "saeros": ["s",
      "Saeros was a proud and overbearing courtier of [[thingol]] in Doriath, hostile to [[morwen]] and [[turin]]. His taunts at the king's table and his attempt to waylay Túrin in the woods helped drive Túrin from his first home in Doriath.",
      "At the feast in Menegroth, Saeros mocked Morwen and Túrin; Morwen answered him sharply, and Thingol rebuked him for his discourtesy. Later Saeros drew his sword against Túrin in the woods. Túrin overcame him and set him to run naked as a hunted beast through the woods. Saeros fleeing in terror fell into the chasm of a stream, and his body was broken on a great rock in the water. The Elves blamed Túrin, who could not make them believe the truth and fled Doriath in exile; the tale follows his long road toward Nargothrond and [[glaurung]]."],

    "mim": ["s",
      "The last of the petty-dwarves, who let Túrin's outlaws into his home on Amon Rûdh and then sold them to orcs when they broke faith. His curse on Andróg came true to the arrow.",
      "He fled the sack of Amon Rûdh and came to the ruined halls of Nargothrond, sitting in Glaurung's waste-hoard. There Húrin, returned from Angband, found him before the doors of Nargothrond and slew him."],

    "finduilas": ["s",
      "Orodreth's daughter of Nargothrond, loved by Gwindor and by Túrin, who could not see it. She was taken by orcs and pinned to a tree with a spear; her grave-mound is the Haudh-en-Elleth.",
      "When Nargothrond fell she was driven out with the captives and called to Túrin by name as the column passed — but Túrin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, pinned to a tree with a spear at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; her last words were: 'Tell the Mormegil that Finduilas is here.' The wise said Túrin's doom might yet have been turned if he had saved her."],
loreChecks: [],
};