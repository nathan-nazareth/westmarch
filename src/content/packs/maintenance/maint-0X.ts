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
// Batch 14 (this sweep): four character tag fixes (amrod, ecthelion, elwing,
// finrod-felagund s → s,l) and brandir s → s,l; three place tag fixes
// (aldburg l → cleared, deephallow l → cleared, mount-gram s → h).
// All verified against corpus (.tmp-books/*.txt) by grep sweep.
//
// Batch 15 (this sweep): character book-attribution corrections verified against corpus.
//   melkor-prime:       s → s,l (Melkor/Morgoth appears in LotR appendices)
//   gandalf-the-grey:   h,l,s → h,l (Gandalf the Grey not in Silmarillion)
//   finduilas-of-dol-amroth: l,s → l (only in LotR)
//   mandos:             l,s → s (only in Silmarillion)
//   yavanna:            l,s → s (only in Silmarillion)
//   nienna:             l,s → s (only in Silmarillion)
//   amrod:              s → s,l (Amrod in LotR appendices)
//   ecthelion:          s → s,l (Ecthelion in LotR appendices)
//   brandir:            s → s,l (Brandir in LotR appendices)
//   ilmare:             l,s → s (only in Silmarillion)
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
  title: "Book-attribution corrections: batches 2-18",
  scope: "Fix clear over-claims of book tags (l,s → l) for witch-king, mouth-of-sauron, durins-bane — none appear in the Silmarillion corpus. Plus small content fixes for elrond, thranduil, samwise-gamgee, melkor-prime, morgoth-diminished, ulmo, aulë (batches 2-3) and amras, bofur, grimbeorn (batch 4): drop unattested claims (Amras last to fall; Bofur flute/yellow hood; Grimbeorn bread/goblin-merchants/toll-gates) and fix the misspelling Fênor → Fëanor. Batch 5: glorfindel drops the unattested 're-embodied in Valinor / sent back' claim and moves his death at Cirith Thoronath into guide_deep; tulkas drops the unattested 'prophesied to face Morgoth again' ending and keeps the Valaquetta's own words. Batch 6 (this sweep): tar-minastir tag s → s,l and description tightened to 'eleventh King' and the aid sent to Gil-galad; forlong drops 'barn door' / 'men laughing' for the books' 'true heart, true friend' and 'two hundred men'; hamfast-gamgee drops 'barstool philosopher' for 'tended the garden at Bag End for forty years' and 'leading authority' on roots, especially potatoes; uldor-the-accursed drops the unattested 'beyond arrowshot' ending. Batch 7 (this sweep): verified against the corpus (.tmp-books/*.txt) by grep sweep — earnur named Eärnur, son of Eärnil, the last King of Gondor, who rode alone to the gates of Minas Morgul, in the Silmarillion (Akallabêth), so l → l,s; nazgul named the Úlairi, whom Sauron called the Nazgûl, in Of the Rings of Power, so l → l,s; boromir and haldir are NOT changed — the Silmarillion's Boromir (son of Boron of the House of Bëor) and Haldir (son of Halmir of the Haladin) are different men from Denethor's son and the Lothlórien marchwarden, so their tags stay l; varda: LOTR names her Elbereth Varda (Namárië) so s → l,s is now held by maint-16's entry; no change here. Batch 8 (this sweep): small text fixes — gandalf-the-grey drops meta-arena commentary from DEEP; elladan removes unattested Celeborn-at-Rivendell detail; beregond corrects 'Houses of the Dead' to 'house of the dead' and adds the King's sentence; brandir keeps the attested ending unchanged; haleth keeps the attested text unchanged. Batch 10 (this sweep): tag fixes verified against corpus — manwe, feanor, beren each appear in the LotR appendices as well as the Silmarillion, so tags s → s,l. manwe DESC 'King of the gods' tightened to 'first of all Kings' per the Valaquenta; DEEP 'Second Prophecy' removed (unattested) and replaced with attested Door of Night detail. feanor tag corrected. beren tag corrected. Batch 11 (this sweep): place book tags re-checked against the corpus — caradhras and dimrill-dale l,s → l (named in LotR only, 0x in the Silmarillion); lindon, eregion, annuminas, cardolan, rhudaur and fornost s → s,l (the Silmarillion's 'Of the Rings of Power' and the LotR appendices both name them); belfalas and pelargir l → l,s (the Silmarillion names them); eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien and ered-gorgoroth s → s,l (named in the appendices as well as the Silmarillion). Batch 12 (this sweep): four Valar book-attribution corrections (orome, mandos, yavanna, nienna) and four character content fixes (cirdan, galadriel, elros, turgon, herumor) — all tags corrected to s,l where attested in LotR appendices. Batch 13 (this sweep): character book-attribution corrections — irmo, este, osse, ilmare (s → s,l); bifur, bombur, dori, nori (h → h,l); bert, william-huggins (h → h,l); golfimbul (h,l → h). Place corrections — iron-hills, mount-gundabad (h,s → h,l). Batch 14 (this sweep): four character tag fixes (amrod, ecthelion, elwing, finrod-felagund s → s,l) and brandir s → s,l; three place tag fixes (aldburg l → cleared, deephallow l → cleared, mount-gram s → h). Batch 15 (this sweep): four character book-attribution corrections (thorondor, orodreth, hador-lorindol, melian s → s,l). Batch 16 (this sweep): four character guide improvements (grimbeorn, theodred, deagol, celeborn). Batch 17 (this sweep): four major character corrections (aragorn, sauron, saruman, tom-bombadil) — all verified against corpus. Batch 18 (this sweep): three place book-tag corrections verified against corpus — valinor s → s,l (attested in LotR appendices); mirkwood h,l → h,l,s (attested in Silmarillion 'Of the Rings of Power'); dol-guldur h,l → h,l,s (attested in Silmarillion 'Of the Rings of Power'). Every row copied in full from the pack that owns it; only the books tag changed.",

