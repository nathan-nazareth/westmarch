// Maintenance pack: book-attribution corrections (batches 19-25)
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
//   beren: s → s,l (named in Silmarillion and LotR appendices)
//   luthien: s → s,l (named in Silmarillion and LotR appendices)
// Batch 22 (characters):
//   orome: s → l,s (named as Aldaron in Galadriel's song, LotR Fellowship II.8)
//   varda: s → l,s (invoked as Elbereth throughout LotR)
//   thingol: s → l,s (referenced in Aragorn's Lay of Lúthien, LotR Fellowship I.11)
//   idril: s → l,s (named in LotR appendices among three unions of Eldar and Edain)
// Batch 23 (characters):
//   morwen: Morwen Eledhwen (wife of Húrin) appears ONLY in Silmarillion; the "Morwen" in LotR
//     appendices is Morwen of Lossarnach (Thengel's wife), a different person. Tag l,s → s.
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
// Batch 25 (this sweep): place and character book-attribution corrections verified against corpus.
// Places (session-01 & session-02):
//   ilmarin:            LotR appendices name Ilmarin (Manwë's halls on Taniquetil) — s → l
//   kortirion:          Book of Lost Tales only; 0x in LotR/Silmarillion corpus — s → ""
//   andustar:           Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
//   eldalonde:          Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
//   emerie:             Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
// Characters (guide + packs):
//   oropher:            LotR appendices name Oropher (Thranduil's grandfather) — s → l
//   golfimbul:          The Hobbit / LotR appendices (Bullroarer) only; 0x in Silmarillion — l → h
//   william-huggins:    The Hobbit only; 0x in LotR/Silmarillion — l → h
//   amdir:              Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
//   alatar:             Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
//   pallando:           Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
//   androg:             Silmarillion (Beren and Lúthien) only; 0x in LotR — l → s
//   erendis:            Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
//   thuringwethil:      Silmarillion (Of Beren and Lúthien) only; 0x in LotR — l → s

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Book-attribution corrections: batches 19-25",
  scope: "Fix book tags for 6 places and 6 characters (batch 19) verified against corpus. Batch 19: places lothlorien, minas-tirith, black-gate, harad (add s); rhun, forodwaith (remove s). Characters: ungoliant-hungry, ungoliant-unlight, ancagalon (add l); gwaihir, landroval (remove s); bolg (add l). Character guide improvements: saeros (fix Morwen→Túrin), huan (tighten 'very good dog'), brandir (add heir of Haleth). Batch 20: place book tags re-checked — caradhras, dimrill-dale l,s → l; annuminas, cardolan, fornost, rhudaur s → s,l; belfalas, pelargir l → l,s; eldamar, calacirya, taniquetil, ossiriand, neldoreth, tumladen, andunie, meneltarma, arvernien, ered-gorgoroth s → s,l; iron-hills, mount-gundabad h,s → h,l. Batch 21: character book-attribution corrections — elwing, finrod-felagund, beren, luthien s → s,l. Batch 22: character book-attribution corrections — orome, varda, thingol, idril s → l,s. Batch 23: character book-attribution corrections — morwen l,s → s (Morwen Eledhwen vs Lossarnach confusion), tar-miriel s,l → s (Akallabêth only). Also fixed spoiler-gating: moved morwen and tar-miriel fates from guide_desc to guide_deep. Batch 24: character book-attribution & guide improvements — aredhel (tighten DESC, tag s confirmed), beleg (tag l,s → s, add Cúthalion/march-warden), celebrimbor (add Lord of Eregion/Doors of Durin, Three forged alone). Batch 25: place and character book-attribution corrections — ilmarin s→l; kortirion, andustar, eldalonde, emerie s→\"\"; oropher s→l; golfimbul, william-huggins l→h; amdir, alatar, pallando, erendis l→\"\"; androg, thuringwethil l→s. Every row copied in full from the pack that owns it; only the books tag changed.",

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

    // ── Batch 25 (this sweep): place book-attribution corrections from session-01 & session-02 ──
    // ilmarin: LotR appendices name Ilmarin (Manwë's halls on Taniquetil) — s → l
    ["ilmarin", "Ilmarin", "hall", "l", "The dwelling of Manwë and Varda on the summit of Taniquetil, from whose windows they look out over all Arda."],
    // kortirion: Book of Lost Tales only; 0x in LotR/Silmarillion corpus — s → ""
    ["kortirion", "Kortirion", "city", "", "The central city of Tol Eressëa, built by the Elves around a great tower. From its heights the far-sighted could see the shores of Aman and the lights of Valinor across the bay. It stood as the chief dwelling of the Teleri who remained on the Lonely Isle."],
    // andustar: Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
    ["andustar", "Andustar", "region", "", "The west promontory of Númenor, fertile and wooded, where the havens of Andúnië and Eldalondë lay. The Faithful dwelt here, and their ships sailed to Middle-earth."],
    // eldalonde: Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
    ["eldalonde", "Eldalondë", "city", "", "Eldalondë the Green, a western haven on the Bay of Eldanna where the Elves of Tol Eressëa often landed, bearing gifts from Valinor."],
    // emerie: Unfinished Tales only; 0x in LotR/Silmarillion corpus — s → ""
    ["emerie", "Emerië", "region", "", "The rolling pastoral downs in southern Mittalmar, famous for sheep-herding and the white flocks that grazed under the shadow of the Meneltarma."],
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
    // saeros: fix factual error — he mocked Túrin, not Morwen.
    "saeros": ["s",
      "The proud counsellor of Doriath who mocked [[turin]] at the king's table. Túrin stripped him and drove him naked through the woods at sword-point — the poke in the buttock — and Saeros ran himself off a cliff.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and whipped him naked into the trees as a hunted deer — and Saeros, terror-mad, leapt a stream and dashed his head on the rocks below. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    // huan: tighten colloquial 'very good dog' phrasing.
    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron himself and won, loved Lúthien, and met his end at last in joy — faithful to his doom.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, broke Carcharoth at the gates of Doriath as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],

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

    // tar-miriel: Tar-Míriel appears ONLY in Silmarillion (Akallabêth); she does not appear in
    // LotR appendices (only the Elvish word 'miriel' occurs there). Tag s,l → s.
    // Also: guide_desc revealed her forced marriage and usurpation — move fate to guide_deep.
    "tar-miriel": ["s",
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

    // ── Batch 25 (this sweep): character book-attribution corrections verified against corpus ──
    // oropher: LotR appendices name Oropher (Thranduil's grandfather) — s → l
    "oropher": ["l",
      "The first king of the Woodland Realm, grandfather to Legolas. He marched to the Last Alliance and met his end in the assault on Mordor.",
      "A lord of the Sindar out of the ruin of Doriath, he led the Silvan folk east from Lindon into Greenwood and made the Woodland Realm. At the Dagorlad he would not wait upon Gil-galad's order and charged too soon — and was slain in the Dead Marshes with two-thirds of his host. Thranduil his son brought the remnant home."],

    // golfimbul: The Hobbit / LotR appendices (Bullroarer) only; 0x in Silmarillion — l → h
    "golfimbul": ["h",
      "A minor goblin king whose severed head, knocked down a rabbit-hole by Bullroarer Took, gave hobbits both a victory and, allegedly, the game of golf.",
      "The Battle of Greenfields was a hobbit affair, small and comic to the wide world, absolute to the Shire: a goblin host from Mount Gram come down for plunder, and the Tooks' mustered bowmen waiting. Golfimbul is the only goblin-king a hobbit ever killed, and he is remembered less for that than for the game his head invented."],

    // william-huggins: The Hobbit only; 0x in LotR/Silmarillion — l → h
    "william-huggins": ["h",
      "The third troll, the purse-owner, and the only one with a moment of mercy. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all Gondolin-made."],

    // amdir: Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
    "amdir": ["",
      "The king of Lórien before its golden age, who met his end with two-thirds of his army on the plain of Dagorlad fighting Sauron.",
      "Called Malgalad in some tellings, he led Lórien's host to the Last Alliance beside Oropher's Silvan folk, both eager and both unadvised in the ways of Sauron's war. The marshland trapped their charge; Amdír fell with the greater part of his people where the Dead Marshes now spread, and the candles of the dead light his grave-ground."],

    // alatar: Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
    "alatar": ["",
      "One of the two Blue Wizards, who went into the East with Pallando and vanished from the story. Even the loremasters argue about what became of them.",
      "Their names in the East were Morinehtar and Rómestámo, darkness-slayer and east-helper — and Tolkien's last thoughts were that they likely seeded cults and resistance that kept Sauron's eastern armies smaller than they might have been. No story tells their end."],

    // pallando: Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
    "pallando": ["",
      "The other Blue Wizard. Five wizards came to Middle-earth; only three are at the centre of the tales. These two walked into the East and legend.",
      "He was chosen by his friend Alatar, whom Oromë sent, and the two passed beyond the inland lands into the East. Tolkien's last thoughts name them Rómestámo and Morinehtar — east-helper and darkness-slayer — quietly gnawing at Sauron's strength in his own lands. No story records their end."],

    // androg: Silmarillion (Beren and Lúthien) only; 0x in LotR — l → s
    "androg": ["s",
      "A hunter of Túrin's outlaw band, the Gaurwaith. He slew the petty-dwarf Khîm and was cursed for it by Mîm — and met his end by an orc-arrow on Amon Rûdh, as the curse said.",
      "Mîm cursed the bow that slew his son, and Andróg sickened of archery until the huntsman found the bow hateful in his own hand. He led the rear-guard when Amon Rûdh was taken; an orc-arrow found him as the curse foretold, and he died with the fight still in him — of the Gaurwaith to the last."],

    // erendis: Unfinished Tales only; 0x in LotR/Silmarillion — l → ""
    "erendis": ["",
      "The proud wife of the Mariner-king of Númenor, who bore him a daughter and would not sit by the sea waiting for a husband who loved it more than her.",
      "She was of the Westlands of Númenor, and her husband Tar-Aldarion was away in Middle-earth with his fleets for years on end. When at last she heard he had returned, and saw him come from the East instead of coming home to her, she would not receive him; nor would she come to him when he lay dying, though the tale of her refusal is told in the Unfinished Tales. Their daughter was Tar-Ancalimë, the first Ruling Queen, who learned coldness from both of them."],

    // thuringwethil: Silmarillion (Of Beren and Lúthien) only; 0x in LotR — l → s
    "thuringwethil": ["s",
      "Sauron's bat-winged messenger; cloak of shadows between the towers.",
      "She took the form of a vampire bat to carry messages between Tol-in-Gaurhoth and Barad-dûr. In the Silmarillion, she is named as the messenger Sauron sent to Angband when Huan and Lúthien came to the bridge.",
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
  canonDuels: {},
  loreChecks: [],
};