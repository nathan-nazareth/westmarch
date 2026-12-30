// ─── Guide: the timeline of the world ───────────────────────────────────────
// The ages of Arda in order: the years before the Sun, the Years of the
// Trees, the three Ages of the Sun, and the Age of Men after them.
// Pure data — the router serves it at /api/guide/timeline and runs every
// event through the auto-linker, so plain names become Red Book links.
// Wiki links name pages by slug ([[melkor-prime|Melkor]]) where the plain
// name would be ambiguous: Melkor and Morgoth are two shapes of one being,
// and the timeline wants the right shape for each age.

export interface TimelineEvent {
  /** The year badge shown on the card, e.g. "F.A. 455". */
  readonly year: string;
  /** One line: what happened. */
  readonly title: string;
  /** A sentence or two of prose. Names and lands are auto-linked. */
  readonly text: string;
}

export interface TimelineEra {
  /** Stable id, used for anchors and the era chips. */
  readonly id: string;
  readonly title: string;
  /** How long the age lasted, one line. */
  readonly span: string;
  /** One line under the era heading. */
  readonly kicker: string;
  readonly events: readonly TimelineEvent[];
}

export const TIMELINE: readonly TimelineEra[] = [
  {
    id: "before",
    title: "Before the Ages",
    span: "the years before any reckoning",
    kicker: "The making of the world, and the great lamps that lit it.",
    events: [
      {
        year: "Before all ages",
        title: "The Music of the Ainur",
        text: "Ilúvatar made the Ainur and taught them a great Music, in which each sang a part of his thought. Through the Music he showed them a vision of the world, and at the last he spoke it into being: Eä, the World that Is, with Arda for its middle air and earth.",
      },
      {
        year: "Before all ages",
        title: "The Valar enter the world",
        text: "The mightiest of the Ainur came into Arda to shape and govern it, led by [[manwe|Manwë]], with [[varda|Varda]] lady of the stars and [[ulmo|Ulmo]] lord of waters. But [[melkor-prime|Melkor]], mightiest of the Ainur and the one whose discord first divided the Choir, had woven discord into the Music; he came not to govern but to master, and there was war in the deeps of the world (The Silmarillion, ch. 1, 'Of the Beginning of Days'; the Ainulindalë).",
      },
      {
        year: "The Years of the Lamps",
        title: "The Isle of Almaren",
        text: "The Valar shaped the Isle of [[almaren|Almaren]] in the midst of the Great Lake as their first dwelling in Arda—a land ringed by water at the very heart of Middle-earth. The Spring of Arda was the fairest time the world would ever know, each thing growing as it was meant to, and the Valar went freely across the lands and waters with no shadow to mar their work (The Silmarillion, Ainulindalë; ch. 1, 'Of the Beginning of Days'). Here, between the Two Lamps—[[illuin|Illuin]] in the north and [[ormal|Ormal]] in the south—light mingled in perpetual day, and Almaren became the place of feasts and council, cherished by all the Valar. In answer to their prayer, [[tulkas|Tulkas]] descended from beyond the world, laughter like thunder, to aid in the labor against [[melkor-prime|Melkor]], whose unrest was driving darkness in the North. But in this age, Melkor’s malice was yet a distant threat; Almaren’s peace shone undimmed, until the day the Lamps would fall. See also [[two-lamps|the Two Lamps]], [[melkor-prime|Melkor]], and events under 'The Lamps are overthrown'.",
      },
      {
        year: "The Years of the Lamps",
        title: "The Two Lamps",
        text: "[[yavanna|Yavanna]] sang the Two Lamps into being, and [[aule|Aulë]] wrought them of glass and metal: Illuin, shining blue in the north, and Ormal, golden in the south. Their pillars were taller than any mountain, and under their mingled light Arda was green and fruitful, unmarred by shadow or cold (Quenta Silmarillion, 'The Vala-máriar'). The Valar dwelt in peace upon [[almaren|Almaren]], and the first forests and living things grew under a sky with neither night nor winter. See also [[melkor-prime|Melkor]] and [[yavanna|Yavanna]].",
      },
      {
        year: "The Years of the Lamps",
        title: "The Lamps are overthrown",
        text: "[[melkor-prime|Melkor]] came down at the hour of the Valar's feasting on the green plain of [[almaren|Almaren]], and struck the Two Lamps down: Illuin in the north and Ormal in the south. The pillars were broken and the land itself was torn, the seas heaved, and the Isle of Almaren was drowned beneath the waters; the Spring of Arda was ended, and the first shapes of every living thing were bent by the ruin (The Silmarillion, ch. 1, 'Of the Beginning of Days'). It was the first great marring of the world, and it could not be unmade: the Valar might rebuild, but they could not restore the Spring. Melkor fled back to the North, and for a long while the Valar sought him in vain, though [[tulkas|Tulkas]] alone had the strength to face him. So the fairest time the world ever knew closed, and what followed was the long labour of the Valar in [[valinor|Valinor]]. See also [[yavanna|Yavanna]], [[aule|Aulë]] and [[manwe|Manwë]].",
      },
      {
        year: "The Years of the Lamps",
        title: "The Valar go to the West",
        text: "The Valar left Middle-earth and dwelt in the West behind the rampart of the Pelóri mountains, in the land of [[valinor|Valinor]] beyond the Sea, where they gathered light and watched and waited. In the North of Middle-earth [[melkor-prime|Melkor]] raised the pits of [[utumno|Utumno]] and the halls of [[angband|Angband]], and his shadow fell eastward.",
      },
    ],
  },
  {
    id: "trees",
    title: "The Years of the Trees",
    span: "the light of Telperion and Laurelin",
    kicker: "Valinor in silver and gold, while Middle-earth lay under the stars.",
    events: [
      {
        year: "Years of the Trees",
        title: "The Two Trees of Valinor",
        text: "On the Green Mound of Ezellohar, raised in the plain before the gates of Valmar, [[yavanna|Yavanna]] sang the Two Trees into being: silver Telperion, whose light was like moonlight, and golden Laurelin, whose leaves shone as late daylight (The Silmarillion, ch. 2). Each gave light for seven hours while the other slept, and from their first waking the count of the Years of the Trees begins. The Valar reckoned all their hours by that waxing and waning, and the light was so pure that Fëanor later captured it in the Silmarils.",
      },
      {
        year: "Years of the Trees",
        title: "Varda kindles the stars",
        text: "[[varda|Varda]] gathered the silver dew of Telperion and made from it new stars, brighter than any before, and set the Valacirca, the Sickle of the Valar, high in the north as an omen of doom for [[melkor-prime|Melkor]]. Beneath these stars the Firstborn of Ilúvatar would one day wake.",
      },
      {
        year: "Years of the Trees",
        title: "The Elves awaken",
        text: "By the water of [[cuivienen|Cuiviénen]] the Elves awoke and saw the stars first of all things, and loved them. [[melkor-prime|Melkor]]'s spies found them and hunted them; but [[orome|Oromë]], riding east to hunt, found the Elves instead — and named them Eldar, the people of the stars.",
      },
      {
        year: "Years of the Trees",
        title: "The Great Journey",
        text: "The Valar summoned the Elves to the West, and three kindreds answered: the Vanyar, the Noldor and the Teleri. Some refused the call and remained, the Avari; some lingered on the road. But most came at last over Sea to the shores of [[eldamar|Eldamar]], and the isle of [[tol-eressea|Tol Eressëa]] was drawn across the water for the last of them.",
      },
      {
        year: "Years of the Trees",
        title: "Melkor is taken and chained",
        text: "[[tulkas|Tulkas]] alone could catch [[melkor-prime|Melkor]] flying, and drove him back to the gates of [[utumno|Utumno]]. There the Valar broke the fortress, and [[aule|Aulë]] bound him with the chain Angainor, which [[tulkas|Tulkas]] and [[manwe|Manwë]] had forged with him; and he was shut in the halls of [[mandos|Mandos]] for three ages. Yet not even the ruin of Utumno scattered everything: the Balrogs, the fire-spirits of [[melkor-prime|Melkor]]'s house, fled and lay hidden in the deep fastnesses of the East, waiting for the day when their lord should be loosed. In the North, where the lamps had fallen, the first Elves were wakened and the Valar gathered them toward the West — a tale told later in these chronicles under the years of the Trees.",
      },
      {
        year: "Years of the Trees",
        title: "The Silmarils are made",
        text: "[[feanor|Fëanor]], greatest craftsman of the Noldor, wrought three crystals of adamant in which the light of the Two Trees lived: the Silmarils. No work of Arda has matched them, and into them Fëanor poured the fire of his own heart; the Valar knew that some doom hung upon them.",
      },
      {
        year: "Years of the Trees",
        title: "Doriath and the Girdle",
        text: "[[thingol|Thingol]], half-brother of [[olwe|Olwë]], had lingered in Beleriand and wed the Maia [[melian|Melian]]. In the forests of [[doriath|Doriath]] they raised the Thousand Caves of [[menegroth|Menegroth]], and Melian set her Girdle of enchantment about the land, so that none could come within it against her will.",
      },
      {
        year: "Years of the Trees",
        title: "Melkor released",
        text: "After three ages of chains [[melkor-prime|Melkor]] was loosed, and in fair outward form — the Noldor named him Moe-goeth, 'Enemy of the World' — he went about Valinor, kindling discord among the Eldar by his fair words and his dark malice, until the quarrel of [[feanor|Fëanor]] and his half-brother [[fingolfin|Fingolfin]] drew Fëanor to the Halls of [[mandos|Mandos]] for judgement. Melkor, with his mask at last rent off, slipped away and went north; and in the years that followed he built [[angband|Angband]] in the fastnesses of the north, and made it a mighty prison and a forge of ruin, against the day when the Elves would come into his power.",
      },
      {
        year: "Years of the Trees",
        title: "The Darkening of Valinor",
        text: "[[melkor-prime|Melkor]] came out of Avathar with [[ungoliant-hungry|Ungoliant]], the Spider of Night, and in the hour of the Feast's darkness the Two Trees were smitten: Ungoliant drank their light with her Unlight, and they withered and died. Then Melkor slew [[finwe|Finwë]] at the doors of [[formenos|Formenos]] and carried off the Silmarils, and fled north through the rift of the [[helcaraxe|Helcaraxë]].",
      },
      {
        year: "Years of the Trees",
        title: "The Oath, and the flight of the Noldor",
        text: "[[feanor|Fëanor]] swore a terrible Oath upon the Silmarils — he and his seven sons, [[maedhros|Maedhros]] among them, calling the Everlasting Darkness upon themselves should they fail — and led the Noldor out of the West in pursuit. At [[alqualonde|Alqualondë]] came the first Kinslaying, when the Noldor took the swan-ships of the Teleri by force; and as the host set sail, [[mandos|Mandos]] stood upon the shore of Aman and spoke the Doom of the Noldor: tears unnumbered they should shed, and war, ruin and treachery should dog their road. Finarfin, the youngest son of [[finwe|Finwë]], turned back with the greater part of the Noldor who had not yet left Aman, and was pardoned. But Fëanor sailed north and, landing in Middle-earth, burned the white ships at Losgar so that none could follow him. [[fingolfin|Fingolfin]]'s host, the greater part of the exiles, was left shipless and crossed the [[helcaraxe|Helcaraxë]], the Grinding Ice, where many died of cold and [[turgon|Turgon]]'s wife was lost; and they came down into [[beleriand|Beleriand]] as the Moon rose for the first time (Silmarillion, 'Of the Flight of the Noldor').",
      },
      {
        year: "Years of the Trees",
        title: "The Sun and the Moon",
        text: "From the last flower of Telperion the Valar made the Moon, and from the last fruit of Laurelin the Sun, each set in a vessel and given to two Maiar to steer: Tíriël, Lady of the Moon, and Auriën, Lady of the Sun (Silmarillion, 'Of the Sun and Moon'). The Moon rose first over Middle-earth; and at the Sun's first dawn the count of the Years of the Sun began — with it the ages of the Children of Ilúvatar — while [[fingolfin|Fingolfin]]'s host was coming down into Middle-earth (see F.A. 1).",
      },
    ],
  },
  {
    id: "first",
    title: "The First Age",
    span: "F.A. 1 – 590",
    kicker: "The eldest days of the Sun: the wars of Beleriand, the great tales, and the ruin of Morgoth.",
    events: [
      {
        year: "F.A. 1",
        title: "The Sun rises, and Men awake",
        text: "It is sung that the Sun rose as [[fingolfin|Fingolfin]] and his host came down into Middle-earth, and the shadows of [[morgoth-diminished|Morgoth]] fled before it. In the far east, in [[hildorien|Hildórien]], Men awoke at the Sun's first light, and began their long wanderings westward. Morgoth himself came back to [[angband|Angband]], rebuilt its gates higher than ever, and belched ruin over the plains of [[beleriand|Beleriand]].",
      },
      {
        year: "F.A. 1",
        title: "Dagor-nuin-Giliath, the Battle-under-Stars",
        text: "Before the Moon was old, [[morgoth-diminished|Morgoth]] assailed the newly landed host of [[feanor|Fëanor]], hoping to destroy them before the rest of the Noldor came. But the Noldor of Valinor were terrible in their first war and drove his armies back across the plain; Fëanor pressed on in his heat to the very gates of Angband, where the Balrogs came out about him, and Gothmog, their lord, dealt him his death-wound.",
      },
      {
        year: "F.A. c. 50",
        title: "Nargothrond is delved",
        text: "[[finrod-felagund|Finrod]], guided in dream, was led by [[ulmo|Ulmo]]'s servants to the caves above the River Narog, and there, with the help of Dwarves of the Blue Mountains, delved the hidden fortress of [[nargothrond|Nargothrond]], the first great stronghold of the Noldor in the wide lands south of the ancient kingdoms. His sister [[galadriel|Galadriel]] remained among the princes of the North.",
      },
      {
        year: "F.A. c. 64",
        title: "The Hidden City",
        text: "[[turgon|Turgon]], son of [[fingolfin|Fingolfin]], followed the whisper of [[ulmo|Ulmo]] to the hidden valley of Tumladen amid encircling mountains, and there in secret rose the city of [[gondolin|Gondolin]], fair as a memory of Tirion in Valinor. Its ways were hidden by the mountains and by watchful Eagles, and no path led to it that its lords did not will.",
      },
      {
        year: "F.A. c. 60",
        title: "The Siege of Angband",
        text: "[[morgoth-diminished|Morgoth]] tried the new princes' strength once more and was thrown back in the Glorious Battle; after it the Noldor set watch about the green plain of Ard-galen before his gates. Thus began the long Siege of Angband, near four hundred years, in which Beleriand grew fair and strong, and Men came over the mountains — [[beor|Bëor]]'s folk first, who met [[finrod-felagund|Finrod]] singing in the wild and followed him home.",
      },
      {
        year: "F.A. 455",
        title: "Dagor Bragollach, the Battle of Sudden Flame",
        text: "In the depth of winter rivers of fire ran out of [[angband|Angband]], and the green Ard-galen became the ash-plain of [[anfauglith|Anfauglith]]. The Siege broke; the eastern princes were cut off and destroyed. [[fingolfin|Fingolfin]], in the blackness, rode alone to the gates of [[angband|Angband]] and smote seven wounds upon [[morgoth-diminished|Morgoth]]'s face before the Enemy crushed him at last; and [[fingon|Fingon]] his son took up the High Kingship of the Noldor.",
      },
      {
        year: "F.A. 465–466",
        title: "Beren and Lúthien",
        text: "[[beren|Beren]], last survivor of [[barahir|Barahir]]'s outlawed band, crossed the Girdle of [[melian|Melian]] and came upon [[luthien|Lúthien]] dancing in the starlight of [[doriath|Doriath]]. [[thingol|Thingol]] set him an impossible bride-price: a Silmaril from [[morgoth-diminished|Morgoth]]'s iron crown. With Huan the Hound of Valinor and the spell of Lúthien's song they came at last before the Dark Lord in his own halls, and Beren cut a Silmaril from the crown — and at the gate the Wolf [[carcharoth|Carcharoth]] took his hand with the jewel in it.",
      },
      {
        year: "F.A. 466–467",
        title: "The Hunt of the Wolf",
        text: "[[carcharoth|Carcharoth]], mad with the holy fire in his belly, burst through the Girdle itself and ran ravaging into [[doriath|Doriath]]. In the Hunting of the Wolf, [[huan|Huan]] slew the beast and died of his own doom, and [[beren|Beren]] was mortally wounded. [[luthien|Lúthien]]'s grief broke her spirit, and she lay down in death — but singing before [[mandos|Mandos]] of both their fates she won an unheard-of doom: Beren restored to life, and she herself mortal, choosing the fate of Men to share it with him.",
      },
      {
        year: "F.A. c. 472",
        title: "Nirnaeth Arnoediad, the Unnumbered Tears",
        text: "[[maedhros|Maedhros]]'s Union of Elves and Men came near to casting [[morgoth-diminished|Morgoth]] down — until treachery within and the hidden host of the Easterlings broke it. [[fingon|Fingon]] fell before the gates; [[hurin|Húrin]] stood alone at the retreat of [[turgon|Turgon]]'s host, slaying until his axe wore out, and was taken alive. Morgoth set Húrin upon [[thangorodrim|Thangorodrim]] to watch, cursed, all that befell his kin; and Gondolin was hidden from the world forever.",
      },
      {
        year: "F.A. 486–501",
        title: "The wanderings of Túrin",
        text: "[[turin|Túrin]], Húrin's son, fled a doom he could not see: an outlaw in the woods, a captain in [[nargothrond|Nargothrond]] who counselled against its own safety, a slave of the dragon's lies, a lord among outlaws in the wood of Brethil. He slew [[glaurung|Glaurung]] at last with the black sword, and learned from the dying dragon that his wife [[nienor|Nienor]] — waked from the dragon's spell — was his own sister; and he cast himself from the cliff rather than live with it. Of all the houses of Men, Morgoth's might worked most surely upon those who set themselves against him most.",
      },
      {
        year: "F.A. 495",
        title: "The fall of Nargothrond",
        text: "Over the great bridge that Túrin's counsel had built came [[glaurung|Glaurung]] the Golden with a host behind him, and the deep halls of [[nargothrond|Nargothrond]] fell. [[orodreth|Orodreth]] was slain at the gates; [[finduilas|Finduilas]] was taken to death on the road north; and the dragon sat upon the hoard of the Felagund, weaving lies for those who came to him.",
      },
      {
        year: "F.A. 501",
        title: "Húrin comes home",
        text: "At the last [[morgoth-diminished|Morgoth]] released [[hurin|Húrin]], hoping his despair would poison others, and Húrin looked with the Enemy's eyes upon the ruin of his kin. He brought to [[thingol|Thingol]] the necklace Nauglamír of Nargothrond's ruin, and from the greed it kindled came the Dwarves' slaying of the King in the halls of [[menegroth|Menegroth]] — and ruin upon ruin for [[doriath|Doriath]], until only its tale was left.",
      },
      {
        year: "F.A. 510",
        title: "The Fall of Gondolin",
        text: "[[maeglin|Maeglin]], taken in the wild and broken in [[angband|Angband]], betrayed the hidden ways of [[gondolin|Gondolin]]. On a summer morning Morgoth's hosts poured over the encircling mountains: Balrogs, dragons and legions of Orcs, and fire in the sky. In the square before the king's palace [[ecthelion|Ecthelion]] slew Gothmog, Lord of Balrogs, dying with him; [[turgon|Turgon]] fell with his tower; and [[tuor|Tuor]] led the remnant of the people down the secret way, [[idril|Idril]] his wife among them, and their son Eärendil a child of two shores.",
      },
      {
        year: "F.A. c. 525–538",
        title: "Eärendil the Mariner",
        text: "At the mouths of the River [[sirion|Sirion]], the survivors of Gondolin and of ruined Doriath met and married their houses: [[tuor|Tuor]]'s son [[earendil|Eärendil]] wed [[elwing|Elwing]], daughter of [[dior-eluchil|Dior]] and granddaughter of [[beren|Beren]] and [[luthien|Lúthien]]. Their children were [[elrond|Elrond]] and [[elros|Elros]]. When the Oath of Fëanor fell upon the Havens for the Silmaril of Lúthien, Elwing cast herself into the Sea with the jewel — and Ulmo lifted her, and she flew to her husband's ship as a white bird, bringing with her the light of the star that would light his road.",
      },
      {
        year: "F.A. c. 540",
        title: "The star comes to Valinor",
        text: "[[earendil|Eärendil]], with the Silmaril bound upon his brow, sailed into the forbidden West to plead for the Twin Kindreds. At [[tirion|Tirion]] his plea was heard, and from [[taniquetil|Taniquetil]] came the answer of the Valar: war. But he and Elwing, being of mortal kindred, were set apart from both the worlds they loved: their ship Vingilot was set in the heavens, the Silmaril shining upon its prow — the Star of High Hope, seen last of all lights by those who sailed the long road west.",
      },
      {
        year: "F.A. 545–587",
        title: "The War of Wrath",
        text: "The host of [[valinor|Valinor]] came over Sea in the years F.A. 545–587, the Vanyar and the Noldor of [[tirion|Tirion]] with Maiar among them, and Eärendil's ship Vingilot came out of the East to join the battle; the Elves sang 'Valinor's white towers have broken the sky' over the field. Beleriand itself broke and foundered in the war's ruin, so that of all its realm only [[lindon|Lindon]] and a few isles, above them [[tol-eressea|Tol Eressëa]] in the middle of the Sea, remained. [[morgoth-diminished|Morgoth]] was dragged from his pit in [[utumno|Utumno]] and, at the bidding of [[mandos|Mandos]], thrust through the Door of Night into the Void, beyond the walls of the world — yet his evil endured in Arda itself, marred to its marrow, and the three Silmarils of [[feanor|Fëanor]] were scattered in three places: one was set upon the prow of the ship that [[earendil|Eärendil]] steered across the heavens, one was cast into the Sea and lies still in the deep, and the last was taken by the Noldor into Middle-earth and guarded by [[elrond|Elrond]], who kept it against the days to come. — 'The Silmarillion', 'The Battle of the Valar'",
      },
      {
        year: "F.A. 590",
        title: "The choice of the Half-elven",
        text: "To the twin sons of [[earendil|Eärendil]] and [[elwing|Elwing]], who were of both kindreds, came the choice their parents had been denied: [[elrond|Elrond]] chose to be numbered among the Firstborn, and dwelt in Middle-earth; [[elros|Elros]] chose the fate of Men, and became in time the first King of [[numenor|Númenor]]. So the houses of the Half-elven were parted, to be joined again — the loremasters wrote — only at the world's mending.",
      },
    ],
  },
  {
    id: "second",
    title: "The Second Age",
    span: "S.A. 1 – 3441",
    kicker: "The long age of Númenor, the forging of the Rings, and the rise of the Shadow.",
    events: [
      {
        year: "S.A. 1",
        title: "Lindon, last shore of Beleriand",
        text: "Of all the drowned West only [[lindon|Lindon]] remained, and [[gil-galad|Gil-galad]], last High King of the Noldor in Middle-earth, ruled there. [[cirdan|Círdan]] the Shipwright kept the harbours of [[mithlond|Mithlond]], from which for all the ages after the ships of the Elves would sail; [[galadriel|Galadriel]] and [[celeborn|Celeborn]] dwelt for a while in its southern woods.",
      },
      {
        year: "S.A. 32",
        title: "Númenor is raised out of the Sea",
        text: "For the faithfulness of the Edain in the wars of Beleriand the Valar raised a star-shaped island in the Great Sea — near to the Blessed Realm, and yet apart from mortal shores. [[elros|Elros]], who had chosen the fate of Men, became Tar-Minyatur, first King of [[numenor|Númenor]], and his house received three times the life of lesser Men. One thing only was forbidden them: to sail west, toward the deathless lands, ever.",
      },
      {
        year: "S.A. c. 40",
        title: "Khazad-dûm grows great",
        text: "The Longbeard Dwarves of [[khazad-dum|Khazad-dûm]] grew rich as never before, for the roads of the West ran to their doors and mithril lay beneath their deeps. Later in this age their friendship with the smiths of [[eregion|Eregion]] beside them became famous: the West-door of Moria was wrought together by [[celebrimbor|Celebrimbor]] and the Dwarf-wright [[narvi|Narvi]], and its inscribed stone spoke the word for friend.",
      },
      {
        year: "S.A. c. 500",
        title: "The shadow comes back east",
        text: "After the War of Wrath many had believed [[sauron|Sauron]] lost or repentant. In this age he took visible shape again and began quietly to gather power among the peoples east of the great ranges — for he was chief of [[morgoth-diminished|Morgoth]]'s servants, and of all his master's will he had kept the largest share.",
      },
      {
        year: "S.A. c. 1000",
        title: "Sauron chooses Mordor",
        text: "Alarmed by the growing power of the Men of the West, [[sauron|Sauron]] fixed his seat in the ringed land of [[mordor|Mordor]] and began the building of the Dark Tower, [[barad-dur|Barad-dûr]]. In the fires of [[mount-doom|Mount Doom]] beneath it he would later work his deepest craft; and the Men of Middle-earth soon learned to name that country as a place of dread.",
      },
      {
        year: "S.A. 1200",
        title: "Annatar, Lord of Gifts",
        text: "In a fair form, calling himself [[sauron|Annatar]], the Dark Lord came among the smiths of [[eregion|Eregion]] offering instruction, and was welcomed with open doors. [[gil-galad|Gil-galad]] and [[elrond|Elrond]] refused him counsel and warned against him, but the Mírdain's guild-halls did not listen; only [[galadriel|Galadriel]] mistrusted him from the first, and was overruled in her kinsmen's own city of [[ost-in-edhil|Ost-in-Edhil]].",
      },
      {
        year: "S.A. c. 1500",
        title: "The forging of the Rings",
        text: "Under Annatar's teaching the smiths of Eregion reached their height and began the making of the Rings of Power: many lesser rings, and then the Great Rings. In the end they wrought Nineteen — three for the Elves, seven for the Dwarf-lords, and nine for mortal Men, doomed to die. But [[sauron|Sauron]] had guided every art, and all the rings were subject to one he had not yet made.",
      },
      {
        year: "S.A. 1590",
        title: "The Three are completed",
        text: "Alone, without their teacher, [[celebrimbor|Celebrimbor]] and the guilds of Eregion forged the Three Elf-rings of highest craft: Narya, red as fire, Nenya, white as water, and Vilya, bright as air (II, 'Of Annatar'). They were made free of the Dark Lord's direct design — and so the three Keepers' fates became the hidden history of the whole age that followed; they would pass in the last hour to [[galadriel|Galadriel]], [[gil-galad|Gil-galad]] and [[elrond|Elrond]] to keep (II, 'Of the Rings of Power').",
      },
      {
        year: "S.A. 1600",
        title: "The One Ring",
        text: "In the fires of [[mount-doom|Mount Doom]], [[sauron|Sauron]] forged in secret the One Ring, and into it he put his cruelty, his will to dominate all life, and much of his own strength. Barad-dûr was completed the same year. When he set the Ring upon his finger, the bearers of the Three knew their works betrayed, and laid their rings aside; and [[celebrimbor|Celebrimbor]], understanding at last what his teacher was, hid the Three.",
      },
      {
        year: "S.A. 1693",
        title: "The War of the Elves and Sauron begins",
        text: "Furious, the Dark Lord made open war upon [[eregion|Eregion]]. The Three were sent away at once: Nenya to [[galadriel|Galadriel]], Vilya and Narya to [[gil-galad|Gil-galad]] at [[lindon|Lindon]]. The war between the Dark Tower and the West had begun, and the three Keepers were its quiet centre ever after.",
      },
      {
        year: "S.A. 1697",
        title: "The fall of Eregion",
        text: "Sauron's forces overran [[eregion|Eregion]] and broke the last of the Elves' craft-halls: [[celebrimbor|Celebrimbor]], master of the Three Rings' lore, held the pales of his own city to the end and died there (II, 'Of Annatar and the Rings of the Noldorim'); the smiths' works were burned, and the Two Trees' craft with them. The Doors of [[khazad-dum|Khazad-dûm]] were barred against the refugees and have not been opened since — only the deep-delves of the Dwarves still hold the old songs (II, 'Of the Dwarves'). And [[elrond|Elrond]], half-Elven of the blood of [[finarfin|Finarfin]], led the remnant west and founded the hidden refuge of [[rivendell|Rivendell]], last of the Elf-houses east of Sea, keeper of the Rings' lore and a house of healing and counsel for all the ages after (III, 'The Ring goes North'); in Elrond's halls at the Ford of Bruinen was it told that the Three alone were free of the One's taint, which is why they were never offered to the power of [[sauron|Sauron]] but passed instead into Elrond's keeping.",
      },
      {
        year: "S.A. 1700",
        title: "The fleets of Númenor come",
        text: "A great fleet sent from [[numenor|Númenor]] came up the coasts and took the invading armies in the rear, and [[sauron|Sauron]]'s power in the West was broken. But the Men of the West, once the Elves' friends, now returned as rulers and taxers of the coastlands; and the shadow of pride fell upon Númenor herself, little by little, as the years darkened.",
      },
      {
        year: "S.A. 1800",
        title: "The shadow falls on Númenor",
        text: "From this time the kings of [[numenor|Númenor]] governed the Men of Middle-earth as subjects and grew proud, and fear of death crept into their hearts. Those who still loved the Valar were called the Faithful, and were not loved in return; and the long life that was the West's gift waned on them, until it was but a little longer than the lives of lesser Men.",
      },
      {
        year: "S.A. 2251",
        title: "The Nine appear",
        text: "The nine mortal kings who had taken the Nine Rings and used them faded into shadow and became the Nazgûl, the Ringwraiths, most terrible of [[sauron|Sauron]]'s servants, first appearing in the world about this time. In [[numenor|Númenor]] the sceptre passed to kings who set the Valar's tongue aside, and the ships came home laden with the goods of subject lands.",
      },
      {
        year: "S.A. 3261–3262",
        title: "Ar-Pharazôn's armada",
        text: "When [[sauron|Sauron]] dared to style himself King of Men, the last king of [[numenor|Númenor]], [[ar-pharazon|Ar-Pharazôn]], rose in wrath and sailed against him with a fleet such as the world had never seen. The Dark Lord's servants melted away, and Sauron, reading the wind, came humbled before the king's throne — as a captive, to be carried to Númenor. It was his subtlest victory.",
      },
      {
        year: "S.A. 3262–3319",
        title: "Sauron in Númenor",
        text: "In the king's own seat of [[armenelos|Armenelos]] the captive went from counsellor to high priest, and poisoned all he touched: the White Tree was felled, the Faithful persecuted, and men were offered to [[morgoth-diminished|Morgoth]] in hope of endless life. At the last, against all warning, Ar-Pharazôn made ready a fleet to seize the deathless land of Aman itself — the Valar's realm — for his own.",
      },
      {
        year: "S.A. 3319",
        title: "The Akallabêth: the Downfall",
        text: "The armada beached upon the shores of Aman; and Ilúvatar himself changed the fashion of the world. The deeps opened, and [[numenor|Númenor]] — its fleets, its towers, and its king with all his host — was swallowed up, and the Fair Land was taken out of the made world: the round world's seas were bent, and only the straight road remained, for Elves and the chosen. [[sauron|Sauron]]'s fair house fell with the island; his spirit fled home to [[mordor|Mordor]] bearing the One — and never again could he take a shape that Men would call fair.",
      },
      {
        year: "S.A. 3320",
        title: "The Realms in Exile",
        text: "The Faithful, led by [[elendil|Elendil]] and his sons [[isildur|Isildur]] and [[anarion|Anárion]], escaped the ruin in nine ships and founded the Realms in Exile: Arnor in the North, and Gondor in the South, with the city of [[osgiliath|Osgiliath]] spanning the River, [[minas-morgul|Minas Ithil]] watching Mordor's fence, and [[minas-tirith|Minas Anor]] guarding the West. They brought with them a seedling of the White Tree and the seven Seeing-stones of Númenor, and the shards of Elendil's sword Narsil.",
      },
      {
        year: "S.A. 3429",
        title: "Sauron strikes the exiles",
        text: "Growing swiftly, [[sauron|Sauron]] attacked the new kingdoms: [[minas-morgul|Minas Ithil]] was taken and its stone lost, and the enemy pressed hard upon [[osgiliath|Osgiliath]] and the walls of the Sister-city. [[isildur|Isildur]] escaped down the River to his father in the North; [[anarion|Anárion]] held the walls of Gondor; and Elendil saw that neither realm could stand alone.",
      },
      {
        year: "S.A. 3430–3434",
        title: "The Last Alliance, and Dagorlad",
        text: "[[gil-galad|Gil-galad]] and [[elendil|Elendil]] formed the Last Alliance of Elves and Men — the last time Eldar and Edain would march under one banner — and with them came [[elrond|Elrond]] and [[cirdan|Círdan]] and every folk that dared. In the year 3434 the host crossed the mountains, and upon the plain of [[dagorlad|Dagorlad]] before the Black Gate met the great host of Mordor, and won through to the gates of the Dark Tower itself.",
      },
      {
        year: "S.A. 3434–3441",
        title: "The Siege of the Dark Tower",
        text: "For seven years the siege of [[barad-dur|Barad-dûr]] held in the ash-waste at its feet; [[anarion|Anárion]] was slain by a stone cast from the Tower. At the last [[sauron|Sauron]] himself came out, and upon the slopes of Orodruin the captains joined with him: [[elendil|Elendil]] and [[gil-galad|Gil-galad]], mightiest of Men and Elves of that age, wrestled him down and both were slain — and Sauron also was overthrown. [[isildur|Isildur]] cut the Ring from his hand with his father's broken sword; and the Second Age ended.",
      },
    ],
  },
  {
    id: "third",
    title: "The Third Age",
    span: "T.A. 1 – 3021",
    kicker: "The age of the Ring's long absence: the Watchful Peace, the Quests, and the War of the Ring.",
    events: [
      {
        year: "T.A. 2",
        title: "The Gladden Fields",
        text: "Marching homeward, [[isildur|Isildur]] was ambushed at the [[gladden-fields|Gladden Fields]] and his guard destroyed; the Ring betrayed him at the last moment, slipping from his finger as he swam, and an arrow found him. The One passed out of all knowledge into the mud of the Great River, and lay there more than two thousand years.",
      },
      {
        year: "T.A. 861",
        title: "Arnor is divided",
        text: "The North-kingdom had long been dwindling in people and in wealth, and in 861 Eärendur, last king of the undivided realm, died. His three sons divided Arnor between them: Amlaith, the eldest, took Arthedain in the north-west, where the old blood and the old allegiance were kept; Beleg took Cardolan in the south; and Valandur took Rhudaur, where the mountains closed in upon the hill-men (The Return of the King, Appendix B, 'The Tale of Years'; Appendix A, 'The North-kingdom and the Dúnedain'). The sons of one house were soon at odds over boundaries and the right of the whole realm, and the North was three kingdoms where one had been. Only Arthedain's line endured — down through the Dúnedain of the North and the Rangers of the wild, and at the last to [[aragorn|Aragorn]]; Rhudaur fell to the hill-men and to the [[witch-king-of-angmar|Witch-king]]'s agents, who came to the North some four centuries after this division, and Cardolan was emptied by plague and war until only the dead of the Barrow-downs kept its mounds.",
      },
      {
        year: "T.A. c. 1000",
        title: "The Wizards come over Sea",
        text: "About this time the Istari — the Wizards, Maiar sent by the West in the forms of old men — appeared in Middle-earth, to rally its peoples against the returning shadow, forbidden to match power with power. [[saruman|Saruman]] the White came first and settled in [[isengard|Isengard]]; [[gandalf|Gandalf]] the Grey came last, and loved the Free Peoples' smallest folk best.",
      },
      {
        year: "T.A. c. 1050",
        title: "The Shadow returns",
        text: "An evil presence crept into the fortress of [[dol-guldur|Dol Guldur]] in Greenwood the Great, which from then was called [[mirkwood|Mirkwood]] — and none yet guessed who sat there. In the same years the Periannath, the Hobbits, first appear in records of [[eriador|Eriador]], wandering westward with their waggons and their ponies.",
      },
      {
        year: "T.A. c. 1300",
        title: "The Witch-king founds Angmar",
        text: "The Lord of the Nazgûl reappeared in the North under the name of the [[witch-king-of-angmar|Witch-king]] and raised the realm of [[angmar|Angmar]] beyond the mountains, whose one purpose was the slow destruction of the Dúnedain of the North. For six hundred years the war gnawed the three kingdoms away, Cardolan and Rhudaur first, until only Arthedain was left.",
      },
      {
        year: "T.A. 1601",
        title: "The Shire is settled",
        text: "The Hobbits Marcho and Blanco obtained from the King of Arthedain leave to settle the lands between the Baranduin and the Far Downs; from that grant the Shire dates its own calendar — Year 1 of the Shire Reckoning. There the Hobbits grew into the most orderly and unwarlike corner of Middle-earth, and stayed so for more than fourteen hundred years.",
      },
      {
        year: "T.A. 1974–1975",
        title: "The end of the North-kingdom",
        text: "Fornost, last city of Arthedain, fell and its king fled to die at sea; the Witch-king's triumph in the North seemed complete. Then came the fleet of Gondor under Prince [[earnur|Eärnur]], and with the remnant of the North's men and the Elves of [[lindon|Lindon]] he destroyed the Witch-king's host at the Battle of Fornost. The Witch-king fled; and [[glorfindel|Glorfindel]], pursuing, cried the prophecy that no man would slay him, and that his fall would come at a woman's hand. The North-kingdom ended; its people dwindled to the Rangers and the hobbits of the Shire.",
      },
      {
        year: "T.A. 2002",
        title: "Minas Ithil falls",
        text: "The Nazgûl assailed the tower city of Minas Ithil by surprise and took it, and its Seeing-stone passed into the enemy's hands. Thereafter the Moon-city was called [[minas-morgul|Minas Morgul]], a place of horror at Mordor's gate; and the sister city was renamed [[minas-tirith|Minas Tirith]], the Tower of Guard, watching it ever after.",
      },
      {
        year: "T.A. 2063–2460",
        title: "The Watchful Peace",
        text: "[[gandalf|Gandalf]], suspecting what sat in Dol Guldur, went in secret and looked into its pits; the presence fled east, and for four hundred years the West had rest — the Watchful Peace. Men multiplied, the Hobbits spread and prospered, the Dwarves raised new halls. But in the year 2460 the shadow came back to Dol Guldur, stronger than before.",
      },
      {
        year: "T.A. 2463",
        title: "The White Council is formed",
        text: "The wise of Middle-earth — [[gandalf|Gandalf]], [[saruman|Saruman]], [[galadriel|Galadriel]], [[elrond|Elrond]] and others of lore — bound themselves in the White Council to watch and resist the shadow. They were already too late for one thing: in the same years, deep beneath the roots of the Misty Mountains, the creature [[gollum|Gollum]] had found a strange ring in the river mud, and had taken his 'birthday present' into the dark.",
      },
      {
        year: "T.A. 2510",
        title: "The Field of Celebrant, and the coming of the Rohirrim",
        text: "Gondor, assailed out of the east by wild horsemen and orcs combined, was cut off and nearly destroyed upon the Field of Celebrant — until from the North came [[eorl|Eorl]] the Young with the riders of the Northmen, and broke the enemy utterly. In thanks the grassy province of Calenardhon was given to his people for their own: the realm of [[rohan|Rohan]], the Riddermark, whose oaths to Gondor never broke.",
      },
      {
        year: "T.A. 2770",
        title: "Smaug the Golden",
        text: "The dragon [[smaug|Smaug]] descended upon [[erebor|Erebor]] the Lonely Mountain, drove out the Dwarves of Durin's line and fired the men of Dale, and took the hoard of the Kings under the Mountain for his bed. [[thror|Thrór]] and his folk fled into wandering; and when Thrór went to Moria's gate and was slain there by the Orc-king Azog, the Dwarf-Orc wars of the Misty Mountains began, ending at Nanduhirion with the Dwarves' vengeance won at terrible cost.",
      },
      {
        year: "T.A. 2850",
        title: "Gandalf in Dol Guldur",
        text: "In disguise, [[gandalf|Gandalf]] at last entered the fortress of Dol Guldur and found in its deepest dungeon [[thrain-ii|Thráin]], dying and mad, who gave him a map and a key: the last things of [[erebor|Erebor]]. And Gandalf learned what he had feared: the master of Dol Guldur was not a mere Nazgûl — it was Sauron himself, returned, gathering the Nine and searching the river-lands for the Ring that Isildur lost.",
      },
      {
        year: "T.A. 2890–2931",
        title: "Bilbo, and the coming of Aragorn",
        text: "In 2890 [[bilbo-baggins|Bilbo]] Baggins was born at Bag End in the Shire. In 2931 [[aragorn|Aragorn]] son of Arathorn was born — heir of Isildur, whose father was killed by orcs when the boy was two, and who was raised in [[rivendell|Rivendell]] under the name Estel, 'Hope', not knowing his own name or fate until his twentieth year.",
      },
      {
        year: "T.A. 2941",
        title: "The Quest of Erebor, and the finding of the Ring",
        text: "Gandalf, seeing war gathering from the north-east, sent [[thorin-oakenshield|Thorin]] and twelve companions — plus a burglar, [[bilbo-baggins|Bilbo]] — east to the [[erebor|Lonely Mountain]]. In the goblin-tunnels under the Misty Mountains Bilbo found a strange ring and won it from [[gollum|Gollum]] at a game of riddles; Smaug was slain by Bard of Dale; the Battle of Five Armies was fought and won; and in the same year the White Council assailed Dol Guldur and drove its master out — eastward, in secret, to [[mordor|Mordor]], where the foundations of war were already laid.",
      },
      {
        year: "T.A. 2951–3017",
        title: "The gathering of the shadow",
        text: "[[sauron|Sauron]] declared himself in Mordor and rebuilt the Dark Tower; the Nine came back to him. [[aragorn|Aragorn]] served the kings of the West in disguise under the name Strider, and in Lothlórien met [[arwen|Arwen]], plighting his troth; Bilbo adopted young [[frodo-baggins|Frodo]] and made him his heir; and Sauron's servants hunted the river-lands for the lost Ring, until under torment in Mordor Gollum spoke two words: 'Shire' and 'Baggins'.",
      },
      {
        year: "T.A. 3001",
        title: "The Farewell Party",
        text: "At his eleventy-first birthday feast [[bilbo-baggins|Bilbo]] vanished before the Shire's delighted eyes, leaving Bag End — and the Ring, against its will — to Frodo. Seventeen years it lay in a wooden chest before its nature came out; then Gandalf proved it the One Ring of Isildur's bane, and the hunt of the Nine turned toward the Shire.",
      },
      {
        year: "T.A. 3018",
        title: "The Ring leaves the Shire; the Council of Elrond",
        text: "On his fiftieth birthday Frodo set out from Bag End with the Ring on its chain, [[samwise-gamgee|Sam]], [[peregrin-took|Pippin]] and [[meriadoc-brandybuck|Merry]] overtaking him on the road; pursued by Black Riders to the Ford of Bruinen, he came wounded to [[rivendell|Rivendell]]. There the Council of Elrond met and resolved what none had dared: the Ring must go to the Fire of Doom, not to any hand that might wield it. Nine Walkers were chosen to set against the Nine Riders, and at midwinter they went south.",
      },
      {
        year: "T.A. 3019",
        title: "The breaking of the Fellowship",
        text: "In the snows of Caradhras, in the dark of Moria, the company lost its guide: before the Bridge of Khazad-dûm Gandalf faced the Balrog of Morgoth and fell into the abyss — 'Fly, you fools!' — and Aragorn led the remnant on. At Amon Hen the orcs of Isengard and Mordor fell upon them; Boromir died defending Merry and Pippin; and the Fellowship ended in three directions: Frodo and Sam to Mordor with the Ring; Merry and Pippin into the hands of orcs; Aragorn, Legolas and Gimli on the hunters' road.",
      },
      {
        year: "T.A. 3019",
        title: "The Riddermark, and Helm's Deep",
        text: "The three hunters overtook the orcs into [[rohan|Rohan]] and met Gandalf again — sent back from death as the White, chief of the Order now that [[saruman|Saruman]] had fallen; Aragorn was already in the land on Shadowfax while [[gimli|Gimli]] and [[legolas|Legolas]] followed the fords. In Rohan's darkest hour, with [[theoden|Théoden]] poisoned by [[grima|Grima Wormtongue]]'s counsels and Saruman's hosts at the walls, Gandalf rode the king out of his house; and at [[helms-deep|Helm's Deep]] the Deeping Wall was broken and the gate stormed, until at dawn Erkenbrand's horn sounded, the White Rider came down the hills, and the trees themselves — the Ents and their huorns — took the battle to Isengard's heart. 'The age of Anor is over, the age of Eärn has come': Saruman's power was spent in a night (IV, 'The Riders of Rohan'; V, 'The White Rider').",
      },
      {
        year: "T.A. 3019",
        title: "The Battle of the Pelennor Fields",
        text: "[[minas-tirith|Minas Tirith]] was besieged, its steward Denethor driven to despair by what he had seen in the palantír. At dawn the Rohirrim came, six thousand and more, singing as they charged down into the enemy: Théoden fell under his banner, avenged by [[eowyn|Éowyn]] and Merry, who between them slew the [[witch-king-of-angmar|Witch-king]] — not by the hand of man had he fallen. In the afternoon Aragorn's ships came up the River, and by night the field of [[pelennor-fields|Pelennor]] was won. But the Dark Lord still had armies to spare, and the Ring still burned in Sam's keeping.",
      },
      {
        year: "T.A. 3019",
        title: "The Black Gate opens",
        text: "While Frodo and Sam, guided by [[gollum|Gollum]] — whom Pity had twice spared — crawled through the dead marshes to Mordor's fence, the captains of the West struck where the Dark Lord's eye was fixed. Aragorn took the Paths of the Dead and freed Gondor's southern fiefs, and the fleets that came up the [[anduin|Anduin]] to the city's quays flew the King's banner. Thus out of least hope came the greatest rescue.",
      },
      {
        year: "T.A. 3019",
        title: "The Ring is destroyed",
        text: "On the twenty-fifth of March the host of the West stood before the Black Gate, outnumbered and holding, while above the plain flew two Hobbits in the last crawls of their road. In the shadow of the Ash-plain of [[gorgoroth|Gorgoroth]], at the Cracks of Doom, the Ring's burden came to its test: Frodo claimed it — and Gollum, biting the finger that bore it, toppled with his 'precious' into the Fire. The One was unmade; Barad-dûr fell; the Nazgûl perished in the air; Sauron passed away into a mere spirit of malice that can never again take shape.",
      },
      {
        year: "T.A. 3019",
        title: "The King is crowned in peace",
        text: "On May the first Aragorn was crowned before the walls of Minas Tirith — the hands of the king are the hands of a healer — and took the name Elessar; a seedling of the White Tree was found snow-high upon Mindolluin to replace the dead one. He wed [[arwen|Arwen]] Undómiel at midsummer, the choice of Lúthien's line renewed; Éomer took Rohan's throne; Gimli led Dwarves to rebuild the city's walls, and Legolas brought Elves to restore its forests.",
      },
      {
        year: "T.A. 3019",
        title: "The Scouring of the Shire",
        text: "In the autumn the four hobbits rode home and found the Shire scourged by ruffians under 'Sharkey' — Saruman, in his last mean revenge. The Shire was scoured again by its own: the ruffians broken at the Battle of Bywater, Saruman slain at the edge of the road by his own servant's knife. Sam planted the silver seedling of a mallorn where the Party Tree had stood, and the Shire was healed — well-tended, as all gardens are, by those who love them most.",
      },
      {
        year: "T.A. 3021",
        title: "The Grey Havens",
        text: "On the twenty-second of September Frodo rode from [[rivendell|Rivendell]] with Bilbo to the Sea — for his old wound, and the Ring's burden, had never truly healed in Middle-earth's air — and on the twenty-ninth, with Gandalf, [[elrond|Elrond]] and [[galadriel|Galadriel]], the Keepers of the Three and the Ring's last bearer sailed on the last ship from [[grey-havens|the Grey Havens]] into the West. With them passed the Three Rings, and their power. In Middle-earth the Third Age ended, and the dominion of Men began.",
      },
    ],
  },
  {
    id: "after",
    title: "After the Third Age",
    span: "the Fourth Age, the Age of Men",
    kicker: "What the books record of the years after the Ring: the last ships, the long fading, and the Red Book itself.",
    events: [
      {
        year: "F.A. 1 (S.R. 1422)",
        title: "The Fourth Age begins",
        text: "New calendars were set in Gondor and in the Shire; [[aragorn|Aragorn]]'s realm joined Arnor and Gondor again under one crown, with [[arwen|Arwen]] its Queen and [[elanor-the-fair|Elanor]] the Fair serving the Queen's household. In that first year of the Fourth Age the White Tree was planted in the Court of the Fountain at [[minas-tirith|Minas Tirith]] — a seedling of the old line that [[gandalf|Gandalf]] had found on the slopes of Mount Mindolluin after the King's crowning (The Return of the King, Book VI, ch. V, 'The Steward and the King'; Appendix B, 'The Tale of Years'). The same Tale of Years records the Shire declared to be under the King's protection, with a ban placed on the entry of Men — the one land the new king chose to leave to its own folk. The Elves passed slowly away down the last roads to the Sea, and the Ents sought their Entwives no more; the world was changing, and the change was in the direction of Men.",
      },
      {
        year: "F.A. 61 (S.R. 1482)",
        title: "Master Samwise passes over Sea",
        text: "Seven times Mayor of the Shire, and the Ring-bearer the Ring could never master — in the Tower of Cirith Ungol it had shown him a vision of a garden he might have made his own, and he had refused it (The Return of the King, Book VI, ch. i, 'The Choices of Master Samwise'), and Tolkien's letters add that Sam was never tempted to take the Ring for himself (The Letters of J.R.R. Tolkien, Letter 246) — Samwise the Gardener, now old, and widowed, and keeper of the Red Book, rode out from Bag End on his birthday and handed its keys to his eldest child, [[elanor-the-fair|Elanor]], and was last seen by Elves in the Tower Hills, going down to the Grey Havens (The Return of the King, Appendix B, 'The Tale of Years', S.R. 1482). In the Red Book it is said: he passed into the West. The book itself stayed in the Shire: after him it was kept by his descendants, the Fairbairns of the Towers, and a copy of it — the Thain's Book — was made in Gondor by the King's scribe Findegil (The Fellowship of the Ring, Prologue, 'Note on the Shire Records').",
      },
      {
        year: "F.A. 120",
        title: "King Elessar lays down his life",
        text: "After a reign of a hundred and twenty years [[aragorn|Aragorn]] felt the gift of long life grow dim, and yielded it up as the kings of Númenor had done of old, voluntarily and without fear. [[arwen|Arwen]] said to her children that no less grief would have come to them had their father been lesser; Eldarion took up the Crown; and Arwen went north alone to Lothlórien, now deserted of its folk.",
      },
      {
        year: "F.A. 120",
        title: "Legolas sails, and Gimli with him",
        text: "After the King's death Legolas, hearing the cry of the gulls he had long refused, built a grey ship in Ithilien and sailed down Anduin and over Sea; and with him, unbidden but welcome, went Gimli the Dwarf — it is said the only Dwarf ever permitted to sail to the Undying Lands, for the love of [[galadriel|Galadriel]] and of his friend.",
      },
      {
        year: "F.A. 121",
        title: "Arwen dies in Cerin Amroth",
        text: "In the winter of the year after the King's death, [[arwen|Arwen]] came back to the fading city of Caras Galadhon and to the hill of Cerin Amroth, where she and Aragorn had plighted their troth long before; and there she laid herself down upon the grass and died. With her went the last light of the Half-elven in Middle-earth; and it is said the mallorn-trees of Lórien never grew again in that land.",
      },
      {
        year: "The years after",
        title: "The dominion of Men",
        text: "What the Red Book tells ends with its own keeping: the fading of the Elves, the closing of the straight road, and the slow victory of Men — who forget much, and remember in story. This site is that book's library, and every name in it is a door back into the story; of our own day nothing is written here, for the book belongs to the ages it kept.",
      },
    ],
  },
];