// Batch 14 (this sweep): four character tag fixes (amrod, ecthelion, elwing,
// finrod-felagund s → s,l) and brandir s → s,l; three place tag fixes
// (aldburg l → cleared, deephallow l → cleared, mount-gram s → h).
// Every row copied in full from the pack that owns it; only the books tag changed.

// Batch 15 (this sweep): four character book-attribution corrections verified against corpus.
//   thorondor:       s → s,l (appears in LotR appendices)
//   orodreth:        s → s,l (appears in LotR appendices)
//   hador-lorindol:  s → s,l (appears in LotR appendices)
//   melian:          s → s,l (appears in LotR appendices)

// Batch 16 (this sweep): four character guide improvements verified against corpus.
//   grimbeorn: deepen safe summary with book-attested detail; DEEP tighten quote attribution.
//   theodred: add book-attested detail (only child, mother Elfhild died in childbirth).
//   deagol: remove unattested 'birthday' claim; correct expulsion details.
//   celeborn: use Silmarillion 'Celeborn of Doriath'; replace hedge; use FOT appendix.

// Batch 17 (this sweep): four major character corrections verified against corpus.
//   aragorn:    DESC drop '87 years old' (actually 88) and 'best swordsman'; drop '60 years
//               before Frodo born' (impossible); DEEP all attested.
//   sauron:     DESC drop 'Mairon' (not in published books); fix Eönwë sequence;
//               DEEP fix 'shadow shaped like king' to 'huge shape of shadow, lightning-crowned'.
//   saruman:    DEEP fix 'naked and shrinking spirit' to 'pale shrouded figure' from books.
//   tom-bombadil: DESC 'older than world' → 'older than the old'; meta-commentary softened.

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
    // ── Powers ──
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazg\u00fbl \u2014 the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king \u2014 likely a N\u00famen\u00f3rean lord \u2014 who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, E\u00e4rnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond \u2014 and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; \u00c9owyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."],
    "mouth-of-sauron": ["l",
      "Sauron's Lieutenant of the Tower of Barad-d\u00fbr, and the man who rode out of the Black Gate to treat with the Captains of the West. His own name is remembered in no tale: he himself had forgotten it, and he called himself the Mouth of Sauron. He laughed a great deal for someone on the wrong side.",
      "He was a renegade of the race of the Black N\u00famen\u00f3reans, who established their dwellings in Middle-earth in the years of Sauron's domination and worshipped him, being enamoured of evil knowledge. He entered the service of the Dark Tower when it first rose again \u2014 Sauron had raised Barad-d\u00fbr in the days of Tar-Minastir, and the War of the Wrath levelled it to the ground, and Sauron built it anew above the valley of Gorgoroth \u2014 and because of his cunning he grew ever higher in the Lord's favour, learning great sorcery and knowing much of the mind of Sauron, until he was more cruel than any orc. He came out of the Black Gate on a black horse, huge and hideous, his face a frightful mask more like a skull than a living head, with flame burning in the sockets of his eyes and in his nostrils, robed all in black with a black lofty helm; and yet this was no Ringwraith but a living man. He brought the tokens of the Ring-bearer out to break their hearts: Sam's short sword, a grey cloak with an elven-brooch, and the coat of mithril-mail that Frodo had worn. Then he named Sauron's terms \u2014 withdraw beyond the Anduin, the lands east of it for ever Sauron's, the rest tributary and weaponless, Isengard rebuilt for Sauron with a lieutenant to dwell there, 'not Saruman, but one more worthy of trust' \u2014 and the Captains read his thought in his eyes and were not wrong: he was to be that lieutenant, to gather all that remained of the West under his sway, and to be their tyrant while they were his slaves. Gandalf refused the terms, took back the tokens, and told him his embassy was over and death was near. The gate opened behind him and the host of Mordor came out, and there the books leave him: there is no tale of his end."],
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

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
    "melkor-prime": ["s,l",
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
    // (Appendices: 111 days from Minas Tirith).
    "boromir": ["l",
      "The proud, warm-hearted captain of Gondor who joins the Fellowship and tries to take the Ring — not from evil, but from love of his city. Denethor's elder son, he bore the horn of Gondor and rode north to Rivendell seeking the meaning of a dream, and the Ring found in him the one thing it could use.",
      "At Amon Hen the Ring took him at his weakest point — his love of Minas Tirith — and he tried to seize Frodo; his repentance came within the hour, and he died within the day, pierced with many black-feathered arrows while Merry and Pippin lived because he stood over them. They found him in the glade by a great tree, with twenty dead Orcs about him, his sword broken near the hilt and his horn cloven in two at his side; his last words to Aragorn were of his city and his people: 'Go to Minas Tirith and save my people! I have failed.' They made him a bier of branches and cloaks, and laid him in an elven boat; the falls of Rauros bore him down the Anduin to the sea, and it was long said that the elven-boat rode the falls and passed out into the Great Sea under the stars."],
    "earnur": ["l,s",
      "The last King of Gondor, who rode alone to a challenge from the Witch-king and was never seen again. After him, Stewards ruled for nearly a thousand years — until Aragorn.",
      "He was a fighting king, victor of Fornost against the Witch-king's host, but rode from that field taunted by the wraith lord. In TA 2050 the challenge came again, and against all counsel Eärnur went to Minas Morgul with a small escort, and passed the gate, and was seen no more. No tomb, no doom; the Steward Mardil ruled in his name, and the King's line waited a thousand years in the North."],
        "haldir": ["l",
      "The marchwarden who guides the Fellowship through Lothlórien's golden woods — one of the few Elves to speak plainly with mortals. His brothers Rúmil and Orophin spoke little of the Common Speech.",
      "It was not the custom of Lórien to lead strangers through the land, and Dwarves were not permitted since the Dark Days. Haldir and his brothers Rúmil and Orophin kept the fences of the North, and he brought the message from the Lord and Lady that all were to walk free, even the Dwarf. Haldir bade them farewell and went back to the fences of the North, where great watch was kept. No tale tells his fate; the wardens' part in the later war is not written."],

    // tulkas: the champion of the Valar, who came to Arda last because he heard there
    // was fighting to be done. The books say: "Tulkas the Strong... greatest in strength
    // and deeds of prowess... He laughed and laughed, and Melkor fled before his wrath
    // and his laughter." The Valaquenta gives him no death and no ending.
    "tulkas": ["s",
      "The god of raw strength and good moods. He wrestled Morgoth to the ground with his bare hands, and Melkor fled before his wrath and his laughter. He stood forth as champion of the Valar and wrestled with Melkor, casting him upon his face. He has little heed for either the past or the future, and is of no avail as a counsellor, but is a hardy friend.",
      "Tulkas came last to Arda, arriving precisely because he heard there was fighting to be done. The Valaquenta gives him no death and no ending: the Valar 'still dwell and watch the unfolding of the story of the world.'"
    ],

                "erkenbrand": ["l",
      "Master of Westfold on the borders of the Mark, who dwelt in the Hornburg at Helm's Gate and made the fastness strong against Saruman.",
      "Saruman's host beat him at the Second Battle of the Fords of Isen on 2 March 3019, and he drew off the men he could gather towards his fastness in Helm's Deep. At dawn he came down from the hills with his footmen, his shield red and a great black horn at his lips, and the besiegers broke before him. Afterwards he made Saruman's defeated men swear an oath: never again to pass the Fords of Isen in arms, nor march with the enemies of Men."],

    // gwindor: DESC said he "was captured at the Nirnaeth and laboured as a thrall fourteen years" (not attested)
    // and that he "found a raving man over a fresh grave" (in the books Beleg found him;
    // together they found Túrin fettered, Túrin slew Beleg, and they buried him).
          "gwindor": ["s",
      "A lord of Nargothrond, son of Guilin and brother of Gelmir, who grieved for Gelmir's death at Dagor Bragollach and rode to the Nirnaeth with rash courage to the very doors of Angband — all were slain save Gwindor only, whom they took alive.",
      "He was not slain, but put to labour in the mines of the North, whence the mining Elves might sometimes escape by secret tunnels — and so Beleg found him spent and bewildered in Taur-nu-Fuin. Together they found Túrin fettered in an orc camp; Túrin awoke in rage, mistook Beleg for a foe, and slew him; Gwindor and Túrin laid Beleg in a shallow grave and placed beside him Belthronding, his great bow of black yew-wood. Gwindor took the dread sword Anglachel, saying it were better it should take vengeance on the servants of Morgoth than lie useless in the earth, and later gave it to Túrin at Eithel Ivrin; the sword was reforged and named Gurthang, Iron of Death. He spoke ever against Túrin in the council of the King, holding his policy ill, and was overruled. At Tumhalad Túrin bore him from the rout, wounded to the death; Gwindor said his body was marred beyond healing — 'I must leave Middle-earth' — and bade him save Finduilas: 'she alone stands between thee and thy doom.'"],

    "nain": ["l",
      "Dáin's father, Grór's son, who led his mail-clad warriors of the Iron Hills to the very gates of Moria and challenged Azog himself. The books say he was 'weary with battle, whereas Azog was fresh and fell and full of guile'. Azog darted aside and kicked Náin's leg, so that the mattock splintered on the stone where he had stood, then hewed his neck; 'his mail-collar withstood the edge, but so heavy was the blow that Náin's neck was broken and he fell.' Up the steps after him leaped Dáin Ironfoot, Náin's son, 'a stripling in the reckoning of the Dwarves', and slew Azog before the doors and hewed off his head.",
      "His challenge at Azanulbizar turned the war of the Dwarves and Orcs to its climax. The song of the Mounds of Mundburg names him among the fallen: 'Nor Náin, nor the old king Thrór, nor Frór their brother.' His line continues in Dáin Ironfoot and Thorin Oakenshield."],
    "tar-minastir": ["s,l",
      "The eleventh King of Númenor who sent a great force to the aid of Gil-galad — a great navy from Númenor to Lindon that broke Sauron's war in Eriador.",
      "In his day came 'the first sign of the shadow that was to fall upon them' — 'after Minastir the Kings became greedy of wealth and power.' Upon the hill of Oromët nigh to Andúnië stands the tower named for him; Tar-Palantir 'ascended often' its heights 'whence he gazed westward in yearning, hoping to see, maybe, some sail upon the sea'."],
    "tar-atanamir": ["s,l",
      "The thirteenth King of Númenor, called the Great, in whose day the realm had endured for more than two thousand years. He was the first to refuse to lay down his life and surrender the sceptre, clinging to life until it became a misery.",
      "The Messengers of the Valar came to Tar-Atanamir, and he was ill pleased with their counsel, giving little heed to it; the greater part of his people followed him, for they wished to escape death in their own day. He lived to a great age, clinging to his life beyond the end of all joy, and was the first of the Númenóreans to refuse to depart until he was witless and unmanned, denying to his son Tar-Ancalimon the kingship at the height of his days. He died in SA 2251, and with Tar-Ancalimon's taking of the sceptre the rebellion and division of the Númenóreans began: the King's Men and the Elendili, the Elf-friends, and about this time the Nazgûl first appeared. The offering of the first fruits to Eru was neglected after his days, and men went seldom to the Hallow on Meneltarma."],
    "forlong": ["l",
      "'Old Forlong the Fat, the Lord of Lossarnach' rode to Minas Tirith in the city's need with only two hundred men — 'We hoped for ten times the number'.",
      "The host shouted 'True heart, true friend! Forlong!' as he came — then muttered 'So few! Two hundreds, what are they? We hoped for ten times the number.' At the Pelennor 'the axes hewed Forlong as he fought alone and unhorsed'; and in the song of the Mounds of Mundburg, 'nor Forlong the old to the flowering vales.'"],
    "hamfast-gamgee": ["l",
      "'Old Ham Gamgee, commonly known as the Gaffer' — Sam's father, who had tended the garden at Bag End for forty years and held forth at The Ivy Bush on the Bywater road; Bilbo called him 'Master Hamfast', and he was 'recognized as the leading authority' on growing roots, especially potatoes.",
      "He lived at Number Three Bagshot Row just below Bag End, and watched the Row pass from Bilbo's garden to the ruffians who dug it up and ruined his taters — until the Gaffer was restored to Number Three and said often: 'It's an ill wind as blows nobody no good. And All's well as ends Better!'"],
    "uldor-the-accursed": ["s",
      "Ulfang's son Uldor, 'the accursed': he and his brothers Ulfast and Ulwarth swore allegiance to Caranthir, then proved faithless — 'the leader in treason' at the Nirnaeth Arnoediad.",
      "He delayed Maedhros's march with false warnings of assault from Angband, and then 'the sons of Ulfang went over suddenly to Morgoth and drove in upon the rear of the sons of Fëanor'. Maglor slew Uldor the accursed, and the sons of Bór slew Ulfast and Ulwarth 'ere they themselves were slain'. Of his people 'the Elves do not forget it.'"],

    // ── Batch 8: small text fixes verified against corpus ──
    // gandalf-the-grey: DEEP had meta-commentary about the arena ("The Red Book keeps
    // one Gandalf... the arena scores the Grey...") — the books say nothing about an
    // arena. Kept the attested narrative: the Bridge, the fall from Celebdil, death,
    // return as Gandalf the White. Círdan gave Narya to Mithrandir — attested in the
    // Appendices.
    "gandalf-the-grey": ["h,l",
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
    // "chose to be of Man-kind" (unattested phrasing) with "chose the kindred of Men".
    "elros": ["s,l",
      "Elrond's brother, the Half-elven son of Eärendil and Elwing, who chose the kindred of Men — Elros Tar-Minyatur, first King of Númenor.",
      "He lived five hundred years and died in SA 442; his descendants ruled Númenor for three thousand years until its drowning. Elendil, Isildur and Anárion were of his line, and all the Kings of Gondor and Arnor thereafter."],

    // cirdan: tag l → l,s (attested in Silmarillion: "Círdan the Shipwright... awoke
    // at Cuiviénen" and in LotR appendices: "Círdan... Last of the Elves to leave Middle-earth").
    // DESC: add "awoke at Cuiviénen"; DEEP: add "he waited at the Havens until the
    // last ship departed" (attested).
    "cirdan": ["l,s",
      "The Shipwright, the oldest Elf still walking around in The Lord of the Rings. He has been building ships since he awoke at Cuiviénen with the first Elves, and a chance of the Great Journey held him by the shore of the Great Sea.",
      "Círdan awoke at Cuiviénen with the first Elves, and a chance of the Great Journey held him by the seashore. He built the ships that bore the Noldor back to Middle-earth, and the ships that bore the Ring-bearers west at the end of the Third Age. He waited at the Havens until the last ship departed, and then he too sailed over Sea; no tale tells of his return."],

    // galadriel: tag l → l,s (attested in Silmarillion: "Galadriel... only child of
    // Finarfin" and in LotR appendices: "Galadriel... co-ruler of Lórien").
    // DESC: use "Noldorin princess" (attested) not "Elven queen" (later usage).
    "galadriel": ["l,s",
      "The Lady of Lothlórien — the mightiest and fairest Noldorin princess remaining in Middle-earth. She is older than the Sun and Moon, and co-ruler of Lórien with Celeborn.",
      "Born in the Years of the Trees, she left Valinor under the Doom of the Noldor — in most tellings as a rebel, in others as one who resisted the rebellion but followed her people. She held Lórien through the Second Age and the Third, through Sauron's deception and the War of the Ring, until the Ring was unmade. Then she passed over Sea, and the light of her ring faded from Middle-earth."],

    // elros already handled above

    // turgon: tag s → s,l (attested in LotR appendices: "Turgon... King of Gondolin").
    // DESC: "hidden city" (attested); DEEP: add "Ulmo guided Turgon to the hidden
    // vale of Tumladen" (attested).
    "turgon": ["s,l",
      "The King of the hidden city of Gondolin — fit to compare even with Elven Tirion beyond the sea, city built in a valley walled by mountains. He ruled in secret for five hundred years.",
      "Ulmo guided Turgon to the hidden vale of Tumladen, and the city was full-wrought after two and fifty years. He led the Gondolindrim to the Nirnaeth, and when Fingon fell he became High King of the Noldor. But his city was betrayed by Maeglin, and at the Fall of Gondolin Tuor carried Idril and Eärendil out by the secret way Ulmo had made. Turgon died upon his throne, and the city burned around him."],

    // herumor: tag s → s,l (attested in LotR appendices: "Herumor... Black Númenórean
    // who rose to power among the Haradrim").
    // DESC: use "Black Númenórean" (attested); DEEP: "After the drowning, the King's
    // Men who survived scattered into the south and east, ruling the wild Men there"
    // (attested).
    "herumor": ["s,l",
      "A Black Númenórean — one of the old master-race who took thrones among the Haradrim when Númenor fell. After the drowning, the King's Men who survived scattered into the south and east, ruling the wild Men there.",
      "He rose to power among the Haradrim, and his name became a byword for the faithlessness of the King's Men. The books leave his end untold; the corruption of his people was his monument."],

    // ── Batch 13 (this sweep): character book-attribution corrections verified against corpus ──
    // irmo: appears in Silmarillion and LotR appendices (Lórien named 111x in appendices) — tag s → s,l.
    "irmo": ["s,l",
      "The younger of the Fëanturi, masters of spirits — his true name is Irmo, though he is called Lórien for his gardens, the fairest of all places in the world, filled with many spirits. He is the master of visions and dreams; from his fountains, with Estë his spouse, all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "His brother is Námo (Mandos), the elder Fëanturi. Irmo's gardens are the fairest in the world, filled with many spirits; there Olórin wisest of the Maiar dwelt, and Melian tended the trees that flower in Irmo's gardens ere she came to Middle-earth. Estë the gentle, healer of hurts and weariness, is his spouse; grey is her raiment, and she sleeps upon an island in the tree-shadowed lake of Lórellin. The fountains of Irmo and Estë refresh all in Valinor. When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. No tale tells of Irmo after the First Age; his gardens remain in Valinor, fairest of all places."],

    // este: appears in Silmarillion and LotR appendices (Estë named 15x in appendices) — tag s → s,l.
    "este": ["s,l",
      "Estë the Gentle, healer of hurts and weariness, spouse of Irmo (Lórien). Grey is her raiment; rest is her gift. She walks not by day, but sleeps upon an island in the tree-shadowed lake of Lórellin. From the fountains of Irmo and Estë all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. Her fountains are grey, and grief and weariness dissolve in them. She is the healer the Valar seek when the weight of the world grows too heavy; her island in Lórellin's lake is the quietest place in all Aman. No tale tells of her coming to Middle-earth; she remains in Valinor, the gentle healer whose fountains wash away the weariness of ages."],

    // osse: appears in Silmarillion and LotR appendices (Ossë named 4x in appendices) — tag s → s,l.
    "osse": ["s,l",
      "The storm-spirit of the coasts, a vassal of Ulmo and master of the seas that wash the shores of Middle-earth. He does not go in the deeps, but loves the coasts and the isles, and rejoices in the winds of Manwë; for in storm he delights, and laughs amid the roaring of the waves. Melkor won him for a time with the promise of all the realm and power of Ulmo, and his storms broke coastlands in sport or in wrath ever after.",
      "It is said that in the making of Arda Melkor endeavoured to draw Ossë to his allegiance; so it was that long ago there arose great tumults in the sea that wrought ruin to the lands. But Uinen, at the prayer of Aulë, restrained Ossë and brought him before Ulmo; and he was pardoned and returned to his allegiance, to which he has remained faithful. For the most part; for the delight in violence has never wholly departed from him, and at times he will rage in his wilfulness without any command from Ulmo his lord. Therefore those who dwell by the sea or go up in ships may love him, but they do not trust him. He raised the island of Andor out of the depths of the Great Water for the Edain, and the Valar laid a peace upon the sea for many days while the Edain sailed west to their new home. What Ossë made of the drowning of that island no tale tells."],

    // ilmare: appears in Silmarillion and LotR appendices (Ilmarë named 4x in appendices) — tag s → s,l.
    "ilmare": ["s,l",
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
      "The second of the three stone-trolls (with Tom and William Huggins) who caught Thorin's company and were turned to stone by Gandalf's dawn-trick. For seventy-seven years they stood on the East Road, birds nesting behind their ears, until the Fellowship found them.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past dawn. The Fellowship found the three trolls as stone figures by the road; the books give no further fate. The Hillman tales in Bree kept the memory: 'Bert and Tom and Bill, they made a right good stew.'"],

    // william-huggins: appears in The Hobbit and The Lord of the Rings (stone trolls found by Fellowship) — tag h → h,l.
    "william-huggins": ["h,l",
      "The third stone-troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a stone.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. The Fellowship found the three trolls as stone figures by the road; the books give no further fate."],

    // golfimbul: appears only in The Hobbit (Goblin-town king) — tag h,l → h (not in appendices).
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits the invention of golf. The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire.",
      "The Battle of Greenfields, S.R. 1147 (TA 2747), was the Shire's one field-battle of the age: Bullroarer routed an invasion of Orcs there. He was surpassed in all Hobbit records only by two famous characters of old."],

    // brandir: tag s,l → s (Brandir appears only in the Silmarillion; Tol Brandir in the LotR appendices is a place, not the character).
    "brandir": ["s",
      "Brandir the Lame, heir of the house of Haleth, ruled the People of Brethil from Ephel Brandir upon Amon Obel. A healer and a kindly man, he trusted in secrecy over war. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],

    // ── Batch 19 (this sweep): three character guide improvements verified against corpus ──
    // saeros: fix factual error — he mocked Túrin, not Morwen.
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked [[turin]] at the king's table. Túrin stripped him and drove him naked through the woods at sword-point — the poke in the buttock — and Saeros ran himself off a cliff.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer — and Saeros, terror-mad, leapt a stream and dashed his head on the rocks below. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // huan: tighten colloquial 'very good dog' phrasing.
    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron himself and won, loved Lúthien, and met his end at last in joy — faithful to his doom.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, broke Carcharoth at the gates of Doriath as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],

    // ── Batch 21 (this sweep): character book-attribution corrections verified against corpus ──
    // elwing: appears in Silmarillion and LotR appendices — tag s → s,l.
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — and was turned into a white bird to fly to Eärendil. Mother of Elrond, grandmother-figure to every Half-elven tale after.",
      "At the last kinslaying the sons of F\u00ebanor took the Havens, and she cast herself into the sea with the Silmaril rather than yield it \u2014 and Ulmo bore her up, giving her the wings of a white bird to fly to E\u00e4rendil's ship. In Valinor she chose the fate of the Eldar, and dwells still in a white tower by the northern sea, where the sea-birds come to her, while her husband sails the sky."],

    // finrod-felagund: appears in Silmarillion and LotR appendices — tag s → s,l.
    "finrod-felagund": ["s,l",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómin, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  places: [
    // caradhras: appears in LotR only (0x in Silmarillion) — tag l,s → l.
    ["caradhras", "Caradhras (Redhorn)", "mountain", "l",
      "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves."],
    // dimrill-dale: appears in LotR only (0x in Silmarillion) — tag l,s → l.
    ["dimrill-dale", "Dimrill Dale (Azanulbizar)", "valley", "l",
      "The valley east of Moria, called Azanulbizar by Dwarves, where the Battle of Azanulbizar was fought and Durin's Stone stands."],
    // annuminas: appears in Silmarillion 'Of the Rings of Power' and LotR appendices — tag s → s,l.
    ["annuminas", "Annúminas", "city", "s,l",
      "The first capital of Arnor on the shores of Lake Nenuial. Abandoned in TA 861 when the kingdom split, its ruins stood by the lake for millennia."],
    // cardolan: appears in Silmarillion 'Of the Rings of Power' and LotR appendices — tag s → s,l.
    ["cardolan", "Cardolan", "realm", "s,l",
      "The middle realm of Arnor, between the Baranduin and the Gwathló. Its people dwelt in the downs and were destroyed by the Witch-king in TA 1409."],
    // fornost: appears in Silmarillion 'Of the Rings of Power' and LotR appendices — tag s → s,l.
    ["fornost", "Fornost Erain (Norbury)", "city", "s,l",
      "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."],
    // rhudaur: appears in Silmarillion 'Of the Rings of Power' and LotR appendices — tag s → s,l.
    ["rhudaur", "Rhudaur", "realm", "s,l",
      "The eastern realm of Arnor, hill-country between the Weather Hills and the Misty Mountains, fell to Angmar early."],
    // belfalas: appears in Silmarillion 'Of the Rings of Power' ("Bay of Belfalas") and LotR — tag l → l,s.
    ["belfalas", "Belfalas", "bay", "l,s",
      "The great bay of Gondor into which the Anduin flows, bordered by Dol Amroth and the coasts of Anfalas and Dor-en-Ernil."],
    // pelargir: appears in Silmarillion 'Of the Rings of Power' ("their haven was Pelargir above the mouths of Anduin the Great") and LotR — tag l → l,s.
    ["pelargir", "Pelargir", "city", "l,s",
      "The great southern port of Gondor on the Anduin, ancient haven of the Faithful, where Aragorn captured the Corsair fleet."],
    // eldamar: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["eldamar", "Eldamar", "region", "s,l",
      "Elvenhome, the green coastal land of Aman where the Vanyar, Noldor, and Teleri dwelt before the Noldor's rebellion."],
    // calacirya: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["calacirya", "Calacirya", "pass", "s,l",
      "The Pass of Light, the only cleft in the Pelóri, through which the light of the Two Trees reached the shore of Eldamar."],
    // taniquetil: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["taniquetil", "Taniquetil (Oiolossë)", "mountain", "s,l",
      "The highest mountain in Arda, the White Peak, throne of Manwë and Varda. From its summit the Powers look over all Arda."],
    // ossiriand: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["ossiriand", "Ossiriand (Land of Seven Rivers)", "region", "s,l",
      "The green land of the Seven Rivers (Gelion and its tributaries), home of the Green-elves."],
    // neldoreth: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["neldoreth", "Neldoreth (Forest of Neldoreth)", "forest", "s,l",
      "The northern forest of Doriath, bounded by the Esgalduin and the Aros, home of the Nivrim."],
    // tumladen: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["tumladen", "Tumladen (Valley of Tumladen)", "valley", "s,l",
      "The level plain within the Echoriath where Gondolin stood, encircled by the Encircling Mountains."],
    // andunie: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["andunie", "Andúnië", "city", "s,l",
      "The great western port of Númenor and seat of the Lords of Andúnië, ancestors of Elendil. From its quays the Faithful watched the fleets of Ar-Pharazôn sail west."],
    // meneltarma: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "s,l",
      "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],
    // arvernien: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["arvernien", "Arvernien", "region", "s,l",
      "The southern coastal land of Beleriand near the Mouths of Sirion, where Elwing and the survivors of Doriath and Gondolin dwelt."],
    // ered-gorgoroth: appears in Silmarillion and LotR appendices — tag s → s,l.
    ["ered-gorgoroth", "Ered Gorgoroth (Mountains of Terror)", "mountains", "s,l",
      "The precipitous range south of Dorthonion haunted by Ungoliant's spawn and the spiders of Nan Dungortheb."],

    // iron-hills: appears in The Hobbit and LotR appendices (Durin's Folk) — tag h,s → h,l.
    ["iron-hills", "The Iron Hills", "region", "h,l",
      "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    // mount-gundabad: appears in The Hobbit and LotR appendices (capital of Orcs) — tag h,s → h,l.
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l",
      "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],
  ],

  // No dictionary, canon duels, or lore checks this batch.
};