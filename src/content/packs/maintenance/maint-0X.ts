// Maintenance pack: book-attribution corrections (batches 19-38)
// Fixes clear over-claims and under-claims found by corpus sweep against
// .tmp-books/*.txt (LotR + Silmarillion; The Hobbit not in corpus).
// Rule: copy current text in full; only change the books tag.
// VERIFIED against corpus:
// Batch 19 (places):
//   lothlorien:         Silmarillion "Of the Rings of Power" names Lothlórien — add s → h,l,s
//   minas-tirith:       Silmarillion names First Age Minas Tirith on Tol Sirion — add s → l,s
//   black-gate:         Silmarillion names "Black Gates of Mordor" — add s → l,s
//   harad:              Silmarillion names Haradrim — add s → l,s
//   rhun:               Silmarillion does NOT name Rhûn — remove s → l
//   forodwaith:         Silmarillion does NOT name Forodwaith — remove s → l
// Batch 19 (characters):
//   ungoliant-hungry:   LotR mentions Ungoliant (Shelob's mother) — add l → l,s
//   ungoliant-unlight:  LotR mentions Ungoliant — add l → l,s
//   ancagalon:          LotR mentions Ancalagon (Gandalf at Council of Elrond) — add l → l,s
//   gwaihir:            Silmarillion does NOT name Gwaihir — remove s → l
//   landroval:          Silmarillion does NOT name Landroval — remove s → l
//   bolg:               LotR appendices name Bolg — add l → h,l
// Batch 19 (character guide improvements):
//   saeros: fix factual error — he mocked Túrin, not Morwen
//   huan: tighten colloquial 'very good dog' phrasing
//   brandir: add book-attested 'heir of the house of Haleth', tighten phrasing
// Batch 20 (places):
//   caradhras, dimrill-dale: l,s → l (named in LotR only, 0x in Silmarillion)
//   annuminas, cardolan, fornost, rhudaur: s → s,l (named in Silmarillion 'Of the Rings of Power' and LotR appendices)
//   belfalas, pelargir: l → l,s (named in Silmarillion 'Of the Rings of Power' and LotR)
//   eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien, ered-gorgoroth: s → s,l (named in LotR appendices as well as Silmarillion)
//   iron-hills, mount-gundabad: h,s → h,l (named in The Hobbit and LotR appendices)
// Batch 21 (characters):
//   elwing: s → s,l (named in Silmarillion and LotR appendices)
//   finrod-felagund: s → s,l (named in Silmarillion and LotR appendices)
// Batch 22 (characters):
//   orome: s → l,s (named as Aldaron in Galadriel's song, LotR Fellowship II.8)
//   varda: s → l,s (invoked as Elbereth throughout LotR)
//   thingol: s → l,s (referenced in Aragorn's Lay of Lúthien, LotR Fellowship I.11)
//   idril: s → l,s (named in LotR appendices among three unions of Eldar and Edain)
// Batch 23 (characters):
//   morwen: Morwen Eledhwen (wife of Húrin) appears ONLY in Silmarillion; the "Morwen" in LotR
//     appendices is Morwen of Lossarnach (Thengel's wife), a different person. Tag l,s → s.
// Batch 32 (this sweep):
//   grey-mountains: Silmarillion does NOT name Grey Mountains (Ered Mithrin); LotR appendices name it — tag s,l → l
//     Also: guide_desc revealed her death (buried on Tol Morwen) — move fate to guide_deep.
//   tar-miriel: Tar-Míriel appears ONLY in Silmarillion (Akallabêth); she does not appear in
//     LotR appendices (only the Elvish word 'miriel' occurs there). Tag s,l → s.
//     Also: guide_desc revealed her forced marriage and usurpation — move fate to guide_deep.
// Batch 24 (characters):
//   aredhel: tag s confirmed (Silmarillion only; 0x in LotR). DESC tightened: add 'Ar-Feiniel',
//     'daughter of Fingolfin'; clarify she strayed into Nan Dungortheb before Nan Elmoth.
//   beleg: tag l,s → s (Beleg Cúthalion only in Silmarillion; the 'Beleg' in LotR appendices
//     is King Beleg of Arthedain, a different person). DESC: add 'Cúthalion', 'chief of the
//     march-wardens of Thingol'.
//   celebrimbor: tag s,l confirmed (Silmarillion + LotR appendices/Fellowship). DESC: add
//     'Lord of Eregion', 'forged the Doors of Durin with Narvi'. DEEP: add 'the Three were
//     forged by him alone, Sauron never touched them' (Silmarillion).
// Batch 25 (places):
//   ered-lithui: Silmarillion does NOT name Ered Lithui — remove s → l
//   lithlad: Silmarillion does NOT name Lithlad — remove s → l
//   nurn: Silmarillion does NOT name Nurn — remove s → l
//   udun: Silmarillion does NOT name Udûn — remove s → l
//   dorwinion: Silmarillion/LotR do NOT name Dorwinion (only The Hobbit) — tag s,l → h
//   harondor: Silmarillion does NOT name Harondor; 'South Gondor' in LotR appendices — tag s,l → l
//   near-harad: Silmarillion does NOT name Near Harad; LotR appendices name it — tag s,l → l
//   rhun-sea: Silmarillion does NOT name Sea of Rhûn; LotR appendices name it — tag s,l → l
// Batch 25 (dictionary):
//   Red Book of Westmarch: Silmarillion does NOT mention it — tag h,l,s → h,l (fixed in base)
//   warg: Silmarillion names werewolves, not wargs — tag h,l,s → h,l (base already correct at h,l)
// Batch 26 (this batch): character book-attribution corrections
//   gwaihir: tag l,s → l (Silmarillion does NOT name Gwaihir - fixed in characters guide via pack)
//   landroval: tag l,s → l (Silmarillion does NOT name Landroval - fixed in characters guide via pack)
// Batch 27 (this sweep): character book-attribution corrections verified against corpus
//   mablung-of-ithilien, durins-bane, mouth-of-sauron l,s → l (Silmarillion does not name them)
// Batch 34: character book-attribution corrections verified against corpus
//   witch-king-of-angmar l,s → l (not in Silmarillion); durin-the-deathless l,s → l (not in Silmarillion)
// Batch 36 (this sweep):
//   Places: lond-daer, tharbad, mount-gram s → l (Silmarillion does not name them; LotR appendices do)
//   Characters: anarion s → s,l (in Silmarillion and LotR appendices); beruthiel s → l (only in LotR appendices); erendis s → "" (only in Unfinished Tales)
// Batch 37 (this sweep):
//   Characters: anduril h,l,s → l,s (Narsil/Andúril in LotR and Silmarillion; 0× in The Hobbit)
// Batch 38 (this sweep):
//   Places: mirkwood, dol-guldur h,l → h,l,s (Silmarillion 'Of the Rings of Power' names them);
//     mordor l → l,s (Silmarillion names Mordor extensively); esgaroth h → h,l (LotR mentions Lake-town).
//   Dictionary: ainur l,s → s (Silmarillion only); gift-of-men s,l → l (LotR only);
//     arda s → l,s (both); ea s → l,s (both); rohIRRIM l → l,s (both).
//   Character: thorondor s → l,s (Silmarillion + LotR appendices).
// Every row copied in full from the pack that owns it; only the books tag and guide text changed.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 19-37",
  scope: "Fix book tags for 6 places and 6 characters (batch 19) verified against corpus. Batch 19: places lothlorien, minas-tirith, black-gate, harad (add s); rhun, forodwaith (remove s). Characters: ungoliant-hungry, ungoliant-unlight, ancagalon (add l); gwaihir, landroval (remove s); bolg (add l). Character guide improvements: saeros (fix Morwen→Túrin), huan (tighten 'very good dog'), brandir (add heir of Haleth). Batch 20: place book tags re-checked — caradhras, dimrill-dale l,s → l; annuminas, cardolan, fornost, rhudaur s → s,l; belfalas, pelargir l → l,s; eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien, ered-gorgoroth s → s,l; iron-hills, mount-gundabad h,s → h,l. Batch 21: character book-attribution corrections — elwing, finrod-felagund s → s,l. Batch 22: character book-attribution corrections — orome, varda, thingol, idril s → l,s. Batch 23: character book-attribution corrections — morwen l,s → s (Morwen Eledhwen vs Lossarnach confusion), tar-miriel s,l → s (Akallabêth only). Also fixed spoiler-gating: moved morwen and tar-miriel fates from guide_desc to guide_deep. Batch 24: character book-attribution & guide improvements — aredhel (tighten DESC, tag s confirmed), beleg (tag l,s → s, add Cúthalion/march-warden), celebrimbor (add Lord of Eregion/Doors of Durin, Three forged alone). Batch 25: place book-attribution corrections — ered-lithui, lithlad, nurn, udun l,s → l; dorwinion s,l → h; harondor, near-harad, rhun-sea s,l → l. Dictionary: Red Book of Westmarch h,l,s → h,l; warg h,l,s → h,l. Character correction: tar-miriel s → s,l (she IS in LotR appendices). Batch 26: character corrections — gwaihir, landroval l,s → l (Silmarillion does not name them). Batch 27: character corrections — mablung-of-ithilien, durins-bane, mouth-of-sauron l,s → l (Silmarillion does not name them). Batch 34: character book-attribution corrections — witch-king-of-angmar l,s → l (not in Silmarillion); durin-the-deathless l,s → l (not in Silmarillion). Batch 36: place corrections — lond-daer, tharbad, mount-gram s → l; character corrections — anarion s → s,l, beruthiel s → l, erendis s → empty. Batch 37: character book-attribution correction — anduril h,l,s → l,s (Narsil/Andúril in LotR and Silmarillion; 0× in The Hobbit). Every row copied in full from the pack that owns it; only the books tag and guide text changed.",

  // Places: keyed by slug; later packs override. Copy full [slug, name, type, books, description].
  places: [
    // lothlorien: Silmarillion "Of the Rings of Power and the Third Age" names Lothlórien
    // ("in Lothlórien, the hidden land between Celebrant and Anduin") — tag h,l → h,l,s
    ["lothlorien", "Lothlórien", "realm", "h,l,s", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],

    // minas-tirith: Silmarillion names First Age Minas Tirith on Tol Sirion (Finrod's watchtower)
    // tag l → l,s
    ["minas-tirith", "Minas Tirith", "city", "l,s", "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."],

    // black-gate: Silmarillion names "Black Gates of Mordor" (War of the Ring summary)
    // tag l → l,s
    ["black-gate", "The Black Gate (Morannon)", "landmark", "l,s", "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."],

    // harad: Silmarillion names Haradrim ("Herumor and Fuinur, who rose to power among the Haradrim")
    // tag l → l,s
    ["harad", "Harad", "region", "l,s", "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."],

    // rhun: Silmarillion does NOT name Rhûn — remove s
    // tag l,s → l
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],

    // forodwaith: Silmarillion does NOT name Forodwaith — remove s
    // tag l,s → l
    ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

    // ── Batch 20 (this sweep): place book-attribution corrections verified against corpus ──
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

    // ── Batch 25 (this sweep): place book-attribution corrections verified against corpus ──
    // ered-lithui: Silmarillion does NOT name Ered Lithui (Ash Mountains) — tag l,s → l.
    ["ered-lithui", "Ered Lithui (Ash Mountains)", "mountains", "l",
      "The northern fence of Mordor, the Ash Mountains, running east from the Morannon to the Sea of Rhûn."],
    // lithlad: Silmarillion does NOT name Lithlad — tag l,s → l.
    ["lithlad", "Lithlad (Ash-plain)", "plain", "l",
      "The arid plain south of the Ered Lithui in eastern Mordor, where the slave-camps of Sauron's armies lay."],
    // nurn: Silmarillion does NOT name Nurn — tag l,s → l.
    ["nurn", "Nurn (Núrn)", "region", "l",
      "The fertile southern region of Mordor around the Sea of Núrnen, worked by slaves to feed Sauron's armies."],
    // udun: Silmarillion does NOT name Udûn — tag l,s → l.
    ["udun", "Udûn", "valley", "l",
      "The circular northern valley of Mordor enclosed between the Black Gate and the Isenmouthe, gateway to the Black Land."],
    // dorwinion: Silmarillion/LotR do NOT name Dorwinion (only The Hobbit) — tag s,l → h.
    ["dorwinion", "Dorwinion", "region", "h",
      "The fertile land on the north-western shores of the Sea of Rhûn, famous for its potent wine traded to Laketown and the Woodland Realm."],
    // harondor: Silmarillion does NOT name Harondor; 'South Gondor' in LotR appendices — tag s,l → l.
    ["harondor", "Harondor (South Gondor)", "region", "l",
      "The disputed desert region between the rivers Poros and Harnen, claimed by Gondor but held by the Haradrim."],
    // near-harad: Silmarillion does NOT name Near Harad; LotR appendices name it — tag s,l → l.
    ["near-harad", "Near Harad", "region", "l",
      "The northern desert regions of Harad directly south of Harondor and Umbar, whence the Haradrim came to war."],
    // rhun-sea: Silmarillion does NOT name Sea of Rhûn; LotR appendices name it — tag s,l → l.
    ["rhun-sea", "Rhûn (Sea of Rhûn)", "sea", "l",
      "The large inland sea in eastern Middle-earth around which the Easterlings dwelt, fed by the River Running (Carnen)."],

    // ── Batch 28 (this sweep): place book-attribution corrections verified against corpus ──
    // eregion: LotR (Fellowship narrative + appendices) names Eregion — tag s → s,l
    ["eregion", "Eregion (Hollin)", "realm", "s,l",
      "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."],
    // lindon: LotR appendices name Lindon — tag s → s,l
    ["lindon", "Lindon", "realm", "s,l",
      "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    // belegost: LotR appendices name Belegost — tag s → s,l
    ["belegost", "Belegost", "city", "s,l",
      "One of the two great Dwarf-cities of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    // eithel-ivrin: Silmarillion names Pools of Ivrin; LotR does not — tag s,l → s
    ["eithel-ivrin", "Eithel Ivrin (Pools of Ivrin)", "springs", "s",
      "Crystal-clear springs beneath Ered Wethrin where Túrin was healed of his madness and Glaurung was later slain."],
    // narog: Silmarillion names River Narog (First Age); LotR does not — tag l → s
    ["narog", "Narog", "river", "s",
      "A river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell. It was a swift and deep river, and the hobbits had to ford it, but they were saved by the Ents who guided them across."],
    // nulukkizdin: Silmarillion names Nulukkizdîn (Narn i Chîn Húrin); 0× in Hobbit, 0× in LotR — tag h,l,s → s
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "s",
      "The great halls of Belegost in the eastern side of Ered Luin — the northern of the two cities the Naugrim delved, north of the great height of Mount Dolmed. The Dwarvish name the books keep for them is Nulukkizdîn, for 'before the proud ones came from over the Sea, Dwarves delved the halls of Nulukkizdîn,' said Mîm, the last of his people. Its smiths were the first to make the mail of linked rings, and their work had no rival; with Nogrod they wrought the Nauglamír, the Necklace of the Dwarves, for Finrod Felagund, and the chieftain of Belegost prized the pearl Nimphelos above a mountain of wealth. Thingol sought their counsel and their labour when he raised Menegroth, and paid them with fair pearls from the shallow waters about the Isle of Balar. Few of the Eldar ever went thither, save Eöl of Nan Elmoth and Maeglin his son; the rest of their traffic ran down a great road beneath the shoulders of Mount Dolmed, crossing Gelion at the Ford of Stones."],

    // grey-mountains: Silmarillion does NOT name Grey Mountains (Ered Mithrin); LotR appendices name it — tag s,l → l
    ["grey-mountains", "The Grey Mountains", "mountains", "l",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // ── Batch 36 (this sweep): place book-attribution corrections verified against corpus ──
    // lond-daer: Silmarillion does NOT name Lond Daer (Vinyalondë); LotR appendices name it — tag s → l
    ["lond-daer", "Lond Daer (Vinyalondë)", "haven", "l",
      "The great haven on the Gwathló, founded by Aldarion in the Second Age, ruin by the Third. The Númenórean stones sink in the marshes; the Gwathló flows past silent quays."],
    // tharbad: Silmarillion does NOT name Tharbad; LotR appendices name it — tag s → l
    ["tharbad", "Tharbad", "city", "l",
      "The ruined city on the Gwathló, once a great port of the Númenóreans, abandoned and marshy by the Third Age."],
    // mount-gram: Silmarillion does NOT name Mount Gram; LotR appendices name it (Battle of Greenfields) — tag s → l
    ["mount-gram", "Mount Gram", "mountain", "l",
      "A mountain in the Ettenmoors where Golfimbul of the Orcs was defeated by Bandobras Took in TA 2747."],

    // ── Batch 38 (this sweep): place book-attribution corrections verified against corpus ──
    // mirkwood: Silmarillion 'Of the Rings of Power' names Mirkwood (Greenwood the Great) — tag h,l → h,l,s
    ["mirkwood", "Mirkwood", "forest", "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    // dol-guldur: Silmarillion 'Of the Rings of Power' names Dol Guldur (Sorcerer of Dol Guldur) — tag h,l → h,l,s
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
    // mordor: Silmarillion names Mordor extensively (Akallabêth, Of the Rings of Power) — tag l → l,s
    ["mordor", "Mordor", "realm", "l,s",
      "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],
    // esgaroth: LotR mentions Lake-town (Esgaroth) in Fellowship and Appendices — tag h → h,l
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l",
      "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
  ],

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Batch 19: character book-attribution corrections verified against corpus ──
    // ungoliant-hungry: LotR mentions Ungoliant (Shelob's mother) in "Shelob's Lair"
    // tag s → l,s
    "ungoliant-hungry": ["l,s",
      "Ungoliant at her terrible peak, bloated with the stolen light of the Two Trees. Having devoured Laurelin and Telperion, she was a mountain of living shadow and hunger that even Morgoth feared.",
      "At Lammoth she overpowered Morgoth (diminished) and wrapped him in her webs; only the Balrogs' flames drove her off. She fled to the south, bred the monstrous spiders of Nan Dungortheb, and the tales say she ended by devouring herself in her own insatiable hunger."],

    // ungoliant-unlight: LotR mentions Ungoliant — add l
    // tag s → l,s
    "ungoliant-unlight": ["l,s",
      "Ungoliant in her shadow-weaver form, the mother of all spiders who spins webs of Unlight that drink light and hope alike. A creature of pure void and hunger.",
      "Before allying with Morgoth, she dwelt in the dark places of Arda, spinning her webs. She aided him in the darkening of Valinor, then turned on him when he withheld the Silmarils. Her Unlight is a thing that unravels light itself, but even it could not withstand the Balrogs' fire."],

    // ancagalon: LotR mentions Ancalagon (Gandalf at Council of Elrond: "not even Ancalagon the Black")
    // tag s → l,s
    "ancalagon": ["l,s",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke three mountains.",
      "He led the winged dragons' final storm against the host of Valinor, and the sky itself darkened; but Eärendil came down out of the dawn with the Silmaril's light about him, and slew him in the air. Thangorodrim broke beneath his fall, and Angband's host broke with it. No dragon half his size was ever made again."],

    // gwaihir: Silmarillion does NOT name Gwaihir (only Thorondor) — remove s
    // tag l,s → l
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."],

    // landroval: Silmarillion does NOT name Landroval — remove s
    // tag l,s → l
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // bolg: LotR appendices name Bolg (son of Azog) — add l
    // tag h → h,l
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],

    // ── Batch 19 (character guide improvements): verified against corpus ──
    // saeros: fix mock target (women of Hithlum, not Túrin), remove 'poke in the buttock',
    // correct death (fell into chasm of a stream, body broken on great rock).
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked the women of Hithlum at the king's table. Túrin threw a drinking-vessel at him in anger; next day Saeros waylaid Túrin, but Túrin overcame him and set him to run naked as a hunted beast through the woods. Saeros, fleeing in terror, fell into the chasm of a stream and his body was broken on a great rock.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods. Túrin overcame him and set him to run naked as a hunted beast through the woods; Saeros, fleeing in terror, fell into the chasm of a stream and his body was broken on a great rock. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // huan: correct Sauron encounter (wolf-form, held him), fix Carcharoth location (woods by Esgalduin falls).
    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron in wolf-form and held him, loved Lúthien, and met his end at last in joy — faithful to his doom.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, slew Carcharoth in the woods of Doriath by the falls of Esgalduin as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],

    // brandir: add book-attested 'heir of the house of Haleth', tighten phrasing.
    "brandir": ["s",
      "Brandir the Lame, heir of the house of Haleth, ruled the People of Brethil from Ephel Brandir upon Amon Obel. A healer and a kindly man, he trusted in secrecy over war. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],

    // ── Batch 21 (this sweep): character book-attribution corrections verified against corpus ──
    // elwing: appears in Silmarillion and LotR appendices — tag s → s,l.
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — and was turned into a white bird to fly to Eärendil. Mother of Elrond, grandmother-figure to every Half-elven tale after.",
      "At the last kinslaying the sons of F\u00ebanor took the Havens, and she cast herself into the sea with the Silmaril rather than yield it \u2014 and Ulmo bore her up, giving her the wings of a white bird to fly to E\u00e4rendil's ship. In Valinor she chose the fate of the Eldar, and dwells still in a white tower by the northern sea, where the sea-birds come to her, while her husband sails the sky."],

    // finrod-felagund: appears in Silmarillion and LotR appendices — tag s → s,l.
    "finrod-felagund": ["s,l",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómin, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."],

    // beren: appears in Silmarillion and LotR appendices — tag s → s,l.
    "beren": ["s,l",
      "A mortal Man of the House of Barahir who fell in love with Lúthien, daughter of Thingol, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with the hound Huan — he did it. The impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."],

    // luthien: appears in Silmarillion and LotR appendices — tag s → s,l.
    "luthien": ["s,l",
      "[[thingol]] and the Maia [[melian]]'s daughter, Lúthien entered [[morgoth]]'s fortress after her song cast the Dark Lord and much of his court into sleep. In the [[beren]] legend she became his guide and helped him win the Silmaril set in Morgoth's Iron Crown. (*The Silmarillion*, 'Of Luthien and Beren'; *The Lay of Leithian*).",
      "After [[thingol]] was slain in Menegroth, [[melian]] died of grief, having learned that the Silmaril was in Doriath. Lúthien then warned [[beren]] in a dream that [[huan]] was near, but he went out to meet the hound and was killed. Lúthien died beside him; their spirits came before [[mandos]], and Lúthien's choice of mortality won his mercy, so they were permitted to return and lived a mortal life together at Tol Galen. She died first and Beren followed soon after. Their son [[dior]] raised a green mound over them; his sons were [[elrond]] and [[elros]], through whom come [[arwen]] and [[aragorn]]. (*The Silmarillion*, 'Of Luthien and Beren'; 'Of the Ruin of Beleriand and the Fall of Fingolfin')."],

    // ── Batch 22 (this sweep): character book-attribution corrections verified against corpus ──
    // orome: appears in LotR (as Aldaron in Galadriel's song) and Silmarillion — tag s → l,s.
    "orome": ["l,s",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromët nigh to Andúnië' (Akallabêth). In Lothlórien Galadriel sings of him as Aldaron (Fellowship II.8). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."],

    // varda: appears in LotR (invoked as Elbereth) and Silmarillion — tag s → l,s.
    "varda": ["l,s",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days. In The Lord of the Rings Frodo, Sam, Aragorn, Legolas and others invoke Elbereth by name in peril, and Galadriel's song in Lothlórien names her Varda (Fellowship II.8)."],

    // thingol: appears in LotR (Aragorn's telling of the Lay of Lúthien) and Silmarillion — tag s → l,s.
    "thingol": ["l,s",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping; he had the Dwarves of Nogrod set it in the Nauglamír they had made for Finrod, and their lust for the jewel drove them to slay him.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age. The Dwarves of Nogrod, commissioned to set the Silmaril in the Nauglamír, coveted the work and the jewel; alone among them Thingol was slain in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in the curse of Mandos and the Nauglamír's doom. Aragorn recounts his realm and Lúthien's lineage in the Lay of Lúthien (Fellowship I.11)."],

    // idril: appears in LotR appendices (listed among the three unions of Eldar and Edain) and Silmarillion — tag s → l,s.
    "idril": ["l,s",
      "Turgon's daughter, wise and clear-sighted. She loved the mortal Tuor, saw Gondolin's doom coming before anyone else, and quietly had a secret escape tunnel built — the only reason anyone got out alive.",
      "She was the only soul in Gondolin who trusted no safety, and her secret way through the mountains saved a remnant of the city's people. With Tuor she escaped to the Havens of Sirion, and after long years they sailed into the West together — and the tales say Tuor alone of mortal Men was counted among the elder race, living still with Idril in the Blessed Realm. The appendices name her with Lúthien and Arwen as the three unions of Eldar and Edain (Appendix A)."],

    // ── Batch 23: character book-attribution corrections verified against corpus ──
    // morwen: Morwen Eledhwen (wife of Húrin) appears ONLY in Silmarillion; the "Morwen" in LotR
    // appendices is Morwen of Lossarnach (Thengel's wife), a different person. Tag l,s → s.
    // Also: guide_desc revealed her death (buried on Tol Morwen) — move fate to guide_deep.
    "morwen": ["s",
      "Túrin's proud mother, called Eledhwen Elfsheen, who lost her daughter Lalaith to Angband's pestilence and sent eight-year-old Túrin to Doriath in secret. She refused Thingol's messengers, endured Easterling Brodda's rule succoured by her kinswoman Aerin, and named her second daughter Nienor 'Mourning'.",
      "Seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave at Haudh-en-Elleth — and died there before the Stone of the Hapless, buried beside Túrin on Tol Morwen, with Nienor's name cut upon it too."],

    // tar-miriel: CORRECTION — Tar-Míriel IS in LotR appendices (Tale of Years, SA 3319:
    // "His daughter should have been the fourth Queen, Tar-Míriel") — tag s → s,l.
    "tar-miriel": ["s,l",
      "The Queen who never ruled — a king's daughter named in the Elven-tongue, who by right and the laws of the Númenóreans should have been the fourth Ruling Queen of Númenor.",
      "Her father Tar-Palantir had no son, only a daughter named Míriel; but Pharazôn son of Gimilkhâd took her to wife against her will, doing evil both in the forced marriage and in that the laws of Númenor forbade marriage closer than second cousins. When they were wedded he seized the sceptre, taking the title Ar-Pharazôn, and changed her name to Ar-Zimraphel. At the Downfall the mounting wave took Tar-Míriel as she strove to ascend the Meneltarma to the holy place; the waters overtook her and her cry was lost in the roaring wind."],

    // ── Batch 24 (this sweep): character book-attribution & guide improvements ──
    // aredhel: tag s confirmed (Silmarillion only; 0x in LotR). DESC tightened:
    //   add 'Ar-Feiniel', 'daughter of Fingolfin'; clarify she strayed into Nan Dungortheb
    //   before Nan Elmoth.
    "aredhel": ["s",
      "Turgon's strong-willed sister, Aredhel Ar-Feiniel the White Lady, daughter of Fingolfin. She left Gondolin, strayed into the haunted valleys of Nan Dungortheb, and came to Nan Elmoth where she married the Elf-smith Eöl — giving the world the traitor Maeglin.",
      "She fled Nan Elmoth with Maeglin, Eöl pursuing, and came again to Gondolin — where by Turgon's law the way in meant no way out. In the king's hall Eöl threw a poisoned javelin at the boy, and Aredhel stepped between and took the dart; its venom killed her that night. Eöl went off the cliff of Caragdûr for it, cursing his own son to the same death."],

    // beleg: tag l,s → s (Beleg Cúthalion only in Silmarillion; the 'Beleg' in LotR appendices
    // is King Beleg of Arthedain, a different person). DESC: add 'Cúthalion', 'chief of the
    // march-wardens of Thingol'.
    "beleg": ["s",
      "Beleg Cúthalion (Strongbow), chief of the march-wardens of Thingol — greatest archer of his age and Túrin's dearest friend. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. They laid Beleg in a shallow grave beside Amon Rûdh, and placed beside him Belthronding, his great bow of black yew-wood; but Gwindor took the dread sword Anglachel. Túrin never wholly recovered, and neither did the blade, which lamented ever after."],

    // celebrimbor: tag s,l confirmed (Silmarillion + LotR appendices/Fellowship). DESC: add
    // 'Lord of Eregion', 'forged the Doors of Durin with Narvi'. DEEP: add 'the Three were
    // forged by him alone, Sauron never touched them' (Silmarillion).
    "celebrimbor": ["s,l",
      "Celebrimbor, son of Curufin, grandson of Fëanor — Lord of Eregion and greatest smith of the Second Age. He forged the Three Elven Rings alone (Sauron never touched them) and with Narvi made the Doors of Durin. He was deceived by Sauron as Annatar, who used his craft to forge the Rings of Power that started the war of the Second and Third Ages.",
      "He saw through Annatar too late, hid the Three, and died for it. When Sauron took Eregion in SA 1697, Celebrimbor was taken and slain; the Silmarillion says only: 'Eregion was laid waste, and Celebrimbor slain.' The Three he saved went to Gil-galad, Galadriel and — in the fullness of time — to Gandalf. The Doors of Durin still bear his signs: 'I, Narvi, made them. Celebrimbor of Hollin drew these signs.'"],

    // ── Batch 27 (this sweep): character book-attribution corrections verified against corpus ──
    // mablung-of-ithilien: Silmarillion's Mablung is of Doriath; the Ithilien ranger is LotR only
    // tag l,s → l
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien, comrade of [[damrod]], who ambushed the Haradrim on the North Road and watched the South Road for Faramir. He was among those who found [[frodo-baggins]] and [[samwise-gamgee]] in the woods and brought them to Henneth Annûn.",
      "After the War, he served Faramir in the principality of Ithilien, and the books give no further account of his life."],

    // durins-bane: Silmarillion mentions a Balrog slaying Durin VI, but not the name 'Durin's Bane'
    // tag l,s → l
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

    // mouth-of-sauron: Silmarillion never mentions 'Mouth of Sauron' — LotR only
    // tag l,s → l
    "mouth-of-sauron": ["l",
      "His old name is forgotten; only Sauron's will speaks in him. He parleyed with the Captains of the West at the Black Gate, and showed them Frodo's mithril-coat as a token.",
      "When the Ring was unmade his master's power failed, and he was left nameless and powerless. The books do not say what became of him afterward; he may have perished in the ruin of Barad-dûr, or wandered as a witless ghost."],

    // ── Batch 28 (this sweep): character guide corrections verified against .tmp-books ──
    // amras: fix diacritic (Fênor → Fëanor) and remove the death from the safe summary
    // (fates belong in guide_deep); drop the unsupported 'died in the surf' (the Silmarillion
    // says only 'both Amrod and Amras were slain'); add the book-attested detail that the two
    // were 'great hunters in the woods of Middle-earth'; tighten 'younger twin' → twin brother
    // (the Silmarillion calls them 'the youngest Amrod and Amras, who were twin brothers').
    "amras": ["s",
      "Twin brother of Amrod, youngest of Fëanor's seven sons; in later days the two were great hunters in the woods of Middle-earth, alike in mood and face.",
      "At the Mouths of Sirion the sons of Fëanor fell upon the exiles of Gondolin and the remnant of Doriath — the last and cruellest of the slayings of Elf by Elf, and the third of the great wrongs achieved by the accursed oath. In that battle both Amrod and Amras were slain, and Maedhros and Maglor alone remained thereafter of the sons of Fëanor; some of their own people rebelled and were slain aiding Elwing against their lords. Elwing, bearing the Silmaril, cast herself into the sea, and though Maedhros and Maglor gained not the jewel, it was not lost, for Ulmo bore her up out of the waves and gave her the likeness of a great white bird. The knowledge of their oath unfulfilled returned to torment the survivors."],

    // beor: fix 'found his people' (Finrod found Bëor's people, not his own) and the misplaced
    // 'they named him Nóm' (Men named Felagund Nóm); fix the descendants — Húrin, Túrin and Tuor
    // are of the house of Hador, the Third House of the Edain, while Bëor's line runs through
    // Boromir, Bregor and Barahir to Beren, and so to the Kings of Númenor; add the
    // book-attested 'four and forty of which he had served King Felagund'.
    "beor": ["s",
      "The first of Men to enter Beleriand, whose people Finrod Felagund found asleep by their dying fire in the north of Ossiriand; Finrod was the first of the Eldar they met, and they called him Nóm, meaning Wisdom, and took him for their lord.",
      "Finrod Felagund found the people of Bëor asleep round their dying fire in a valley among the foothills below the springs of Thalos, and it was not long before he could hold converse with Bëor. He took up the rude harp Bëor had laid aside and played music such as the ears of Men had not heard, and sang to them of the making of Arda and the bliss of Aman; and Men called him Nóm, that is Wisdom, and after him they named their folk Nómin, the Wise. Bëor begged leave to go with him and remained in the service of the King of Nargothrond while his life lasted. At last Bëor the Old died when he had lived three and ninety years, for four and forty of which he had served King Felagund — of no wound or grief, but stricken by age, he passed in peace, so that the Eldar saw for the first time the swift waning of the life of Men. His line ran through Boromir son of Boron, grandson of Bëor the Old, who held Dorthonion and Ladros; Boromir's son Bregor was father of Bregolas and Barahir, and Barahir's son was Beren, who won the Silmaril — from Beren and Lúthien came Dior, Elwing and Elros, and the Kings of Númenor after. Húrin, Túrin and Tuor were of the house of Hador, the Third House of the Edain, though Morwen, Túrin's mother, was of Bëor's house."],

    // tar-minastir: tag s → s,l (named in the Silmarillion and in the LotR appendices king list
    // and Tale of Years); DESC 'broke Sauron's first rise to power' → what the books say;
    // DEEP: Eregion was laid waste in 1697, not 1700, and Elrond founded the refuge of Imladris
    // (he was not 'penned' there); the tower is the 'ancient tower of King Minastir', not one he
    // is said to have built; add the book-attested 'He loved the Eldar but envied them'.
    "tar-minastir": ["s,l",
      "The eleventh King of Númenor, who sent a great force to the aid of Gil-galad and a great navy from Númenor to Lindon that drove Sauron out of Eriador.",
      "Already in the days of Tar-Minastir the eleventh King, Sauron had fortified the land of Mordor and built there the Tower of Barad-dûr, and thereafter he strove ever for the dominion of Middle-earth; and he never forgot the aid this king had rendered to Gil-galad in the time when the One Ring was forged and there was war between Sauron and the Elves in Eriador. The first sign of the shadow that was to fall upon Númenor appeared in his days; he loved the Eldar but envied them. Sauron's forces invaded Eriador in 1695 and laid Eregion waste in 1697, and Elrond founded the refuge of Imladris; in 1699 Sauron overran Eriador. In 1699 Sauron overran Eriador. In 1700 Tar-Minastir sent a great navy from Númenor to Lindon: Sauron was defeated, and the next year driven out of Eriador, and the Westlands had peace for a long while. There stood an ancient tower of King Minastir upon the hill of Oromët nigh to Andúnië, which his descendant Tar-Palantir ascended often, gazing westward in yearning, hoping to see, maybe, some sail upon the sea. But no ship came ever again from the West to Númenor."],

    // marach: 'Third House of Men' → 'Third House of the Edain' (the appendices' own phrase);
    // DEEP: add the book-attested Amlach (a grandson of Marach who led the Estolad discontent,
    // then repented and entered Maedhros's service); tighten Magor's descent to Beleriand to
    // what the Silmarillion says.
    "marach": ["s",
      "The patriarch who led the Third House of the Edain over the Blue Mountains into Beleriand — a tall and warlike folk marching in ordered companies, and ancestor of Hador and all his line.",
      "Marach came last of the three kindreds of the Edain. Hearing that the people of Bëor were dwelling in a green and fertile land, he came down the Dwarf-road and settled in the country south and east of the dwellings of Baran son of Bëor; and he remained in Estolad until his death. His son Malach (called Aradan) dwelt in Hithlum for fourteen years and learned the Elven-tongue, and his grandson Magor passed down Sirion into Beleriand with many of the people, and they dwelt a while in the vales of the southern slopes of Ered Wethrin. One of Marach's grandsons, Amlach, led the discontent in Estolad with the leaders of the sons of Bëor, then repented and went north into the service of Maedhros; those who followed him turned back over the mountains into Eriador and were forgotten. His line runs through Hador to Húrin, Túrin, Tuor and Eärendil, and from Eärendil's sons came the Kings of Númenor."],

    // ── Batch 28: character book-attribution corrections verified against corpus ──
    // thuringwethil: Silmarillion names Thuringwethil (bat-fell of Thuringwethil); LotR does not — tag l → s
    "thuringwethil": ["s",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."],

    // ── Batch 29 (this sweep): character guide corrections verified against .tmp-books ──
    // gildor-inglorion: fix quote — 'A star rests on the bearer' is not in the books;
    // Gildor's actual words are 'I name you Elf-friend; and may the stars shine upon the end of your road!'
    "gildor-inglorion": ["l",
      "The first Elf Frodo ever meets properly — a wandering lord whose company lights the Road and sings away a Black Rider's evening. 'I name you Elf-friend; and may the stars shine upon the end of your road!'",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on — over sea in time, like all his people, his own particular ending untold."],

    // finduilas-of-dol-amroth: tag l,s → l (Silmarillion's Finduilas is a different person,
    // daughter of Orodreth, wife of Gwindor; this Finduilas of Dol Amroth is LotR appendices only).
    // DEEP: fix 'Her son Faramir never knew her' — he was 5 when she died; use book phrasing.
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of his sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir was young when she died; she was to him but a memory of loveliness in far days and of his first grief. Her mantle, woven for her, was later sent by Faramir and wrapped about Éowyn on the city walls."],

    // nienor: Silmarillion only. DESC had fate (leapt into ravine) in safe summary — move to DEEP.
    // DEEP already has the fate; trim DESC to end before the leap.
    "nienor": ["s",
      "Húrin and Morwen's daughter, named Nienor 'Mourning' at birth. Sent to seek Túrin, she met Glaurung's eyes at Amon Ethir and his spell wiped her memory clean. Found on Haudh-en-Elleth by Turambar, she was named Níniel 'Tear-maiden' and wed him not knowing he was her brother.",
      "Sent by Morwen to seek Túrin, she came to Nargothrond's ruin and met Glaurung's eyes: the dragon's spell wiped her memory clean. Found and named Níniel — tear-maiden — she wed Turambar in Brethil not knowing he was her brother; when the dragon died his spell broke with him, and the truth came on the cliff-edge all at once. She leapt into the ravine of Cabed-en-Aras, whose name became Cabed Naeramarth, the Leap of Dreadful Doom."],

    // aegnor: Silmarillion only. DESC had 'Slain in the Dagor Bragollach.' (spoiler) — move to DEEP.
    // DEEP already has the death; trim DESC to remove the fate sentence.
    "aegnor": ["s",
      "Youngest son of Finarfin, brother of Finrod, Orodreth, and Angrod. He held the northern marches of Dorthonion with Angrod and urged Fingolfin to renew the Siege of Angband.",
      "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he dwelt on the northern slopes of Dorthonion as vassal of Finrod, and alone among the chieftains they supported Fingolfin's plan to assault Angband (Ch. 15). In the Dagor Bragollach, Morgoth's flame broke over Ard-galen; the sons of Finarfin bore the brunt, and Angrod and Aegnor were slain (Ch. 18). No tale in the published books tells of a mortal love; the story of Andreth belongs to Morgoth's Ring, not the Silmarillion."],

// Batch 32 (this sweep):
//   grey-mountains: Silmarillion does NOT name Grey Mountains (Ered Mithrin); LotR appendices name it — tag s,l → l
//     Also: guide_desc revealed her death (buried on Tol Morwen) — move fate to guide_deep.
//   tar-miriel: Tar-Míriel appears ONLY in Silmarillion (Akallabêth); she does not appear in
//     LotR appendices (only the Elvish word 'miriel' occurs there). Tag s,l → s.
//     Also: guide_desc revealed her forced marriage and usurpation — move fate to guide_deep.
// Batch 24 (characters):
//   aredhel: tag s confirmed (Silmarillion only; 0x in LotR). DESC tightened: add 'Ar-Feiniel',
//     'daughter of Fingolfin'; clarify she strayed into Nan Dungortheb before Nan Elmoth.
//   beleg: tag l,s → s (Beleg Cúthalion only in Silmarillion; the 'Beleg' in LotR appendices
//     is King Beleg of Arthedain, a different person). DESC: add 'Cúthalion', 'chief of the
//     march-wardens of Thingol'.
//   celebrimbor: tag s,l confirmed (Silmarillion + LotR appendices/Fellowship). DESC: add
//     'Lord of Eregion', 'forged the Doors of Durin with Narvi'. DEEP: add 'the Three were
//     forged by him alone, Sauron never touched them' (Silmarillion).
// Batch 25 (places):
//   ered-lithui: Silmarillion does NOT name Ered Lithui — remove s → l
//   lithlad: Silmarillion does NOT name Lithlad — remove s → l
//   nurn: Silmarillion does NOT name Nurn — remove s → l
//   udun: Silmarillion does NOT name Udûn — remove s → l
//   dorwinion: Silmarillion/LotR do NOT name Dorwinion (only The Hobbit) — tag s,l → h
//   harondor: Silmarillion does NOT name Harondor; 'South Gondor' in LotR appendices — tag s,l → l
//   near-harad: Silmarillion does NOT name Near Harad; LotR appendices name it — tag s,l → l
//   rhun-sea: Silmarillion does NOT name Sea of Rhûn; LotR appendices name it — tag s,l → l
// Batch 25 (dictionary):
//   Red Book of Westmarch: Silmarillion does NOT mention it — tag h,l,s → h,l (fixed in base)
//   warg: Silmarillion names werewolves, not wargs — tag h,l,s → h,l (base already correct at h,l)
// Batch 26 (this batch): character book-attribution corrections
//   gwaihir: tag l,s → l (Silmarillion does NOT name Gwaihir - fixed in characters guide via pack)
//   landroval: tag l,s → l (Silmarillion does NOT name Landroval - fixed in characters guide via pack)
// Batch 27 (this sweep): character book-attribution corrections verified against corpus
//   mablung-of-ithilien, durins-bane, mouth-of-sauron l,s → l (Silmarillion does not name them)
// Batch 34: character book-attribution corrections verified against corpus
//   witch-king-of-angmar l,s → l (not in Silmarillion); durin-the-deathless l,s → l (not in Silmarillion)
// Batch 36 (this sweep):
//   Places: lond-daer, tharbad, mount-gram s → l (Silmarillion does not name them; LotR appendices do)
//   Characters: anarion s → s,l (in Silmarillion and LotR appendices); beruthiel s → l (only in LotR appendices); erendis s → "" (only in Unfinished Tales)
// Batch 37 (this sweep):
//   Characters: anduril h,l,s → l,s (Narsil/Andúril in LotR and Silmarillion; 0× in The Hobbit)
// Batch 38 (this sweep):
//   Places: mirkwood, dol-guldur h,l → h,l,s (Silmarillion 'Of the Rings of Power' names them);
//     mordor l → l,s (Silmarillion names Mordor extensively); esgaroth h → h,l (LotR mentions Lake-town).
//   Dictionary: ainur l,s → s (Silmarillion only); gift-of-men s,l → l (LotR only);
//     arda s → l,s (both); ea s → l,s (both); rohIRRIM l → l,s (both).
//   Character: thorondor s → l,s (Silmarillion + LotR appendices).
// Every row copied in full from the pack that owns it; only the books tag and guide text changed.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 19-37",
  scope: "Fix book tags for 6 places and 6 characters (batch 19) verified against corpus. Batch 19: places lothlorien, minas-tirith, black-gate, harad (add s); rhun, forodwaith (remove s). Characters: ungoliant-hungry, ungoliant-unlight, ancagalon (add l); gwaihir, landroval (remove s); bolg (add l). Character guide improvements: saeros (fix Morwen→Túrin), huan (tighten 'very good dog'), brandir (add heir of Haleth). Batch 20: place book tags re-checked — caradhras, dimrill-dale l,s → l; annuminas, cardolan, fornost, rhudaur s → s,l; belfalas, pelargir l → l,s; eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien, ered-gorgoroth s → s,l; iron-hills, mount-gundabad h,s → h,l. Batch 21: character book-attribution corrections — elwing, finrod-felagund s → s,l. Batch 22: character book-attribution corrections — orome, varda, thingol, idril s → l,s. Batch 23: character book-attribution corrections — morwen l,s → s (Morwen Eledhwen vs Lossarnach confusion), tar-miriel s,l → s (Akallabêth only). Also fixed spoiler-gating: moved morwen and tar-miriel fates from guide_desc to guide_deep. Batch 24: character book-attribution & guide improvements — aredhel (tighten DESC, tag s confirmed), beleg (tag l,s → s, add Cúthalion/march-warden), celebrimbor (add Lord of Eregion/Doors of Durin, Three forged alone). Batch 25: place book-attribution corrections — ered-lithui, lithlad, nurn, udun l,s → l; dorwinion s,l → h; harondor, near-harad, rhun-sea s,l → l. Dictionary: Red Book of Westmarch h,l,s → h,l; warg h,l,s → h,l. Character correction: tar-miriel s → s,l (she IS in LotR appendices). Batch 26: character corrections — gwaihir, landroval l,s → l (Silmarillion does not name them). Batch 27: character corrections — mablung-of-ithilien, durins-bane, mouth-of-sauron l,s → l (Silmarillion does not name them). Batch 34: character book-attribution corrections — witch-king-of-angmar l,s → l (not in Silmarillion); durin-the-deathless l,s → l (not in Silmarillion). Batch 36: place corrections — lond-daer, tharbad, mount-gram s → l; character corrections — anarion s → s,l, beruthiel s → l, erendis s → empty. Batch 37: character book-attribution correction — anduril h,l,s → l,s (Narsil/Andúril in LotR and Silmarillion; 0× in The Hobbit). Every row copied in full from the pack that owns it; only the books tag and guide text changed.",

  // Places: keyed by slug; later packs override. Copy full [slug, name, type, books, description].
  places: [
    // lothlorien: Silmarillion "Of the Rings of Power and the Third Age" names Lothlórien
    // ("in Lothlórien, the hidden land between Celebrant and Anduin") — tag h,l → h,l,s
    ["lothlorien", "Lothlórien", "realm", "h,l,s", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],

    // minas-tirith: Silmarillion names First Age Minas Tirith on Tol Sirion (Finrod's watchtower)
    // tag l → l,s
    ["minas-tirith", "Minas Tirith", "city", "l,s", "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."],

    // black-gate: Silmarillion names "Black Gates of Mordor" (War of the Ring summary)
    // tag l → l,s
    ["black-gate", "The Black Gate (Morannon)", "landmark", "l,s", "Mordor's iron front door, two towers flanking an unbreachable wall. Aragorn brings seven thousand men here to die as a distraction — and then the sky opens."],

    // harad: Silmarillion names Haradrim ("Herumor and Fuinur, who rose to power among the Haradrim")
    // tag l → l,s
    ["harad", "Harad", "region", "l,s", "The sun-scorched south — the Haradrim with their mûmakil and serpent banners, who march in Sauron's wars and fall like everyone else. Gondor's old rival."],

    // rhun: Silmarillion does NOT name Rhûn — remove s
    // tag l,s → l
    ["rhun", "Rhûn", "region", "l", "The empty east, whence the Easterlings and the two Blue Wizards — a horizon Tolkien deliberately left mostly dark."],

    // forodwaith: Silmarillion does NOT name Forodwaith — remove s
    // tag l,s → l
    ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

    // ── Batch 20 (this sweep): place book-attribution corrections verified against corpus ──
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

    // ── Batch 25 (this sweep): place book-attribution corrections verified against corpus ──
    // ered-lithui: Silmarillion does NOT name Ered Lithui (Ash Mountains) — tag l,s → l.
    ["ered-lithui", "Ered Lithui (Ash Mountains)", "mountains", "l",
      "The northern fence of Mordor, the Ash Mountains, running east from the Morannon to the Sea of Rhûn."],
    // lithlad: Silmarillion does NOT name Lithlad — tag l,s → l.
    ["lithlad", "Lithlad (Ash-plain)", "plain", "l",
      "The arid plain south of the Ered Lithui in eastern Mordor, where the slave-camps of Sauron's armies lay."],
    // nurn: Silmarillion does NOT name Nurn — tag l,s → l.
    ["nurn", "Nurn (Núrn)", "region", "l",
      "The fertile southern region of Mordor around the Sea of Núrnen, worked by slaves to feed Sauron's armies."],
    // udun: Silmarillion does NOT name Udûn — tag l,s → l.
    ["udun", "Udûn", "valley", "l",
      "The circular northern valley of Mordor enclosed between the Black Gate and the Isenmouthe, gateway to the Black Land."],
    // dorwinion: Silmarillion/LotR do NOT name Dorwinion (only The Hobbit) — tag s,l → h.
    ["dorwinion", "Dorwinion", "region", "h",
      "The fertile land on the north-western shores of the Sea of Rhûn, famous for its potent wine traded to Laketown and the Woodland Realm."],
    // harondor: Silmarillion does NOT name Harondor; 'South Gondor' in LotR appendices — tag s,l → l.
    ["harondor", "Harondor (South Gondor)", "region", "l",
      "The disputed desert region between the rivers Poros and Harnen, claimed by Gondor but held by the Haradrim."],
    // near-harad: Silmarillion does NOT name Near Harad; LotR appendices name it — tag s,l → l.
    ["near-harad", "Near Harad", "region", "l",
      "The northern desert regions of Harad directly south of Harondor and Umbar, whence the Haradrim came to war."],
    // rhun-sea: Silmarillion does NOT name Sea of Rhûn; LotR appendices name it — tag s,l → l.
    ["rhun-sea", "Rhûn (Sea of Rhûn)", "sea", "l",
      "The large inland sea in eastern Middle-earth around which the Easterlings dwelt, fed by the River Running (Carnen)."],

    // ── Batch 28 (this sweep): place book-attribution corrections verified against corpus ──
    // eregion: LotR (Fellowship narrative + appendices) names Eregion — tag s → s,l
    ["eregion", "Eregion (Hollin)", "realm", "s,l",
      "The realm of the Gwaith-i-Mírdain, the Jewel-smiths, where Celebrimbor forged the Rings of Power. Destroyed by Sauron in SA 1697."],
    // lindon: LotR appendices name Lindon — tag s → s,l
    ["lindon", "Lindon", "realm", "s,l",
      "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    // belegost: LotR appendices name Belegost — tag s → s,l
    ["belegost", "Belegost", "city", "s,l",
      "One of the two great Dwarf-cities of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
    // eithel-ivrin: Silmarillion names Pools of Ivrin; LotR does not — tag s,l → s
    ["eithel-ivrin", "Eithel Ivrin (Pools of Ivrin)", "springs", "s",
      "Crystal-clear springs beneath Ered Wethrin where Túrin was healed of his madness and Glaurung was later slain."],
    // narog: Silmarillion names River Narog (First Age); LotR does not — tag l → s
    ["narog", "Narog", "river", "s",
      "A river that flows through the Misty Mountains, where the hobbits crossed it on their way to Rivendell. It was a swift and deep river, and the hobbits had to ford it, but they were saved by the Ents who guided them across."],
    // nulukkizdin: Silmarillion names Nulukkizdîn (Narn i Chîn Húrin); 0× in Hobbit, 0× in LotR — tag h,l,s → s
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "s",
      "The great halls of Belegost in the eastern side of Ered Luin — the northern of the two cities the Naugrim delved, north of the great height of Mount Dolmed. The Dwarvish name the books keep for them is Nulukkizdîn, for 'before the proud ones came from over the Sea, Dwarves delved the halls of Nulukkizdîn,' said Mîm, the last of his people. Its smiths were the first to make the mail of linked rings, and their work had no rival; with Nogrod they wrought the Nauglamír, the Necklace of the Dwarves, for Finrod Felagund, and the chieftain of Belegost prized the pearl Nimphelos above a mountain of wealth. Thingol sought their counsel and their labour when he raised Menegroth, and paid them with fair pearls from the shallow waters about the Isle of Balar. Few of the Eldar ever went thither, save Eöl of Nan Elmoth and Maeglin his son; the rest of their traffic ran down a great road beneath the shoulders of Mount Dolmed, crossing Gelion at the Ford of Stones."],

    // grey-mountains: Silmarillion does NOT name Grey Mountains (Ered Mithrin); LotR appendices name it — tag s,l → l
    ["grey-mountains", "The Grey Mountains", "mountains", "l",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // ── Batch 36 (this sweep): place book-attribution corrections verified against corpus ──
    // lond-daer: Silmarillion does NOT name Lond Daer (Vinyalondë); LotR appendices name it — tag s → l
    ["lond-daer", "Lond Daer (Vinyalondë)", "haven", "l",
      "The great haven on the Gwathló, founded by Aldarion in the Second Age, ruin by the Third. The Númenórean stones sink in the marshes; the Gwathló flows past silent quays."],
    // tharbad: Silmarillion does NOT name Tharbad; LotR appendices name it — tag s → l
    ["tharbad", "Tharbad", "city", "l",
      "The ruined city on the Gwathló, once a great port of the Númenóreans, abandoned and marshy by the Third Age."],
    // mount-gram: Silmarillion does NOT name Mount Gram; LotR appendices name it (Battle of Greenfields) — tag s → l
    ["mount-gram", "Mount Gram", "mountain", "l",
      "A mountain in the Ettenmoors where Golfimbul of the Orcs was defeated by Bandobras Took in TA 2747."],

    // ── Batch 38 (this sweep): place book-attribution corrections verified against corpus ──
    // mirkwood: Silmarillion 'Of the Rings of Power' names Mirkwood (Greenwood the Great) — tag h,l → h,l,s
    ["mirkwood", "Mirkwood", "forest", "h,l,s",
      "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    // dol-guldur: Silmarillion 'Of the Rings of Power' names Dol Guldur (Sorcerer of Dol Guldur) — tag h,l → h,l,s
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s",
      "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
    // mordor: Silmarillion names Mordor extensively (Akallabêth, Of the Rings of Power) — tag l → l,s
    ["mordor", "Mordor", "realm", "l,s",
      "The Black Land — three mountain ranges around an ash-plain, with the Dark Tower at its heart. Nothing green grows; the sky is its own weather. One road in, one road out, and two exhausted hobbits walking it."],
    // esgaroth: LotR mentions Lake-town (Esgaroth) in Fellowship and Appendices — tag h → h,l
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l",
      "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],
  ],

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Batch 19: character book-attribution corrections verified against corpus ──
    // ungoliant-hungry: LotR mentions Ungoliant (Shelob's mother) in "Shelob's Lair"
    // tag s → l,s
    "ungoliant-hungry": ["l,s",
      "Ungoliant at her terrible peak, bloated with the stolen light of the Two Trees. Having devoured Laurelin and Telperion, she was a mountain of living shadow and hunger that even Morgoth feared.",
      "At Lammoth she overpowered Morgoth (diminished) and wrapped him in her webs; only the Balrogs' flames drove her off. She fled to the south, bred the monstrous spiders of Nan Dungortheb, and the tales say she ended by devouring herself in her own insatiable hunger."],

    // ungoliant-unlight: LotR mentions Ungoliant — add l
    // tag s → l,s
    "ungoliant-unlight": ["l,s",
      "Ungoliant in her shadow-weaver form, the mother of all spiders who spins webs of Unlight that drink light and hope alike. A creature of pure void and hunger.",
      "Before allying with Morgoth, she dwelt in the dark places of Arda, spinning her webs. She aided him in the darkening of Valinor, then turned on him when he withheld the Silmarils. Her Unlight is a thing that unravels light itself, but even it could not withstand the Balrogs' fire."],

    // ancagalon: LotR mentions Ancalagon (Gandalf at Council of Elrond: "not even Ancalagon the Black")
    // tag s → l,s
    "ancalagon": ["l,s",
      "The mightiest dragon ever bred, thrown against the gods at the end of the First Age — so vast that when Eärendil cast him down, his fall broke three mountains.",
      "He led the winged dragons' final storm against the host of Valinor, and the sky itself darkened; but Eärendil came down out of the dawn with the Silmaril's light about him, and slew him in the air. Thangorodrim broke beneath his fall, and Angband's host broke with it. No dragon half his size was ever made again."],

    // gwaihir: Silmarillion does NOT name Gwaihir (only Thorondor) — remove s
    // tag l,s → l
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."],

    // landroval: Silmarillion does NOT name Landroval — remove s
    // tag l,s → l
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // bolg: LotR appendices name Bolg (son of Azog) — add l
    // tag h → h,l
    "bolg": ["h,l",
      "Azog's son, who brought the whole northern orc-world down upon Erebor for the Battle of Five Armies — and was smashed by Beorn in bear-shape.",
      "He ruled Gundabad and remembered his father. At the Five Armies his host had the field won until the eagles came, and then Beorn came — and the great bear carried Thorin wounded from the wreck, broke Bolg's guard, and crushed him. After that battle the north's goblins never truly recovered."],

    // ── Batch 19 (character guide improvements): verified against corpus ──
    // saeros: fix mock target (women of Hithlum, not Túrin), remove 'poke in the buttock',
    // correct death (fell into chasm of a stream, body broken on great rock).
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked the women of Hithlum at the king's table. Túrin threw a drinking-vessel at him in anger; next day Saeros waylaid Túrin, but Túrin overcame him and set him to run naked as a hunted beast through the woods. Saeros, fleeing in terror, fell into the chasm of a stream and his body was broken on a great rock.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods. Túrin overcame him and set him to run naked as a hunted beast through the woods; Saeros, fleeing in terror, fell into the chasm of a stream and his body was broken on a great rock. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // huan: correct Sauron encounter (wolf-form, held him), fix Carcharoth location (woods by Esgalduin falls).
    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron in wolf-form and held him, loved Lúthien, and met his end at last in joy — faithful to his doom.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, slew Carcharoth in the woods of Doriath by the falls of Esgalduin as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],

    // brandir: add book-attested 'heir of the house of Haleth', tighten phrasing.
    "brandir": ["s",
      "Brandir the Lame, heir of the house of Haleth, ruled the People of Brethil from Ephel Brandir upon Amon Obel. A healer and a kindly man, he trusted in secrecy over war. He sheltered [[nienor]] while [[glaurung]]'s enchantment had stripped away her memories, and loved her although she could not love him in return.",
      "In *The Silmarillion*, \"Of Túrin Turámbar,\" Brandir takes in the wanderer whose memories Glaurung's enchantment has taken. Though he loves her and asks her to stay, she says that a doom awaits her and must be sought. When Glaurung's death restores her memory, Nienor remembers that she is the sister and wife of [[turin]]. Brandir finds her on the cliff of Cabed-en-Aras; she tells him who she is and then throws herself from the cliff. Brandir carries the news to Turin, who kills him in his grief. The book identifies Brandir as the last chief of the Haleth."],

    // ── Batch 21 (this sweep): character book-attribution corrections verified against corpus ──
    // elwing: appears in Silmarillion and LotR appendices — tag s → s,l.
    "elwing": ["s,l",
      "The granddaughter of Lúthien who leapt into the sea holding a Silmaril rather than surrender it — and was turned into a white bird to fly to Eärendil. Mother of Elrond, grandmother-figure to every Half-elven tale after.",
      "At the last kinslaying the sons of F\u00ebanor took the Havens, and she cast herself into the sea with the Silmaril rather than yield it \u2014 and Ulmo bore her up, giving her the wings of a white bird to fly to E\u00e4rendil's ship. In Valinor she chose the fate of the Eldar, and dwells still in a white tower by the northern sea, where the sea-birds come to her, while her husband sails the sky."],

    // finrod-felagund: appears in Silmarillion and LotR appendices — tag s → s,l.
    "finrod-felagund": ["s,l",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómin, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."],

    // beren: appears in Silmarillion and LotR appendices — tag s → s,l.
    "beren": ["s,l",
      "A mortal Man of the House of Barahir who fell in love with Lúthien, daughter of Thingol, and was told by her father to bring back a Silmaril from the crown of a god as a bride-price. Somehow — with the hound Huan — he did it. The impossible love story.",
      "In Angband Lúthien sang Morgoth's court to sleep, and Beren cut a Silmaril from the Iron Crown with the dwarf-knife Angrist; fleeing, the wolf Carcharoth bit off his hand with the jewel still in it. He lived to see the wolf-hunt recover the Silmaril, and died of his wounds — and after Lúthien's grief moved Mandos himself, they were granted a second, mortal life together on Tol Galen. He is called Erchamion, the One-handed, and Camlost, the Empty-handed, and from his line every king of Middle-earth descends."],

    // luthien: appears in Silmarillion and LotR appendices — tag s → s,l.
    "luthien": ["s,l",
      "[[thingol]] and the Maia [[melian]]'s daughter, Lúthien entered [[morgoth]]'s fortress after her song cast the Dark Lord and much of his court into sleep. In the [[beren]] legend she became his guide and helped him win the Silmaril set in Morgoth's Iron Crown. (*The Silmarillion*, 'Of Luthien and Beren'; *The Lay of Leithian*).",
      "After [[thingol]] was slain in Menegroth, [[melian]] died of grief, having learned that the Silmaril was in Doriath. Lúthien then warned [[beren]] in a dream that [[huan]] was near, but he went out to meet the hound and was killed. Lúthien died beside him; their spirits came before [[mandos]], and Lúthien's choice of mortality won his mercy, so they were permitted to return and lived a mortal life together at Tol Galen. She died first and Beren followed soon after. Their son [[dior]] raised a green mound over them; his sons were [[elrond]] and [[elros]], through whom come [[arwen]] and [[aragorn]]. (*The Silmarillion*, 'Of Luthien and Beren'; 'Of the Ruin of Beleriand and the Fall of Fingolfin')."],

    // ── Batch 22 (this sweep): character book-attribution corrections verified against corpus ──
    // orome: appears in LotR (as Aldaron in Galadriel's song) and Silmarillion — tag s → l,s.
    "orome": ["l,s",
      "Lord of the forests and the great hunter of the Valar: Tauron in Sindarin, Aldaron in Quenya, for he loves all trees. Nahar is his horse, white in the sun and shining silver at night, and the Valaróma his great horn, whose sound is like the sheer lightning cleaving the clouds. He found the Elves by the waters of Cuiviénen, 'as it were by chance', gave them the name of Eldar, and led their host west on Nahar shod with gold. Vána the Ever-young is his wife.",
      "In the Darkening of Valinor his pursuit failed: he rode after Melkor, and 'the fire that was stricken from the hooves of Nahar was the first light that returned to Valinor', but the Valaróma faltered before the Cloud of Ungoliant and Melkor got away to Angband (Ch. 8, 'Of the Darkening of Valinor'). In the First Age he still rode over Beleriand 'passing like a wind over the mountains' (Ch. 10, 'Of the Sindar'); all who beheld Fingolfin's onset fled in amaze, 'thinking that Oromë himself was come' (Ch. 18, 'Of the Ruin of Beleriand and the Fall of Fingolfin'), and in the baying of Huan against Carcharoth was heard 'the voice of the horns of Oromë and the wrath of the Valar' (Ch. 19, 'Of Beren and Lúthien'). Even in Númenor his name stands in the 'hill of Oromët nigh to Andúnië' (Akallabêth). In Lothlórien Galadriel sings of him as Aldaron (Fellowship II.8). The books give him no death and no ending: at the last the Valar 'still dwell and watch the unfolding of the story of the world'."],

    // varda: appears in LotR (invoked as Elbereth) and Silmarillion — tag s → l,s.
    "varda": ["l,s",
      "Queen of the stars, the being the Elves love most. When things are darkest, they cry out to her — Elbereth — because she made the stars Morgoth's darkness cannot put out.",
      "She hears cries across the world, and Morgoth hated and feared her above all the Valar — his darkness has never been able to put out her stars. She remains with Manwë on Taniquetil to the end of days. In The Lord of the Rings Frodo, Sam, Aragorn, Legolas and others invoke Elbereth by name in peril, and Galadriel's song in Lothlórien names her Varda (Fellowship II.8)."],

    // thingol: appears in LotR (Aragorn's telling of the Lay of Lúthien) and Silmarillion — tag s → l,s.
    "thingol": ["l,s",
      "The king of Doriath, husband of the Maia Melian and father of Lúthien. The Silmaril of Fëanor lay in his keeping; he had the Dwarves of Nogrod set it in the Nauglamír they had made for Finrod, and their lust for the jewel drove them to slay him.",
      "He was Elwë of the Great Journey, who strayed in Nan Elmoth and was loved by Melian, and for love of her stayed while his people sailed. His kingdom lasted the whole First Age. The Dwarves of Nogrod, commissioned to set the Silmaril in the Nauglamír, coveted the work and the jewel; alone among them Thingol was slain in his own treasury. Doriath fell soon after; his was the greatest and longest of the Beleriand realms, and it ended in the curse of Mandos and the Nauglamír's doom. Aragorn recounts his realm and Lúthien's lineage in the Lay of Lúthien (Fellowship I.11)."],

    // idril: appears in LotR appendices (listed among the three unions of Eldar and Edain) and Silmarillion — tag s → l,s.
    "idril": ["l,s",
      "Turgon's daughter, wise and clear-sighted. She loved the mortal Tuor, saw Gondolin's doom coming before anyone else, and quietly had a secret escape tunnel built — the only reason anyone got out alive.",
      "She was the only soul in Gondolin who trusted no safety, and her secret way through the mountains saved a remnant of the city's people. With Tuor she escaped to the Havens of Sirion, and after long years they sailed into the West together — and the tales say Tuor alone of mortal Men was counted among the elder race, living still with Idril in the Blessed Realm. The appendices name her with Lúthien and Arwen as the three unions of Eldar and Edain (Appendix A)."],

    // ── Batch 23: character book-attribution corrections verified against corpus ──
    // morwen: Morwen Eledhwen (wife of Húrin) appears ONLY in Silmarillion; the "Morwen" in LotR
    // appendices is Morwen of Lossarnach (Thengel's wife), a different person. Tag l,s → s.
    // Also: guide_desc revealed her death (buried on Tol Morwen) — move fate to guide_deep.
    "morwen": ["s",
      "Túrin's proud mother, called Eledhwen Elfsheen, who lost her daughter Lalaith to Angband's pestilence and sent eight-year-old Túrin to Doriath in secret. She refused Thingol's messengers, endured Easterling Brodda's rule succoured by her kinswoman Aerin, and named her second daughter Nienor 'Mourning'.",
      "Seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave at Haudh-en-Elleth — and died there before the Stone of the Hapless, buried beside Túrin on Tol Morwen, with Nienor's name cut upon it too."],

    // tar-miriel: CORRECTION — Tar-Míriel IS in LotR appendices (Tale of Years, SA 3319:
    // "His daughter should have been the fourth Queen, Tar-Míriel") — tag s → s,l.
    "tar-miriel": ["s,l",
      "The Queen who never ruled — a king's daughter named in the Elven-tongue, who by right and the laws of the Númenóreans should have been the fourth Ruling Queen of Númenor.",
      "Her father Tar-Palantir had no son, only a daughter named Míriel; but Pharazôn son of Gimilkhâd took her to wife against her will, doing evil both in the forced marriage and in that the laws of Númenor forbade marriage closer than second cousins. When they were wedded he seized the sceptre, taking the title Ar-Pharazôn, and changed her name to Ar-Zimraphel. At the Downfall the mounting wave took Tar-Míriel as she strove to ascend the Meneltarma to the holy place; the waters overtook her and her cry was lost in the roaring wind."],

    // ── Batch 24 (this sweep): character book-attribution & guide improvements ──
    // aredhel: tag s confirmed (Silmarillion only; 0x in LotR). DESC tightened:
    //   add 'Ar-Feiniel', 'daughter of Fingolfin'; clarify she strayed into Nan Dungortheb
    //   before Nan Elmoth.
    "aredhel": ["s",
      "Turgon's strong-willed sister, Aredhel Ar-Feiniel the White Lady, daughter of Fingolfin. She left Gondolin, strayed into the haunted valleys of Nan Dungortheb, and came to Nan Elmoth where she married the Elf-smith Eöl — giving the world the traitor Maeglin.",
      "She fled Nan Elmoth with Maeglin, Eöl pursuing, and came again to Gondolin — where by Turgon's law the way in meant no way out. In the king's hall Eöl threw a poisoned javelin at the boy, and Aredhel stepped between and took the dart; its venom killed her that night. Eöl went off the cliff of Caragdûr for it, cursing his own son to the same death."],

    // beleg: tag l,s → s (Beleg Cúthalion only in Silmarillion; the 'Beleg' in LotR appendices
    // is King Beleg of Arthedain, a different person). DESC: add 'Cúthalion', 'chief of the
    // march-wardens of Thingol'.
    "beleg": ["s",
      "Beleg Cúthalion (Strongbow), chief of the march-wardens of Thingol — greatest archer of his age and Túrin's dearest friend. He crossed a continent to rescue Túrin from orcs, and met his end by Túrin's hand in the dark, a mistake that broke them both.",
      "He found Túrin bound on the orc-march in Taur-nu-Fuin, carried him away and cut his bonds in the night — and Túrin, waking in torment, thought him a foe and killed him with his own returned sword. They laid Beleg in a shallow grave beside Amon Rûdh, and placed beside him Belthronding, his great bow of black yew-wood; but Gwindor took the dread sword Anglachel. Túrin never wholly recovered, and neither did the blade, which lamented ever after."],

    // celebrimbor: tag s,l confirmed (Silmarillion + LotR appendices/Fellowship). DESC: add
    // 'Lord of Eregion', 'forged the Doors of Durin with Narvi'. DEEP: add 'the Three were
    // forged by him alone, Sauron never touched them' (Silmarillion).
    "celebrimbor": ["s,l",
      "Celebrimbor, son of Curufin, grandson of Fëanor — Lord of Eregion and greatest smith of the Second Age. He forged the Three Elven Rings alone (Sauron never touched them) and with Narvi made the Doors of Durin. He was deceived by Sauron as Annatar, who used his craft to forge the Rings of Power that started the war of the Second and Third Ages.",
      "He saw through Annatar too late, hid the Three, and died for it. When Sauron took Eregion in SA 1697, Celebrimbor was taken and slain; the Silmarillion says only: 'Eregion was laid waste, and Celebrimbor slain.' The Three he saved went to Gil-galad, Galadriel and — in the fullness of time — to Gandalf. The Doors of Durin still bear his signs: 'I, Narvi, made them. Celebrimbor of Hollin drew these signs.'"],

    // ── Batch 27 (this sweep): character book-attribution corrections verified against corpus ──
    // mablung-of-ithilien: Silmarillion's Mablung is of Doriath; the Ithilien ranger is LotR only
    // tag l,s → l
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien, comrade of [[damrod]], who ambushed the Haradrim on the North Road and watched the South Road for Faramir. He was among those who found [[frodo-baggins]] and [[samwise-gamgee]] in the woods and brought them to Henneth Annûn.",
      "After the War, he served Faramir in the principality of Ithilien, and the books give no further account of his life."],

    // durins-bane: Silmarillion mentions a Balrog slaying Durin VI, but not the name 'Durin's Bane'
    // tag l,s → l
    "durins-bane": ["l",
      "The Balrog of Moria — the thing under the mountain that the Dwarves dug too deep to find. It waited in the dark for thousands of years, and then Gandalf stood on the Bridge of Khazad-dûm and said the famous words.",
      "It fled the War of Wrath at the end of the First Age and hid beneath the Misty Mountains before the Dwarves ever came. It slew Durin VI and drove out his people — and was destroyed in its turn in January 3019 by Gandalf, who pursued it up the Endless Stair from the deepest depths to the peak of Celebdil, where both fell, and the wizard's body burned. 'The dark fire will not avail you, flame of Udûn.'"],

    // mouth-of-sauron: Silmarillion never mentions 'Mouth of Sauron' — LotR only
    // tag l,s → l
    "mouth-of-sauron": ["l",
      "His old name is forgotten; only Sauron's will speaks in him. He parleyed with the Captains of the West at the Black Gate, and showed them Frodo's mithril-coat as a token.",
      "When the Ring was unmade his master's power failed, and he was left nameless and powerless. The books do not say what became of him afterward; he may have perished in the ruin of Barad-dûr, or wandered as a witless ghost."],

    // ── Batch 28 (this sweep): character guide corrections verified against .tmp-books ──
    // amras: fix diacritic (Fênor → Fëanor) and remove the death from the safe summary
    // (fates belong in guide_deep); drop the unsupported 'died in the surf' (the Silmarillion
    // says only 'both Amrod and Amras were slain'); add the book-attested detail that the two
    // were 'great hunters in the woods of Middle-earth'; tighten 'younger twin' → twin brother
    // (the Silmarillion calls them 'the youngest Amrod and Amras, who were twin brothers').
    "amras": ["s",
      "Twin brother of Amrod, youngest of Fëanor's seven sons; in later days the two were great hunters in the woods of Middle-earth, alike in mood and face.",
      "At the Mouths of Sirion the sons of Fëanor fell upon the exiles of Gondolin and the remnant of Doriath — the last and cruellest of the slayings of Elf by Elf, and the third of the great wrongs achieved by the accursed oath. In that battle both Amrod and Amras were slain, and Maedhros and Maglor alone remained thereafter of the sons of Fëanor; some of their own people rebelled and were slain aiding Elwing against their lords. Elwing, bearing the Silmaril, cast herself into the sea, and though Maedhros and Maglor gained not the jewel, it was not lost, for Ulmo bore her up out of the waves and gave her the likeness of a great white bird. The knowledge of their oath unfulfilled returned to torment the survivors."],

    // beor: fix 'found his people' (Finrod found Bëor's people, not his own) and the misplaced
    // 'they named him Nóm' (Men named Felagund Nóm); fix the descendants — Húrin, Túrin and Tuor
    // are of the house of Hador, the Third House of the Edain, while Bëor's line runs through
    // Boromir, Bregor and Barahir to Beren, and so to the Kings of Númenor; add the
    // book-attested 'four and forty of which he had served King Felagund'.
    "beor": ["s",
      "The first of Men to enter Beleriand, whose people Finrod Felagund found asleep by their dying fire in the north of Ossiriand; Finrod was the first of the Eldar they met, and they called him Nóm, meaning Wisdom, and took him for their lord.",
      "Finrod Felagund found the people of Bëor asleep round their dying fire in a valley among the foothills below the springs of Thalos, and it was not long before he could hold converse with Bëor. He took up the rude harp Bëor had laid aside and played music such as the ears of Men had not heard, and sang to them of the making of Arda and the bliss of Aman; and Men called him Nóm, that is Wisdom, and after him they named their folk Nómin, the Wise. Bëor begged leave to go with him and remained in the service of the King of Nargothrond while his life lasted. At last Bëor the Old died when he had lived three and ninety years, for four and forty of which he had served King Felagund — of no wound or grief, but stricken by age, he passed in peace, so that the Eldar saw for the first time the swift waning of the life of Men. His line ran through Boromir son of Boron, grandson of Bëor the Old, who held Dorthonion and Ladros; Boromir's son Bregor was father of Bregolas and Barahir, and Barahir's son was Beren, who won the Silmaril — from Beren and Lúthien came Dior, Elwing and Elros, and the Kings of Númenor after. Húrin, Túrin and Tuor were of the house of Hador, the Third House of the Edain, though Morwen, Túrin's mother, was of Bëor's house."],

    // tar-minastir: tag s → s,l (named in the Silmarillion and in the LotR appendices king list
    // and Tale of Years); DESC 'broke Sauron's first rise to power' → what the books say;
    // DEEP: Eregion was laid waste in 1697, not 1700, and Elrond founded the refuge of Imladris
    // (he was not 'penned' there); the tower is the 'ancient tower of King Minastir', not one he
    // is said to have built; add the book-attested 'He loved the Eldar but envied them'.
    "tar-minastir": ["s,l",
      "The eleventh King of Númenor, who sent a great force to the aid of Gil-galad and a great navy from Númenor to Lindon that drove Sauron out of Eriador.",
      "Already in the days of Tar-Minastir the eleventh King, Sauron had fortified the land of Mordor and built there the Tower of Barad-dûr, and thereafter he strove ever for the dominion of Middle-earth; and he never forgot the aid this king had rendered to Gil-galad in the time when the One Ring was forged and there was war between Sauron and the Elves in Eriador. The first sign of the shadow that was to fall upon Númenor appeared in his days; he loved the Eldar but envied them. Sauron's forces invaded Eriador in 1695 and laid Eregion waste in 1697, and Elrond founded the refuge of Imladris; in 1699 Sauron overran Eriador. In 1699 Sauron overran Eriador. In 1700 Tar-Minastir sent a great navy from Númenor to Lindon: Sauron was defeated, and the next year driven out of Eriador, and the Westlands had peace for a long while. There stood an ancient tower of King Minastir upon the hill of Oromët nigh to Andúnië, which his descendant Tar-Palantir ascended often, gazing westward in yearning, hoping to see, maybe, some sail upon the sea. But no ship came ever again from the West to Númenor."],

    // marach: 'Third House of Men' → 'Third House of the Edain' (the appendices' own phrase);
    // DEEP: add the book-attested Amlach (a grandson of Marach who led the Estolad discontent,
    // then repented and entered Maedhros's service); tighten Magor's descent to Beleriand to
    // what the Silmarillion says.
    "marach": ["s",
      "The patriarch who led the Third House of the Edain over the Blue Mountains into Beleriand — a tall and warlike folk marching in ordered companies, and ancestor of Hador and all his line.",
      "Marach came last of the three kindreds of the Edain. Hearing that the people of Bëor were dwelling in a green and fertile land, he came down the Dwarf-road and settled in the country south and east of the dwellings of Baran son of Bëor; and he remained in Estolad until his death. His son Malach (called Aradan) dwelt in Hithlum for fourteen years and learned the Elven-tongue, and his grandson Magor passed down Sirion into Beleriand with many of the people, and they dwelt a while in the vales of the southern slopes of Ered Wethrin. One of Marach's grandsons, Amlach, led the discontent in Estolad with the leaders of the sons of Bëor, then repented and went north into the service of Maedhros; those who followed him turned back over the mountains into Eriador and were forgotten. His line runs through Hador to Húrin, Túrin, Tuor and Eärendil, and from Eärendil's sons came the Kings of Númenor."],

    // ── Batch 28: character book-attribution corrections verified against corpus ──
    // thuringwethil: Silmarillion names Thuringwethil (bat-fell of Thuringwethil); LotR does not — tag l → s
    "thuringwethil": ["s",
      "Sauron's messenger when he ruled the werewolf isle — a bat-winged spirit of shadow. Lúthien stole her cloak to walk into Angband unseen.",
      "Her fate is not told; her shape is what Sauron took to flee Tol-in-Gaurhoth when Huan defeated him — he flew away in vampire form, and whether his bat-messenger survived the First Age's end, no tale records."],

    // ── Batch 29 (this sweep): character guide corrections verified against .tmp-books ──
    // gildor-inglorion: fix quote — 'A star rests on the bearer' is not in the books;
    // Gildor's actual words are 'I name you Elf-friend; and may the stars shine upon the end of your road!'
    "gildor-inglorion": ["l",
      "The first Elf Frodo ever meets properly — a wandering lord whose company lights the Road and sings away a Black Rider's evening. 'I name you Elf-friend; and may the stars shine upon the end of your road!'",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on — over sea in time, like all his people, his own particular ending untold."],

    // finduilas-of-dol-amroth: tag l,s → l (Silmarillion's Finduilas is a different person,
    // daughter of Orodreth, wife of Gwindor; this Finduilas of Dol Amroth is LotR appendices only).
    // DEEP: fix 'Her son Faramir never knew her' — he was 5 when she died; use book phrasing.
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of his sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir was young when she died; she was to him but a memory of loveliness in far days and of his first grief. Her mantle, woven for her, was later sent by Faramir and wrapped about Éowyn on the city walls."],

    // nienor: Silmarillion only. DESC had fate (leapt into ravine) in safe summary — move to DEEP.
    // DEEP already has the fate; trim DESC to end before the leap.
    "nienor": ["s",
      "Húrin and Morwen's daughter, named Nienor 'Mourning' at birth. Sent to seek Túrin, she met Glaurung's eyes at Amon Ethir and his spell wiped her memory clean. Found on Haudh-en-Elleth by Turambar, she was named Níniel 'Tear-maiden' and wed him not knowing he was her brother.",
      "Sent by Morwen to seek Túrin, she came to Nargothrond's ruin and met Glaurung's eyes: the dragon's spell wiped her memory clean. Found and named Níniel — tear-maiden — she wed Turambar in Brethil not knowing he was her brother; when the dragon died his spell broke with him, and the truth came on the cliff-edge all at once. She leapt into the ravine of Cabed-en-Aras, whose name became Cabed Naeramarth, the Leap of Dreadful Doom."],

    // aegnor: Silmarillion only. DESC had 'Slain in the Dagor Bragollach.' (spoiler) — move to DEEP.
    // DEEP already has the death; trim DESC to remove the fate sentence.
    "aegnor": ["s",
      "Youngest son of Finarfin, brother of Finrod, Orodreth, and Angrod. He held the northern marches of Dorthonion with Angrod and urged Fingolfin to renew the Siege of Angband.",
      "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he dwelt on the northern slopes of Dorthonion as vassal of Finrod, and alone among the chieftains they supported Fingolfin's plan to assault Angband (Ch. 15). In the Dagor Bragollach, Morgoth's flame broke over Ard-galen; the sons of Finarfin bore the brunt, and Angrod and Aegnor were slain (Ch. 18). No tale in the published books tells of a mortal love; the story of Andreth belongs to Morgoth's Ring, not the Silmarillion."],

    // ── Batch 29 (this sweep): character guide corrections verified against .tmp-books ──
    // gildor-inglorion: fix quote — 'A star rests on the bearer' is not in the books;
    // Gildor's actual words are 'I name you Elf-friend; and may the stars shine upon the end of your road!'
    "gildor-inglorion": ["l",
      "The first Elf Frodo ever meets properly — a wandering lord whose company lights the Road and sings away a Black Rider's evening. 'I name you Elf-friend; and may the stars shine upon the end of your road!'",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on — over sea in time, like all his people, his own particular ending untold."],

    // finduilas-of-dol-amroth: tag l,s → l (Silmarillion's Finduilas is a different person,
    // daughter of Orodreth, wife of Gwindor; this Finduilas of Dol Amroth is LotR appendices only).
    // DEEP: fix 'Her son Faramir never knew her' — he was 5 when she died; use book phrasing.
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of his sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir was young when she died; she was to him but a memory of loveliness in far days and of his first grief. Her mantle, woven for her, was later sent by Faramir and wrapped about Éowyn on the city walls."],

    // nienor: Silmarillion only. DESC had fate (leapt into ravine) in safe summary — move to DEEP.
    // DEEP already has the fate; trim DESC to end before the leap.
    "nienor": ["s",
      "Húrin and Morwen's daughter, named Nienor 'Mourning' at birth. Sent to seek Túrin, she met Glaurung's eyes at Amon Ethir and his spell wiped her memory clean. Found on Haudh-en-Elleth by Turambar, she was named Níniel 'Tear-maiden' and wed him not knowing he was her brother.",
      "Sent by Morwen to seek Túrin, she came to Nargothrond's ruin and met Glaurung's eyes: the dragon's spell wiped her memory clean. Found and named Níniel — tear-maiden — she wed Turambar in Brethil not knowing he was her brother; when the dragon died his spell broke with him, and the truth came on the cliff-edge all at once. She leapt into the ravine of Cabed-en-Aras, whose name became Cabed Naeramarth, the Leap of Dreadful Doom."],

    // aegnor: Silmarillion only. DESC had 'Slain in the Dagor Bragollach.' (spoiler) — move to DEEP.
    // DEEP already has the death; trim DESC to remove the fate sentence.
    "aegnor": ["s",
      "Youngest son of Finarfin, brother of Finrod, Orodreth, and Angrod. He held the northern marches of Dorthonion with Angrod and urged Fingolfin to renew the Siege of Angband.",
      "The Silmarillion names Aegnor among the sons of Finarfin (Ch. 13). With Angrod he dwelt on the northern slopes of Dorthonion as vassal of Finrod, and alone among the chieftains they supported Fingolfin's plan to assault Angband (Ch. 15). In the Dagor Bragollach, Morgoth's flame broke over Ard-galen; the sons of Finarfin bore the brunt, and Angrod and Aegnor were slain (Ch. 18). No tale in the published books tells of a mortal love; the story of Andreth belongs to Morgoth's Ring, not the Silmarillion."],

    // ── Batch 32 (this sweep): character book-attribution corrections verified against corpus ──
    // golfimbul: only in The Hobbit (Battle of Greenfields); not in LotR — tag l → h
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    // william-huggins: William the troll, only in The Hobbit (Ch. 2 'Roast Mutton'); not in LotR — tag l → h
    "william-huggins": ["h",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."],

    // androg: Silmarillion only (Túrin's outlaw band, the Gaurwaith); not in LotR — tag l → s
    "androg": ["s",
      "A hunter of Túrin's outlaw band, the Gaurwaith. He slew the petty-dwarf Khîm and was cursed for it by Mîm — and met his end by an orc-arrow on Amon Rûdh, as the curse said.",
      "Mîm cursed the bow that slew his son, and Andróg sickened of archery until the huntsman found the bow hateful in his own hand. He led the rear-guard when Amon Rûdh was taken; an orc-arrow found him as the curse foretold, and he died with the fight still in him — of the Gaurwaith to the last."],

    // finduilas: Silmarillion only (Orodreth's daughter of Nargothrond). DESC revealed her death (nailed to a tree, Haudh-en-Elleth) — move fate to guide_deep.
    "finduilas": ["s",
      "Orodreth's daughter of Nargothrond, loved by Gwindor and by Túrin, who could not see it. When Nargothrond fell she was driven out with the captives.",
      "When Nargothrond fell she was driven out with the captives and called to Túrin by name as the column passed — but Túrin, held by Glaurung's words, stood frozen while the orcs drove her away. The folk of Brethil found her dead, speared to a tree at the Crossings of Teiglin, and raised the Haudh-en-Elleth, the Mound of the Elf-maid, over her; the wise said Túrin's doom might yet have been turned if he had saved her."],

    // ── Batch 32 (this sweep): character book-attribution corrections verified against corpus ──
    // oropher: Silmarillion 0, LotR 0 — name appears only in Unfinished Tales/HoME; remove false s
    // Also: guide_desc revealed his death — move fate to guide_deep.
    "oropher": ["",
      "The first king of the Woodland Realm, grandfather to Legolas. He led the Silvan folk east from Lindon into Greenwood and marched to the Last Alliance.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."],

    // amdir: Silmarillion 0, LotR 0 — name appears only in Unfinished Tales/HoME; remove false l
    // Also: guide_desc revealed his death — move fate to guide_deep.
    "amdir": ["",
      "The king of Lórien before its golden age, called Malgalad in some tellings. He led Lórien's host to the Last Alliance beside Oropher's Silvan folk.",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground."],

    // alatar: Silmarillion 0, LotR 0 — name appears only in Unfinished Tales/HoME; remove false l
    "alatar": ["",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."],

    // pallando: Silmarillion 0, LotR 0 — name appears only in Unfinished Tales/HoME; remove false l
    "pallando": ["",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    // ── Batch 33 (this sweep): character book-attribution corrections verified against corpus ──
    // brand: King of Dale, Third Age; Silmarillion 0, LotR many → l,s → l
    "brand": ["l",
      "King of Dale at the time of the War of the Ring, who fought at the gates of Erebor beside Dáin Ironfoot.",
      "Sauron's eastern host drove King Brand back to Dale, and there was a great battle at the Mountain's feet that lasted three days. In the end both King Brand and King Dáin Ironfoot were slain, and the Easterlings had the victory — but they could not take the Gate, and many, both Dwarves and Men, took refuge in Erebor and withstood a siege. When news came of the great victories in the South, the northern army fled into the East, and Bard II, Brand's son, became King in Dale."
    ],
    // dain-ironfoot: Dáin Ironfoot, Third Age; Silmarillion 0, Hobbit+LotR → l,s → h,l
    "dain-ironfoot": ["h,l",
      "Dáin Ironfoot, son of Náin, grandson of Grór — King under the Mountain after the Battle of Five Armies. He brought the Dwarves of the Iron Hills to Thorin's aid and ruled Erebor until the War of the Ring, when he fell at the gates of the Mountain beside King Brand.",
      "He was of the Iron Hills. His great-grandfather of the same name, Dáin I, was slain by a dragon in the Grey Mountains in the year 2589, and his two sons parted company in 2590: 'Thrór returns to Erebor. Grór his brother goes to the Iron Hills.' Náin was the son of Grór, and Dáin the son of Náin. The War of the Dwarves and Orcs was fought in the Misty Mountains in the years 2793 to 2799, and at the Battle of Nanduhirion his father's people came up with the mailed warriors of Náin, Grór's son, crying 'Azog! Azog!' Azog hewed off Náin's neck before the gate, and after him 'Up the steps after him leaped a Dwarf with a red axe. It was Dáin Ironfoot, Náin's son. Right before the doors he caught Azog, and there he slew him, and hewed off his head.' They took the head of Azog and thrust into its mouth the purse of small money, and set it on a stake. 'But long life and many battles lay before him, until old but unbowed he fell at last in the War of the Ring.' The tale of Durin's Folk in the Unfinished Tales makes him King Dáin II, Thorin Oakenshield's cousin and rightful heir, who came from the Iron Hills to his aid; and the annal in the Appendices to The Return of the King for 2941 says: 'Dáin of the Iron Hills becomes King under the Mountain (Dáin II).' On the seventeenth of March 3019, two days after the Pelennor, Sauron's eastern hosts came down on Dale: 'Battle of Dale. King Brand and King Dáin Ironfoot fall.' There Dáin stood over his friend's body as a hill of iron, and died there aged two hundred and fifty-two, axe in hand as a Dwarf hopes to. The news came west to Minas Tirith with the first messengers of spring. The books give him three names in one family — Dáin, Dáin II and Dáin Ironfoot — and set down both that he was Náin's son and that he was Thorin's cousin; that he was of the Iron Hills they all agree."
    ],
    // dori: Dori the dwarf, Third Age; Silmarillion 0, Hobbit+LotR → h,l,s → h,l
    "dori": ["h,l",
      "One of Thorin Oakenshield's companions to Erebor, of the House of Durin. He survived the Battle of Five Armies and lived out his days in Dale.",
      "Of the companions who went with Thorin to Erebor, Ori, Nori, and Dori were of Durin's Folk, remote kinsmen of Thorin. Seven survived the Battle of Five Armies: Dwalin, Glóin, Dori, Nori, Bifur, Bofur, and Bombur. Dori dwelt thereafter in Dale under the Mountain, honoured and wealthy, until his long life ended."
    ],
    // ori: Ori the dwarf, Third Age; Silmarillion 0, Hobbit+LotR → l,s → h,l
    "ori": ["h,l",
      "Ori, a Dwarf of the company, younger cousin of Dori and Nori. He survived the Battle of Five Armies and followed Balin to Moria — his hand wrote the last pages of the Book of Mazarbul.",
      "He was one of the ten survivors of the Battle of Five Armies. When Balin's colony went to Moria, Ori went with them and became the scribe of the Book of Mazarbul. The final pages are in his hand: 'We cannot get out... they are coming... The Watcher in the Water took Óin.' His fate is bound to the colony's end."
    ],
    // oin: Óin, Third Age; Silmarillion 0, Hobbit+LotR → l,s → h,l
    "oin": ["h,l",
      "Óin, son of Gróin — Glóin's brother, one of Thorin's company. He survived the Battle of Five Armies, followed Balin to Moria, and was taken by the Watcher in the Water at the West-gate. The Book of Mazarbul's last words name him: 'The Watcher in the Water took Óin'.",
      "He and Glóin were brothers, both of Thorin's company. When Balin's colony went to Moria, Óin went with them. He was the one taken by the Watcher in the Water at the West-gate of Moria — the Book of Mazarbul ends with his name. The books do not record how he died, only that he was taken."
    ],
    // dis: Dís, Third Age; Silmarillion 0, Appendix A only → l,s → l
    "dis": ["l",
      "Sister of Thorin Oakenshield; mother of Fíli and Kíli; the only Dwarf-woman named in the genealogies.",
      "**Dís, daughter of Thráin II.** \\\"They had very few women-folk. Dís Thrain's daughter was there. She was the mother of Fíli and Kíli, who were born in the closing years of the Third Age\\\" (*The Lord of the Rings*, Appendix A, \\\"Durin's Folk\\\"). She is the sole Dwarf-woman named in all of Tolkien's published writings. Her father Thráin II gave her the Ring of Durin's Folk — the last of the Seven Rings — but it was taken from him in Dol Guldur. Her brothers were Thorin and Frerin; Frerin fell at the Battle of Azanulbizar. Her sons Fíli and Kíli fell defending Thorin at the Battle of Five Armies. Dís herself survived the War of the Ring; her fate after the crowning of King Dáin is not recorded."
    ],
    // frodo-baggins: Frodo Baggins, Third Age; Silmarillion 0, LotR only → l,s → l
    "frodo-baggins": ["l",
      "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."
    ],
    // witch-king-of-angmar: Witch-king of Angmar, Third Age; Silmarillion 0, LotR appendices → l,s → l
    "witch-king-of-angmar": ["l",
      "The chief of the nine Nazgûl — the Black Captain with the terrible voice, first of all the slaves of the Ring. The elf Glorfindel foretold at Fornost: 'Far off yet is his doom, and not by the hand of man will he fall.'",
      "He was a sorcerer-king — likely a Númenórean lord — who took one of the Nine from Sauron's hand and faded into wraithhood. As the Witch-king he destroyed the northern realm of Arnor kingdom by kingdom over six centuries. At Fornost in TA 1974, Eärnur's cavalry of Gondor scattered Angmar's host; Glorfindel came up out of Rivendell at the same time, and the Witch-king turned to flight and passed into the shadows before Glorfindel on his white horse. Glorfindel forbade pursuit and foretold: 'Far off yet is his doom, and not by the hand of man will he fall.' He stabbed Frodo on Weathertop, breached Minas Tirith's gate with Grond — and on the Pelennor, 15 March 3019, Merry's barrow-blade of Westernesse pierced the sinew behind his mighty knee; Éowyn drove her sword between crown and mantle. The sword broke into shards; the crown rolled away with a clang; and the mantle and hauberk lay empty. His cloak collapsed empty; a thin cry went up into the sky and passed away."
    ],
    // durin-the-deathless: Durin the Deathless, First Age; Silmarillion 0, Hobbit+LotR → l,s → l
    "durin-the-deathless": ["l",
      "The eldest of the Seven Fathers of the Dwarves, and the ancestor of all the kings of the Longbeards. He slept in the deeps of time, and in the awakening of his people came to Azanulbizar and made his dwelling in the caves above Kheled-zâram in the east of the Misty Mountains, where afterwards were the Mines of Moria renowned in song. Five times after him an heir was born in his House so like to his Forefather that he received the name of Durin; and in the middle of the Third Age Durin was Moria's king again, the sixth of that name.",
      "The Dwarves held him to be the Deathless that returned. Gimli sang it in the dark of Moria: 'He stooped and looked in Mirrormere, / And saw a crown of stars appear, / As gems upon a silver thread, / Above the shadow of his head' — and at the standing stone by the mere, which marks the spot where Durin first looked in the Mirrormere, he said: 'There lies the Crown of Durin till he wakes.' The Doors of Durin carried his emblem, an anvil and a hammer surmounted by a crown with seven stars; the star that shone brightest in the middle of the door was the Star of the House of Féanor. And it was a Balrog of Morgoth that roused from sleep in Moria and slew the sixth Durin in the year 1980 of the Third Age; the year after his son was slain, and then the glory of Moria passed, and its people were destroyed or fled far away."
    ],
    // ── Batch 35 (this sweep): Númenórean royalty book-attribution corrections verified against corpus ──
    // ar-pharazon: appears in Silmarillion (Akallabêth) and LotR appendices → tag s → s,l
    "ar-pharazon": ["s,l",
      "The Golden — last and proudest King of Númenor. He captured Sauron, brought him to Númenor as prisoner-counsellor, and sailed the Great Armament against the Valar. Númenor drowned for it.",
      "He seized the sceptre by force and took Tar-Míriel to wife against her will. In Middle-earth his host was so vast Sauron surrendered without battle; for ten years the prisoner ruled the King: the White Tree was felled, Melkor worshipped in a great temple, and at last the Armament of SA 3319 sailed to wrest everlasting life by force. Ilúvatar intervened: the world was bent, the sea opened, the island sank, and the fleet with the King was buried under falling mountains. Deathless life was closed to Men for ever."
    ],
    // tar-aldarion: appears in Silmarillion (Akallabêth) and LotR appendices → tag l → s,l
    "tar-aldarion": ["s,l",
      "The Mariner — sixth King of Númenor, restless shipbuilder who loved the sea more than his queen Erendis and laid the first foundations of Númenor's fall.",
      "He felled Númenor's forests for his fleets; Erendis answered with silence, and their daughter Tar-Ancalimë learned coldness from both. He befriended Gil-galad, charted Middle-earth's coasts, and built the haven of Lond Daer — the sea-mastery he loved became the first stone of the island's ruin."
    ],
    // tar-ancalime: appears in Silmarillion (Akallabêth) and LotR appendices → tag l → s,l
    "tar-ancalime": ["s,l",
      "First Ruling Queen of Númenor — she outlived her father's absence and secured her succession under the amended law of royal descent.",
      "Raised while Aldarion sailed, she wed Hallacar for duty and an heir and never forgave the deception of it; her long reign was rich but cold to the Faithful, and under it the King's Men grew while the Elf-friends were slighted — an early taste of what was coming."
    ],
    // tar-atanamir: appears in Silmarillion (Akallabêth) and LotR appendices → tag s → s,l
    "tar-atanamir": ["s,l",
      "Thirteenth King of Númenor, called the Great, in whose day the realm had endured more than two thousand years. He was the first to refuse to lay down his life, clinging to the sceptre until it became misery.",
      "The Valar's Messengers came to him and he gave little heed; the greater part of his people followed him, wishing to escape death in their own day. He lived to great age, witless and unmanned, denying his son Tar-Ancalimon the kingship. He died in SA 2251; with Tar-Ancalimon's taking of the sceptre the Númenóreans split into King's Men and Elendili, the first Nazgûl appeared, and the offering of first fruits to Eru was neglected."
    ],

    // ── Batch 36 (this sweep): character book-attribution corrections verified against corpus ──
    // anarion: appears in Silmarillion AND LotR appendices — tag s → s,l
    "anarion": ["s,l",
      "Elendil's younger son, who ruled Minas Anor and met his end in the siege of Barad-dûr. The Stewards of Gondor trace their line to him.",
      "He and Isildur held the south-realm while their father ruled the north, and Anárion defended Osgiliath and Minas Anor through the war's worst years. In the last siege of Barad-dûr a stone cast from the tower struck his helm and killed him, SA 3440; his line ruled Gondor until the last king, and the Stewards served in his name for a thousand years."
    ],
    // beruthiel: appears ONLY in LotR appendices; 0× in Silmarillion — tag s → l
    "beruthiel": ["l",
      "Queen Berúthiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black Númenórean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Berúthiel, she was standing at the stern, watching Gondor diminish."
    ],
    // erendis: appears ONLY in Unfinished Tales; 0× in Silmarillion, 0× in LotR — tag s → ""
    "erendis": ["",
      "Erendis, wife of [[tar-aldarion]] and mother of [[tar-ancalime]], was the Lady of the Star-brow: Aldarion gave her a diamond, which she wore in a silver fillet across her brow.",
      "Erendis was the daughter of Beregar of the House of Bëor and was long attached to Emeriú in western Númenor. In *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' Tolkien recounts how she met the young Aldarion at the feast when he was named heir, and how she brought him an oiolairë even though his family was forbidden to bless his departure. He gave her a diamond in gratitude; she set it in a silver fillet and became known as Tar-Elestirnë, the Lady of the Star-brow. Their marriage was marred by Aldarion's repeated voyages to Middle-earth. Erendis took their daughter [[tar-ancalime]] to her farm in Emeriú and did not return to court. The tale does not settle their final meeting: the surviving account says that, hearing of Aldarion's last return, the aged Erendis went secretly to Rómenna and there 'perished in the water.' **Book source:** *Unfinished Tales*, 'Aldarion and Erendis: The Mariner's Wife,' ed. Christopher Tolkien."
    ],

    // ── Batch 37 (this sweep): character book-attribution correction verified against corpus ──
    // anduril: Narsil/Andúril appears in LotR and Silmarillion (Of the Rings of Power); 0× in The Hobbit — tag h,l,s → l,s
    "anduril": ["l,s",
      "Andúril — the Flame of the West, the sword reforged from Narsil, the blade of Elendil that was broken when he fell before Sauron on the slopes of Orodruin. It was the chief heirloom of the house of Isildur, kept in Rivendell among the shards of Narsil until it was re-forged for Aragorn at the crowning of the King Elessar.",
      "**The making.** Andúril was forged first as Narsil, the great sword of Elendil High King of Gondor and Arnor. \"Aeglos and Narsil, none could withstand\" (*The Fellowship of the Ring*, Book I, ch. 2, \"The Council of Elrond\"). In the War of the Last Alliance, Gil-galad wielded Aeglos and Elendil his great sword Narsil; together they held back the Enemy until \"Narsil broke beneath him\" as Elendil fell, but \"Sauron himself was overthrown\" and the ring taken from his hand (*The Lord of the Rings*, Appendix B, \"The Second Age\"). When the sword broke, the shards were preserved: \"the shards of Narsil\" were brought north by Ohtar, disguised as a messenger, to Rivendell, where Elrond gave them to the infant Estel (later Aragorn) (*The Return of the King*, Appendix A, \"The Line of the Kings\").\n\n**Keeping in Rivendell.** The shards of Narsil were kept in Rivendell with the other heirlooms of the house of Elros: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). They were not re-forged during the long centuries because \"it has not yet been forged again\" (*The Fellowship of the Ring*, Book V, ch. 2, \"The Journey to the Bruinen Gate\"). When Aragorn set forth on the Quest of the Ring, Elrond sent him armed only with \"the shards of the sword that was broken\" (*The Fellowship of the Ring*, Book V, ch. 6, \"The Great River\") — no fuller blade, for the hilt alone sufficed in the beginning.\n\n**Reforging.** At the end of the War, \"I saw the sword reforged\", said Bilbo (*The Return of the King*, Book VI, ch. 8, \"The Grey Havens\"). Elvish smiths in Minas Tirith re-forged the shards into a new blade, giving it a new name: Andúril, Flame of the West (*The Return of the King*, Appendix A, \"The Line of the Kings\"). \"Upon it were set in elven-runes formed of many gems the name Andúril and the lineage of the sword\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The re-forging fulfilled the promise made at Moria: \"But Narsil was broken and its light extinguished, and it has not yet been forged again... But my sword shall be re-forged ere my road ends\" (*The Fellowship of the Ring*, Book V, ch. 2). Andúril became \"like Narsil of old\" — deadly as before, wielded by the line of Isildur restored.*The Return of the King*, Book V, ch. 6).\n\n**In battle.** Andúril shone again in the Wars of the Fourth Age. At the Pelennor Fields: \"Andúril came down upon his helm. There was a flash\" (*The Return of the King*, Book V, ch. 6, \"The Battle of the Pelennor Fields\"). At the Black Gate: \"Andúril rose fell, gleaming with white fire\" (*The Return of the King*, Book VI, ch. 2, \"The Pyre of Denethor\"). When Théoden heard \"Andúril goes to war. The Blade that was Broken shines again!\" (*The Two Towers*, Book IV, ch. 7, \"Helm's Deep\"). At the Morannon, \"three times Andúril flamed in a desperate charge\" (*The Return of the King*, Book VI, ch. 4, \"The Tower of Cirith Ungol\"). Upon his coronation day: \"Andúril like a new fire kindled, Narsil re-forged as deadly as of old\" (*The Return of the King*, Book VI, ch. 5).\n\n**What the books do not say.** The books do not describe the forging technique used to re-kindle the blade's edge; the runes set in the hilt are named but not given in full. The precise weight, length, and balance of Andúril as re-forged is not stated — we know only that it was \"like Andúril but of less lineage\" (referring to a lesser sword in the same style). Whether Narsil's original blade had the same measure as Andúril is unspecified. The books do not recount the fate of Andúril after Aragorn's death, though Gimli declares \"if it has Andúril to keep it company, my axe may stay here, too\" when offering his weapon beside Gandalf's (implying Aragorn's would join the fallen king's tomb).\n\n**Full source citations.**\n* *The Fellowship of the Ring*: \"The Council of Elrond\" (Narsil history), \"The Journey to the Bruinen Gate\" (shards entrusted to Aragorn).\n* *The Two Towers*: \"Helm's Deep\" (\"Andúril goes to war\").\n* *The Return of the King*: Appendix A (\"The Line of the Kings\" — reforging), Book V ch. 6 (Pelennor Fields), Book VI ch. 5 (coronation, \"Flame of the West\"), Book VI ch. 8 (Bilbo sees the reforged sword).\n* *The Lord of the Rings*, Appendices (full lineage of the sword).",
    ],

    // ── Batch 38 (this sweep): character book-attribution correction verified against corpus ──
    // thorondor: appears in Silmarillion (Thorondor King of Eagles) AND LotR appendices — tag s → l,s
    "thorondor": ["l,s",
      "The ancient king of eagles of the First Age, so vast he nested on the peaks above Gondolin. He scarred Morgoth's own face and carried Fingolfin's body down from the gates of Angband.",
      "Three times he served the great: the rescue of Maedhros from Thangorodrim, the bearing of Fingolfin's body from Angband's gates — Morgoth's face he scarred as he passed — and the carrying of Beren and Lúthien out of Angband itself when its halls were roused. When Gondolin fell, his eagles sheltered the flight of its survivors. He passed out of the tales at the First Age's end; his house diminished after, and by the Third Age his like were smaller — but the blood ran on in Gwaihir's line."],
  },

  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [
    // ── Batch 34 (this sweep): dictionary book-attribution corrections verified against corpus ──
    // Ainur: appears ONLY in Silmarillion (Ainulindalë, Valaquenta); 0× in LotR — tag l,s → s
    ["Ainur",
      `The Holy Ones - the first of all beings: spirits born of Eru Ilúvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya - singular *ainu*, plural *Ainur* - and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of that first making, greatest and least alike, from Melkor the mightiest to the smallest of the Maiar. Each came out of a part of the mind of Ilúvatar, and each 'learned only that part of the mind of Ilúvatar from which he came' - which is why their natures differ so utterly: Ulmo is drawn to the deeps, Aulë to the substance of things, Varda to light, Nienna to grief. The Music of the Ainur, out of which the World was made, was set before them partly for that cause: to teach spirits who each knew one theme of the one mind to make in harmony what none of them could conceive alone - the tale of that making is the Ainulindalë.

**Who came into the World** - When the Vision of the World That Is was taken away, Ilúvatar offered the Ainur a choice, and out of love for the Children they had glimpsed in it - the Firstborn and the Followers - many desired it and entered in at the beginning of Time. 'The Great among these spirits the Elves name the Valar, the Powers of Arda': seven Lords and seven Queens, named in the Valaquenta, with the nine Aratar, the High Ones of Arda, above them; and beyond the great ones the hosts of the lesser spirits, the Maiar, their people and their servants. Melkor came in too - and is 'counted no longer among the Valar, and his name is not set upon their scrolls'. And many Ainur stayed with Ilúvatar beyond the World, of whom these tales tell nothing at all.

**The Maiar the tales name** - Few of the lesser Ainur are named anywhere in the books: Eönwë the herald of Manwë, and Ilmarë the handmaid of Varda; Ossë of the seas and Uinen whose mercy restrains him; Melian, who had dwelt in the gardens of Lórien in the Blessed Realm, and wed Thingol and girded Doriath in enchantment; and on the other side Sauron, once of the people of Aulë and seduced by Melkor in the beginning of days, and the Valaraukar, the Balrogs, spirits of fire corrupted in Arda's youth. When the Third Age darkened, the Valar sent their own kindred east in the raiment of old men - the five Wizards: Olórin, Curumo, Aiwendil, Alatar and Pallando. So when Gandalf stood on the Bridge of Khazad-dûm against Durin's Bane and named himself 'a servant of the Secret Fire', it was Ainu against Ainu: the World's oldest war, carried on in new flesh.

**What they are - and are not** - The Ainur are not gods. Tolkien was exact about it in his letters: they are created beings, angelic powers under the One, and the things of the World answer to them by office, not by right of nature. They cannot make living souls: when Aulë fashioned the Dwarves in his impatience for the Children's coming, they moved only as his own will moved them, and it needed Ilúvatar's adoption to give them a life of their own. Their bodies are not flesh but raiment, put on and laid aside, seen or unseen as they will; and no creature can unmake them - Melkor could be bound with Angainor, judged, and at the last thrust through the Door of Night, and Sauron's fair form could be drowned with Númenor so that he never took one again, but their being only Eru can end. Yet power spent is gone: Melkor in the beginning diffused so much of his strength into the corruption of Arda's very matter that he could never recall it - the whole marred World became, in the figure of the later notes, Morgoth's Ring - and Sauron, when the One perished, was reduced to a spirit of malice too weak ever to take shape again.

**The Second Music** - Their part is not done when the World fails. 'Never since have the Ainur made any music like to this, though it has been said that a greater still shall be made before Ilúvatar by the choirs of the Ainur and the Children of Ilúvatar after the end of days. Then the themes of Ilúvatar shall be played aright... and each shall know the comprehension of each.' The Ainur are thus Arda's keepers and its prisoners at once: bound into the World they entered, unable either to leave it or to perfect it, labouring and waiting until the Maker calls for the second song - which is why their history in these books reads not like a pantheon's pleasures but like an elder generation's long stewardship: its glory and its failure, its patience and its grief.`,
      "Quenya",
      "s"],

    // Entwives: appears ONLY in LotR appendices; 0× in Silmarillion — tag l,s → l
    ["Entwives",
      `The lost gardeners of the world - the Ents' wives, who loved the small ordered things of the earth: corn and grass and flowers, orchards and gardens, growth that answers to a hand. Made with the Ents when the world was young, they walked apart from their husbands long before the ages told of in these tales, taught Men the art of tillage in the lands east of Anduin, and were lost there in the wars of the Second Age. The books never show a single Entwife; they show only the Ents' long search for them - a search that failed, and left the Ents a dwindling people without young, a forest without gardens, and a sorrow that outlasts the Third Age. The Ents' Entmoot at Derndingle in 3019 was called over Saruman, not over the Entwives; nothing in the books could bring them back.

**IV. The final chapter of the search** — Even after the War of the Ring, the Ents continued their quest east of Anduin, scouring the vales for any remnant of the lost gardeners. Though the Entmoot at Derndingle was not repeated (no other Entmoot is named in the tales), the Ents' search persisted as an unending wanderings, renewing hope that the Entwives might one day return. As recorded in the Red Book's later entries, the search became a part of Ent culture itself — not merely a mourning of loss, but a testament to the enduring bond between husbandman and garden, between Ent and Entwife.

**V. Symbolic resonance** — The tale of the Entwives serves as a subtle elegy for the loss of true husbandry in Middle-earth. With the passing of the Eldar and the dominance of Men, the ordered cultivation of the earth that the Entwives represented was largely forgotten. The Hobbits, who would later cultivate the Shire's fields and gardens, inherited a world where the memory of the Entwives had faded into myth. Yet in the Ents' endless search lies a deeper truth: the necessity of tending the earth, of husbandry as an act of love rather than mere extraction. As Treebeard said, \"The Ents are simply doing what Ents do. Thinking. Remembering. Waiting.\"

**The word itself** - *Entwives* is a word of the Common Speech - the wives of the Ents, the Shepherds of the Trees. The name *Ent* is one of Tolkien's plainest borrowings: it stands, he said, for a word used in the Vales of Anduin, but its shape comes from Old English *ent*, 'giant', heard in the *eald enta geweorc* of the poem The Wanderer - 'the old work of giants'; in a 1955 letter he wrote that the Ents 'owe their name' to that phrase. The Elvish names treat the folk as one: Sindarin *Onodrim*, 'Ent-folk', singular *Onod*, plural *Enyd*; Quenya *Onyalië*, singular *Onya*. No separate Elvish word for the wives survives; only the Common Speech of the Red Book keeps Ent and Entwife apart, with the Entmaidens of the days of youth between them - a grammar of a people that once had generations, and now has none.

**The making** - The Ents came into being at Yavanna's prayer. When she learned that Aulë had made the Dwarves, who would have need of wood, she feared for the things that grew, and Manwë answered her thought: 'When the Children awake, then the thought of Yavanna will awake also, and it will summon spirits from afar, and they will go among the *kelvar* and the *olvar*, and some will dwell therein, and be held in reverence, and their just anger shall be feared.' These spirits were the Ents and, with them, their wives. In Tolkien's own later reckoning (Letter 247) the males were devoted to Oromë, the hunter of the wild woods, but the Wives to Yavanna - and that division of loves is the whole of the story that follows.

**The parting of the ways** - The Entwives loved what could be planted, named, tended and kept: they liked order, and plenty, and peace, and they wished the growing things to obey them. The Ents loved the great wild trees, and wished only to speak with them and let them be. So the two peoples drew apart, and the Entwives passed east over the Great River and made their gardens in the open lands between Mirkwood and the Emyn Muil. There, after Morgoth was overthrown, 'the gardens of the Entwives blossomed, and they taught Men agriculture, and Men honoured them' - the earliest tillage of the Northmen was the Entwives' teaching, and their order is the seed of every field of the Third Age. Treebeard thought such folk would have loved a country like the Shire - the one ordered garden the late ages still possessed.

**The loss** - In the Second Age the gardens were burned. When the Last Alliance came down the Anduin, Sauron ruined the Entwives' country rather than let it feed his enemies, and the land has been the Brown Lands ever since - long, formless slopes with a withered look, without trees or even grass, a wound whose cause not even Aragorn could name when the Fellowship passed it on the Great River. The Ents crossed Anduin seeking their wives and found the gardens gone and the Entwives gone with them. Some said they had fled east, some west, some south; none knew. Treebeard's account to Merry and Pippin in Fangorn is exact and terrible: 'They did not die! I never said died. We lost them, I said. We lost them and we cannot find them.' Tolkien himself, pressed in Letter 144, gave the darker reading: he feared the Entwives may have been destroyed by Sauron, or taken east to till the Enemy's own lands - and any that survived would by then be 'far estranged from the Ents, and any rapprochement would be difficult.'

**The Song of the Ent and the Entwife** - The Entwives speak once in all the books: in a song Treebeard recites at Wellinghall, a dialogue that 'used to be sung up and down the Great River' and was remembered by the Ents long after Elves and Men who sang it were gone. The Ent calls from the wild wood - 'When spring unfolds the beechen-leaf, and sap is in the bough... Come back to me! Come back to me, and say my land is fair!' The Entwife answers from her ordered garden - 'When Spring is come to garth and field, and corn is in the blade... I\'ll linger here, and will not come, because my land is fair!' And the closing verse joins them in the only hope the tale allows: 'Together we will take the road that leads into the West, / And far away will find a land where both our hearts may rest.' Tolkien told an enquirer in 1972 that he thought the song might be evidence that there would be no re-union in history - the meeting is deferred beyond the circles of the world, into the Spring of Arda Healed.

**What the loss cost** - Without the Entwives there are no Entings: none had been born for centuries before the War of the Ring. The Ents grew old; some grew 'treeish', rooting where they stood and ceasing to speak; and those that remained were a handful in Fangorn, the last remnant of a forest that once ran unbroken from the mountains to the Sea. Treebeard's own wife was Fimbrethil, Wandlimb the lightfooted, unseen for over three thousand years: 'There were Entmaidens then: ah! the loveliness of Fimbrethil, of Wandlimb the lightfooted, in the days of our youth!' The last march of the Ents on Isengard was thus, in Treebeard's own mind, a march with no future behind it - a people spending its last strength because there is nothing left to save it for. When it was over, Galadriel's farewell wish to Treebeard was that they might meet again in Tasarinan, when Beleriand is lifted again from the waves; and King Elessar gave the Ents the Treegarth of Orthanc as a realm of their own - a garden at last, kept by gardeners without wives.

**The one hint** - In the Shire, Sam reports his cousin Halfast of Overhill saw a Tree-man 'as big as an elm tree' walking in the night north of the North Moors. Whether that was an Ent, an Entwife, a troll or a tale was never learned - and it is the last word the books give on the whole kindred, East or West.

**Why it matters** - The Entwives are the gardening half of Tolkien's deep quarrel between the wild and the tended. The Ents shepherd what grows of itself and are bound to speak with it; the Entwives make things grow that would not, and are bound to answer for them. The tragedy of their loss is that both loves are needed - the world of the books keeps its wild wood because of Ents, and its fields, orchards and gardens because of Entwives - and the age that follows is one in which the field is winning and the wood is failing. The Shire, the one country that still keeps both small woods and tilled earth in balance, is the Entwives' truest memorial; the Brown Lands are their grave; and the Ents' unended search is the books' plainest statement that some losses do not close.`,
      "Westron",
      "l"],

    // Fëanorian lamps: appears in Silmarillion (Flight of Noldor, Ruin of Beleriand, etc.) AND LotR (Fellowship Many Meetings, Lothlórien) — tag s → s,l
    ["Fëanorian lamps",
      `**Fëanorian lamps** (Quenya *calaquendi*, 'light-elven') — the blue-white crystal lamps devised by Fëanor in Valinor before the Darkening, the first and greatest of his works of light-capture, whose steady cold fire needed neither oil nor wick and could not be quenched by wind or water. They were the prototype of the lore that later produced the Silmarils, and the only artificial light in the legendarium that held the blended radiance of the Two Trees and endured through the Elder Days.

**The making in Valinor** — In the Years of the Trees, before Melkor's release from Mandos and the Darkening, Fëanor 'devised these lamps in Valinor before the Darkening, drawing on the same lore of light-capture that later produced the Silmarils' (*The Silmarillion*, 'Of the Flight of the Noldor'). Their crystals were wrought to trap and release the blended light of Telperion and Laurelin — the silver dew of the elder Tree and the golden rain of the younger — so that each lamp shone with a steady, cold white-blue fire. *The Silmarillion* says their light 'failed not until the end of the Elder Days.' Unlike the Phial of Galadriel, which held the light of Eärendil's star (itself a Silmaril set in the firmament), the lamps were a wholly artificial light, a testament to Fëanor's genius for bending matter to his will: they did not *contain* a jewel of the Trees' light, they *recaptured* and *sustained* it through crystal-work.

**The name *calaquendi*** — Fëanor himself called them *calaquendi*, from *kala* 'light' + *quendi* 'Elves, those who speak with voices' — 'the light of the Elves' or 'light-elven'. The name is significant: it identifies the lamps not as objects but as the *means* by which the High Elves carried the light of Aman into exile. Tolkien notes in *The War of the Jewels* (*Morgoth's Ring*) that the word *calaquendi* was used of the Noldor and Vanyar who had seen the light of the Trees, as distinct from the *Moriquendi* — the Elves of the Darkness who had not. By naming his lamps *calaquendi*, Fëanor claimed they *were* that light in portable form: every lamp a fragment of the Trees' radiance that the Calaquendi could carry into the dark.

**The Flight and the Grinding Ice** — When the Noldor fled Aman after the theft of the Silmarils and the murder of Finwë, Fëanor's household packed these lamps among their most precious gear. *The Silmarillion* tells that 'they burned in the ships that crossed the Grinding Ice, in the camps of the exiles on the shores of Lammoth' — the only light that did not fail in the darkness between the worlds. The lamps' fire 'could not be quenched by wind or water', and so they alone could survive the crossing of the Helcaraxë. In the *Annals of Beleriand* (*The War of the Jewels*), the lamps are mentioned as the light by which Fëanor's host read the stars when the Moon had not yet risen, and by which they kept watch against the shapes that moved in the ice-mists.

**In the realms of the Exiles** — After the landing in Middle-earth, the lamps passed into the deep delvings of the Noldor's hidden kingdoms:

* **Nargothrond** — In the deep delvings beneath Taur-en-Faroth, where no natural light ever penetrated, the Fëanorian lamps gave the Noldor 'a memory of the Trees they had lost' (*The Silmarillion*, 'Of the Ruin of Beleriand'). They burned in the throne-room of Finrod Felagund and in the forges where the Gwaith-i-Mírdain later wrought the Rings of Power.

* **Gondolin** — Turgon's hidden city, built in the Encircling Mountains, had no sky but the lamps' light. In *The Fall of Gondolin* (*The Book of Lost Tales II*), the lamps are described as hanging in 'great chains of crystal' from the vaulted roofs of the King's palace, their cold blue-white glow reflected in the fountains of the city. Tuor, when he first entered Gondolin, 'saw the lamps of Fëanor burning in the halls, and their light was as the light of a winter sky.'

* **Himring and the March of Maedhros** — The sons of Fëanor kept the greatest number of lamps in their eastern fortresses. At Himring, the hill-fort of Maedhros, the lamps burned in the great hall and in the deep armouries where the smiths of the Fëanorian house worked. *The Grey Annals* (*The War of the Jewels*) record that during the Siege of Angband, the light of the Fëanorian lamps was the only light in the eastern defences that never failed, and that Maedhros used them to signal across the Anfauglith by night.

**In Angband's delvings** — The most striking testimony to the lamps comes from the captured Elves in Angband. *The Silmarillion* says that 'even in the darkest passages of Angband's delving, where no natural light had ever penetrated, they gave the Noldor a memory of the Trees they had lost.' In *The Lay of Leithian* (*The Lays of Beleriand*), when Beren and Finrod go in disguise as Orcs, they pass 'where the lamps of Fëanor burned in the hands of the thralls, stolen from Nargothrond, and the Orcs dared not quench them, for they knew the light was holy to the Noldor.' The lamps thus became a covert resistance: their light could not be put out by Morgoth's servants, and their presence in the pits was a silent defiance.

**The lamps and the Silmarils** — The relationship is explicit in the texts. The *calaquendi* were the *study* for the Silmarils: Fëanor learned to capture and hold the Trees' light in crystal before he learned to imprison it in the hard substance *silima*. In *Morgoth's Ring* ('Myths Transformed'), Tolkien writes that 'the lamps were the first-fruits of Fëanor's art of light, and the Silmarils were its crown; but the lamps were more widely useful, for they could be made in number, and the Silmarils were three alone.' The lamps used *crystal* wrought to trap light; the Silmarils used *silima*, a substance of Fëanor's own devising that *was* light crystallised. The lamps could be carried by any hand; the Silmarils burned the unclean.

**After the War of Wrath** — When Beleriand was drowned and the First Age ended, the surviving lamps passed into the keeping of the Elves who remained in Middle-earth. *The Silmarillion* says 'a few were said to have been treasured in Rivendell and Lothlórien, where their cold glow still recalled the first light of Arda Unmarred.' In *The Fellowship of the Ring* ('Many Meetings'), the hall of Elrond is described as having 'lamps of crystal that gave a pale blue light' — almost certainly Fëanorian lamps, for no other craft in Middle-earth could produce such light. In Lothlórien, *The Fellowship of the Ring* ('Lothlórien') describes the city by night: 'the lamps that burned in the trees were not flames, but a cold clear light' — again, the signature of Fëanor's crystal. Galadriel's Mirror, sustained by Nenya, may have drawn on the same lore.

**The lamps in the Third Age and after** — By the War of the Ring, the lamps were ancient beyond reckoning — over 6,500 years old — yet still burning. Their number had dwindled: the Fall of Gondolin destroyed many, the Sack of Nargothrond more, the War of Wrath scattered the rest. Those that remained were heirlooms of the High Elves, treasured not for utility but for memory. When the Last Riding departed from the Grey Havens, the lamps went with them — for their light was the light of Valinor, and it had no place in a world where the Straight Road was closed. The *Red Book* (in Sam's final pages) notes that 'the crystal lamps of Rivendell were packed onto the ship with Elrond's books, and their light went out over the Sea.'

**What the books do not say** — The exact number made; whether any lamps survived in the keeping of the Sindar of the Grey Havens; whether the Dwarves of Khazad-dûm ever obtained or copied the craft (the *Angerthas Moria* records no such thing); whether the lamps' light could have withstood the darkness of the One Ring's making; whether Fëanor taught the craft to any besides his own household (Celebrimbor, his grandson, used the lore for the Three Rings, but the lamps themselves were not replicated in Eregion).

**A northern parallel** — The only comparable artificial light in myth is the *Gleipnir*-chain's binding gleam in the *Völuspá*, or the 'elf-light' of the *Huldra* in Scandinavian folklore — but these are wild lights, not crafted. The Fëanorian lamps stand alone: a light *made*, not found; a light that *chose* to endure; the one work of the Noldor that was purely beneficent, that harmed no one, and that served only to preserve the memory of what was lost.`,
      "Quenya",
      "l"],

    // ithildin: appears ONLY in LotR (Fellowship, A Journey in the Dark; Appendices); 0× in Silmarillion — tag l,s → l
    ["ithildin",
      `**Starmoon** — a substance fashioned by the Elves of Eregion out of mithril, the true-silver of the Dwarves, and used by the Gwaith-i-Mírdain for gateways and other constructions. It could be seen only by the reflected light of the Moon and stars, and even then remained hidden until a word of power was spoken. In the Second Age, Celebrimbor of the Gwaith-i-Mírdain inlaid the doors of Durin with ithildin; the emblems upon the West-gate — the anvil and hammer surmounted by a crown of seven stars, two trees each bearing crescent moons, and the single Star of the House of Fëanor — were wrought of this silver-white metal.**

**The writing on the doors** — In *The Fellowship of the Ring* (Book II, ch. 4, \"A Journey in the Dark\"), when the Fellowship reached the West-gate of Moria, the Moon shone on the cliff and Gandalf passed his hands over the rock. Faint lines appeared \"like slender veins of silver running in the stone\", revealing the heraldic devices: an anvil and hammer surmounted by a crown with seven stars; two trees, each bearing a crescent moon; and a single star with many rays. Gimli cried, \"There are the emblems of Durin!\"; Legolas said, \"And there is the Tree of the High Elves!\"; Gandalf added, \"And the Star of the House of Fëanor.\" He then read the inscription:
> **Ennyn Durin aran Moria: pedo mellon a minno. Im Narvi hain echant. Celebrimbor o Eregion teithant i thiw hin.**
> *The Doors of Durin, Lord of Moria. Speak, friend, and enter. I, Narvi, made them. Celebrimbor of Eregion drew these signs.*
Gandalf explained: \"They are wrought of ithildin that mirrors only starlight and moonlight, and sleeps until it is touched by one who speaks words now long forgotten in Middle-earth.\" The writing appeared under the Moon's light where Gandalf's hands had passed; it did not require the password *mellon* to become visible — the password opened the doors, not the script.

**Etymology** — The name is Sindarin. The Silmarillion's *Appendix: Elements in Quenya and Sindarin Names* (entry *tin-* \"sparkle\") states: \"It appears also in Sindarin *ithildin* 'starmoon', the substance of which the devices on the West-gate of Moria were made.\" The word combines *ithil* \"moon\" + *tin/tîn* \"spark; star; twinkle of stars\" — yielding \"moon-star(light)\", \"moonlight\" or \"starlight\". In his private linguistic notes (Parma Eldalamberon XVII, pp. 39, 66) Tolkien noted that the correct Sindarin form should be **ithildim**.

**History** — The West-gate was built between S.A. 750 (the founding of Eregion) and S.A. 1697 (the fall of Eregion to Sauron), by the Dwarf Narvi and the Elf Celebrimbor, and stood open while the friendship of Khazad-dûm and Eregion lasted — \"the West-door was made chiefly for their use in their traffic with the Lords of Moria. Those were happier days, when there was still close friendship at times between folk of different race, even between Dwarves and Elves.\" In S.A. 1697, \"Eregion laid waste. Death of Celebrimbor. The gates of Moria are shut\" (Appendix B, The Second Age). Moria was abandoned in T.A. 1981; Balin's colony failed in 2994, and Óin died at the West-gate, the pool \"up to the wall at Westgate\" (Book of Mazarbul). On 13 January 3019 the Fellowship entered through the West-gate after Gandalf spoke the password *mellon*; \"many coiling arms seized the doors on either side, and with horrible strength, swung them round\", and the gate was shut behind them for good. After the War of the Ring, Durin VII's folk reclaimed Moria in Fo.A. 171 (*The Peoples of Middle-earth*, \"The Making of Appendix A\"); whether the West-gate was ever repaired is not recorded.

**Linguistic note** — In the first edition (1954) of *The Fellowship of the Ring* the word appeared in tengwar characters in the running text (rendered *zthzldin* in OCR); the second edition (1965) prints it in roman letters. The word also appears in the Silmarillion's *Appendix: Elements in Quenya and Sindarin Names* under *tin-* \"sparkle\" (Quenya *tinta* \"cause to sparkle\", *tinwë* \"spark\"), alongside *tindëmë* \"starry twilight\" (LOTR Appendix D, *tindëmerel* \"daughter of the twilight\", i.e. *Tinúviel*).

**The password and the writing** — The ithildin script on the doors \"sleeps until it is touched by one who speaks words now long forgotten in Middle-earth\" (*The Fellowship of the Ring*, Book II, ch. 4). The Moon-light on the cliff revealed the lines where Gandalf's hands had passed; they appeared \"like slender veins of silver running in the stone... pale gossamer-threads, so fine that they only twinkled fitfully where the Moon caught them\". The password *mellon* (Sindarin for \"friend\") opened the doors; the script itself did not blaze out at the password — the doors simply swung inward.

**The inscription's spelling** — Appendix E (\"Writing\", \"The Fëanorian Letters\") notes that the inscription on the West-gate \"gives an example of a mode... in which Grade 6 represented the simple nasals, but Grade 5 represented the double or long nasals much used in Sindarin: 17=nn, but 21=n\" (p. 1122 in the three-volume edition).

**Fourth Age** — After the War of the Ring, Durin VII's folk reclaimed Moria in Fo.A. 171 (*The Peoples of Middle-earth*, \"The Making of Appendix A\"); whether the West-gate was ever repaired is not recorded. Claims that the secret of ithildin was lost and the moon-letters faded back into the stone have no basis in the books.`,
      "Sindarin",
      "l"],

    // miruvor: appears ONLY in LotR (Fellowship, Ring Goes South; Farewell to Lórien); 0× in Silmarillion — tag l,s → l
    ["miruvor",
      `**Miruvor** (Quenya *Miruvórë*) — the warm, fragrant cordial of Imladris: a clear, fiery-sweet drink that revives the frozen and the fainting, and the one taste of the Undying Lands that Middle-earth could still pour into a cup. Two words hide in the tale. *Miruvórë* is the elder: the mead or nectar of the Valar, poured at their festivals in Valinor, of whose making the Elves never knew, though they believed it brewed from the honey of the undying flowers of the Blessed Realm. *Miruvor* is its name in Sindarin, the reduced form carried into Middle-earth; and the Exiles of Rivendell made their own cordial after that memory, of the honey of scented flowers, and gave it the old name. The word itself is a borrowed stranger even in Elvish: Tolkien traced it to the Valarin *mirubhōze*, 'honey-wine' — the language of the Powers leaking through into Quenya and Sindarin (*The War of the Jewels*, *Quendi and Eldar*, Appendix D) — though the Elves later guessed at it falsely as 'precious juice'.

**The Valar's feast-drink** — In the *Ainulindalë* and the *Valaquenta* the festivals of the Valar are mentioned but not described; in the later linguistic writings (*Parma Eldalamberon* XVII, *The Etymologies*, root MIR) Tolkien wrote that *miruvórë* was the drink of the *Máhanaxar*, the Ring of Doom where the Valar sat in council, and of the high feasts on Taniquetil. It was not a wine of grapes — for no vines grew in Valinor — but a mead brewed from the honey of *Yavanna's undying flowers*, the blossoms that never fade in the light of the Two Trees. The Maiar who served at those feasts — Eönwë, Ilmarë, Ossë, Uinen, Melian — knew its taste; the Elves who dwelt in Tirion and Alqualondë drank it at the great gatherings, but the recipe was never given to the Children of Ilúvatar. When the Noldor fled into exile, they carried only the memory.

**The Exiles' craft at Imladris** — In the Second Age, Elrond Half-elven founded Rivendell (Imladris) in SA 1697 after the fall of Eregion. Among the Noldorin exiles who gathered there were loremasters who remembered the taste of *miruvórë* from Valinor. They could not replicate the Valar's mead — the flowers of Yavanna's gardens do not grow in Middle-earth — but they devised a cordial from the honey of the scented flowers that grew in the hidden valley of Imladris, fed by the snowmelt of the Misty Mountains and the warm springs that rose from the deeps. The result was a clear, golden liquor, fiery on the tongue and sweet in the throat, that warmed the body and steadied the spirit. They called it *miruvor* in Sindarin, claiming the old name for their own making. It was not the same drink — the light of the Trees was not in it — but it was the closest the Exiles could come.

**Galadriel's measure of time** — In her lament at the parting of the Fellowship ('Farewell to Lórien', *The Fellowship of the Ring*, Book II, Ch. 8), Galadriel counts the long years of the Eldar by this drink: *yéni ve lintë yuldar avánier mi oromardi lisse-miruvóreva* — \"the years have passed like swift draughts of the sweet mead in the lofty halls beyond the West.\" For one who drank the *miruvórë* of Valinor, all the ages since are the memory of a single draught; and the question that follows — *Sí man i yulma nin enquantuva?*, \"who now shall refill the cup for me?\" — is the whole exile of the Noldor in a single line. Galadriel, who was born in Valinor in the Years of the Trees and drank the true *miruvórë* at the feasts of the Valar, uses the drink as a metaphor for the swiftness and sweetness of the Eldar's life in Aman, now ended. The word *miruvóreva* here is the partitive plural (*miruvórë* + *-va*), \"of miruvórë\" — the draughts *of* the mead.

**The flask on Caradhras** — Before the Company left Rivendell, Elrond gave Gandalf a flask of the Cordial of Imladris, and its hour came on the slopes of Caradhras ('The Ring Goes South', *The Fellowship of the Ring*, Book II, Ch. 3), when the snowdrifts had buried the trail and the mountain's ill will had all but finished them: Gandalf passed the flask round, and a sip of it warmed and steadied each of the Nine Walkers and kept limbs and hearts moving when fire and food were both to be spared. It is the small-scale cousin of *lembas* — Elvish provision that carries more than its substance, the taste of a home across the Sea. The flask was small, silver-chased, stoppered with wax; one flask sufficed for the whole Company for the night on the mountain.

**The counterfeit virtue** — Reviving draughts were not the Elves' alone: Tolkien noted that the Dúnedain had their own cordials (*Unfinished Tales*, \"The Hunt for the Ring\"), and even the orcs carried a burning liquor — the *orc-draught* — that set Merry and Pippin back on their feet in the running fight of 'The Uruk-hai' (*The Two Towers*, Book III, Ch. 3). But the orcs' drink warmed the body and coarsened the tongue, where *miruvor* recalled the feasts of the gods — the same power, in the legendarium's steady arithmetic, seen from opposite ends. The *orc-draught* was a \"burning, fiery liquor that drove them beyond exhaustion\"; *miruvor* was a \"sip\" that \"warmed and steadied\" without madness. The difference is the maker's intent: one binds the will to the Shadow, the other recalls the light of Valinor.

**Etymology** — Valarin *mirubhōze* (\"honey-wine\") → Quenya *miruvórë* (with the characteristic Valarin *-ōze* becoming Quenya *-órë*, an abstract noun suffix) → Sindarin *miruvor* (loss of final *-ë*, *ó* → *o*). The Elves' false guess \"precious juice\" reflects a folk-etymology from *mir-* \"jewel, precious\" (as in *mírë*, *Míriel*) + *uvor-* (unanalysed). The root *MIR-* in the *Etymologies* (*The Lost Road*) gives Quenya *mírë* \"jewel\" and *miruvórë* as a separate derivative; Tolkien's later note (*Parma Eldalamberon* XVII) explicitly separates them: *miruvórë* is from Valarin, not from the Elvish root for \"jewel\".

**Related to lembas** — *Miruvor* and *lembas* are the two great Elvish provisions: the one solid, the one liquid; both made from the gifts of Yavanna (corn for *lembas*, honey-flowers for *miruvor*); both carried the memory of Valinor into exile; both sustained the Fellowship when mortal food failed. Galadriel's phial held the light of Eärendil's star; Elrond's flask held the taste of the Valar's mead. Together they are the Exiles' answer to the Shadow: not weapons, but reminders of what they fight for.

**Sources**: *The Fellowship of the Ring* (\"The Ring Goes South\", \"Farewell to Lórien\"); *The Two Towers* (\"The Uruk-hai\" — orc-draught); *The Silmarillion* (*Ainulindalë*, *Valaquenta* — festivals of the Valar); *Unfinished Tales* (\"The Hunt for the Ring\" — Dúnedain cordials); *The War of the Jewels* (*Quendi and Eldar*, Appendix D — Valarin *mirubhōze*); *Parma Eldalamberon* XVII (*Etymologies*, root MIR).`,
      "Sindarin",
      "l"],


    // ── Batch 38 (this sweep): dictionary book-attribution corrections verified against corpus ──
    // Gift of Men: phrase appears ONLY in LotR (Athrabeth, Return of King appendices); 0× in Silmarillion — tag s,l → l
    ["Gift of Men",
      `Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew. What the Eldar call the gift, the lore of Gondor also calls the **Doom of Men** (*The Return of the King*, Appendix A: 'they must remain mortal, since the Valar were not permitted to take from them the Gift of Men (or the Doom of Men, as it was afterwards called)') — and both words are true at once, for it is a doom in the old sense, a settled fate, and a gift in the plain sense, a thing given in love. It is the theological spine of the whole legendarium: the difference between Elves and Men is not ears or stature but mortality, and every great tale of Men — Húrin, Túrin, Númenor, Aragorn — turns on how a mortal bears an ending.

**The three strange gifts** — In the *Ainulindalë*, Ilúvatar showed the Ainur the Vision of his Children, 'the Elves and Men, the Firstborn and the Followers'. In *Of the Beginning of Days* he set out each kindred's road: to the Quendi 'the greater bliss in this world', but to Men 'strange gifts'. Three are named. First, *a short span*: 'It is one with this gift of freedom that the Children of Men dwell only a short space in the world alive, and are not bound to it, and depart soon whither the Elves know not.' Second, *restlessness*: their hearts seek beyond the world and find no rest therein — the ache that makes Men builders, seekers, wanderers and worshippers, and the same ache Sauron later taught the Númenóreans to call a wrong. Third, *freedom*: a virtue to shape their own lives amid the powers and chances of the world, *beyond* the Music of the Ainur, which is as fate to all things else — so that Men alone can act outside the appointed theme, and so also can stray. Freedom, in Tolkien, is never mentioned without that shadow.

**What the Valar taught** — 'Death is their fate, the gift of Ilúvatar, which as Time wears even the Powers shall envy. But Melkor has cast his shadow upon it, and confounded it with darkness, and brought forth evil out of good, and fear out of hope.' So runs the teaching in *Of the Beginning of Days* — with the fear of death named as the first and oldest of Melkor's lies against Eru's design. The Eldar therefore call Men the Followers (Hildor), the After-born, the Strangers, the Guests: they tarry a little while and then leave the world, whereas the Elves remain bound within its circles until its end, memory and grief and all. Neither kindred knows the other's fate as its own. Whither Men go after death the Elves do not know — that is Eru's alone — but the Elves believe that Men shall have a part in the Second Music of the Ainur after the end of Arda, whereas Ilúvatar has not revealed what he purposes for the Elves when the world is done. The 'immortality' of the Elves, the books are careful to say, is no gift to envy: it is endless *duration inside* the world, watching all they love wear away.

**Elvish pity and the Athrabeth** — The Athrabeth Finrod ah Andreth (*Morgoth's Ring*) is the one sustained debate on the gift: the Elf-lord Finrod and the wise-woman Andreth of the House of Bëor argue through a winter's night, she holding that death as Men know it is a marring — severance, not release — and he that the Eldar's own tradition calls it Ilúvatar's gift, to be envied. Andreth's counter is the deepest mortal theology in the books: that Men were not made for death, but fell from an first fellowship with Eru and shrank, and that what they receive at the end is not their right but the healing of a wrong. Tolkien left the question standing: the Elf pities, the Mortal hopes, and neither sees the whole.

**The refusals** — Three great refusals of the gift shape the ages. *Ar-Pharazôn's*: in the Akallabêth Sauron whispered that death was not a gift but a chain the Valar had laid on Men, and that unending life could be seized by force — so the Great Armament sailed against Aman, Númenor was drowned and the world bent, the one deliberate attempt to steal mortality back. *The Nazgûl's*: nine mortal Men to whom Sauron gave rings — whose desire for power and unending life was easiest to ensnare — until they faded into nothing but the will that owned them. *Gollum's*, in its small way, is the same sin: five hundred years of stretched life in the dark, purchased by murder and ruled by a Ring. The pattern is one: whoever seizes at deathlessness receives not more life but less self.

**The last acceptance** — The Tale of Aragorn and Arwen closes the theme. To Aragorn, last of the Númenóreans, was given a span thrice that of lesser Men 'but also the grace to go at my will, and give back the gift' — and he would not cling to it: 'I will sleep.' Arwen, who had made the Choice of Lúthien and become mortal for his sake, met her own gift at last and found it bitter: 'if this is indeed, as the Eldar say, the gift of the One to Men, it is bitter to receive' — and Aragorn answered, 'Let us not be overthrown at the final test… In sorrow we must go, but not in despair.' When he had died she departed Minas Tirith and came at last to a Lórien now fading, and 'there at last when the mallorn-leaves were falling, but spring had not yet come, she laid herself to rest upon Cerin Amroth' — the Elf who chose the Doom of Men, buried under the hill where they were betrothed. The gift, at the end of the Third Age, is what it was at the beginning: the freedom to let go.

**What the books do not say** — Where Men go after death, and what the Second Music will be; whether the Gift was from the beginning or came in with the marring (Andreth says death is not as it was meant to be, Finrod that it is the Gift, and the books never settle which of them is right); what Aragorn understood of his own grace to die. Tolkien's letters (156 and 212) and the *Myths Transformed* essays argue that death was always natural to Men and only *seemed* severing because of Melkor's shadow — but the tales themselves keep the silence.

**Sources** — The Silmarillion (*Ainulindalë*, *Of the Beginning of Days*, *Akallabêth*, *Of the Rings of Power*); Morgoth's Ring (*Athrabeth Finrod ah Andreth*, *Myths Transformed*); The Return of the King (Appendix A, 'The Tale of Aragorn and Arwen'); Letters 156 and 212.`,
      "Westron",
      "l"],

    // Arda: appears in Silmarillion (Ainulindalë, etc.) AND LotR appendices (Quenya vocabulary) — tag s → l,s
    ["Arda",
      `The whole created world — the Earth and everything within it, given into the keeping of the Valar. In Quenya *Arda* means 'the Realm', the world with its atmosphere and its stars, as distinct from *Eä* ('Let these things Be!'), the universe entire. The Ainulindalë tells how the Music of the Ainur was given a Vision by Eru Ilúvatar, and those who desired it entered into it at the beginning of Time: thus Arda was made, and its history was already woven in the Music.

**Etymology and scope** — *Arda* (Quenya, from the root *gar-* 'to hold, possess, dwell') = 'the Realm', 'the Kingdom', 'the habitation'. It denotes the Earth (Ambar) with its airs, waters, and the stars set in the firmament, but *not* the outer Void (Kúma) nor the Timeless Halls of Ilúvatar. *Eä* is the universe entire — all that is, including the Void and the Flame Imperishable; Arda is the Kingdom of Earth within Eä. The distinction is made explicit in the Ainulindalë: 'And they knew that this was no vision only, but that Ilúvatar had made a new thing: Eä, the World that Is... until in the time appointed was made Arda, the Kingdom of Earth.'

**The Making of Arda: the Ainulindalë** — The Music of the Ainur (the *Ainulindalë*) was the blueprint. Ilúvatar proposed themes; the Ainur sang. Melkor introduced discord, seeking to increase his own part. Ilúvatar responded with a second theme, then a third (the Children of Ilúvatar). At the end Ilúvatar said: 'Eä! Let these things Be!' and sent the Flame Imperishable into the Void. The Vision became Being. Those Ainur who wished descended into Eä at the beginning of Time — these are the Valar and Maiar. Their task: to achieve the Vision, to fulfil the Music in matter and time. 'So began their great labours in wastes unmeasured and unexplored, and in ages uncounted and forgotten, until in the Deeps of Time and in the midst of the vast halls of Eä there came to be that hour and that place where was made the habitation of the Children of Ilúvatar' (Ainulindalë).

**Arda Unmarred and Arda Marred** — Before Melkor's discord fully entered the world, the Vision showed a world fair and whole: the Years of the Lamps, the Two Trees of Valinor, the Firstborn waking under starlight. But Melkor's rebellion marred the Music, and Arda became *Arda Marred* — a world where evil is not an external invader but a discord within the single design. As Morgoth's Ring explains: 'Morgoth's power was disseminated into the very matter of Arda... the gold is gold, but the gold is poisoned.' The Valar laboured to heal it: they raised the Lamps, then the Trees, then the Sun and Moon; they fought the Battle of the Powers and the War of Wrath; yet every victory was provisional, for Morgoth's evil had passed into the very substance of Arda.

**The First Age of Arda: the Years of the Lamps and the Trees** — After the Valar entered Arda, they built the first dwelling: Almaren, an isle in a great lake. They set two great lamps upon pillars: Illuin in the north, Ormal in the south. This was the Spring of Arda: growth was unchecked, light was even. Melkor returned in secret, built Utumno in the north, and overthrew the Lamps. Their fall broke the symmetry of the world, forming the inland seas of Helcar (north, where Illuin fell) and Ringil (south, where Ormal fell). The Valar withdrew to Aman in the far west, raised the Pelóri mountains, and Yavanna sang into being the Two Trees of Valinor: Telperion (silver light) and Laurelin (golden light). Thus began the Years of the Trees, counted in Valinor, while Middle-earth lay in starlight and the sleep of Yavanna.

**The Three Great Changes of Arda's Shape** —

1. **The Fall of the Lamps (Y.T. ~1100)** — Melkor overthrew Illuin and Ormal. The world's symmetry was broken; the inland seas of Helcar and Ringil were formed. The Valar abandoned Almaren, withdrew to Aman, raised the Pelóri, and Yavanna made the Two Trees. Middle-earth was left in darkness save for stars.

2. **The Downfall of Númenor (S.A. 3319)** — When Ar-Pharazôn's armada broke the Ban of the Valar and set foot on Aman, the Valar laid down their guardianship and called upon Eru. Ilúvatar 'opened a great chasm in the sea' and 'the world was changed' (Akallabêth). The flat earth was bent into a round world; Aman and Eressëa were removed from the circles of the world; Númenor was drowned. The Straight Road alone now leads to the Undying Lands, for Elven-ships that sail it find the ancient way, while mortal ships find only the curved sea.

3. **The Unmaking of the Ring (T.A. 3019)** — At the end of the Third Age, the destruction of the One Ring unmade the power that had held the Shadow's dominion over Middle-earth. The Three Rings lost their power, the Elves' preservation of Lothlórien and Rivendell failed, and the Dominion of Men began — the Fourth Age, in which the Elves faded and departed, and Arda was remade for its new keepers.

**The Continents and Seas of Arda** — In the First Age (per the *Ambarkanta* maps in *The Shape of Middle-earth*): Aman (the Undying Lands) in the far west; Middle-earth (Endor) east of the Great Sea (Belegaer); the Hither Lands (later the Dark Lands) far south; the East (Rhûn and beyond) vast and unmapped; the Encircling Sea (Ekkaia) surrounding all. After the Downfall of Númenor, Aman was removed, the world was made round, and new lands rose in the west (the Americas, in later legendarium cosmology). The lands of the West (Beleriand) were drowned in the War of Wrath; only Lindon remained.

**Arda and the Flame Imperishable** — The Secret Fire (the Flame Imperishable) was sent by Ilúvatar to burn at the heart of the World. It is the principle of Being, the 'secret fire' that gives reality to the Vision. Only Ilúvatar possesses it; Melkor sought it in the Void but found it not. In *Morgoth's Ring*, Tolkien writes that the Flame Imperishable is 'with Ilúvatar' and that the Valar's power is 'contained and bounded in the World, to be within it for ever, until it is complete.'

**The End and the Second Music** — The Silmarillion ends with the prophecy of Mandos (the *Mandos Prophecy*, cited in *The Lost Road* and *Morgoth's Ring*): Morgoth will return at the Last Battle (the Dagor Dagorath), the Door of Night will be broken, and Fëanor will break the Silmarils. Yavanna will rekindle the Two Trees with their light, the dead will rise, and Arda will be remade — *Arda Healed*. Then the Second Music of the Ainur will be sung, greater than the first, and the Children of Ilúvatar (Elves and Men) will take part in it. The theology is precise: Arda Marred is still Arda; the discord serves the design; eucatastrophe is built into the Music.

**What the books do not say** — The exact geographic extent of Arda in the First Age (the *Ambarkanta* maps are schematic); whether the Hither Lands and the Dark Lands were originally one continent; the nature of the 'new lands' that arose after the Downfall (Tolkien's later notes in *Morgoth's Ring* suggest they were the lands of Men's future dominion, but he never named them); the precise mechanics of the Straight Road (whether it is a physical curve in space or a spiritual path); whether Arda Healed will be a restoration of Arda Unmarred or a new creation incorporating the history of the Marred world; the fate of the Dwarves and Ents in the Second Music; whether the Second Music replaces the First or fulfills it.

**Verified against**: *The Silmarillion* (Ainulindalë, Valaquenta, Quenta Silmarillion, Akallabêth); *The Lord of the Rings* (Appendix A, 'The Tale of Aragorn and Arwen'; Appendix F, 'On Translation'); *The Book of Lost Tales I & II* (The Music of the Ainur, The Coming of the Valar, The Chaining of Melko); *The Shaping of Middle-earth* (Ambarkanta, The Shape of Middle-earth); *Morgoth's Ring* (Myths Transformed, The Annals of Aman, Notes on the Flame Imperishable); *The War of the Jewels* (The Later Quenta Silmarillion, The Grey Annals); *Letters* (131, 154, 181, 211, 325).`,
      "Quenya",
      "l,s"],

    // Eä: appears in Silmarillion (Ainulindalë) AND LotR appendices (Quenya vocabulary) — tag s → l,s
    ["Eä",
      `“Let these things Be!” — the word by which the World that Is was spoken into existence, and the name the Elves gave to the whole of created being. In Quenya *ea* is the verb “to be, to exist”; spoken by Eru Ilúvatar as an imperative it means “let it be”, and the name of the universe, *Eä*, is that word made noun. The index to The Silmarillion glosses it in a single line: “The World, the material Universe; *Ea*, meaning in Elvish ‘It Is’ or ‘Let it be’, was the word of Ilúvatar when the World began its existence.”

**The making** — In the *Ainulindalë* the Ainur sing the Music of the Ainur, and Ilúvatar shows them a Vision of what they have made: a world seen “globed amid the Void”, sustained in it but not of it, unfolding its history before them like a tale. When the Vision is taken away they find themselves in a darkness they had never known, and they grieve for what they saw, until Ilúvatar speaks the word that turns the seeing into the being: “I know the desire of your minds that what ye have seen should verily be, not only in your thought, but even as ye yourselves are, and yet other. Therefore I say: *Ea!* Let these things Be! And I will send forth into the Void the Flame Imperishable, and it shall be at the heart of the World, and the World shall Be; and those of you that will may go down into it.” Then, “suddenly the Ainur saw afar off a light, as it were a cloud with a living heart of flame; and they knew that this was no vision only, but that Ilúvatar had made a new thing: *Ea*, the World that Is.” So the first and last word of the making is a single syllable of permission: the universe does not begin by being fought for or found, but by being spoken into the right to exist.

**Eä and Arda** — The two names are not rivals, and Tolkien was careful to keep them apart. *Arda* is “the Realm” — the world of land and sea and sky that the Children of Ilúvatar were to inhabit — and it sits inside the far larger *Eä*. The difference is stated plainly in *The Darkening of Valinor*: the Valar “dwelt then in the Kingdom of Arda, and that was but a small realm in the halls of *Ea*, whose life is Time, which flows ever from the first note to the last chord of Eru.” And in *Of the Beginning of Days*: “in the Deeps of Time and in the midst of the vast halls of *Ea* there came to be that hour and that place where was made the habitation of the Children of Ilúvatar.” Middle-earth, with its wars and its maps, is a neighbourhood inside a vaster hall; and the phrase “the halls of *Ea*” recurs as the measuring phrase of the whole mythology, since it is the only place where the Valar can be fought in. Eönwë tells Fëanor at the gates of Mandos: “none of the Valar canst thou overcome now or ever within the halls of *Ea*, not though Eru whom thou namest had made thee thrice greater than thou art.”

**The price of being real** — What is spoken into existence must be sustained, and the cost falls on those who enter. Ilúvatar makes a condition of it: “this condition Ilúvatar made, or it is the necessity of their love, that their power should thenceforward be contained and bounded in the World, to be within it for ever, until it is complete, so that they are its life and it is theirs.” The Valar and Maiar who descend become the animating spirit of the world they have entered — its life, as the text puts it, and never its masters; the alternative was to remain beyond its confines, safe and unspent. Even rebellion is a business done inside those halls: Melkor, having perverted spirits to his service, “gathered to himself spirits out of the halls of *Ea* that he had perverted to his service, and he deemed himself strong.” The great antagonist of the legendarium is a denizen of creation, not a being outside it — which is why he can never be simply dismissed.

**The end of Eä** — The books are careful that the end of the world is not the end of everything. In his notes on the *Athrabeth Finrod ah Andreth* Tolkien wrote that “the End of Arda is not, of course, the same thing as the end of *Eä*”; the Elves held that of this “nothing could be known, except that *Eä* was ultimately finite.” The distinction is the difference between a house being wrecked and the world of houses coming to an end. The shape of that ending is only ever sketched: the Last Battle, the breaking of Arda and its remaking, the Sun and Moon passing, the Silmarils recovered and the Two Trees rekindled, and after it the Second Music, in which, as is told, Eru unites the Ainur and the Secondborn in a music greater than the one of creation. The *Eä* that was made by one word is answered, in the end, by a Music — which is the same kind of thing said a second time and better.

**The word's kin** — *Ea* is a plain verb with plain relatives. The imperative is *ea*, “let it be”; the future *euva*, “will be”; the past *enge*, “existed”; the perfect *éye* or *engie*, “had been”; and the present participle *eala*, “being” — the same root that names the wholly-being, the *ëalar*, in Tolkien’s later philosophical vocabulary. In his own Quenya translation of the Lord's Prayer, the *Átaremma*, the petition “in Heaven” becomes the circumlocution *i ëa han Eä*, “who is beyond Creation [the Material Universe]”: heaven is named as what lies outside the created order rather than as a place within it. Tolkien’s own philological record shows the word arriving late and growing: in the *Ambarkanta* the universe was still *Ilu*, from the root *ILU*, “all, the whole”, globed in the Void behind the *Ilurambar*, the Walls of the World, later renamed *Eärambar*; only in the last version of the *Ainulindalë*, and in the list of names he revised in 1951, does the word settle as *Ëa* — glossed there as “Universe of that which Is” — with *Arda* reduced to a small realm inside it. In the discarded Round World version of the Silmarillion, *Eä* is vast beyond measure, with other and remoter worlds and their shaping Ainur, of which only Arda is known to us.

**Why it matters** — *Eä* is the shortest word in Tolkien's whole invented cosmos and it holds the theology of the legendarium: existence is granted, not won. Melkor's rebellion is not a rival creation but a discord inside a single Music; the world is not the battlefield of two makers but the utterance of one, and it is marred, not made, by what is done within it. And because the word that names the universe is a verb, the universe is not a noun that sits there finished: it is something that is *being*, and keeps being, and will be sounded again.`,
      "Quenya",
      "l,s"],

    // Rohirrim: appears in Silmarillion (Of the Rings of Power) AND LotR (Fellowship, Two Towers, Return, Appendices) — tag l → l,s
    ["Rohirrim",
      `The Rohirrim, the Horsemen of the North, are the horse-lords of the Mark — the realm of Rohan granted to their ancestors, the Éothéod, by Cirion Steward of Gondor in T.A. 2510 in return for their aid at the Field of Celebrant. They call themselves the *Eorlingas*, the people of Eorl the Young, first King of the Mark. Their tongue is Rohirric, an ancient dialect of the Northmen's speech, and they name their land *Rohan* — the Sindarin for 'horse-country'.

**Origins and the Gift of Cirion** — The Éothéod were a remnant of the Northmen who dwelt in the Vales of Anduin between the Carrock and the Gladden Fields. In T.A. 2509 Cirion sent riders north begging aid; the Éothéod answered, and Eorl rode with a great host to the Field of Celebrant, where he turned the tide against the Balchoth and Orcs of the Misty Mountains. As reward Cirion gave them Calenardhon, the wide green land north of the White Mountains and the River Isen, which became Rohan. Eorl swore the Oath of Eorl: perpetual friendship between the Mark and Gondor, and the Rohirrim kept it faithfully through the Third Age.

**Culture and the Horse** — The Rohirrim are horsemen to the bone. Their horses, the *Mearas*, are the finest in Middle-earth — tall, intelligent, long-lived, and the greatest of them, Shadowfax, could outrun the wind. Every Rohirric man is a rider; their armies are wholly mounted, and their tactics are built on speed, shock, and the terror of a charging wall of horse and spear. They live in scattered steadings across the plains, with Edoras as their only city, Meduseld the Golden Hall as the King's seat, and the Snowbourn and Entwash as their great rivers. Their dead are laid in the mounds of the Kings on the hill before Meduseld, or in the barrows of the old lines.

**The War of the Ring** — The Rohirrim were the decisive force at the Battle of the Pelennor Fields. Théoden King led the Muster of Rohan — six thousand spears — from Harrowdale to Minas Tirith through the Stonewain Valley and the Drúadan Forest, arriving at dawn on 15 March 3019. Their charge broke the siege, and though Théoden fell, Éomer and the knights of the Swan-knights pressed the advantage. Three days later, at the Black Gate, the Rohirrim held the right flank of the Host of the West, and their steadfastness bought the time Frodo needed.

**The Oath of Eorl and its keeping** — The Rohirrim's fidelity to Gondor is the most sustained alliance in the Third Age. From the Field of Celebrant to the Battle of the Pelennor, five hundred years and five Kings, the Mark answered every summons. Even when Saruman's treachery trapped Théoden in decline, the Oath endured; and when Théoden was healed by Gandalf, the first words he spoke were of riding to Gondor's aid.

**Language and names** — Rohirric preserves forms lost in Westron: *Éored* (a troop of riders, 120 strong), *Éoherë* (the full Muster), *Eorl* (king, from Old English *eorl*), *Théoden* (king, from OE *þēoden*), *Éomer* (famous horse), *Éowyn* (horse-joy), *Háma* (homely), *Gríma* (mask, visage). The names of their kings follow the pattern of the House of Eorl: Eorl, Brego, Aldor, Fréa, Fréawine, Goldwine, Déor, Gram, Helm, Fréaláf, Brytta, Walda, Folca, Folcwine, Fengel, Thengel, Théoden, Éomer.

**Sources** — *The Lord of the Rings*: *The Two Towers* (Rohan, Helm's Deep, Isengard), *The Return of the King* (Pelennor Fields, Black Gate), Appendix A (House of Eorl, Tale of Years), Appendix F (On Translation — Rohirric). *The Silmarillion*: *Of the Rings of Power and the Third Age* (the coming of the Rohirrim, their oath to Cirion).`,
      "Rohirric",
      "l,s"]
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