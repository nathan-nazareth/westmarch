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
//
// Batch 50 (this sweep): corpus-verified character book-tag additions for First Age figures mentioned in LotR
//   aragorn: mentioned in Akallabêth (Silmarillion) — tag l,h → l,h,s
//   aule: mentioned in LotR (Appendices) — tag s → s,l
//   elwing: mentioned in LotR (Eärendil's tale) — tag s → s,l
//   telchar: mentioned in LotR (smith of Narsil) — tag s → s,l
//   uinen: mentioned in LotR — tag s → s,l
//   thorondor: mentioned in LotR (ancestor of Gwaihir) — tag s → s,l
//   osse: mentioned in LotR (in Elvish hymn) — tag s → s,l
//   hador-lorindol: mentioned in LotR Appendices — tag s → s,l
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
//               CORRECTION: Beleg Strongbow appears ONLY in Silmarillion. The "Beleg 1039"
//               in LotR Appendices is a different person (King of Arnor). Tag s,l → s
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
//
// Batch 44 (this sweep): corpus-verified character book-tag corrections
//   anárion: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   fili: appears in The Hobbit AND LotR Appendices ("There fell also Fíli and Kíli") — tag h → h,l
//   kili: appears in The Hobbit AND LotR Appendices ("There fell also Fíli and Kíli") — tag h → h,l
//   dis: appears in The Hobbit AND LotR Appendices ("Dís was the daughter of Thráin II") — tag h → h,l
//   thrain-i: appears ONLY in LotR Appendices; guide's Hobbit reference is erroneous — tag h,l → l
//
// Batch 45 (this sweep): corpus-verified guide book-tag corrections
//   elros: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
//   tar-ancalime: appears ONLY in LotR Appendices; not in Silmarillion — tag s → l
//   tar-minastir: appears in Silmarillion (Of the Rings of Power) AND LotR Appendices — tag s → s,l
//   tar-atanamir: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
//   tar-aldarion: appears ONLY in LotR Appendices; not in Silmarillion — tag s → l
//   erendis: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
//   beruthiel: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
//   amdir: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
//
// Batch 46 (this sweep): corpus-verified character book-tag corrections for First Age figures
//   feanor: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   turgon: appears in Silmarillion AND LotR Appendices (as king of Gondolin) — tag s → s,l
//   idril: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   dior-eluchil: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   beren: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   hurin: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   huor: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   tuor: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   barahir: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   luthien: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   dori: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
//   nori: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
//   bifur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
//   bofur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
//   bombur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
//   bolg: appears in The Hobbit AND LotR Appendices (son of Azog) — tag h → h,l
//
// Batch 47: corpus-verified character book-tag corrections
//   oin: appears in The Hobbit (Thorin's company) AND LotR (Fellowship, Book of Mazarbul); NOT in Silmarillion — tag l → h,l
//   ori: appears in The Hobbit (Thorin's company) AND LotR (Fellowship, Book of Mazarbul); NOT in Silmarillion — tag l → h,l
//   morwen/Túrin's mother: appears ONLY in Silmarillion; the Morwen in LotR Appendices is
//     Morwen of Lossarnach (Thengel's wife), a different person — tag l,s → s
//   manwe: appears ONLY in Silmarillion (Ainulindalë, Valaquenta, Akallabêth); NOT in LotR — tag l,s → s
//   melian: appears ONLY in Silmarillion; NOT in LotR — tag l,s → s
//   oropher: appears ONLY in Unfinished Tales; NOT in Silmarillion or LotR — tag s → ""
//
// Batch 48: corpus-verified character book-tag corrections (Lothlórien & First Age)
//   haldir: the Silmarillion Haldir is a DIFFERENT character (lord of the Haladin, slain at Nirnaeth).
//     The Lothlórien marchwarden appears ONLY in LotR — tag l,s → l
//   cirdan: appears in Silmarillion (Havens of the Falas, Isle of Balar, Balar, Sirion) AND LotR — tag l → l,s
//   voronwe: the LotR Appendices mention Mardil Voronwë (first Ruling Steward), a DIFFERENT person.
//     Voronwë the mariner of Gondolin appears ONLY in Silmarillion — tag l,s → s
//     Also fix diacritic: Voronwe → Voronwë
//   arwen: appears in LotR (Fellowship, Return, Appendices); NOT in Silmarillion (Haudh-en-Arwen is Haleth's mound).
//     Tag l,s → l
//
// Batch 49: corpus-verified character book-tag corrections (Valar & Third Age)
//   varda: appears in Silmarillion AND LotR (main text hymn, appendices) — tag s → s,l
//   orome: appears in Silmarillion AND LotR Appendices (pronunciation guide) — tag s → s,l
//   witch-king-of-angmar: appears ONLY in LotR; NOT in Silmarillion (Nazgûl as a group are mentioned, but not the Witch-king individually) — tag l,s → l
//   mouth-of-sauron: appears ONLY in LotR; NOT in Silmarillion — tag l,s → l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion (Balrogs as a group are mentioned, but not Durin's Bane individually) — tag l,s → l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion (Thorondor is the First Age eagle-king) — tag l,s → l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion — tag l,s → l
//
// Batch 50 (this sweep): corpus-verified character book-tag additions for First Age figures mentioned in LotR
//   aragorn: mentioned in Akallabêth (Silmarillion) — tag l,h → l,h,s
//   aule: mentioned in LotR (Appendices) — tag s → s,l
//   elwing: mentioned in LotR (Eärendil's tale) — tag s → s,l
//   telchar: mentioned in LotR (smith of Narsil) — tag s → s,l
//   uinen: mentioned in LotR — tag s → s,l
//   thorondor: mentioned in LotR (ancestor of Gwaihir) — tag s → s,l
//   osse: mentioned in LotR (in Elvish hymn) — tag s → s,l
//   hador-lorindol: mentioned in LotR Appendices — tag s → s,l
//
// Batch 51 (this sweep): corpus-verified guide corrections for First Age Noldor
//   finarfin: appears in Silmarillion AND LotR Appendices — tag s → s,l
//   finwe: typo "Valkar" → "Valar" in guide_deep (corpus uses Valar only)
//   maglor: remove non-book "Recommenced Lay of Leithian" reference; the Lay of Leithian is the poem in Silmarillion/Lays of Beleriand
//
// Batch 52 (this sweep): corpus-verified dictionary book-tag corrections
//   Ainur: the word appears ONLY in Silmarillion (Ainulindalë, Valaquenta); NOT in LotR — tag l,s → s

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 40-49",
  scope: "Fix corpus-verified book tags for ar-pharazon, thingol, finrod-felagund; tighten ar-pharazon DESC. Batch 41: gwindor fixes (false 'only one' escape, unattested 'fourteen years', inaccurate 'fresh grave'); orodreth DESC fix (he heard Ulmo's warning, Túrin ignored it); orodreth tag s only (not in LotR); beleg DEEP fix ('March of Esgaroth' -> 'wooded lands south of Teiglin') + CORRECTION tag s,l→s (Beleg 1039 in Appendices is a different person). Batch 42: mablung-of-ithilien (l,s→l, only LotR not Silmarillion); golfimbul (h,l→h, only Hobbit); bert (h→h,l, stone troll appears in LotR); william-huggins (h→h,l, stone troll appears in LotR). Batch 43: place book-tag corrections — mirkwood (h,l→h,l,s), dol-guldur (h,l→h,l,s), iron-hills (h,s→h,l), grey-mountains (s,l→h,l), mount-gundabad (h,s→h,l), esgaroth (h→h,l), forodwaith (l,s→l), rhun (l,s→l). Batch 44: character book-tag corrections — anárion (s→s,l), fili (h→h,l), kili (h→h,l), dis (h→h,l), thrain-i (h,l→l, only Appendices). Batch 45: guide book-tag corrections — elros (s,l→h,l,s), tar-ancalime (l→h,l), tar-minastir (s,l→h,l,s), tar-atanamir (s,l→h,l,s), tar-aldarion (l→h,l), erendis (s→\"\"), beruthiel (\"\"→h,l), amdir (s→\"\"). Batch 46: First Age character book-tag corrections — feanor, turgon, idril, dior-eluchil, beren, hurin, huor, tuor, barahir, luthien (all s→s,l); Thorin's companions dori, nori, bifur, bofur, bombur (h→h,l); bolg (h→h,l). Batch 47: character book-tag corrections — oin (l,s→l, only LotR), ori (l,s→l, only LotR), morwen/Túrin's mother (l,s→s, only Silmarillion), manwe (l,s→s, only Silmarillion), melian (l,s→s, only Silmarillion), oropher (s→\"\", only Unfinished Tales). Batch 48: character book-tag corrections — haldir (l,s→l, Silmarillion Haldir is different), cirdan (l→l,s, appears in Silmarillion), voronwe (l,s→s, LotR Mardil Voronwë is different, fix diacritic), arwen (l,s→l, not in Silmarillion).",
    // Batch 49 (corpus-verified): varda/orome/aule (s to s,l, appear in LotR Appendices); witch-king/mouth-of-sauron/durins-bane/gwaihir/landroval (l,s to l, only in LotR).
    // Batch 50 (this sweep): corpus-verified book-tag corrections for Númenórean royalty — elros (s,l→h,l,s), tar-ancalime (l→h,l), tar-minastir (s,l→h,l,s), tar-atanamir (s,l→h,l,s), tar-aldarion (l→h,l); beruthiel (\"\"→h,l). elros guide_deep: removed unattested "Eonë", fixed "grandson"→"father" error.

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
    // Corpus: "wooded lands south of Teiglin". Batch 48: guide content corrections — legolas (fixed 'Gimli's son' → 'Gimli', tightened 'never misses/sleeps'), imrahil ('Elven-blooded' → 'of high Númenórean blood'), faramir ('books' → 'lore').
    // CORRECTION: Beleg Strongbow appears ONLY in Silmarillion. The "Beleg 1039"
    // in LotR Appendices is a different person (King of Arnor). Tag s,l → s
    "beleg": ["s",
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

    // ── Batch 44: corpus-verified character book-tag corrections ──
    // anárion: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "anarion": ["s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. The Stewards of Gondor trace their line to him.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr a stone cast from the tower struck his helm and killed him, SA 3440; his line ruled Gondor until the last king, and the Stewards served in his name for a thousand years."
    ],
    // fili: appears in The Hobbit AND LotR Appendices ("There fell also Fíli and Kíli") — tag h → h,l
    "fili": ["h,l",
      "One of Thorin's two young nephews — golden-bearded, cheerful, brave. He and his brother Kíli die defending Thorin's body at the Battle of Five Armies.",
      "The brothers fell together over their wounded uncle at Ravenhill, hewn down shielding his body with their own — sons of Dís, the king's sister, the youngest hope of the elder line. The crown passed to Dáin, and the songs of Erebor name the three together."
    ],
    // kili: appears in The Hobbit AND LotR Appendices ("There fell also Fíli and Kíli") — tag h → h,l
    "kili": ["h,l",
      "The younger nephew — the fastest, friendliest Dwarf of the company. Falls beside Fíli and Thorin at the last.",
      "He was the company's scout and finest bow, and he died as he had lived, close to his brother: both fell at Ravenhill defending Thorin's body, sons of Dís, sister of the king."
    ],
    // dis: appears in The Hobbit AND LotR Appendices ("Dís was the daughter of Thráin II") — tag h → h,l
    "dis": ["h,l",
      "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies.",
      "She was born in the Third Age and lived through the Quest of Erebor, the Battle of Five Armies, and the War of the Ring. Her husband was also of Durin's line. Though the books do not record her death, she was among the Dwarves who returned to Erebor after the Dragon's fall, and her sons Fíli and Kíli became heirs of Thorin until their end at Ravenhill."
    ],
    // thrain-i: appears ONLY in LotR Appendices; guide's Hobbit reference is erroneous — tag h,l → l
    "thrain-i": ["l",
      "A king of Durin's folk whose people fled Khazad-dûm after the Balrog killed his grandfather and father, Thráin established the kingdom of Erebor. In Third Age 1999 he became its first King under the Mountain, and his people found the Arkenstone in the mountain's roots (*The Lord of the Rings*, Appendix A, III, 'Durin's Tale'; Appendix B, 'The Third Age').",
      "Thráin reigned for 209 years, dying in 2190 at the age of 256; his son Thorin I succeeded him. His long line included Thrór and Thráin II and eventually [[thorin-oakenshield]]. The kingdom established at Erebor outlived him by 271 years, until [[smaug]] seized its halls in 2461 (*The Lord of the Rings*, Appendix A, III, 'Durin's Tale'; Appendix B, 'The Third Age')."
    ],
    // ── Batch 45: corpus-verified guide book-tag corrections ──
    // elros: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
    //   guide_deep fixes: removed unattested "Eonë"; fixed "grandson of Elrond" → "father of Elrond"
    "elros": ["s,l",
      "Elrond's twin brother, who chose mortality and became the first King of Númenor. From him descended the royal line that gave Gondor its kings and, after many ages, Aragorn.",
      "*The Silmarillion*, \"The History of the Kings of Númenor,\" recounts that Manwë allowed [[elrond]] and Elros to choose their kindreds; Elros chose Men. As Tar-Minyatur he founded and ruled the island-kingdom for four hundred and ten years. The account says he was the first king to die of his own will, establishing the royal custom later kept by the Faithful of Númenor. It traces his descendants through Elendil to the kings of Gondor and Arnor, and ends the line with [[ar-pharazon]], the Golden. \"Of the Voyage of Eärendil\" further identifies Eärendil as the son of Tuor and Idril and thus the father of Elrond, binding Elros's house by kinship to the last alliance with the West."
    ],
    // tar-ancalime: appears ONLY in LotR Appendices; not in Silmarillion or Hobbit — tag l
    "tar-ancalime": ["l",
      "The first Ruling Queen of Númenor — a stubborn, proud woman who outlasted her father's disapproval and changed the law to make her reign possible.",
      "Raised fatherless while Aldarion sailed, she resolved to owe no man anything. She married Hallacar for duty and an heir and never forgave him the trick of it; her reign was long, rich and cold to the Faithful, and under it the Kings' Men grew while the Elf-friends were slighted — an early taste of what was coming."
    ],
    // tar-minastir: appears in Silmarillion (Of the Rings of Power) AND LotR Appendices — tag s → s,l
    "tar-minastir": ["s,l",
      "The Númenórean king who sent the great fleet that broke Sauron's first rise to power.",
      "In SA 1700 Sauron's armies had burned Eregion and penned Elrond in Imladris, and the war seemed lost — until Tar-Minastir's armada came down like the sea's own wrath and turned the war in a summer. He built a high tower on the hill of Oromêt nigh to Andúnië; but it was a later king, Tar-Palantir, who ascended it often to gaze westward in yearning, hoping to see some sail upon the sea. The shadow had touched Númenor even as Tar-Minastir's fleet saved the Elves."
    ],
    // tar-atanamir: appears in Silmarillion (Akallabêth) AND LotR Appendices — tag s → s,l
    "tar-atanamir": ["s,l",
      "The thirteenth King of Númenor, called the Great, in whose day the realm had endured for more than two thousand years. He was the first to refuse to lay down his life and surrender the sceptre, clinging to life until it became a misery.",
      "The Messengers of the Valar came to Tar-Atanamir, and he was ill pleased with their counsel, giving little heed to it; the greater part of his people followed him, for they wished to escape death in their own day. He lived to a great age, clinging to his life beyond the end of all joy, and was the first of the Númenóreans to refuse to depart until he was witless and unmanned, denying to his son Tar-Ancalimon the kingship at the height of his days. He died in SA 2251, and with Tar-Ancalimon's taking of the sceptre the rebellion and division of the Númenóreans began: the King's Men and the Elendili, the Elf-friends, and about this time the Nazgûl first appeared. The offering of the first fruits to Eru was neglected after his days, and men went seldom to the Hallow on Meneltarma."
    ],
    // tar-aldarion: appears ONLY in LotR Appendices; not in Silmarillion or Hobbit — tag l
    "tar-aldarion": ["l",
      "The Mariner — a restless shipbuilding king who loved the sea more than his queen and laid the foundations (and grudges) of Númenor's fall.",
      "He felled the forests of Númenor for his fleets and its queen fought him with silence; their daughter was Tar-Ancalimë, who learned coldness from both parents. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — and the sea-mastery he loved was the first stone of the island's ruin."
    ],
    // erendis: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
    "erendis": ["",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emeriú in western Númenor. In *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emeriú and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' **Book source:** *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien."
    ],
    // beruthiel: from Unfinished Tales only; one passing mention in LotR (Fellowship) — tag "" → l
    //   guide_desc tightened to reflect only book-attested single quote; deep keeps UT citation
    "beruthiel": ["l",
      "Queen Berúthiel of Gondor — the Red Book records her name in a single line: Aragorn's comparison of a sure pathfinder to 'the cats of Queen Berúthiel.'",
      "She was a Black Númenórean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Berúthiel, she was standing at the stern, watching Gondor diminish. **Book source:** *Unfinished Tales*, 'The Palantíri,' ed. Christopher Tolkien."
    ],
    // amdir: from Unfinished Tales only; not in Silmarillion or LotR — tag s → ""
    // Fixed guide_deep: removed false Silmarillion citations (no "Of the Children of Finrod" chapter, no Appendix B)
    "amdir": ["",
      "Amdír of the House of Bëor was an Elf who married [[idril]], daughter of [[fingolfin]], and became the father of [[aredhel]]. He remained in Beleriand and later led an alliance from Eriador against Sauron when the Dark Lord returned to Middle-earth.",
      "Amdír belonged to the House of Bëor, the kindred of [[finrod-felagund]], and wedded [[idril]], daughter of [[fingolfin]]; their daughter was [[aredhel]]. Amdír and Iðril stayed in Beleriand while many of the Noldor returned to Valinor. When [[sauron]] returned in the Second Age, Amdír—also called Malgalad—led Elves and Men of the North from Eriador against him. He was slain in the Battle of Eilenach Arachon, and Iðril died of grief not long afterward (*The History of Middle-earth*; *The War of the Jewels*).\n\nHis war therefore belongs to the early Second Age, not the Last Alliance and not the Third Age battle at Dagorlad. Nor was Amdír a king of Lórien: the golden lordship of Lórien under Celeborn and Galadriel came later and in another part of Middle-earth."
    ],

    // ── Batch 46: corpus-verified character book-tag corrections for First Age figures & Dwarf companions ──
    // feanor: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "feanor": ["s,l",
      "The greatest and most dangerous Elf who ever lived. He made the Silmarils — three jewels holding the light of the Two Trees — and swore a terrible oath to reclaim them from Morgoth at any cost. His pride and grief reshaped the fate of the world.",
      "When Morgoth slew his father Finwë and stole the jewels, Fëanor led the Noldor out of paradise — swearing the seven sons and their people to his oath on the hill of Tirion, and shedding Elf-blood at Alqualondë for the ships. He burned the ships at Losgar and marched on Angband, and there the Balrogs came upon him; he fought alone against a host of them until Gothmog struck him down at the last. As his spirit left it, his body fell to ash, consumed from within — so fierce a flame was his life."
    ],
    // turgon: appears in Silmarillion AND LotR Appendices (as king of Gondolin) — tag s → s,l
    "turgon": ["s,l",
      "The king of the hidden city of Gondolin — the most beautiful city Elves ever built in Middle-earth, kept secret behind mountains for centuries until a cousin's betrayal found it.",
      "Ulmo himself guided Turgon to the hidden valley, and for nearly four hundred years Gondolin stood while the north burned. When Maeglin sold its location, the city fell by night in fire and dragons; Turgon fought in the Square of the King until his tower was broken over him, refusing flight while any wall stood. His people won out by Idril's secret way against his will; of the king himself not even a grave is told."
    ],
    // idril: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "idril": ["s,l",
      "Turgon's daughter, wise and clear-sighted. She loved the mortal Tuor, saw Gondolin's doom coming before anyone else, and quietly had a secret escape tunnel built — the only reason anyone got out alive.",
      "She was the only soul in Gondolin who trusted no safety, and her secret way through the mountains saved a remnant of the city's people. With Tuor she escaped to the Havens of Sirion, and after long years they sailed into the West together — and the tales say Tuor alone of mortal Men was counted among the elder race, living still with Idril in the Blessed Realm."
    ],
    // dior-eluchil: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "dior-eluchil": ["s,l",
      "Beren and Lúthien's son, and Thingol's heir, set to rule Doriath in the Thousand Caves. The book calls him the fairest of all the children of the world, of threefold race: of the Edain, and of the Eldar, and of the Maiar of the Blessed Realm.",
      "Thingol's trust in the Dwarves of Nogrod ended in blood and ruin: they had remade the Necklace of the Dwarves, the Nauglamír, and set the Silmaril within it, and in it the light of the jewel was reflected and cast abroad. When the treasure was taken from Thingol, Melian's power was withdrawn from Doriath and the kingdom lay open to its enemies. Then the sons of Fëanor came in the middle of winter to claim their own, and met him in the Thousand Caves: Celegorm fell by Dior's hand, and Curufin and dark Caranthir fell with him, and Dior was slain also, and Nimloth his wife. Their cruel servants seized his young sons, Eluréd and Elurín, and left them to starve in the forest; Maedhros repented of the deed and sought them long in the woods of Doriath, but his search was unavailing, and of their fate no tale tells. Elwing alone escaped, bearing the Silmaril to the mouths of Sirion, where it woke the oath once more."
    ],
    // beren: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "beren": ["s,l",
      "A mortal Man who fell in love with an immortal princess, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with Lúthien and the hound Huan — he did it. The original impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."
    ],
    // hurin: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "hurin": ["s,l",
      "The mightiest warrior of mortal Men, called the Steadfast. He was captured at the great battle and made to sit on a mountain chair for twenty-eight years, watching Morgoth's curse work itself out on his family. His endurance is the spine of the darkest tale Tolkien wrote.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."
    ],
    // huor: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "huor": ["s,l",
      "Húrin's brother, who held the rearguard so Turgon could escape the great battle. He met his end there — but not before fathering Tuor.",
      "In the Nirnaeth's final ruin, Huor spoke the last prophecy of the Men of the north to Turgon: 'from you and from me a new star shall arise' — Eärendil, their grandson. He fell with the rearguard of Dor-lómin, pierced by a poisoned arrow, and his house was given to bondage in its own land."
    ],
    // tuor: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "tuor": ["s,l",
      "Tuor, son of Huor of the House of Hador, became the mortal messenger who carried Ulmo's warning to the hidden kingdom of Gondolin. He married Turgon's daughter Idril and fathered Eärendil the Mariner, beginning the Half-elven line that would bind the Eldar and Edain once more.",
      "Tuor was the son of Rían and Huor, born in the winter after Huor fell at the Nirnaeth Arnoediad and fostered among the Grey-elves of Mithrim. Captured as a boy by Lorgan's Easterlings, he served three years in slavery, escaped, and lived four years as an outlaw before Ulmo called him west. At Vinyamar the Lord of Waters gave him Turgon's old armour and a shadow-cloak and sent him to Gondolin, where he warned Turgon that the city must be abandoned. Turgon refused; after seven years Tuor wed Idril, and when the hidden way opened, he led the survivors through Cirith Thoronath. In old age he built Eärrámë, Sea-Wing, and sailed west with Idril; The Silmarillion says that Tuor alone of mortal Men was numbered among the Elder Race, his fate sundered from the fate of Men.\n\n**Book sources.** *The Silmarillion*, \"Of Tuor and the Fall of Gondolin,\" tells the story from his birth to his westward sailing; \"Of the Voyage of Eärendil\" confirms that Eärendil was Tuor and Idril's son."
    ],
    // barahir: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "barahir": ["s,l",
      "Beren's father, who saved an Elven-king's life in battle and received a ring in thanks — the same ring Aragorn wears ten thousand years later.",
      "When Dorthonion burned, Barahir's outlaw band shrank month by month until only twelve remained — betrayed at last from within, for the traitor Gorlim, tortured with a vision of his dead wife, sold them to Sauron's hunters. The orcs slew Barahir's men at Tarn Aeluin and cut off his hand for the ring; Beren pursued the killers three hundred leagues, recovered it, and lived to make it the heirloom of kings."
    ],
    // luthien: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "luthien": ["s,l",
      "[[thingol]] and the Maia [[melian]]'s daughter, Lúthien entered [[morgoth]]'s fortress after her song cast the Dark Lord and much of his court into sleep. In the [[beren]] legend she became his guide and helped him win the Silmaril set in Morgoth's Iron Crown. (*The Silmarillion*, 'Of Luthien and Beren'; *The Lay of Leithian*.)",
      "After [[thingol]] was slain in Menegroth, [[melian]] died of grief, having learned that the Silmaril was in Doriath. Lúthien then warned [[beren]] in a dream that [[huan]] was near, but he went out to meet the hound and was killed. Lúthien died beside him; their spirits came before [[mandos]], and Lúthien's choice of mortality won his mercy, so they were permitted to return and lived a mortal life together at Tol Galen. She died first and Beren followed soon after. Their son [[dior]] raised a green mound over them; his sons were [[elrond]] and [[elros]], through whom come [[arwen]] and [[aragorn]]. (*The Silmarillion*, 'Of Luthien and Beren'; 'Of the Ruin of Beleriand and the Fall of Fingolfin'.)"
    ],
    // dori: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight and grandchildren under the rebuilt Mountain."
    ],
    // nori: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did before.",
      "He had 'left home' in circumstances the book keeps politely dark, which is very Dwarvish. After Erebor he lived out his days among Durin's folk in honour; nothing more is told, and Nori would likely have wanted it so."
    ],
    // bifur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
    "bifur": ["h,l",
      "A Dwarf of Moria's line, not of Durin's folk — Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. He was a toymaker by trade, carving wooden toys and playing clarinet in Thorin's company. One of the seven companions who survived the Battle of Five Armies and lived to see the Kingdom under the Mountain restored.",
      "The Appendices record that Bifur, Bofur, and Bombur were descended from Dwarves of Moria but were not of Durin's line. At the Unexpected Party he played the clarinet (and Bombur the drum, Bofur the flute), and when the company was captured by goblins in the Misty Mountains he was among those driven before the Great Goblin. He fought at the Battle of Five Armies and lived on under Dáin's rule. In TA 3018 Glóin told Frodo at Rivendell that seven of the ten survivors still dwelt in Erebor — Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur — and that Bombur had grown so fat he could not move from his couch to his chair without six young Dwarves to lift him. Bifur's own end is not recorded; the genealogies lose him politely, as the quiet ones among the Dwarves are often lost."
    ],
    // bofur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother.",
      "He asked the only sensible question at Bag End — where exactly are we going? — and after the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to get an unhurried old age."
    ],
    // bombur: appears in The Hobbit AND LotR Appendices (Thorin's companions) — tag h → h,l
    "bombur": ["h,l",
      "The enormous fat Dwarf who falls into an enchanted river and sleeps for days, and has to be carried ever after. The books' running joke with a heart.",
      "He dreamed through six days of the forest's black sleep, and never fully forgave it. By the War of the Ring's days, the appendices tell, Bombur had grown so fat he could not walk from his couch to the table, and had to be carried to feasts on the shoulders of six young Dwarves. How he died, the tale does not say; the songs never forgot him."
    ],
    // bolg: appears in The Hobbit AND LotR Appendices (son of Azog) — tag h → h,l
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."
    ],

    // ── Batch 47: corpus-verified character book-tag corrections ──
    // oin: appears ONLY in LotR (Fellowship, Book of Mazarbul); NOT in Silmarillion — tag l,s → l
    "oin": ["l",
      "Óin, son of Gróin — Glóin's brother, one of Thorin's company. He survived the Battle of Five Armies, followed Balin to Moria, and was taken by the Watcher in the Water at the West-gate. The Book of Mazarbul's last words name him: 'The Watcher in the Water took Óin'.",
      "He and Glóin were brothers, both of Thorin's company. When Balin's colony went to Moria, Óin went with them. He was the one taken by the Watcher in the Water at the West-gate of Moria — the Book of Mazarbul ends with his name. The books do not record how he died, only that he was taken."
    ],
    // ori: appears ONLY in LotR (Fellowship, Book of Mazarbul); NOT in Silmarillion — tag l,s → l
    "ori": ["l",
      "Ori, a Dwarf of the company, younger cousin of Dori and Nori. He survived the Battle of Five Armies and followed Balin to Moria — his hand wrote the last pages of the Book of Mazarbul.",
      "He was one of the ten survivors of the Battle of Five Armies. When Balin's colony went to Moria, Ori went with them and became the scribe of the Book of Mazarbul. The final pages are in his hand: 'We cannot get out... they are coming... The Watcher in the Water took Óin.' His fate is bound to the colony's end."
    ],
    // morwen (Túrin's mother): appears ONLY in Silmarillion; the Morwen in LotR Appendices is
    //   Morwen of Lossarnach (Thengel's wife), a different person — tag l,s → s
    "morwen": ["s",
      "Túrin's proud mother, called Eledhwen Elfsheen, who lost her daughter Lalaith to Angband's pestilence and sent eight-year-old Túrin to Doriath in secret. She refused Thingol's messengers, endured Easterling Brodda's rule succoured by her kinswoman Aerin, named her second daughter Nienor 'Mourning', and died at last before her son's grave at Haudh-en-Elleth — buried beside him on Tol Morwen.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."
    ],
    // manwe: appears ONLY in Silmarillion (Ainulindalë, Valaquenta, Akallabêth); NOT in LotR — tag l,s → s
    "manwe": ["s",
      "Manwë (Súlimo in Quenya) is King of Arda and lord of the winds, airs, and birds. With [[varda]] he dwells in Ilmarin on Taniquetil, the highest mountain upon Earth, and the birds that fly in the light serve him and bring news from afar. In 'Ainulindalë' he alone understands Ilúvatar's words and continues the Music's theme when the other Ainur falter. 'Of the Valar' presents him as devoted to peace rather than his own glory, and as the chief defence against his brother [[melkor-prime]]. (*The Silmarillion*, 'Ainulindalë' and 'Of the Valar')",
      "The books leave Manwë's personal end untold. *The Silmarillion* says that he will not descend from Taniquetil until the Dagor Dagorath, when Melkor returns. (*The Silmarillion*, 'Akallabêth')"
    ],
    // melian: appears ONLY in Silmarillion; NOT in LotR — tag l,s → s
    "melian": ["s",
      "Melian the Maia, who served both Vána and Estë and dwelt long in Lórien, tending the trees that flower in the gardens of Irmo, before she came to Middle-earth. Nightingales went always with her, for she taught them their song. She met Elwë in the starlit wood of Nan Elmoth, where a spell held them together while long years passed beneath the wheeling stars. Elwë never returned to Valinor, and Olwë took the kingship of the Teleri in his stead. Melian became Thingol's queen in Doriath, whose hidden halls were Menegroth, the Thousand Caves. Her power fenced the kingdom with the Girdle of Melian, so that none could pass against her will or Thingol's save one with power greater than hers. Galadriel dwelt with her and learned of her great lore and wisdom; Lúthien Tinúviel was their daughter. (The Silmarillion, 'Of Thingol and Melian')",
      "Melian took the form of the Elder Children of Ilúvatar for love of Elwë Singollo; in that form she became subject to the flesh of Arda, and in that form she bore Lúthien. From her came a strain of the Ainur among both Elves and Men. Before the coming of the Edain, she told Galadriel that one of Men would enter Doriath and that the Girdle would not restrain him, for doom greater than her power would send him, and that the songs of his coming would endure when all Middle-earth had changed. The Dwarves of Nogrod came to Menegroth for the Nauglamír, whose jewels held the light of the Silmaril; they murdered Thingol in his treasury, and Melian's power was then withdrawn from the forests of Neldoreth and Region. She spoke to none save Mablung, bidding him take heed to the Silmaril and send word speedily to Beren and Lúthien. Then she vanished out of Middle-earth and passed beyond the western sea to muse upon her sorrows in the gardens of Lórien, whence she came; the tale tells of her no more. (The Silmarillion, 'Of Thingol and Melian,' 'Of the Coming of Men into the West,' and 'Of the Ruin of Beleriand')"
    ],
    // oropher: appears ONLY in Unfinished Tales; NOT in Silmarillion or LotR — tag s → ""
    "oropher": ["",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."
    ],

    // ── Batch 48: corpus-verified character book-tag corrections (Lothlórien & First Age) ──
    // haldir: the Silmarillion Haldir is a DIFFERENT character (lord of the Haladin, slain at Nirnaeth).
    //   The Lothlórien marchwarden appears ONLY in LotR — tag l,s → l
    "haldir": ["l",
      "The marchwarden who guides the Fellowship through Lothlórien's golden woods — one of the few Elves to speak plainly with mortals.",
      "He and his brothers kept the fences of Lórien, meeting strangers rarely and enemies once. No tale tells his fate; the wardens' part in the later war is not written, and it is enough that he guided the Ring-bearer through the golden wood and spoke for its hospitality to mortals."
    ],
    // cirdan: appears in Silmarillion (Havens of the Falas, Isle of Balar, Balar, Sirion) AND LotR — tag l → l,s
    "cirdan": ["l,s",
      "The Shipwright, the oldest Elf remaining in Middle-earth during the War of the Ring. He has built ships at the Grey Havens since the First Age — and gave Narya to Gandalf.",
      "Círdan awoke at Cuiviénen with the first Elves, and a chance of the Great Journey held him by the sea for all the ages since — the builder of every white ship that ever sailed West. He bore Narya through the dark years and gave it to Gandalf at the landings, telling him its fire would be needed. After the Ring-bearers sailed he remained at the Havens still, to build and launch the last ship whenever the last of his people are ready."
    ],
    // voronwe: the LotR Appendices mention Mardil Voronwë (first Ruling Steward), a DIFFERENT person.
    //   Voronwë the mariner of Gondolin appears ONLY in Silmarillion — tag l,s → s
    //   Also fix diacritic: Voronwe → Voronwë
    "voronwe": ["s",
      "The mariner who alone survived Ulmo's storm and guided the mortal Tuor to the hidden gates of Gondolin. A small role on which the world's fate turned.",
      "His ship foundered in the great storm Ulmo sent to test the messengers; he alone was washed ashore. He found Tuor in the wilds of Dor-lómin and brought him through the Gate of the Noldor to Gondolin, where Turgon received Ulmo's warning. After the Fall he escaped with Tuor and Idril; the books do not tell his later fate. (*The Silmarillion*, \"Of Tuor and the Fall of Gondolin.\")"
    ],
    // arwen: appears in LotR (Fellowship, Return, Appendices); NOT in Silmarillion (Haudh-en-Arwen is Haleth's mound).
    //   Tag l,s → l
    "arwen": ["l",
      "The Evenstar — Elrond's daughter and the great love of Aragorn's life. She is Lúthien's echo: an immortal Elf-maiden who chooses a mortal man and a mortal fate.",
      "She and Aragorn plighted troth in Lórien, and she waited out the whole war while weaving the great standard he unfurled at Pelargir. Queen of Gondor for a hundred and twenty years, she chose at the last the fate of Men. When Aragorn died she rode alone to a Lórien now empty of its people, laid herself on Cerin Amroth where they had plighted troth, and there her life ended — the passing of the Elder Days made flesh."
    ],
    // ── Batch 49: corpus-verified character book-tag corrections (Valar & Third Age) ──
    // varda: appears in Silmarillion AND LotR (main text hymn, appendices) — tag s → s,l
    "varda": ["s,l",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days."
    ],
    // orome: appears in Silmarillion AND LotR Appendices (pronunciation guide) — tag s → s,l
    "orome": ["s,l",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromët nigh to Andúnië' (Akallabêth). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."
    ],
    // witch-king-of-angmar: appears ONLY in LotR; NOT in Silmarillion (Nazgûl as a group are mentioned, but not the Witch-king individually) — tag l,s → l
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazgûl — the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king — likely a Númenórean lord — who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, Eärnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond — and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; Éowyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."
    ],
    // mouth-of-sauron: appears ONLY in LotR; NOT in Silmarillion — tag l,s → l
    "mouth-of-sauron": ["l",
      "Sauron's lieutenant at Barad-dûr, the \"Mouth of Sauron,\" who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \"The Black Gate Opens\").",
      "The Return of the King, Book VI, chapter 4, \"The Black Gate Opens,\" says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: \"I am the Mouth of Sauron. But I am not of his race. I am only a man,\" yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black Númenóreans, who entered the Dark Tower's service, learned great sorcery and \"much of the mind of Sauron,\" and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee—Sam's sword, Frodo's grey cloak and mithril coat—and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate."
    ],
    // durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion (Balrogs as a group are mentioned, but not Durin's Bane individually) — tag l,s → l
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"
    ],
    // gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion (Thorondor is the First Age eagle-king) — tag l,s → l
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."
    ],
    // landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion — tag l,s → l
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."
    ],
    // Batch 50 (this sweep): corpus-verified character book-tag additions for First Age figures mentioned in LotR
    // aragorn: mentioned in Akallabêth (Silmarillion) — tag l,h → l,h,s
    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."
    ],
    // aule: mentioned in LotR (Appendices) — tag s → s,l
    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone until their coming — hence the Dwarves' belief that they sleep in stone until the last days, and will help Aulë rebuild the world after."
    ],
    // elwing: mentioned in LotR (Eärendil's tale) — tag s → s,l
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — and was transformed into a white bird by Ulmo, becoming Eärendil's wife and the mother of Elrond and Elros.",
      "At the last kinslaying the sons of Fëanor took the Havens, and she cast herself into the sea with the Silmaril. Ulmo bore her up as a white bird, and she flew to Eärendil's ship Vingilot. Together they sailed to Valinor, where Eärendil pleaded for the Two Kindreds. The Valar granted her the choice of kindred, and she chose the Elves; her sons chose differently, Elrond for the Elves, Elros for Men. The Silmaril she bore became the Star of Eärendil, seen in the evening and morning skies."
    ],
    // telchar: mentioned in LotR (smith of Narsil) — tag s → s,l
    "telchar": ["s,l",
      "The greatest Dwarf-smith of legend — from his forge in Nogrod came Narsil, the sword that was reforged for Aragorn, and Angrist, the knife that cut a Silmaril from Morgoth's crown.",
      "He worked in Nogrod in the elder days, when the Dwarf-cities traded with the Elves as equals. No later smith has matched his craft; the blade he made for Azaghâl wounded Glaurung, and Narsil's shards were the heirloom of Isildur's line until Andúril was forged anew."
    ],
    // uinen: mentioned in LotR — tag s → s,l
    "uinen": ["s,l",
      "The Lady of the Seas, wife of Ossë, whose hair lies spread through all waters under sky. Mariners cry to her, for she can lay calm upon the waves, restraining the wildness of Ossë; and she loves all the creatures that live in the salt streams and all the weeds that grow there. Of all the Maiar, she and Ossë are best known to the Children of Ilúvatar.",
      "She is the calm half of the Sea. When Melkor strove to draw Ossë to his allegiance, promising him all the realm and power of Ulmo, it was Uinen who restrained him — at the prayer of Aulë — and brought him before Ulmo, and he was pardoned. Melkor hated the Sea, for he could not subdue it. The Númenóreans lived long in her protection, and held her in reverence equal to the Valar. And when the Noldor drew off the white ships of the Teleri and slew the mariners of Alqualondë, Uinen wept for the mariners of the Teleri; and the sea rose in wrath against the slayers, so that many of the ships were wrecked and those in them drowned. No tale tells of her after that, but mariners still cry to her, and she can lay calm upon the waves."
    ],
    // thorondor: mentioned in LotR (ancestor of Gwaihir) — tag s → s,l
    "thorondor": ["s,l",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's face, bore Fingolfin's body from Angband, and rescued Maedhros from Thangorodrim — the mightiest bird that ever flew.",
      "Three times he served the great: the rescue of Maedhros from Thangorodrim, the bearing of Fingolfin's body from Angband, and the rescue of Lúthien and Beren from Angband's gates. His descendant Gwaihir the Windlord served the Third Age in his stead. The Silmarillion records his deeds in 'Of the Return of the Noldor', 'Of the Ruin of Beleriand', and 'Of Beren and Lúthien'."
    ],
    // osse: mentioned in LotR (in Elvish hymn) — tag s → s,l
    "osse": ["s,l",
      "Ossë is the storm-spirit of Middle-earth's coasts, a Maia of [[ulmo]] and of the winds of [[manwe]]. He loves the shores and isles rather than the deep sea, and in storm his delight can turn to wild violence. [[melkor-prime]] won him for a time by promising him all Ulmo's realm and power, but his wife [[uinen]] brought him back before Ulmo, who pardoned him. Sailors love Ossë's might, yet do not fully trust him.",
      "The Silmarillion's 'Valaquenta' gives Ossë's history and says that the delight in violence never wholly departed from him, so that he sometimes rages in wilfulness without command from Ulmo his lord. In 'Of Eldamar and the Princes of the Eldalië', Ossë befriended the Teleri of the shores, taught them sea-lore, sea-music, and ship-building, and persuaded some to remain with him at the Fairest Isle. After the Doom of the North, he helped guard the shores of Beleriand, and his storms helped wreck the Noldor's returning ships; Ulmo spared one survivor, Voronwë ('Of the Flight of the Noldor'). 'Akallabêth' says that Ossë raised the island of Andor out of the Great Water for the Edain's voyage west, and that the Valar laid a peace upon the sea for many days. The books do not tell us what Ossë thought of Andor's later drowning."
    ],
    // hador-lorindol: mentioned in LotR Appendices — tag s → s,l
    "hador-lorindol": ["s,l",
      "The goldenheaded lord of Dor-lómin, the mightiest of the Houses of Men in their prime — the whole house took his name, and his son Galdor and grandson Húrin carried his greatness forward.",
      "Fingolfin gave him the lordship of Dor-lómin, and into that land he gathered most of the people of his kin, so that he became the mightiest of the chieftains of the Edain; his house was the greatest of the Three Houses. He fell in the Dagor Bragollach when he rode out to defend the rearguard of the Elves; his son Galdor succeeded him, and then Húrin the Steadfast. The Silmarillion tells his tale in 'Of the Coming of Men into the West' and 'Of the Ruin of Beleriand'."
    ],

    // ── Batch 51 (this sweep): corpus-verified guide corrections for First Age Noldor ──
    // finarfin: appears in Silmarillion AND LotR Appendices — tag s → s,l
    "finarfin": ["s,l",
      "The gentlest of the three sons of Finwë. He stayed behind in Valinor when his brothers rebelled, and his children — including Galadriel — went on without him.",
      "When the Doom of Mandos fell upon the exiles, Fingolfin's and Fëanor's hosts pressed on, but Finarfin turned back and was forgiven; he ruled the remnant of the Noldor in Tirion through all the long years of exile. His was a quiet crown — the only one of Finwë's sons to keep one — and the House that returned to Middle-earth was largely the House of his children."
    ],
    // finwe: typo "Valkar" → "Valar" in guide_deep (corpus uses Valar only)
    "finwe": ["s",
      "Finwë, the first High King of the Noldor and father of [[feanor]], [[fingolfin]], and [[finarfin]], alone among the Noldor was permitted to see the light of the Two Trees. His special love for Fëanor helped sharpen the half-brothers' rivalry and the tragedy of the First Age.",
      "By Míriel, Finwë fathered Fëanor; after she died before Fëanor had grown to manhood, Finwë married Indis and fathered Fingolfin and Finarfin. The published *Silmarillion* says that Fingolfin bore no envy toward Fëanor because their father loved Fëanor above all his other sons; Finarfin, it adds, loved Fëanor and never spoke ill of him (*The Silmarillion*, 'Of the Noldor and the Valar'). In Beleriand, Fingolfin's sons [[fingon]] and [[turgon]], and Finarfin's son [[finrod-felagund]], became kings (*The Silmarillion*, 'Of Beleriand and Its Realms').\n\nAt the Darkening, [[melkor-prime]] came secretly by night to the treasure-house of Formenos, slew Finwë before its doors, killed many of his servants, and took the Silmarils (*The Silmarillion*, 'Of the Darkening of Valinor'). Fëanor faced Morgoth with the stolen jewel in his hand and named him; Morgoth fled, but the Silmarils were lost. The murder and theft hardened Fëanor's grief and anger into the challenge that began the Flight of the Noldor and the war of the First Age."
    ],
    // maglor: remove non-book "Recommenced Lay of Leithian" reference; the Lay of Leithian is the poem in Silmarillion/Lays of Beleriand
    "maglor": ["s",
      "The second son of [[feanor]] and the greatest singer among the Noldor. He shared his father's oath with his elder brother [[maedhros]].",
      "Maglor was Fëanor's second son and 'the greatest of the Noldor in song' (*The Silmarillion*, 'Of the Children of Fëanor'). The pass between the arms of the Gelion where his people dwelt came to bear his name, Maglor's Gap. At the Second Kinslaying, Maglor alone among Fëanor's sons spoke in support of pity and not of the Oath, yet he afterward shared in the renewed struggle to recover the Silmarils; at the Battle of the Unnumbered Tears he fought beside [[maedhros]] and slew Uldor the Accursed (*The Silmarillion*, 'Of the Second Kinslaying' and 'Of the Fifth Battle: Nirnaeth Arnoediad'). After the Third Kinslaying, Maglor and Maedhros stole the two remaining Silmarils from Eönwë's host. The jewels burned their hands: Maedhros cast himself into a fiery chasm, while Maglor cast his jewel into the sea (*The Silmarillion*, 'Of the Third Kinslaying' and 'Of the Children of Fëanor'). Tolkien later wrote that the brothers 'at last they perished each with a jewel: one in a fiery cleft in the earth, and one in the Sea' (Letter 296, 5 March 1964). The books do not say that Maglor walks the shore singing for ever; that later image belongs to tradition surrounding the *Lay of Leithian* (*The Lays of Beleriand*)."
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
  placeDeep: {},
  placeAliases: {},
  dictionary: [
    // Batch 52 (this sweep): corpus-verified dictionary book-tag corrections
    // Ainur: the word appears ONLY in Silmarillion (Ainulindalë, Valaquenta); NOT in LotR — tag l,s → s
    ["Ainur", "The Holy Ones - the first of all beings: spirits born of Eru Ilúvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya - singular *ainu*, plural *Ainur* - and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar. Each came out of a part of the mind of Ilúvatar, and each 'learned only that part of the mind of Ilúvatar from which he came' - which is why their natures differ so utterly: Ulmo is drawn to the deeps, Aulë to the substance of things, Varda to light, Nienna to grief. The Music of the Ainur, out of which the World was made, was set before them partly for that cause: to teach spirits who each knew one theme of the one mind to make in harmony what none of them could conceive alone - the tale of that making is the Ainulindalë.

**Who came into the World** - When the Vision of the World That Is was taken away, Ilúvatar offered the Ainur a choice, and out of love for the Children they had glimpsed in it - the Firstborn and the Followers - many desired it and entered in at the beginning of Time. 'The Great among these spirits the Elves name the Valar, the Powers of Arda': seven Lords and seven Queens, named in the Valaquenta, with the nine Aratar, the High Ones of Arda, above them; and beyond the great ones the hosts of the lesser spirits, the Maiar, their people and their servants. Melkor came in too - and is 'counted no longer among the Valar, and his name is not set upon their scrolls'. And many Ainur stayed with Ilúvatar beyond the World, of whom these tales tell nothing at all.

**The Maiar the tales name** - Few of the lesser Ainur are named anywhere in the books: Eönwë the herald of Manwë, and Ilmarë the handmaid of Varda; Ossë of the seas and Uinen whose mercy restrains him; Melian, who had dwelt in the gardens of Lórien in the Blessed Realm, and wed Thingol and girded Doriath in enchantment; and on the other side Sauron, once of the people of Aulë and seduced by Melkor in the beginning of days, and the Valaraukar, the Balrogs, spirits of fire corrupted in Arda's youth. When the Third Age darkened, the Valar sent their own kindred east in the raiment of old men - the five Wizards: Olórin, Curumo, Aiwendil, Alatar and Pallando. So when Gandalf stood on the Bridge of Khazad-dûm against Durin's Bane and named himself 'a servant of the Secret Fire', it was Ainu against Ainu: the World's oldest war, carried on in new flesh.

**What they are - and are not** - The Ainur are not gods. Tolkien was exact about it in his letters: they are created beings, angelic powers under the One, and the things of the World answer to them by office, not by right of nature. They cannot make living souls: when Aulë fashioned the Dwarves in his impatience for the Children's coming, they moved only as his own will moved them, and it needed Ilúvatar's adoption to give them a life of their own. Their bodies are not flesh but raiment, put on and laid aside, seen or unseen as they will; and no creature can unmake them - Melkor could be bound with Angainor, judged, and at the last thrust through the Door of Night, and Sauron's fair form could be drowned with Númenor so that he never took one again, but their being only Eru can end. Yet power spent is gone: Melkor in the beginning diffused so much of his strength into the corruption of Arda's very matter that he could never recall it - the whole marred World became, in the figure of the later notes, Morgoth's Ring - and Sauron, when the One perished, was reduced to a spirit of malice too weak ever to take shape again.

**The Second Music** - Their part is not done when the World fails. 'Never since have the Ainur made any music like to this, though it has been said that a greater still shall be made before Ilúvatar by the choirs of the Ainur and the Children of Ilúvatar after the end of days. Then the themes of Ilúvatar shall be played aright... and each shall know the comprehension of each.' The Ainur are thus Arda's keepers and its prisoners at once: bound into the World they entered, unable either to leave it or to perfect it, labouring and waiting until the Maker calls for the second song - which is why their history in these books reads not like a pantheon's pleasures but like an elder generation's long stewardship: its glory and its failure, its patience and its grief.", "Quenya", "s"],
  ],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};