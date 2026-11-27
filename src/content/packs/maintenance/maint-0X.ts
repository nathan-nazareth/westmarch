// Maintenance pack: book-attribution corrections (batches 19-32)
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

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 19-26",
  scope: "Fix book tags for 6 places and 6 characters (batch 19) verified against corpus. Batch 19: places lothlorien, minas-tirith, black-gate, harad (add s); rhun, forodwaith (remove s). Characters: ungoliant-hungry, ungoliant-unlight, ancagalon (add l); gwaihir, landroval (remove s); bolg (add l). Character guide improvements: saeros (fix Morwen→Túrin), huan (tighten 'very good dog'), brandir (add heir of Haleth). Batch 20: place book tags re-checked — caradhras, dimrill-dale l,s → l; annuminas, cardolan, fornost, rhudaur s → s,l; belfalas, pelargir l → l,s; eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien, ered-gorgoroth s → s,l; iron-hills, mount-gundabad h,s → h,l. Batch 21: character book-attribution corrections — elwing, finrod-felagund s → s,l. Batch 22: character book-attribution corrections — orome, varda, thingol, idril s → l,s. Batch 23: character book-attribution corrections — morwen l,s → s (Morwen Eledhwen vs Lossarnach confusion), tar-miriel s,l → s (Akallabêth only). Also fixed spoiler-gating: moved morwen and tar-miriel fates from guide_desc to guide_deep. Batch 24: character book-attribution & guide improvements — aredhel (tighten DESC, tag s confirmed), beleg (tag l,s → s, add Cúthalion/march-warden), celebrimbor (add Lord of Eregion/Doors of Durin, Three forged alone). Batch 25: place book-attribution corrections — ered-lithui, lithlad, nurn, udun l,s → l; dorwinion s,l → h; harondor, near-harad, rhun-sea s,l → l. Dictionary: Red Book of Westmarch h,l,s → h,l; warg h,l,s → h,l. Character correction: tar-miriel s → s,l (she IS in LotR appendices). Batch 26: character corrections — gwaihir, landroval l,s → l (Silmarillion does not name them). Batch 27: character corrections — mablung-of-ithilien, durins-bane, mouth-of-sauron l,s → l (Silmarillion does not name them). Every row copied in full from the pack that owns it; only the books tag and guide text changed.",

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
    // nulukkizdin: Silmarillion names Nulukkizdîn — tag h,l → h,l,s
    ["nulukkizdin", "Nulukkizdîn (Belegost)", "city", "h,l,s",
      "The great halls of Belegost in the eastern side of Ered Luin — the northern of the two cities the Naugrim delved, north of the great height of Mount Dolmed. The Dwarvish name the books keep for them is Nulukkizdîn, for 'before the proud ones came from over the Sea, Dwarves delved the halls of Nulukkizdîn,' said Mîm, the last of his people. Its smiths were the first to make the mail of linked rings, and their work had no rival; with Nogrod they wrought the Nauglamír, the Necklace of the Dwarves, for Finrod Felagund, and the chieftain of Belegost prized the pearl Nimphelos above a mountain of wealth. Thingol sought their counsel and their labour when he raised Menegroth, and paid them with fair pearls from the shallow waters about the Isle of Balar. Few of the Eldar ever went thither, save Eöl of Nan Elmoth and Maeglin his son; the rest of their traffic ran down a great road beneath the shoulders of Mount Dolmed, crossing Gelion at the Ford of Stones."],

    // grey-mountains: Silmarillion does NOT name Grey Mountains (Ered Mithrin); LotR appendices name it — tag s,l → l
    ["grey-mountains", "The Grey Mountains", "mountains", "l",
      "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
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
  },

  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {
    // ── Batch 32 (this sweep): canon duel source corrections verified against corpus ──
    // durins-bane|durin-the-deathless: Durin's Bane is a LotR name; the note is from LotR appendices — src s → l
    "durins-bane|durin-the-deathless": {
      "note": "A Balrog of Morgoth flew from Thangorodrim and lay hidden at the foundations of Moria since the Host of the West came; Durin the Deathless was sl� by it, and the year after Náin I, his son. The Balrog of Moria — Durin's Bane — is the one the chronicle calls Durin's Bane.",
      "src": "l",
      "chronicle": "durins-bane"
    },
    // durins-bane|gothmog: Durin's Bane is a LotR name; Gothmog is Silmarillion — the pairing note is from LotR — src s → l
    "durins-bane|gothmog": {
      "note": "Gothmog was the Lord of Balrogs, high-captain of Angband; Durin's Bane was one of the Balrogs that served under him. The chronicle scores Gothmog the stronger.",
      "src": "l",
      "chronicle": "gothmog"
    },
  },
  loreChecks: [],
};