// ─── Extra search aliases for every warrior ─────────────────────────────────
// Keyed by slug. Nicknames, short names, surnames, titles, alternate spellings.
// Combined with the roster's own aliases at seed time. Search is
// case/accent/space-insensitive and fuzzy-tolerant.

import { PACK_ALIASES } from "./packs/index.js";

const BASE_ALIASES: Record<string, string> = {
  // Valar & spirits
  "este": "estë the gentle,estë the healer,the gentle,healer of hurts,wife of irmo",
  "vana": "the ever young,ever young,vána the ever young,queen of flowers",
  "salmar": "salmar noldorin,noldorin,maker of the ulumúri,ulmos herald",
  "thuringwethil": "vampire bat,bat of sauron,woman of secret shadow,messenger of sauron,saurons bat,vampire",
  "dior-eluchil": "dior,eluchíl,thingols heir,heir of thingol,dior the fair,son of beren and lúthien",
  "olwe": "king of alqualondë,king of the teleri,lord of the swanships,king of the swanhavens,thingols brother",
  "amdir": "amdír,king of lórien,malgalad,lord of lothlórien",
  "voronwe": "voronwë the steadfast,the steadfast,mariner of gondolin,guide of tuor",
  "hador-lorindol": "hador,lórindol,goldenhead,hador the golden,lord of dor lómin,hador goldenhead",
  "galdor-the-tall": "galdor,galdor of dor lómin,father of húrin,húrin's father,indor",
  "bor-the-faithful": "bor,the faithful,bor the faithful,easterling lord of the faithful",
  "ulfang-the-black": "ulfang,the black,ulfang the swart,easterling traitor",
  "uldor-the-accursed": "uldor,the accursed,the traitor,betrayer of the nirnaeth",
  "nienor": "nienor,níniel,nienor níniel,daughter of húrin,sister of túrin",
  "androg": "andróg the hunter,hunter of the gaurwaith,outlaw of túrins band,wolf man of the gaurwaith",
  "finduilas": "finduilas of nargothrond,faelivrin,failivrin,elf maiden of nargothrond,daughter of orodreth",
  "saeros": "orgof,counselor of thingol",
  "halbarad": "halbarad the ranger,ranger of the north,leader of the grey company,the standard bearer,standard bearer",
  "theodred": "son of théoden,second marshal,second marshal of the mark,prince of rohan,théodred son of théoden",
  "bergil": "son of beregond,boy of minas tirith,the boy of the city",
  "ghan-buri-ghan": "ghân buri ghân,chief of the woses,wild man,head of the drúedain,chieftain of the woses",
  "mim": "mîm the petty dwarf,petty dwarf,dwarf of amon rûdh,the last petty dwarf",
  "melkor-prime": "melkor,prime,melkor prime,first dark lord,morgoth prime,bauglir prime,mightiest vala",
  "morgoth-diminished": "morgoth,bauglir,the enemy,dark enemy of the world,first dark lord diminished,morgoth bauglir diminished,morgoth late",
  "manwe": "manwë súlimo,súlimo,king of arda,lord of the breath of arda,lord of the valar",
  "tulkas": "tulkas astaldo,astaldo,the wrestler,vala of strength",
  "orome": "oromë the hunter,the great rider,the huntsman,aldaron",
  "ulmo": "lord of waters,king of the sea,the sea king,ulmo lord of waters",
  "aule": "aulë the smith,the maker,smith of the valar",
  "mandos": "námo,doomsman of the valar,judge of the dead,keeper of the houses of the dead",
  "varda": "elbereth,elbereth gilthoniel,gilthoniel,star queen,queen of the stars,lady of the stars,kindler of the stars",
  "yavanna": "yavanna kementari,kementari,giver of fruits,queen of the earth",
  "nienna": "lady of mercy,lady of pity,the weeper",
  "ungoliant-hungry": "ungoliant hungry,ungoliant amped,spider of the void bloated,devourer of light,two trees spider",
  "ungoliant-unlight": "ungoliant unlight,ungoliant shadow,spider of the void unlight,weaver of shadows,hungry unlight",
  "tom-bombadil": "bombadil,old tom bombadil,tom bombadil,iarwain ben-adar,forn,orald,eldest,master of wood water and hill",
  "goldberry": "gold berry,river-daughter,the river woman's daughter,the water girl",

  // Maiar
  // "the necromancer" is deliberately absent: the linker now matches
  // case-insensitively and takes the longest phrase, so an article-prefixed
  // epithet swallows the article and breaks the epithet link.
  "sauron": "the dark lord,dark lord sauron,sauron the deceiver,annatar,lord of gifts,necromancer,the eye,eye of sauron,second dark lord,gorthaur",
  "gandalf": "mithrandir,olórin,incanus,gandalf the white,white rider,stormcrow",
  "gandalf-the-grey": "gandalf the grey,greyhame,the grey pilgrim,grey gandalf,grey wizard,gandalf",
  "saruman": "curunír,sharkey,man of skill,head of the order,chief of the wizards",
  "radagast": "radagast the brown,the brown,bird tamer,friend of beasts,radagast the bird tamer",
  "alatar": "morinehtar,blue wizard,the second blue wizard",
  "pallando": "rómestámo,blue wizard,the third blue wizard",
  "gothmog": "gothmog the balrog,lord of balrogs,captain of balrogs,balrog lord,gopmoge",
  "durins-bane": "durins bane,durin's bane,the balrog,balrog,balrog of moria,nameless terror,demon of might,flame of udûn",

  // Nazgûl & undead
  // One spelling per name. Search folds case, accents, spaces and punctuation,
  // so "Witch-king", "witch king" and "witchking" are one word, not three;
  // the books' own forms are kept ("Witch-king", "Ringwraith",
  // "Lieutenant of Barad-dûr"), and titles the roster already holds are left
  // to the roster, so no name is listed twice.
  "witch-king-of-angmar": "Witch-king,Lord of the Nazgûl,the black captain,Angmar,King of Angmar",
  "nazgul": "one of the nine,the nine,wraith,faceless one",
  "mouth-of-sauron": "the mouth of sauron,mouth,herald of sauron,ambassador of mordor",
  "king-of-the-dead": "dead king,dead king of dunharrow,ghost king,army of the dead",
  "barrow-wight": "the wight,wight of the barrow downs,cold spirit",

  // First Age Elves
  "feanor": "fëanor curufinwe,curufinwe,spirit of fire,maker of the silmarils,fëanor the maker",
  "fingolfin": "nolofinwe,high king fingolfin,fingolfin the valiant",
  "finarfin": "arafinwe,finarfin of the noldor",
  "finwe": "finwë the first,first king of the noldor",
  "finrod-felagund": "finrod,felagund,king of nargothrond,friend of men,friend-of-men",
  "maedhros": "maedhros the tall,russa,eldest son of fëanor",
  "maglor": "maglor the singer,mighty singer,singer of the noldor",
  "celegorm": "celegorm the fair,master of hounds,hound master",
  "caranthir": "caranthir the dark,the dark,morifinwe",
  "curufin": "curufin the crafty,the crafty",
  "amrod": "pityafinwe,elder twin,deormod",
  "amras": "telufinwe,younger twin",
  "fingon": "fingon the valiant,the valiant,friend of maedhros",
  "turgon": "turgon the wise,the hidden king,king of gondolin,turgon of gondolin",
  "aredhel": "white lady,aredhel ar feiniel,irith,isfin",
  "idril": "idril celebrindal,celebrindal,silverfoot,idril of gondolin",
  "glorfindel": "glorfindel of gondolin,glorfindel of imladris,golden warrior",
  "ecthelion": "ecthelion of the fountain,lord of the fountain,ecthelion the fair",
  "beleg": "beleg strongbow,strongbow,cúthalion,beleg cúthalion,greatest archer",
  //
// "mablung" removed to avoid key collision between First-Age elf Mablung
// and Third-Age Ranger Mablung of Ithilien. Each roster entry carries its
// own aliases; the shared bare key caused the ranger's portrait and links
// to resolve to the wrong fighter.
//
  "thingol": "elwë,elwë singollo,greycloak,king of doriath,hidden king,elwes",
  "luthien": "lúthien tinúviel,tinúviel,nightingale,nightingale of doriath,lúthien of doriath,daughter of melian",
  "melian": "melian the maia,queen of doriath,melian the wise",
  "eol": "eöl the dark elf,the dark elf,eöl of nan elmoth,dark elf",
  "maeglin": "lómion,traitor of gondolin",
  "celebrimbor": "celebrimbor of eregion,ring maker,maker of the three,tyelpe",
  "gil-galad": "gilgalad,ereinion,last high king,high king of the noldor,gil galad",
  "cirdan": "círdan the shipwright,the shipwright,shipwright,lord of the grey havens,lord of mithlond",
  "oropher": "king of the woodland realm,king of the silvan elves",
  "aegnor": "aegnor the fell,aikanaro,the fell",
  "angrod": "angrod of dorthonion,elder brother of aegnor",
  "orodreth": "orodreth of nargothrond,king of nargothrond",
  "gwindor": "gwindor of nargothrond,escaped thrall of angband,flindirig,flinding",

  // Second & Third Age Elves
  "earendil": "eärendil the mariner,eärendil halfelven,star of eärendil,the star,star of high hope,most fair of stars,vingelot",
  "elwing": "lady elwing,elwing starspray,starspray,white bird,swan,lady of the havens of sirion",
  "elrond": "elrond halfelven,half elven,lord of rivendell,master of rivendell,elrond of rivendell,keeper of vilya,vilya,herald of gil galad",
  "galadriel": "lady of light,lady galadriel,the white lady,lady of lothlórien,lady of the golden wood,artanis,nerwen,keeper of nenya,golden lady",
  "celeborn": "celeborn the wise,lord celeborn,lord of lothlórien",
  "thranduil": "elvenking,elven king,king of mirkwood,king of the wood elves,king thranduil,the elvenking",
  "legolas": "legolas greenleaf,greenleaf,legolas of mirkwood,prince of mirkwood,legolas of the woodland realm",
  "haldir": "haldir of lórien,marchwarden,march warden of lothlórien,haldir the marchwarden",
  "elladan": "elladan son of elrond,twin of elrohir",
  "elrohir": "elrohir son of elrond,twin of elladan",
  "arwen": "arwen undómiel,undómiel,evenstar,arwen evenstar,evenstar of her people,lady arwen",
  "amroth": "amroth of lórien,king of lórien,lord of cerin amroth",
  "nimrodel": "lady nimrodel,maiden of the wood,maiden of lórien",
  "gildor-inglorion": "gildor,lord of the wandering company",
  "erestor": "erestor the loremaster,chief counsellor of elrond,counsellor erestor",

  // First Age Men
  "beren": "beren erchamion,erchamion,beren one hand,one hand,beren the one handed,beren of dorthonion",
  "hurin": "húrin thalion,thalion,the steadfast,húrin the steadfast,húrin of dor lómin,húrin the strong",
  "turin": "túrin turambar,turambar,mormegil,neithan,the black sword,black sword,túrin son of húrin,agarwaen",
  "tuor": "tuor of dor lómin,tuor the mighty,herald of ulmo",
  "huor": "huor of dor lómin,brother of húrin,peleg",
  "barahir": "barahir of dorthonion,father of beren,barahir the goldenhanded",
  "beor": "bëor,balan,first of the edain,vassal of finrod",
  "haleth": "lady haleth,haleth the huntress,chief of the haladin",
  "morwen": "morwen elfsheen,elfsheen,lady of dor lómin,morwen of dor lómin",
  "brandir": "brandir,healer of the haladin",

  // Númenor
  "elros": "elros tar minyatur,tar minyatur,first king of númenor,elros halfelven,king of númenor,twin of elrond",
  "elendil": "elendil the tall,the tall,high king elendil,high king,elendil of andúnië,faithful",
  "isildur": "king isildur,isildur of gondor,son of elendil",
  "anarion": "king anárion,anárion of gondor,son of elendil",
  "tar-ancalime": "ancalimë,first ruling queen,queen of númenor,ruling queen of númenor",
  "tar-minastir": "minastir,king of númenor,sender of the great fleet",
  "ar-pharazon": "pharazôn,ar pharazôn the golden,the golden,last king of númenor,golden king",
  "tar-aldarion": "aldarion,the mariner,aldarion the mariner,ship king",
  "herumor": "herumor the black,black númenórean,lord of the harad",
  "beruthiel": "queen berúthiel,queen of cats,cat queen,berúthiel the cat queen",
  "aerin": "aerin of dor-lómin,kinswoman of húrin,wife of brodda",
  "tar-miriel": "míriel,tar-miriel,ar-zimraphel,daughter of tar-palantir,fourth queen of númenor,ilien,tar-ilien,iligen",
  "erendis": "erendis of númenor,lady of the westlands,wife of tar-aldarion",
  "lothiriel": "lothíriel of dol amroth,daughter of imrahil,queen of rohan",
  "finduilas-of-dol-amroth": "finduilas of dol amroth,denethor's wife,mother of boromir and faramir",
  "will-whitfoot": "will whitfoot,mayor of michel delving,old will",
  "ted-sandyman": "ted sandyman,miller's son,the miller",

  // Third Age Men
  // The ROTK index entry for Aragorn II is the authoritative title list: "Strider, heir
  // of Elendil and Isildur, Captain, Chieftain, Lord of the Dúnedain of Arnor, Captain
  // of the Host of the West, chief of the Rangers, King of the Númenóreans, King of
  // Gondor and the Western Lands, Lord of the White Tree" — plus the names the text
  // itself gives: Telcontar and Envinyatar the Renewer (ROTK, "The Houses of Healing"),
  // Dúnadan (FOT, "Many Meetings"), Stick-at-naught Strider (FOT, "Strider").
  "aragorn": "strider,elessar,estel,thorongil,wingfoot,aragorn ii,aragorn son of arathorn,longshanks,ranger of the north,king elessar,king of gondor,king of arnor,king of gondor and arnor,king of arnor and gondor,king of the reunited kingdom,heir of isildur,heir of elendil,elfstone,the elfstone,dúnedan,dúnadan,the dúnadan,chief of the dúnedain,chieftain of the dúnedain,lord of the dúnedain,lord of the dúnedain of arnor,captain of the host of the west,chief of the rangers,king of the númenóreans,king of gondor and the western lands,lord of the western lands,lord of the white tree,elessar telcontar,envinyatar the renewer,the renewer,stick-at-naught strider",
  "boromir": "captain boromir,son of denethor,captain of the white tower,boromir of gondor,horn of gondor",
  "faramir": "captain faramir,son of denethor,prince of ithilien,steward of gondor,faramir of ithilien",
  "denethor-ii": "denethor,steward denethor,steward of gondor,lord steward of gondor,lord of minas tirith",
  "theoden": "théoden king,king théoden,king of rohan,king of the mark,lord of the mark,théoden son of thengel",
  "eomer": "éomer son of éomund,marshal éomer,third marshal of the mark,third marshal of the riddermark,king éomer,éomer of rohan",
  "eowyn": "lady éowyn,shieldmaiden,shieldmaiden of rohan,dernhelm,the white lady of rohan,sister of éomer,grimhelm,cyneferth,derning",
  "erkenbrand": "lord of the westfold,erkenbrand of the westfold,heorulf",
  "elfhelm": "marshal elfhelm,marshal of the east mark,elfhelm of rohan",
  "gamling": "gamling,gamling of the hornburg,old gamling",
  "hama": "háma the doorward,doorward of théoden,doorwarden,the kings doorward",
  "deorwine": "déorwine the bold,chief of the kings knights",
  "imrahil": "prince imrahil,prince of dol amroth,swan knight,prince of the swan knights,lord of belfalas",
  "beregond": "guard of the citadel,captain beregond,son of baranor",
  "forlong": "forlong,lord of lossarnach,forlong of lossarnach",
  "angbor": "angbor,lord of lamedon,the fearless",
  "damrod": "ranger damrod,ranger of ithilien,damrod of ithilien",
  // No bare "mablung" here: the First-Age elf owns that name, and a shared
  // alias made the ranger's portrait and links resolve to the wrong Mablung.
  "mablung-of-ithilien": "ranger mablung,mablung of gondor",
  "ioreth": "ioreth of gondor,wise woman of gondor,eldest of the women,woman of the houses of healing,healer of minas tirith",
  "bard-the-bowman": "bard,bowman,bard of dale,king bard",
  "girion": "lord girion,lord of dale,girion of dale",
  "brand": "king brand,king of dale,brand of dale",
  "beorn": "the skin changer,skinchanger,chieftain of the beornings,bear man,bear warrior,beorn the bear",
  "grimbeorn": "grimbeorn the old,son of beorn,lord of the beornings,grimbeorn the bear",
  "eorl": "eorl,first king of rohan,eorl of the éothéod,the young king",
  "fram": "fram son of frumgar,slayer of scatha,scatha's bane,lord of the éothéod",
  "helm-hammerhand": "helm,hammerhand,king helm,helm of rohan",
  "wulf": "wulf of dunland,dunlending lord,wulf the usurper",
  "castamir": "castamir the usurper,the usurper,captain of ships",
  "earnur": "king eärnur,last king of gondor",
  "grima": "gríma son of galmod,gríma wormtongue,wormtongue,the kings counselor,counselor of théoden,spy of saruman",
  "barliman-butterbur": "barliman,butterbur,innkeeper,fat barliman,host of the prancing pony,keeper of the prancing pony",
  "bill-ferny": "ferny,bill ferny of bree,southerner",
  "harry-goatleaf": "harry,goatleaf,watchman of the west gate,west gate watchman",
  "master-of-lake-town": "the master,master of lake town,lake town master,master of esgaroth,esgaroth master,the master of laketown",

  // Hobbits
  "bilbo-baggins": "bilbo,baggins,mr baggins,burglar,the burglar,bilbo of bag end,master baggins",
  "frodo-baggins": "frodo,mr underhill,underhill,ringbearer,ring bearer,the ring bearer,nine fingers,frodo of bag end",
  "samwise-gamgee": "sam,sam gamgee,samwise,gardener of bag end,master samwise,mayor of the shire,sam the gardener",
  "meriadoc-brandybuck": "merry,meriadoc,merry brandybuck,the magnificent,esquire of rohan,knight of the mark,meriadoc the magnificent",
  "peregrin-took": "pippin,peregrin,pippin took,guard of the citadel,knight of gondor,thain,prince of the halflings,ernil i pheriannath",
  "gollum": "sméagol,sneak,tricksy,sméagol gollum,stoor,the creature",
  "deagol": "déagol of the anduin,fisherman",
  "bandobras-took": "bandobras,bullroarer,bullroarer took,the bullroarer",
  "gerontius-took": "gerontius,the old took,old took,thain gerontius",
  "lobelia-sackville-baggins": "lobelia,sackville baggins,umbrella lady",
  "farmer-maggot": "maggot,old maggot,mushroom farmer,keeper of bamfurlong,bamfurlong",
  "hamfast-gamgee": "hamfast,ham,gaffer,gaffer gamgee,the gaffer,old gaffer,hamfast the gaffer",
  "fatty-bolger": "fredegar,fredegar bolger,fredegar fatty bolger,fatty",
  "rosie-cotton": "rosie,rose cotton,rose",
  "old-noakes": "noakes,noakes of bywater,old noakes of bywater,bywater gossip,gossip of bywater",

  // Dwarves
  "durin-the-deathless": "durin,durin i,the deathless,durin the first,eldest father of the dwarves",
  "thorin-oakenshield": "thorin,oakenshield,thorin ii,king under the mountain,the king under the mountain,thorin son of thráin,thorin of erebor",
  "balin": "balin son of fundin,lord of moria,king of moria,balin of erebor",
  "dwalin": "dwalin son of fundin",
  "fili": "fíli of erebor,heir of durin",
  "kili": "kíli of erebor,the youngest",
  "oin": "óin of erebor,fire tender",
  "gloin": "glóin of erebor",
  "dori": "dori of erebor,carrier of bilbo",
  "nori": "nori of erebor,flute player",
  "ori": "ori of erebor,scribe of moria",
  "bifur": "bifur of erebor,toy maker",
  "bofur": "bofur of erebor,flute player of erebor",
  "bombur": "bombur of erebor,sleeper of the enchanted river",
  "thrain-i": "thráin the founder,thráin son of thrór founder,founder of Erebor",
  "thrain-ii": "thráin the wanderer,thráin son of thrór lost ring,last king in exile",
  "thror": "thrór son of dáin,king under the mountain before smaug",
  "dain-ironfoot": "dáin,ironfoot,king dáin,dáin of the iron hills,king under the mountain,slayer of azog",
  "nain": "náin son of grór,lord of the iron hills",
  "gror": "grór of the iron hills,lord of the iron hills",
  "gimli": "gimli son of glóin,elf friend,lord of the glittering caves,son of glóin",
  "azaghal": "azaghâl of belegost,lord of belegost,dragon slayer",
  "telchar": "telchar of nogrod,smith of nogrod,forger of narsil,forger of angrist",
  "dis": "dis,thorins sister,sister of thorin,mother of fili and kili,dwarf woman of erebor",

  // Orcs
  "azog": "the great orc,the great orc of moria,iron-clad head,the iron clad head,azog of moria",
  "bolg": "bolg son of azog,goblin chieftain,son of azog",
  "great-goblin": "great goblin,goblin king,the great goblin,king of the goblins,ruler of goblin town",
  "golfimbul": "golfimbul of mount gram,gol-firnbul",
  "grishnakh": "grishnákh of mordor,orc captain of mordor",
  "ugluk": "uglúk of isengard,uruk captain,uruk hai captain",
  "mauhur": "mauhúr of isengard",
  "shagrat": "shagrat of cirith ungol,orc captain of cirith ungol",
  "gorbag": "gorbag of minas morgul,orc captain of minas morgul",

  // Trolls
  "bert": "bert the troll,stone troll,wild wood troll",
  "tom": "tom the troll,stone troll,wild wood troll",
  "william-huggins": "william,bill huggins,will the troll,stone troll",
  "cave-troll-of-moria": "cave troll,moria troll,the cave troll,troll of moria",
  "olog-hai": "olog,olog hai,black troll,new troll of sauron",
  "mountain-troll-of-gorgoroth": "hammer troll,gorgoroth troll,the mountain troll,black gate troll,troll chieftain",

  // Dragons
  "glaurung": "glaurung the great worm,father of dragons,first of dragons,foaloke",
  "ancalagon": "ancalagon the black,black dragon,the mightiest dragon,mightiest of dragons",
  "smaug": "smaug the golden,smaug the magnificent,the dragon,dragon of erebor,dragon under the mountain,the great dragon,chiefest and greatest of calamities",
  "scatha": "scatha the worm,the worm,great worm of the grey mountains,worm of the grey mountains",
  "fire-drake-of-gondolin": "fire drake,drake of gondolin,the fire drake,flame dragon",

  // Beasts & birds
  "shelob": "great spider,spider of cirith ungol,her ladyship,last child of ungoliant,the spider,demon spider",
  "watcher-in-the-water": "watcher,the watcher,kraken,the kraken,kraken of moria,lake monster,monster of the dark lake",
  "carcharoth": "the red maw,red maw,wolf of angband,greatest of wolves,anfauglir,the wolf",
  "draugluin": "lord of werewolves,first werewolf,were lord",
  "huan": "huan the hound,hound of valinor,the great hound,wolf hound",
  "gwaihir": "gwaihir the windlord,the windlord,windlord,great eagle",
  "landroval": "broad wing,wide wing,elder eagle",
  "meneldor": "meneldor the swift,swift eagle",
  "thorondor": "thorondor the ancient,king of eagles,lord of eagles,the ancient,eagle king,eagle lord",
  "great-warg": "warg chieftain,warg of the misty mountains,warg leader,the great warg",
  "fell-beast": "winged beast,fellbeast,nazgûl mount,beast of the witch king",
  "roac": "roäc son of carc,raven of erebor,old raven,chief of the ravens",
  "shadowfax": "lord of horses,chief of the mearas,great horse,silver horse,gandalfs horse",
  "bill-the-pony": "bill,the pony,sams pony",

  // Ents & trees
  "treebeard": "fangorn,eldest,the eldest,oldest ent,oldest living thing,ent lord,shepherd of trees",
  "quickbeam": "bregalad,the hasty ent,hasty,rowan ent",
  "skinbark": "wounded ent,ent of the high slopes",
  "leaflock": "sleepy ent,ent grown treeish",
  "great-huorn": "huorn,the great huorn,huorn of fangorn,half tree half ent",
  "old-man-willow": "old willow,the willow,spirit of the old forest,willow of the withywindle",

  // Draft names folded into their canonical bearers. Each alias was a
  // separate manuscript name of the same figure, resolved from the corpus
  // (CT's own change-lists and notes in most cases); the variant rows were
  // removed so one person cannot appear twice in a search.
  "mahtan": "aulendur,aulendil,urundil",                       // first Aulendil, then Aulendur, best known as Urundil
  "elenwe": "alaire",                                          // earliest name of Turgon's wife in the later Tale of Tuor
  "lenwe": "dan",                                              // "Lenwë has replaced the long-standing name Dan"
  "milo-burrows": "crassus burrows,crassus",                   // change-list: Crassus Burrows > Milo Burrows
  "gorbadoc": "gorboduc,gorboduc brandybuck",                   // Gorboduc > Gormanac > Gorbadoc
  "guthlaf": "guthwin,cuthlaf",                                // fair-copy B banner-bearer Guthwin, later Cuthlaf
  "eomund": "jomund",                                         // 'Jomer son of Jomund' in the draft
  "thengel": "eofored",                                       // draft Second Master of the Mark
  "hyarmendacil-i": "hyarmendakil i,kiryahir",                 // born Kiryahir, took the name 'South-slayer'
  "haldir-of-brethil": "hundar,hundor",                        // Hundor > Hundar > Haldir in the Hador tables
  "gloredhel": "glorwendel,gredhel",                           // early-annal spelling of the same daughter of Hador
  "aragorn-i": "arathir",                                      // fifth chieftain in the draft list
  "blodrin": "blodren",                                       // the same Easterling traitor in the early drafts
  "leod": "eofor,garman",                                      // Eorl's father: Eofor in the draft, Garman before Leod
  "brego": "bregu",                                            // draft name of the king in the early legend of the Door
};

/** Search aliases for every warrior: the hand-written set plus the packs'. */
export const EXTRA_ALIASES: Record<string, string> = { ...BASE_ALIASES, ...PACK_ALIASES };
