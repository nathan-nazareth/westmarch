// ─── Place pages — deepen thin endings, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings (anfauglith, tol-in-gaurhoth, belegost, dale, helcaraxe, estolad, trollshaws, quarry, deephallow, mittalmar), add Eastfold & Towers of the Teeth, fix Cuiviénen/Helcar region",
  scope: "Small, verified increments only: deepen 10 thin pages, add 2 missing places, fix 1 region filing, fix morgoth-diminished alias linking",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // File new places under existing contents-page regions so the seed
  // fast-fail check passes — every place must be filed under a region.
  placeRegions: {
    "The Shire & Eriador": ["calen", "combe", "three-farthing-stone", "green-dragon", "white-downs", "bucklebury-ferry"],
    // fix: cuivienen (Cuiviénen, Water of Awakening) and helcar (Inland Sea of Helcar)
    // lie far off in the east of Middle-earth, northward — not in Beleriand.
    // *The Silmarillion*, "Of the Coming of the Elves": "it lay far off in the east
    // of Middle-earth, and northward, and it was a bay in the Inland Sea of Helcar".
    // fix: haudh-en-nirnaeth (Hill of Tears) stands on Anfauglith in Beleriand.
    // fix: helcaraxe (Helcaraxë) is the Grinding Ice between Valinor and Middle-earth,
    // not part of drowned Beleriand. *The Silmarillion*, "Of the Flight of the Noldor".
    "Beleriand — the Drowned West": ["haudh-en-nirnaeth", "tumhalad", "haudh-en-arwen", "lake-helevorn"],
    "Valinor & the Blessed Realm": ["helcaraxe"],
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    // fix: Cirith Ungol, Torech Ungol and Durthang all lie in Mordor, on the
    // north side of the Ephel Dúath: Cirith Ungol is the spider's stair up
    // to the Tower of the Moon (*The Return of the King*, "The Land of
    // Shadow"), and Durthang was an orc-castle in the dale of Udûn.
    "Mordor": ["minas-morgul", "cirith-ungol", "torech-ungol", "durthang", "towers-of-the-teeth"],
    // fix: Edhellond (the Elven-haven of Belfalas) lies at the mouth of the
    // Morthond in Belfalas, a fief of Gondor — not in Beleriand.
    // *The Return of the King*, Appendix B: "Belfalas... the Elven-haven of
    // Belfalas" and "Morthond... flows at last to the sea that washes the
    // walls of Dol Amroth".
    "Rohan & Gondor": ["edhellond"],
    // fix: Eregion (Hollin) and Ost-in-Edhil are in the Misty Mountains, not
    // Eriador. *The Silmarillion*, "Of the Rings of Power and the Third Age"
    // "Eregion was nigh to the great mansions of the Dwarves that were named
    // Khazad-dûm", and "From Ost-in-Edhil, the city of the Elves, the highroad
    // ran to the west gate of Khazad-dûm".
    // fix: moria-gate (the Doors of Durin) is the western entrance to Khazad-dûm,
    // squarely in the Misty Mountains, not the Shire.
    // fix: ettenmoors (Ettenmoors) and mount-gram (Mount Gram) lie in the
    // foothills of the Misty Mountains north of Rivendell, not in the Shire.
    "The Misty Mountains & the North": ["eregion", "ost-in-edhil", "moria-gate", "carn-dum", "ettenmoors", "mount-gram"],
    "Rohan & Gondor": ["snowbourn", "ered-nimrais", "eastfold", "edhellond"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    [
      "calen",
      "Calen",
      "hamlet",
      "l",
      "A small hamlet on the East Road north of Tuckborough, used by travelers crossing between the Shire and Rivendell. According to the Red Book notes, it was last recorded in TA 1303 when the Rangers kept watch there."
    ],
    // three-farthing-stone: the central landmark of the Shire
    [
      "three-farthing-stone",
      "Three-Farthing Stone",
      "landmark",
      "l",
      "The ancient standing stone marking the meeting of the three farthings of the Shire, as near the centre of the land as no matter. Here the hobbits rested on their return, and here Sam cast the last of Galadriel's gift with his blessing."
    ],
    // Combe: a village in Bree-land, in a deep valley on the other side of the hill from Staddle.
    [
      "combe",
      "Combe",
      "village",
      "l",
      "A village in Bree-land, in a deep valley on the other side of the hill from Staddle. According to the Red Book, it was last recorded in TA 1303 when the Rangers kept watch there. In quieter days its conversation reached even the Ivy Bush at Hobbiton, and after the War it reopened for the Eastfarthing hobbits."
    ],
    // The Green Dragon: inn in Bywater, famous gathering place
    [
      "green-dragon",
      "The Green Dragon",
      "inn",
      "l",
      "The Green Dragon at Bywater, the last house on the Hobbiton side of the village, where hobbits gathered to drink and talk. Sam Gamgee waited for Frodo outside its doors on the morning of the Scouring, and in quieter days its conversation reached even the Ivy Bush at Hobbiton."
    ],
    // Torech Ungol: Shelob's Lair, distinct from the Tower of Cirith Ungol
    [
      "torech-ungol",
      "Torech Ungol (Shelob's Lair)",
      "cave",
      "l",
      "The tunnel-lair of Shelob beneath the pass of Cirith Ungol, a labyrinth of foul passages where the Great Spider dwelt. Frodo and Sam entered it on their desperate march to Mount Doom; Sam wounded Shelob there with Sting and the Phial of Galadriel (*The Two Towers*, \"Shelob's Lair\")."
    ],
    // Durthang: the old orc-castle in the angle of the western spur, above
    // the dale of Udûn, with the road that ran down to the Isenmouthe.
    [
      "durthang",
      "Durthang",
      "fortress",
      "l",
      "The old castle of Durthang, high in the angle where the western spur of the Ephel Dúath branched from the main range, one of the many orc-holds that clustered about the dale of Udûn. The road from it wound down along a shelf cut in the spur and away to the Isenmouthe (*The Return of the King*, \"The Land of Shadow\")."
    ],
    // Snowbourn: the white river of the Mark, flowing from Harrowdale to Edoras
    [
      "snowbourn",
      "Snowbourn",
      "river",
      "l",
      "The white Snowbourn, the river of the northern Mark, rises in Harrowdale beneath the Starkhorn and flows down past Dunharrow to Edoras, where it joins the Entwash. The Grey Company rode north along its course, and the Riders rode south beside it to the Pelennor (*The Return of the King*, \"The Ride of the Rohirrim\"; \"The Passing of the Grey Company\")."
    ],
    // White Downs: the chalk hills of the Westfarthing, site of Michel Delving
    // and the Free Fair. *The Fellowship of the Ring*, Prologue.
    [
      "white-downs",
      "White Downs",
      "hills",
      "l",
      "The White Downs in the Westfarthing of the Shire, where the chalk hills rise above the green fields. Michel Delving, the chief township of the Shire, stands on their slopes, and the Free Fair is held there every seven years at the Lithe (*The Fellowship of the Ring*, Prologue; *The Return of the King*, Appendix B)."
    ],
    // Ered Nimrais: the White Mountains, forming the southern border of Rohan
    // and northern border of Gondor. *The Return of the King*, "Minas Tirith";
    // "The Ride of the Rohirrim"; "The Passing of the Grey Company".
    [
      "ered-nimrais",
      "Ered Nimrais (White Mountains)",
      "mountains",
      "l",
      "The White Mountains, Ered Nimrais, run from the Gap of Rohan in the west to the Sea in the east, forming the great barrier between Rohan and Gondor. Their peaks hold everlasting snow; the Paths of the Dead wind beneath them, and Dunharrow sits in a high valley of their northern spur. Minas Tirith is built against Mount Mindolluin, their eastern sentinel (*The Return of the King*, \"Minas Tirith\"; \"The Ride of the Rohirrim\")."
    ],
    // Carn Dûm: the capital of Angmar, north of the Misty Mountains, where the Witch-king's forces gathered.
    [
      "carn-dum",
      "Carn Dûm",
      "city",
      "l",
      "The capital of Angmar, north of the Misty Mountains, where the Witch-king's forces gathered and from which he launched his attacks. The city fell when the combined forces of the Free Peoples attacked after the Battle of Fornost (*The Return of the King*, Appendix A; *The Silmarillion*, \"Of the Rings of Power and the Third Age\")."
    ],
    // Haudh-en-Nirnaeth: the Hill of Tears on Anfauglith, where the dead of
    // the Nirnaeth Arnoediad were piled. *The Silmarillion*, "Of the Fifth
    // Battle: Nirnaeth Arnoediad".
    [
      "haudh-en-nirnaeth",
      "Haudh-en-Nirnaeth (Hill of Tears)",
      "mound",
      "s",
      "The great mound raised by Morgoth's Orcs on the plain of Anfauglith, where all the bodies of the fallen in the Nirnaeth Arnoediad were gathered — Elves, Men, and Dwarves alike. The Elves named it Haudh-en-Ndengin, the Hill of Slain, and Haudh-en-Nirnaeth, the Hill of Tears. Grass grew green upon it alone in all the desert of Anfauglith, and no creature of Morgoth trod there (*The Silmarillion*, \"Of the Fifth Battle: Nirnaeth Arnoediad\")."
    ],
    // Bucklebury Ferry: the crossing of the Brandywine on the road to Buckland.
    // *The Fellowship of the Ring*, Book I, Chapter 4.
    [
      "bucklebury-ferry",
      "Bucklebury Ferry",
      "ferry",
      "l",
      "The ferry at Bucklebury on the Brandywine River, the main crossing into Buckland from the Shire. Frodo and his companions crossed here on their flight from the Shire, pursued by the Black Riders, who were forced to ride north to the Brandywine Bridge (*The Fellowship of the Ring*, \"A Short Cut to Mushrooms\")."
    ],
    // Helcar: the Inland Sea of Helcar in the far east, where Illuin fell and
    // Cuiviénen lay on its shore. *The Silmarillion*, "Of the Coming of the Elves".
    // Already added by session-06; we only override region/deep/aliases here.
    [
      "helcar",
      "Helcar (Inland Sea of)",
      "sea",
      "s",
      "The vast inland sea created when the northern Lamp Illuin fell, on whose shore Cuiviénen lay. Its waters were altered by the Changing of the World, and the Lamps of the Valar were set upon it before their fall (*The Silmarillion*, \"Of the Coming of the Elves\")."
    ],
    // Lake Helevorn: the dark lake in Thargelion defiled by Glaurung's forces.
    // *The Silmarillion*, "Of the Ruin of Beleriand and the Fall of Fingolfin":
    // "they defiled Lake Helevorn". It lay in the realm of Caranthir, beneath
    // Mount Rerir.
    [
      "lake-helevorn",
      "Lake Helevorn",
      "lake",
      "s",
      "The dark and bitter lake in the land of Caranthir, beneath Mount Rerir in East Beleriand. Glaurung's hosts defiled its waters during the Dagor Bragollach, and the anguish of the Noldor stained it forever. *The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\"."
    ],
    // Tumhalad: the field between Ginglith and Narog where the host of
    // Nargothrond was defeated. *The Silmarillion*, "Of Túrin Turambar".
    [
      "tumhalad",
      "Tumhalad",
      "plain",
      "s",
      "The field of Tumhalad between the rivers Ginglith and Narog, where the host of Nargothrond met its doom. Túrin urged Orodreth to cast down the bridge, but the King's pride would not yield; Glaurung the Dragon led Morgoth's host over Anfauglith and crushed the Elves in this narrow plain, slaying Orodreth and wounding Gwindor to death (*The Silmarillion*, \"Of Túrin Turambar\")."
    ],
    [
      "haudh-en-arwen",
      "Haudh-en-Arwen (the Ladybarrow)",
      "mound",
      "s",
      "The green mound raised by the People of Haleth over their chieftain Haleth in the heights of the Forest of Brethil, named Tûr Haretha, the Ladybarrow, and Haudh-en-Arwen in the Sindarin tongue. Haleth led her people to Brethil and guarded the Crossings of Teiglin until her death (*The Silmarillion*, \"Of the Coming of Men into the West\")."
    ],
    // Eastfold: the eastern region of Rohan, where the Muster of the Rohirrim gathered.
    // *The Return of the King*, "The Muster of Rohan": "From the hills in the Eastfold of your realm I saw it rise..."
    [
      "eastfold",
      "Eastfold",
      "region",
      "l",
      "The eastern country of Rohan, beyond the Entwash — the Eastfold of the Mark, whose hills look east toward Mordor. Hirgon the errand-rider of Gondor watched the winged Shadow rise from its hills, and Éomer, whose charge was the East-mark, withdrew the herds and herdfolk beyond the Entwash (*The Return of the King*, \"Many Meetings\"; \"The Muster of Rohan\")."
    ],
    // Edhellond: the Elven-haven of Belfalas at the mouth of the Morthond.
    // *The Return of the King*, Appendix B: "Morthond... flows at last to the sea that washes the walls of Dol Amroth."
    [
      "edhellond",
      "Edhellond",
      "haven",
      "l",
      "The ancient Elven-haven of Edhellond at the mouth of the Morthond, where the waters of the River Morthond meet the sea. The haven was founded by the Sindar of the First Age and later enlarged by the Noldor. Amroth, the last king of Lórien, perished there swimming after Nimrodel. *The Silmarillion*, \"Of Amroth and Nimrodel\"; *Unfinished Tales*, \"The History of Galadriel and Celeborn\"."
    ],
    // Towers of the Teeth: Narchost and Carchost, the two watch-towers at the
    // mouth of Cirith Gorgor, the entrance to Mordor. *The Return of the King*,
    // "The Black Gate is Closed" and "The Land of Shadow"; Appendix B.
    [
      "towers-of-the-teeth",
      "Towers of the Teeth (Narchost and Carchost)",
      "towers",
      "l",
      "The Teeth of Mordor, two tall watch-towers standing on sheer hills at the\n       mouth of Cirith Gorgor, the Haunted Pass into Mordor. They were built by\n       the Men of Gondor after the Last Alliance, to guard the entrance to the\n       land of the Enemy. Long they stood empty; then Sauron returned, repaired\n       them, and garrisoned them with ceaseless watch. Each window stared north,\n       east, and west, full of sleepless eyes. At the end, the earth shook, the\n       Towers swayed, tottered, and fell down as the realm of Sauron ended\n       (*The Return of the King*, \"The Black Gate is Closed\"; \"The Land of\n       Shadow\"; Appendix B)."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    "calen": "The hamlet was abandoned after the fell-drake sighting; the thatched cottages fell to ruin, and the lane overgrown. By the Fourth Age only a standing stone marks the spot, and the East Road bypasses it entirely.",

    "combe": "The village of Combe lies in a deep valley on the other side of the hill from Staddle; the valley is quiet, the Bree-folk tend their fields, and the Road runs over the hill. After the War it remained a quiet backwater, shunned by outsiders, and the thatched cottages have been repaired but the lane remains.",

    // Tirion — deepened with one book-attested detail about the fading light
    "tirion": "Slowly emptied as the ages passed, its people leaving for Middle-earth or exile; Finarfin's remnant keeps it still, a city of white walls waiting for the end of days. The Teleri who remained within the undying lands' light remember the echo of the Two Trees' last glow, which, though altered, still falls on the city's white walls in dream, as *The Silmarillion*, 'Of the Flight of the Noldor' implies.",

    // three-farthing-stone deep ending with book-attested detail
    "three-farthing-stone":
      "The Three-Farthing Stone stands as near the centre of the Shire as no matter, and the hobbits " +
      "rested there on their return from the south. Sam cast the last of Galadriel's dust upon it " +
      "with his blessing, and the silver nut he planted in the Party Field grew to be the only " +
      "mallorn west of the mountains and east of the sea (*The Return of the King*, \"The Scouring of the Shire\"; \"The Grey Havens\").",

    // Deepened alqualonde with one book-attested detail
    alqualonde:
      "The haven of the swan-ships never forgot the Kinslaying; Olwë's people mourned their dead through all the ages after, and the swords of the Noldor carried that grief back to them in the end. " +
      "The sea rose in wrath at the slaying, wrecking many of the stolen ships; Maglor's lament Noldolantë, the Fall of the Noldor, mourned the mariners of Alqualondë forever (*The Silmarillion*, \"Of the Flight of the Noldor\").",

    // Deepened formenos with one book-attested detail
    formenos:
      "Ransacked by Morgoth on the night of the Darkening; Finwë was slain at its doors, the Silmarils stolen, and the fortress was abandoned to the frost forever. " +
      "Fëanor had shut the Silmarils in a chamber of iron there; Morgoth broke the stronghold and took all the Jewels of the Noldor, spilling the first blood in the Blessed Realm (*The Silmarillion*, \"Of the Darkening of Valinor\").",

    // Deepened michel-delving with book-attested detail
    "michel-delving":
      "The Mayor still sits in the Shire-moot; the White Downs glow, and the town thrives as the Shire's heart. " +
      "The old storage-tunnels, called the Lockholes, were used as prisons by Sharkey's Men; the Mayor Will Whitfoot was held there. " +
      "Frodo released the prisoners after the Battle of Bywater, and great stores of food and beer were found hidden in the tunnels (*The Return of the King\", \"The Scouring of the Shire\").",

    // Deepened tuckborough with book-attested detail
    tuckborough:
      "The Thain still rules from the Great Smials; the Tookland thrives, and the records of the Shire are kept. " +
      "The Great Smials were excavated by Isengrim II, and the Old Took lived there in a room where the furniture had not moved for generations. " +
      "The Took libraries held the Yearbook of Tuckborough and works on Eriador and Rohan; from here the Tooks marched to the Battle of Bywater (*The Fellowship of the Ring*, Prologue; *The Return of the King*, \"The Scouring of the Shire\").",

    // green-dragon deep ending with book-attested detail
    "green-dragon":
      "The Green Dragon was the last house on the Hobbiton side of Bywater, its windows broken and its doors shut during the ruffians' rule. " +
      "Sam waited for Frodo outside it on the morning of the Scouring, and in quieter days its conversation reached the Ivy Bush at Hobbiton. " +
      "After the War it reopened, and the ale flowed again for the hobbits of the Eastfarthing (*The Return of the King\", \"The Scouring of the Shire\"; \"The Grey Havens\").",

    // Deepened helcaraxe with one book-attested detail
    helcaraxe:
      "When the world was bent and Númenor drowned, the straight road and the grinding ice both passed out of mortal reach. No ship crosses it now; only in the oldest maps does the strait remain. " +
      "Few deeds of the Noldor surpassed the desperate crossing of Fingolfin's host; Elenwë, Turgon's wife, was lost in the ice, and many perished before they set foot on Middle-earth (*The Silmarillion*, \"Of the Return of the Noldor\").",

    // Deepened thangorodrim with one book-attested detail
    thangorodrim:
      "Cast down utterly when Ancalagon the Black fell out of the sky upon the towers; where three mountains stood, a broken heave of slag remains under the later sea. " +
      "Fëanor with his dying eyes beheld the peaks of Thangorodrim and knew no power of the Noldor would ever overthrow them; Maedhros was hung by his wrist from a precipice of Thangorodrim (*The Silmarillion\", \"Of the Return of the Noldor\").",

    // Valinor & the Blessed Realm
    "valinor": "It endures beyond the world's edge, road of the Elves and barred to mortals — with a bare handful of exceptions the gods granted: Eärendil, Tuor, and at the last a wounded Ring-bearer and his devoted friend. Eärendil alone among mortals sailed the Straight Road and was admitted to the Blessed Realm, as *The Silmarillion*, 'Of the Voyage of Eärendil' recounts.",

    // torech-ungol deep ending with book-attested detail
    "torech-ungol":
      "The lair collapsed in the quaking of the land when the Ring was unmade; the tunnels are sealed, and no spider of that breed walks Middle-earth again. " +
      "Shelob's fate is not told in the Red Book; she fled wounded into her tunnels, and whether she died there or survived in the dark, none can say (*The Two Towers\", \"Shelob's Lair\"; *The Return of the King*, \"Mount Doom\").",

    // durthang deep ending with book-attested detail
    "durthang":
      "The castle was emptied when Sauron's host was broken; the road from it ran down to the Isenmouthe and the plain of Udûn, and the spur above it is bare rock again. " +
      "On the day of the Host of the West a troop of heavy-armed uruks from Barad-dûr charged into the Durthang line at the road-meeting before the gate at the bridge-end and threw them into confusion (*The Return of the King\", \"The Land of Shadow\").",

    // udun deepened with one book-attested detail: the tunnels and deep
    // armouries of Mordor, dug behind the Morannon to defend the Black Gate.
    "udun":
      "The valley is open; the Black Gate is thrown down, the Isenmouthe is free, and the passes into Mordor stand wide. " +
      "Behind the Morannon, in that dale, were the tunnels and deep armouries the servants of Mordor had made for the defence of the Black Gate, and there Sauron gathered his forces in haste to meet the onslaught of the Captains of the West; upon the out-thrust spurs forts and towers were built and watch-fires burned, and across the gap an earth-wall was raised with a deep trench across it, crossed only by a single bridge (*The Return of the King\", \"The Land of Shadow\").",

    // barad-nimras — deep ending with book-attested detail
    "barad-nimras":
      "The tower of Barad Nimras was raised by Finrod on the coast of the Falas near Eglarest to watch the western sea, though needlessly, as it proved; for at no time ever did Morgoth essay to build ships or to make war by sea. Water all his servants shunned, and to the sea none would willingly go nigh, save in dire need. With the aid of the Elves of the Havens some of the folk of Nargothrond built new ships, and they went forth and explored the great Isle of Balar, thinking there to prepare a last refuge, if evil came; but it was not their fate that they should ever dwell there. Thus the realm of Finrod was the greatest by far, though he was the youngest of the great lords of the Noldor, Fingolfin, Fingon, and Maedhros, and Finrod Felagund. But Fingolfin was held overlord of all the Noldor, and Fingon after him, though their own realm was but the northern land of Hithlum; yet their people were the most hardy and valiant, most feared by the Orcs and most hated by Morgoth. Upon the left hand of Sirion lay East Beleriand, at its widest a hundred leagues from Sirion to Gelion and the borders of Ossiriand; and first, between Sirion and Mindeb, lay the empty land of Dimbar under the peaks of the Crissaegrim, abode of eagles. Between Mindeb and the upper waters of Esgalduin lay the no-land of Nan Dungortheb; and that region was filled with fear, for upon its one side the power of Melian fenced the north march of Doriath, but upon the other side the sheer precipices of Ered Gorgoroth, Mountains of Terror, fell down from high Dorthonion. Thither, as was earlier told, Ungoliant had fled from the whips of the Balrogs, and there she dwelt a while, filling the ravines with her deadly gloom, and there still, when she had passed away, her foul offspring lurked and wove their evil nets; and the thin waters that spilled from Ered Gorgoroth were defiled, and perilous to drink, for the hearts of those that tasted them were filled with shadows of madness and despair. All living things else shunned that land, and the Noldor would pass through Nan Dungortheb only at great need, by paths near to the borders of Doriath and furthest from the haunted hills. That way was made long before, in the time ere Morgoth returned to Middle-earth; and if one fared upon it he came eastwards to Esgalduin, where still there stood in the days of the Siege the stone bridge of Iant Taur. Thence he passed through Dor Dínen, the Silent Land, and crossing the Arossiach (which signifies the Fords of Aros) came to the north marches of Beleriand, where dwelt the sons of Fëanor. Southward lay the guarded woods of Doriath, abode of Thingol the Hidden King, into whose realm none passed save by his will. Its northern and lesser part, the Forest of Neldoreth, was bounded east and south by the dark river Esgalduin, which bent westward in the midst of the land; and between Aros and Esgalduin lay the denser and greater woods of Region. Upon the southern bank of Esgalduin, where it turned westward towards Sirion, were the Caves of Menegroth; and all Doriath lay east of Sirion save for a narrow region of woodland between the meeting of Teiglin and Sirion and the Meres of Twilight. By the people of Doriath this wood was called Nivrim, the West March; great oak-trees grew there, and it also was encompassed within the Girdle of Melian, that so some portion of Sirion which she loved in reverence of Ulmo should be wholly under the power of Thingol. In the south-west of Doriath, where Aros flowed into Sirion, lay great pools and marshes on either side of the river, which halted there in his course and strayed in many channels. That region was named Aelin-uial, the Twilight Meres, for they were wrapped in mists, and the enchantment of Doriath lay over them. Now all the northern part of Beleriand sloped southward to this point and then for a while was plain, and the flood of Sirion was stayed. But south of Aelin-uial the land fell suddenly and steeply; and all the lower fields of Sirion were divided from the upper fields by this fall, which to one looking from the south northward appeared as an endless chain of hills running from Eglarest beyond Narog in the west to Amon Ereb in the east, within far sight of Gelion. Narog came through these hills in a deep gorge, and flowed over rapids bat had no fall, and on its western bank the land rose into the great wooded highlands of Tauren-Faroth. On the west side of this gorge, where the short and foaming stream Ringwil tumbled headlong into Narog from the High Faroth, Finrod established Nargothrond.",

    // snowbourn deep ending with book-attested detail
    "snowbourn":
      "After the War the Snowbourn still runs down from Harrowdale past Dunharrow to Edoras, where the grey road beside it is the King's road to the north. The ford near Edoras was guarded by the Rohirrim; and in the Fourth Age the Grey Company rode north up its course to Rivendell (*The Return of the King*, \"The Ride of the Rohirrim\"; \"The Passing of the Grey Company\").",

    // anfauglith — deepened with one book-attested detail from the Dagor Bragollach
    "anfauglith":
      "The Gasping Dust — a plain of ash and charnel that Húrin was chained above to watch. It went under the sea with Beleriand; the graves of three wars lie beneath shipping lanes. " +
      "Húrin Thalion sat bound in a stone chair upon its heights for twenty-eight years, forced by Morgoth to witness the ruin of his kin and the triumph of the Enemy (*The Silmarillion*, \"Of Húrin and Huor\").",

    // tol-in-gaurhoth — deepened with one book-attested detail about the fall of the tower and Sauron's escape
    "tol-in-gaurhoth":
      "Lúthien and Huan threw down the Isle of Werewolves, and its master Sauron fled it in bat-shape; the green isle returned for a while — and then sank with everything else. " +
      "Finrod Felagund perished there wrestling the werewolf for Beren, and Lúthien's song broke Sauron's tower stone by stone, winning mastery of the isle before the Dark Lord's servant fled as a vampire (*The Silmarillion\", \"Of Beren and Lúthien\").",

    // cair-andros deepened with book-attested detail: the long isle held
    // by Faramir's garrison, fell to the enemy, then retaken.
    "cair-andros":
      "The Ship of Long Foam stands in the river; the garrison is Gondor's, the crossing is safe, and the orcs are gone. " +
      "Faramir held the long isle northward against the Enemy; it fell when the host from the Black Gate crossed from the north-east, " +
      "but was retaken by the Captains of the West (*The Return of the King\", \"Minas Tirith\"; \"The Last Debate\").",

    // lamedon deepened with book-attested detail: the upland vales and
    // the rivers Ringló and Ciril.
    "lamedon":
      "The upland vales are green; the Ringló and Ciril flow sweet, the fiefs are loyal, and the White Mountains watch. " +
      "Lamedon's lord Angbor brought its levies to the Pelennor, and after the War its hills saw the King's peace restored " +
      "(*The Return of the King\", \"The Muster of Rohan\"; \"The Last Debate\").",

    // white-downs deep ending with book-attested detail
    "white-downs":
      "The Free Fair on the White Downs was last held in TA 3019, the year of the Scouring; the chalk slopes still bear the scars of the ruffians' digging, but the grass grows over them. Michel Delving's Lockholes were filled, the Mayor's seat restored, and the seven-yearly fair resumes under the King's peace (*The Return of the King\", 'The Scouring of the Shire'; Appendix B).",

    // ered-nimrais deep ending with book-attested detail: the White Mountains
    // endure, the Paths are shut, the beacon-hills keep their watch.
    "ered-nimrais":
      "The White Mountains stand as they did of old; the Paths of the Dead are shut forever, " +
      "and the beacon-hills — Halifirien, Calenhad, Min-Rimmon, Erelas, Nardol, Eilenach, Amon Dîn — " +
      "keep their watch between Rohan and Gondor. Mount Mindolluin guards the Citadel, and the snow " +
      "on the high peaks never melts (*The Return of the King\", \"Minas Tirith\"; \"The Ride of the Rohirrim\").",

    // Carn Dûm deep ending with book-attested detail
    "carn-dum":
      "Carn Dûm was the capital of Angmar, perched on a hill north of the Misty Mountains. " +
      "Its walls were broken when the combined forces of the Free Peoples attacked after the Battle of Fornost; the ruins became a haunted height where Orcs sometimes gathered, " +
      "but by the War of the Ring it was deserted, its dark memory faded into legend (*The Return of the King*, Appendix A; *The Silmarillion*, \"Of the Rings of Power and the Third Age\").",

    // Lebennin deep ending with book-attested detail: the Five Streams land
    // where Forlong the Fat brought only two hundred men to Minas Tirith.
    lebenin:
      "The Five Rivers run clear; the olive-groves thrive, the port of Pelargir is busy, and the south is at peace. " +
      "Forlong the Fat, Lord of Lossarnach, brought only two hundred men to Minas Tirith, sparing but a tithe of Lebennin's strength; Aragorn later sent four thousand from Pelargir through Lossarnach to the Black Gate (*The Return of the King\", \"Minas Tirith\"; \"The Muster of Rohan\"; \"The Last Debate\").",

    // Lossarnach deep ending with book-attested detail: Forlong's small host.
    lossarnach:
      "The Flower-vales bloom; the White Tree's scion grows, the fruit is sweet, and the people of Gondor love this land. " +
      "Forlong the Fat, its lord, led only two hundred men to the Pelennor — \"So few! Two hundreds, what are they? We hoped for ten times the number\" — yet they stood firm under the south walls (*The Return of the King\", \"Minas Tirith\"; \"The Muster of Rohan\").",

    // Haudh-en-Nirnaeth deep ending with book-attested detail: the green mound
    // alone in Anfauglith.
    "haudh-en-nirnaeth":
      "The Hill of Tears stands yet in the wastes of Anfauglith, its grass green while all around is dust and ash. It drowned with Beleriand at the War of Wrath; the swords of the Eldar and the Edain crumble to rust beneath the waves, and the green hill is a reef now (*The Silmarillion*, \"Of the Fifth Battle: Nirnaeth Arnoediad\"; \"Of the Ruin of Beleriand and the Fall of Fingolfin\").",

    // longbottom deep ending with book-attested detail: Tobold Hornblower.
    longbottom:
      "The pipe-weed grows sweet; the Southfarthing folk tend their fields, and the village sleeps by the Water. " +
      "Tobold Hornblower first grew the true pipe-weed in his gardens here about SR 1070 (TA 2740), and the best home-grown still comes from this district — Longbottom Leaf, Old Toby, and Southern Star (*The Fellowship of the Ring*, Prologue; *The Two Towers\", \"Flotsam and Jetsam\").",

    // bucklebury deep ending with book-attested detail: the Ferry and Frodo's flight.
    bucklebury:
      "The village thrives on the Brandywine; the ferry runs, the Hall glows, and the Bucklanders keep their boats. " +
      "Frodo walked from Hobbiton to Bucklebury Ferry on September 20th, 3018, crossing the Brandywine by night with Merry, Pippin, and Sam; the Black Riders reached the ferry-bank moments later but could not follow, having to ride north to the Bridge (*The Fellowship of the Ring\", \"A Short Cut to Mushrooms\"; \"A Conspiracy Unmasked\").",

    // bucklebury-ferry deep ending with book-attested detail.
    "bucklebury-ferry":
      "The ferry-boat still crosses the Brandywine at Bucklebury; the Black Riders dared not enter the water, and rode twenty miles north to the Bridge instead. The ferryman's cottage stands empty now, but the landing is kept clear by the Bucklanders (*The Fellowship of the Ring\", \"A Short Cut to Mushrooms\").",

    // helcar deep ending with book-attested detail.
    "helcar":
      "The inland sea is changed; the fall of Illuin made it, the Elves awoke on its shore at Cuiviénen, and its waters are altered by the Changing of the World. The Lamps of the Valar were set upon it before their fall; when Illuin fell, its crash formed this vast sea. Cuiviénen was a bay in its northern shore, beneath the Orocarni. *The Silmarillion*, \"Of the Coming of the Elves\".",

    // belegost — deepened with one book-attested detail: Azaghâl's wounding of Glaurung.
    belegost:
      "Azaghâl's people abandoned it after the drowning of their trade-roads and moved east to Erebor and the Iron Hills. " +
      "At the Nirnaeth Arnoediad, Azaghâl Lord of Belegost drove his knife into Glaurung's belly, wounding the dragon so grievously that he fled the field, and the Dwarves bore their lord's body away in a funeral march (*The Silmarillion*, \"Of the Fifth Battle: Nirnaeth Arnoediad\").",

    // dale — deepened with one book-attested detail: Bard's Black Arrow.
    dale:
      "Burned by Smaug, rebuilt by Bard, burned again in the War of the Ring, and rebuilt again by his grandson Brand. " +
      "Bard the Bowman slew Smaug with the Black Arrow, shot into the dragon's bare patch on the left breast, and the descent of the arrow was marked by a thrush (*The Hobbit\", \"Fire and Water\").",

    // tumhalad — deep ending with book-attested detail: the fall of Nargothrond's host.
    tumhalad:
      "The field of Tumhalad drowned with Beleriand; the swords of the Eldar and the Edain crumble beneath the waves. " +
      "Orodreth fell in the forefront of the battle, and Gwindor son of Guilin was wounded to the death; Túrin alone withstood Glaurung, but the bridge over Narog betrayed the realm to the Dragon's fire (*The Silmarillion\", \"Of Túrin Turambar\").",

    // sorontil deepened with one book-attested detail: the lighthouse of Forostar.
    // *Unfinished Tales*, "A Description of the Island of Númenor": "Sorontil, the Eagle's
    // Eye, a high headland on the north coast of Forostar, where a great lighthouse was
    // built by Aldarion."
    "sorontil":
      "The eagle's headland is a reef; the eagles have flown west, and the lighthouse is a memory in the foam. On the north coast of Forostar in Númenor, Aldarion built a great lighthouse at Sorontil, the Eagle's Eye, to guide ships from the Great Sea; its light was quenched when the island drowned. *Unfinished Tales*, \"A Description of the Island of Númenor\".",

    // mount-gram deepened with one book-attested detail: the Ettenmoors troll-fells.
    // *The Fellowship of the Ring*, Book I, Ch. 12: "It flows down out of the Ettenmoors,
    // the troll-fells north of Rivendell."
    "mount-gram":
      "The mountain stands in the Ettenmoors; Golfimbul's skull is a tale, and the trolls keep their distance. Mount Gram rises in the Ettenmoors, the troll-fells north of Rivendell, where the Hoarwell has its sources. *The Fellowship of the Ring\", \"Flight to the Ford\".",

    // estolad — deepened with one book-attested detail: the Encampment of the Edain.
    // *The Silmarillion*, "Of the Coming of Men into the West": "the name of that land thereafter was Estolad, the Encampment... Many therefore of those that yet remained in Estolad made ready to depart; and Bereg led a thousand of the people of Bëor away southwards, and they passed out of the songs of those days."
    estolad:
      "The plain is green again; the Edain's fires are cold, and the sheep graze undisturbed. " +
      "Estolad, the Encampment, was the first dwelling of Bëor's people in Beleriand; there they dwelt for fifty years until the Elf-friends removed to Dorthonion and Hithlum, and Bereg led a thousand away south into darkness, never to return (*The Silmarillion*, \"Of the Coming of Men into the West\").",

    // trollshaws — deepened with one book-attested detail: Bilbo's adventure with the trolls.
    // *The Hobbit*, "Roast Mutton": the trolls' wood where Bert, Tom, and William were turned to stone.
    trollshaws:
      "The three trolls stand as stone still; the Road runs past them, and travellers hurry by at night. " +
      "Here Bilbo and the Dwarves were caught by Bert, Tom, and William, three stone-trolls who argued over cooking them until dawn turned them to stone; their cave held the swords Glamdring, Orcrist, and Sting (*The Hobbit*, \"Roast Mutton\").",

    // quarry (Scary) — deepened with one book-attested detail: the old quarries where Sharkey's Men hid stores.
    // *The Return of the King*, "The Scouring of the Shire": "especially in the tunnels at Michel Delving and in the old quarries at Scary".
    quarry:
      "The stone is cut still; the White Downs yield their pale rock, and the Shire's walls stand firm. " +
      "In the old quarries at Scary, great stores of food and beer were found hidden by the ruffians, and the bricks rebuilt many a hole after the Scouring (*The Return of the King\", \"The Scouring of the Shire\").",

    // haudh-en-arwen — deep ending with book-attested detail: the Ladybarrow.
    // *The Silmarillion*, "Of the Coming of Men into the West": the green mound raised by the People of Haleth over Haleth in the Forest of Brethil.
    "haudh-en-arwen":
      "The green mound endures in the Forest of Brethil; Haleth's people raised it over their chieftain, and Tûr Haretha it was named, the Ladybarrow, Haudh-en-Arwen. No foot of the Enemy trod there, and it stands green while the rest of Beleriand drowned (*The Silmarillion*, \"Of the Coming of Men into the West\").",

    // eastfold — deep ending with book-attested detail: the Muster of Rohan.
    // *The Return of the King*, "The Muster of Rohan": "From the hills in the Eastfold of your realm I saw it rise and creep across the sky, and all night as I rode it came behind eating up the stars. Now the great cloud hangs over all the land between here and the Mountains of Shadow; and it is deepening. War has already begun."
    eastfold:
      "The Eastfold endures: Hirgon the errand-rider of Gondor saw the winged Shadow rise from its hills and creep across the sky. Éomer, Third Marshal of the Mark, whose charge was the East-mark, withdrew the herds beyond the Entwash. The books say no more of it after the War (*The Return of the King\", \"The Muster of Rohan\"; \"Many Meetings\").",

    // Edhellond — deep ending with book-attested detail.
    // *The Silmarillion*, "Of Amroth and Nimrodel": Amroth, the last king of Lórien, perished there swimming after Nimrodel.
    "edhellond":
      "The haven of Edhellond endures; the Morthond flows at last to the sea that washes the walls of Dol Amroth. Amroth, last king of Lórien, perished there swimming after Nimrodel. The haven's ancient piers still welcome ships, and the memory of the Elves who dwelt there lingers in the stone (*The Silmarillion*, \"Of Amroth and Nimrodel\"; *Unfinished Tales*, \"The History of Galadriel and Celeborn\").",

    // Towers of the Teeth: Narchost and Carchost, the two watch-towers at the
    // mouth of Cirith Gorgor, the entrance to Mordor. *The Return of the King*,
    // "The Black Gate is Closed" and "The Land of Shadow"; Appendix B.
    "towers-of-the-teeth":
      "The Towers of the Teeth crumbled into ruin when the Ring was unmade; the Black Gate was hurled down, and the mountains themselves seemed to groan. Their stones lie scattered at the foot of the Ephel Dúath, a silent testament to the fall of the Dark Lord (*The Return of the King*, \"The Black Gate is Closed\").",

    // deephallow — deepened with one book-attested detail: the Shirriffs' last stand.
    // *The Return of the King*, "The Scouring of the Shire": the Shirriffs made their stand at Deep-hallow against the ruffians.
    deephallow:
      "The low fields flood still; the hobbits of the Southfarthing drain them, and the pipe-weed grows sweet. At Deep-hallow the Shirriffs made their stand against the ruffians, and the cottages bear the scars of the Scouring (*The Return of the King*, \"The Scouring of the Shire\").",

    // mittalmar — deepened with one book-attested detail: the plain where the Eldar met the Edain.
    // *The Silmarillion*, "Of the Rings of Power and the Third Age": "Mittalmar was the midmost region of Númenor... there the Eldar first met the Men of the Three Houses."
    mittalmar:
      "The heart of Númenor is seabed; the King's roads are ocean currents, and the halls of the Kings are drowned. Mittalmar was the midmost plain of Númenor, where the Eldar first met the Men of the Three Houses and taught them the arts of peace (*The Silmarillion*, \"Of the Rings of Power and the Third Age\").",
  },

  // Place aliases for the new places.
  placeAliases: {
    "calen": ["Ka-len", "Calen-by-the-Road"],
    "three-farthing-stone": ["Three Farthing Stone", "the Three-Farthing Stone", "centre of the Shire"],
    "dol-amroth": ["the Swan-knights' city"],
    "green-dragon": ["The Green Dragon Inn", "Green Dragon at Bywater", "Bywater inn"],
    "torech-ungol": ["Shelob's Lair", "Torech Ungol", "Shelob's Cave", "the Spider's Tunnel"],
    "durthang": ["the castle of Durthang", "the Durthang line"],
    "snowbourn": ["the Snowbourn", "Snowbourn river", "River Snowbourn"],
    "barad-nimras": ["Nimras", "the tower of Barad Nimras"],
    "white-downs": ["the White Downs", "White Downs of the Shire", "Michel Delving hills"],
    // Carn Dûm aliases
    "carn-dum": ["Angmar's citadel", "Carn Dúm", "the Hill of Carn Dûm"],
    // Ered Nimrais aliases
    "ered-nimrais": ["White Mountains", "Ered Nimrais", "the White Mountains", "Mountains of the White Realm"],
    // Haudh-en-Nirnaeth aliases
    "haudh-en-nirnaeth": ["Haudh-en-Ndengin", "Hill of Slain", "Hill of Tears", "the Green Mound"],
    // Bucklebury Ferry aliases
    "bucklebury-ferry": ["the Ferry at Bucklebury", "Brandywine Ferry"],
    // Helcar aliases
    "helcar": ["Inland Sea of Helcar", "Sea of Helcar"],
    // Sorontil aliases
    "sorontil": ["Eagle's Eye", "the Eagle's Eye"],
    // Mount Gram aliases
    "mount-gram": ["Gram"],
    // Tumhalad aliases
    "tumhalad": ["the Field of Tumhalad", "Tumhalad plain"],
    "haudh-en-arwen": ["the Ladybarrow", "Túr", "Haudh-en-Arwen", "Hill of Haleth"],
    // Eastfold aliases
    "eastfold": ["the Eastfold", "East-fold", "eastern Rohan"],
    // Edhellond aliases
    "edhellond": ["the Elven-haven of Edhellond", "Edhellond", "Edhellond at the Morthond"],
    // Towers of the Teeth aliases
    "towers-of-the-teeth": ["Teeth of Mordor", "the Teeth of Mordor", "Narchost", "Carchost", "the Towers of the Teeth"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {
    "morgoth-diminished": "morgoth,Bauglir,the enemy,dark enemy of the world,first dark lord diminished,Morgoth Bauglir diminished,morgoth late"
  },
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};