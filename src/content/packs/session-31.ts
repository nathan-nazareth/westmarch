import type { Pack } from "./types.js";

// Character guide text for the tournament-fighter expansion: every new
// roster row needs a safe summary (desc) and a spoiler-gated deep text.
const CHARACTERS: Record<string, [string, string, string]> = {
  // ── the Valiar and First Age folk (mock tournament 1) ──
  "makar": ["s", "The god of war in the old tales of Valinor, brother of [[Meássë]], whose halls echo with the forging of arms.", "In the oldest tales Makar delights in battle and the clash of arms; he stands outside the quiet judgment of the Valar, a reminder that even in paradise the tales kept room for war."],
  "measse": ["s", "The Blood-stained Hand, sister of [[Makar]], a goddess who delights in slaughter in the old tales of Valinor.", "The old tales give her no throne and no quiet end — only the joy of the hunt and the battle-feast, the dark mirror of the valor the Elves sang of."],
  "telimektar": ["s", "Son of [[Manwë]], who stands in the sky bearing a long sword with a star at its tip.", "He keeps his place in the heavens to the end of the tales, the sword-star above Arda; the books say he will bear it until the last battle is fought."],
  "nieliqui": ["s", "Daughter of [[Manwë]] and [[Varda]], whose dancing weaves the dust of the sky into shimmering mists.", "She dances on, unseen but for the veils she leaves across the heavens; the tales give her no fall and no ending, only the dance."],
  "elmo": ["s", "Younger brother of [[Thingol]] and Olwë, who stayed behind under the stars; ancestor of [[Galadriel]]'s line.", "He remains in [[Doriath]]'s shadow, little sung; through his line came the last Elf-lords of [[Lórien]], so his blood outlasted his name."],
  "salgant": ["s", "Lord of the House of the Harp in [[Gondolin]], whose music could stay men's fear.", "When the city fell his harp fell silent with it; the books give him no deed of arms, and the songs do not say whether he escaped the ruin."],
  "glirhuin": ["s", "A mariner of the Falas who sang that the Stone of the Hapless should never be drowned by the sea.", "His song was answered: the stone stood fast when the sea came, and the tale counts that a victory for the singer, whatever became of him."],
  "enerdhil": ["s", "Jewel-smith of [[Gondolin]], maker of the Elessar, the Elfstone of healing.", "His jewel passed out of the story for long ages, to come back at the healing of a later king; the maker himself was lost with the Hidden City."],
  "denethor-son-of-lenwe": ["s", "Leader of the Nandor who led a host over the mountains into Ossiriand, and died in the first battle of Beleriand.", "He fell beneath [[Amon Ereb]] leading his people to war beside the Green-elves; his people stayed in Ossiriand and sang rather than fought after him."],
  "penlod": ["s", "Lord of the Pillar and of the Tower of Snow in [[Gondolin]].", "He fell in the streets of his own city when the Hidden City was betrayed, defending the walls he had kept for three hundred years."],
  "celebrian": ["l", "Daughter of [[Galadriel]] and [[Celeborn]], wife of [[Elrond]], mother of [[Arwen]].", "Waylaid by orcs in the the Misty Mountains and tormented, she could not abide Middle-earth afterward and sailed West; her wound never wholly closed, and her children's story unfolds without her."],
  "imin": ["s", "The first of the Elves to wake beside [[Cuiviénen]], eldest of the three Elf-fathers.", "He walked out of the starlight first of all the Quendi, and his people became the Minyar, the first Vanyar; his end is not told, for the fathers of the Elves pass beyond the tales."],
  "tata": ["s", "The second Elf-father, who woke beside [[Cuiviénen]] with sixty kin.", "His folk became the Tatyar, the Noldor of later days; of his own end the books say nothing — he wakes, he journeys, he is no more named."],
  "enel": ["s", "The third Elf-father of [[Cuiviénen]].", "His seventy-two kindred became the Nelyar, the Teleri of the shores; he fades from the tales once the march to the West begins."],
  "argon": ["s", "Third son of [[Fingolfin]], the tallest and most eager of the house; slain at the Firth of Drengist.", "He cut down orcs in the evermoon plain between the mountains and the sea, and died there unnamed in song — the Noldor named the hill where he fell Torfiniadh, and left him behind in memory as in life."],
  "daeron": ["s", "Loremaster and minstrel of [[Thingol]], inventor of the runes, who loved [[Lúthien]] in silence.", "He betrayed her hiding twice out of jealousy, repented, and fled into the East; no tale records his death, and his runes outlived every song he sang."],
  // ── mock tournament 2: kings, riders, the wide world ──
  "brodda": ["s", "An Eastling lord who took the lands of [[Húrin]]'s house in Dor-lómin while its lords were gone.", "[[Túrin]]'s kin brought his tyranny to an end in his own hall; the Eastmen learned what it cost to lord it over Hador's people."],
  "hurin-the-tall": ["s", "Lord of the Men of Ladros, called the Tall; fought in the Union of [[Maedhros]].", "He fell in the Battle of Unnumbered Tears among the banners of the Bëorings; his folk were scattered, and the name passed to lesser Húrins after him."],
  "hirgon": ["l", "The errand-rider of [[Gondor]] who bore the red arrow to [[Théoden]] asking for Rohan's aid.", "He rode back with the Rohirrim's promise and was caught and slain on the north road before he could see his message answered."],
  "tar-telemmaite": ["l", "Fifteenth Ruler of [[Númenor]], called the Silver-handed for his hoarding of mithril.", "He dug for mithril till the land was spent and died of mere greed's fulfilment; his hoard passed to his heir, and Númenor's shadow lengthened."],
  // ── mock tournament 3: the Shire, Bree and the stable-yard ──
  "holman-the-greenhanded": ["h", "Hamfast Gamgee's father, the gardener of [[Hobbiton]], whose hands were famed for their greenness.", "He dug the taters and grew the pipe-weed and passed the trade to his son, and so to Samwise after him; his hands are gone, but the gardens stayed green."],
  "daddy-twofoot": ["h", "The oldest gaffer in [[Hobbiton]] after the Gaffer himself, always ready with the news.", "He sat outside the Green Dragon through the troubles of the year and lived to see the Party Tree cut down and the mallorn stand in its place."],
  "rory-brandybuck": ["h", "Rorimac Goldenbuck, Master of Buckland, Frodo's uncle.", "He ruled the Buckland through the War and the Shire's troubles, and lived long enough to see [[Frodo]]'s name sung in the hall at [[Brandy Hall]]."],
  "mat-heathertoes": ["h", "A Bree-land hobbit of the heath, used to thin air and long walks.", "The books give him the barrow-downs for company and no more; he walked his paths and left no story but his name."],
  "rowlie-appledore": ["h", "A hobbit of the Bree-land orchards, sweet-tempered and hard to rouse.", "He kept to the orchards through the War of the Ring, and the apples came in as always; no shadow touched his story beyond the telling of it."],
  "thrush-of-erebor": ["h", "The old thrush that knocked on the side-door stone and carried the news of Smaug's bare patch to [[Bard]].", "It watched the dragon's fall and bore the word that roused the lake-men in time; of thrushes the tales say they live long, and this one lived to see the Mountain won."],
  "faramir-took": ["l", "Son of [[Peregrin Took]], born after the War of the Ring.", "He was named for the Prince of [[Ithilien]], and in his day held that office himself; the prince who lent him his name had died glad at last."],
  "pearl-took": ["l", "Peregrin Took's elder daughter, a beauty of the Great Smials.", "She lived out her days as the Lady Pearl of the Took line; the books give her a long life and no sorrow worth the telling."],
  "elanor-gamgee": ["l", "Sam's daughter, Elanor the Fair, in whose hair the sun shone; born when the mallorn first flowered in the Shire.", "She was made a maid of honour to Queen Arwen, kept [[Frodo]]'s book after he sailed, and in the last days of her father's line went West over Sea with the last of the Ringbearers' memory, as mortal women may not — the tale says only that she passed, and the Red Book stayed with her family."],
  "asfaloth": ["l", "The great white horse of Rivendell that bore Frodo across the Ford against the Nine.", "He carried the Ring-bearer to safety and was his own master, suffering none but a rider in need; of his ending the books say nothing, for good horses pass quietly."],
  "rochallor": ["s", "The horse of [[Fingolfin]], who bore him to the gates of Angband.", "He bore the king on his last ride and out-ran the wolves of Morgoth on the way home; when the king died he broke his heart in the wilds, and no rider mounted him again."],
  "nahar": ["s", "The steed of [[Oromë]], whose hooves struck sparks on the plains of Valinor.", "He runs in the hunts of the Vala still, white in day and silver under stars; nothing in the tales can touch him, and nothing ends him."],
  "felarof": ["l", "Chief of the Mearas, tamed by Eorl the Young; no man rode him but his master.", "He and Eorl swore a kind of fellowship, man and horse, and he served the kings of Rohan's line until he was brought down by a wild men's arrow, old and unwilling to be left behind."],
  "windfola": ["l", "Éowyn's grey horse, who carried Dernhelm and Merry to the Pelennor.", "He never knew the dread he bore, and shied from the Nazgûl on the field; he lived, for the tale spares the horses who carried the brave without knowing it."],
  "grip": ["h", "One of [[Farmer Maggot]]'s three fierce dogs, first to sniff a stranger down the lane.", "He chased pilferers and Black Riders alike as long as his nose held; the Maggots' dogs grew old by the mushroom beds, and no worse tale is told of them."],
  "fang": ["h", "One of Farmer Maggot's three dogs, fast as the wind across the Turnpike field.", "He ran down many a would-be mushroom-thief, and ended his days in the sun of the farmyard, a terror to rabbits only."],
  "wolf": ["h", "One of Farmer Maggot's three dogs, named plain and true for the voice of him.", "He barked the farm safe through the dark years and asked no reward but bones; the books let him lie at last by the door he guarded."],
};

export const pack: Pack = {
  id: "session-31",
  title: "Tournament expansion: guide text for the new fighters",
  scope: "Character guide text (desc/deep) for the three tournament brackets' new fighters.",
  characters: CHARACTERS,
};
