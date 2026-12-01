// Watching guide: scene-by-scene companion to The Lord of the Rings: The
// Fellowship of the Ring (2001), against the book's chapters 1–12 and Book
// II chapters 1–10. The scene numbers follow the film itself — each scene
// carries what happens on screen, what Tolkien wrote, and what the film
// changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "A long-expected party",
    lede: "Three thousand years of history in ten minutes, and one hobbit's birthday that ends the Third Age's long afternoon.",
    scenes: [
      {
        title: "The world is changed",
        paras: [
          "Galadriel's voice opens the story over the war that ended the Second Age: the Last Alliance of Elves and Men against Sauron, the Dark Lord's Ring cut from his hand by the dying stroke of Isildur — and Isildur, standing over the fire that would unmake it, refusing. “It is precious to me,” the book's Isildur writes, “though I buy it with a great pain.” Then the betrayal the Ring had in it all along: an ambush at the Gladden crossings, the Ring slipping off a drowned finger, and three thousand years of it lying dark under the Misty Mountains until a cave-dwelling creature named Gollum picked it up, and a hobbit named Bilbo Baggins found him and took it, “for myself, for my very own”. “The world is changed,” Galadriel begins, and means every word.",
        ],
        book: "The book keeps none of this as a prologue: the Last Alliance is Appendix B of The Lord of the Rings, the detail of Sauron's Ring being cut from his hand is “Of the Rings of Power” in The Silmarillion, and Bilbo's finding is told as a fireside story in chapter 1. The film collapses all of it into ten narrated minutes so the audience can start at the same page its narrator starts on.",
        screen: "Galadriel's framing voice is the film's invention; the book opens in Hobbiton. Everything the prologue states is Tolkien's own record — the film just says it aloud, before the reader could know it.",
      },
      {
        title: "Eleventy-one",
        paras: [
          "The Shire, sixty years after the dragon: a party in a field of tents, and a birthday with a twist — Bilbo Baggins is one hundred and eleven, his young cousin Frodo thirty-three, and the fireworks are Gandalf's. Bilbo's speech is the year's scandal, delivered with the good manners of a landslip: “I don't know half of you half as well as I should like; and I like less than half of you half as well as you deserve.” And then the trick: he stands in his own front garden, bids the assembled Shire a very good evening, and vanishes.",
        ],
        book: "Chapter 1, “A Long-expected Party”, nearly word for word: the speech is the book's own, quoted whole, and the vanishing trick is Bilbo's Ring, used for a joke in front of several hundred witnesses — which is the book's one small sin, and the film's whole alarm.",
        screen: "The film trims the book's party (the gifts, the relatives, the Sackville-Bagginses' spoons) and films Bilbo's exit the way the book never dared: from inside, one hobbit stepping out of a crowded room into the dark of Bag End, taking his shadow with him.",
      },
      {
        title: "“Do not take me for some conjurer of cheap tricks”",
        paras: [
          "In Bag End's hall, in the dark, Gandalf and the old hobbit have the talk they have been avoiding. Bilbo wants to leave the Ring behind and be off at last — “I want to see mountains again, mountains, Gandalf!” — and then, at the round green door, his hand closes on his waistcoat pocket. The wizard's voice goes low and fills the room: “Bilbo Baggins! Do not take me for some conjurer of cheap tricks.” Bilbo wakes as from a bad dream, leaves the ring lying on the mantel, and walks out to his journey and his elves.",
        ],
        book: "Chapter 1's ending, kept beat for beat: Bilbo's going-away, the hesitation at the gate, and Gandalf quietly overbearing him — “If you say that again, I shall lose my temper” in the book is “Do not take me for some conjurer of cheap tricks” on screen. The book's Bilbo leaves Frodo a letter and the Ring by way of an afterthought; the film makes the leaving a struggle.",
        screen: "What the film adds is the Ring's grip made visible: Bilbo's eyes go strange, the room goes dark, and the moment plays as possession rather than fussiness. The book's Bilbo is one of the few creatures ever to hand the Ring over of his own will; the film lets the audience see what that costs.",
      },
      {
        title: "The wizard's war",
        paras: [
          "Cut away from the Shire: Gandalf rides to Isengard to ask Saruman the White, head of their order, about the ring he has found. What he finds is a betrayal years deep. Saruman shows him the Great Eye seen in a palantír, the Nine risen from their graves, and the ring in Frodo's pocket: “Your love of the Halflings' leaf has clearly slowed your mind.” His counsel is the war the world is already fighting: “We must join with Sauron. It would be wise, my friend.” Gandalf's answer is the film's most quoted: “Tell me, friend — when did Saruman the Wise abandon reason for madness?” What follows is a duel on the slopes of Orthanc, and the Grey Wizard captive on the tower top, in the rain, with a moth for a messenger.",
        ],
        book: "None of this is shown in The Fellowship of the Ring: Gandalf's capture at Orthanc is told afterward, in one of the Council of Elrond's long retrospective speeches. The book keeps its wizard-wars offstage; the film stages them, and adds the palantír-session, the moth, and the eagle.",
        screen: "The betrayal is film-built from true bones — Saruman's fall, his treachery to Gandalf, and the lost palantír of Orthanc are all Tolkien's, revealed at the Council and in the later books. Showing it here gives the first act a villain while Sauron is still an eye.",
      },
      {
        title: "The Shadow of the Past",
        paras: [
          "Gandalf comes home by night, sits down in Bag End, and does what he has put off for seventeen years: he throws the Ring into the fire. In the heat, letters crawl up the gold band — a tongue of Mordor, two lines that Frodo cannot read. Gandalf recites them anyway, quietly, in the Black Speech: “One Ring to rule them all, One Ring to find them, One Ring to bring them all, and in the darkness bind them.” It is the One Ring, lost and found, and it wants to be found. “This is Isildur's Bane,” the wizard tells him. And Frodo Baggins, gardener's master and party guest, understands what the world will now ask of him.",
        ],
        book: "Chapter 2, “The Shadow of the Past”, the best-kept scene of the first half: the fire, the letters, the rhyme — all book. The film compresses the book's history (Gollum's long murder-tale, the years of plans) into one breathless night; the book's Gandalf spent seventeen years gathering proof, and says so.",
        screen: "The Gollum backstory is kept as Gandalf's telling — “for five hundred years it poisoned his mind” — trimmed from the book's chapter-length account. The book adds what the film keeps for the Council: that Gandalf read Isildur's own scroll in the archives of Minas Tirith.",
      },
      {
        title: "Confound it all, Samwise Gamgee",
        paras: [
          "Morning, and a wizard's justice: Sam Gamgee, caught under the window with his ear against it, is sentenced to the worst punishment Gandalf can devise. “Confound it all, Samwise Gamgee!” — eavesdropping has a price, and the price is that he shall go too, all the way to Rivendell, and see the elves' country with his own eyes. And so two hobbits walk out of Hobbiton in the sun, one carrying the fate of the world in a coat pocket and the other carrying a frying pan, and the road goes ever on.",
        ],
        book: "Chapters 2 and 3: Sam is caught eavesdropping and sent with Frodo as punishment, exactly as filmed, down to Gandalf's relish. The book's road is longer — months of preparation, a false start in disguise, a load of errands — which the film spends on horror instead.",
        screen: "The film drops the book's elaborate secrecy (the plan to move quietly, the appearances kept up) and lets the journey start as an open walk into terror. Sam's line about cutting the grass under the window is film comedy laid over book fact.",
      },
    ],
  },
  {
    title: "The road to Bree",
    lede: "The first of the Nine crosses their path, and the Shire's hedges stop being a wall.",
    scenes: [
      {
        title: "The first Rider",
        paras: [
          "Evening on the lane: a hooded horseman out of nowhere, and the horse's breathing is wrong. Frodo's hand goes to the ring in his pocket and something in him wants to put it on; the rider turns his hidden face toward him, sniffing the air, and asks after “Baggins”. Sam's hand hauls the ring away. The rider rides on, and the two hobbits lie in the ditch until the dark stops moving.",
        ],
        book: "Chapter 3: a Black Rider does stop by Frodo on the lane, sniffing, asking after “Baggins”, while Frodo fights the urge to slip the Ring on. Nearly everything in the scene is book; the film's rider is simply closer, and worse.",
        screen: "The book's Riders are felt, not seen, for pages; the film gives the first one one long shot of a faceless cowl bending down. The “Baggins? Shire?” questions are the book's own words heard as a hiss.",
      },
      {
        title: "Corn, carrots, and the ferry",
        paras: [
          "Farmer Maggot's crops, a stranger's shout, and two familiar hobbits erupting from the corn — Merry and Pippin, raiding the farm and treating the end of the world as a lark: “Run, Frodo!” The Black Riders come to the fields after them, and the chase ends on the Bucklebury ferry, the four of them poling across black water while the last rider's horse swims the river behind them.",
        ],
        book: "Chapter 4 and 5's edges, rearranged: Farmer Maggot is the book's own, kind and unafraid of Black Riders, and Merry and Pippin really are waiting for Frodo at Crickhollow — but by conspiracy, not by chance in a cornfield. There is no ferry chase; the book's Buckland crossing is quiet.",
        screen: "The cornfield jump and the swimming Rider are invented, and they set the film's rule for the Shire: no hedge holds them. The book's Riders keep to roads; the film's cross water.",
      },
      {
        title: "At the sign of the Prancing Pony",
        paras: [
          "Bree: gates, guards, the bustle of Men, and the Prancing Pony's crowded parlour, where Frodo introduces himself as “Mr. Underhill”. The party is going well until Pippin gets up to tell the story of Bilbo's vanishing act, and Frodo — one jump, one stumble, one open palm — finds the Ring on his finger and the room gone black. The Eye turns toward him. Then a hand takes his shoulder, and a hooded ranger leans down: “You draw far too much attention to yourself, Mr. Underhill.”",
        ],
        book: "Chapter 9, “At the Sign of the Prancing Pony”: the name Underhill, the song, the vanishing at the table, and the stranger's rebuke are all book — in the book Frodo sings and vanishes deliberately to cap Pippin's tale, and a grim ranger named Strider asks for a word with him after. The blackout-with-the-Eye is the film's.",
        screen: "Butterbur the landlord keeps his book role of genial forgetfulness — his undelivered letter is the film's ticking clock too. The film's Frodo falls and slips the Ring by accident; the book's Frodo does it on purpose and is ashamed for a week.",
      },
      {
        title: "Not nearly frightened enough",
        paras: [
          "Night, and a room above the stable-yard: four hobbits in four beds, and a ranger who will not sleep. The door bursts in, the cloaks come through the windows, and the beds are slashed to shreds — empty. “Are you frightened?” Strider asks Sam, level as a surgeon. “Yes.” “Not nearly frightened enough. I know what hunts you.” At dawn he has them out of Bree, off the road, and into the wild, with the Riders' shrieks behind the hedge for the last time in the Shire's hearing.",
        ],
        book: "Chapter 10, with one large transplant: the slashing of the empty beds happens in the book at Crickhollow, a night later, and in Bree the Riders break the gate after the birds have flown. The “not nearly frightened enough” exchange is the book's own, in the book's parlour scene.",
        screen: "The film gives the attack to Bree's night to make one scene of it, and stages the Riders as spectres materialising out of dark air. The book's Strider is grimmer and funnier — his rule is that nobody sleeps, his breakfast is instant, and his contempt for the enemy's manners is a running joy.",
      },
    ],
  },
  {
    title: "Strider and Rivendell",
    lede: "A knife in the dark, a river answered, and a council that ends with nine walking into Mordor's weather.",
    scenes: [
      {
        title: "Second breakfast, and Weathertop",
        paras: [
          "On the road the ranger walks them ragged, and Pippin audits the arrangements: they have had breakfast, yes, but what about second breakfast? What about elevenses, luncheon, afternoon tea, dinner, supper? An apple arrives, then another, thrown from a ranger who has no patience with hobbit timetables. Then the land opens into ruin: Weathertop, a hill crowned with the ring of a broken tower, and on its top, around a small fire, Sam asks Aragorn for a tale — the old song of Gil-galad — and gets, instead, the Riders. Five of them walk into the firelight, and Frodo, terror forcing the Ring on, sees their true shapes: nine white crowns of a kingdom that fell, once men, great kings of men, made slaves. Their chief stabs him with a long, cold knife and the world goes out like a candle. Aragorn with a torch puts the Riders to flight and burns the wraith-flesh where he can.",
        ],
        book: "Chapters 11 and 12: the hobbit-meal comedy and the Weathertop attack are both book, though the film makes them neighbours. In the book Frodo strikes the chief with his own little dagger, and the wound is made by the Morgul-blade; the film keeps the blade and gives the fight to Aragorn's torch. Gil-galad's song — a snatch of which Sam quotes — the film drops, along with most of the book's verse.",
        screen: "The Riders' seen-forms, wearing crowns over death, are the film's visualization of the book's uncanny. Aragorn's lore speech (“They were once men, great kings of men”) is film-written, compressing the appendix history into four sentences at a campfire.",
      },
      {
        title: "Arwen, and the ford",
        paras: [
          "Frodo is fading on Aragorn's shoulder when a rider comes down the trail — an elf-maid, who looks at the ranger a long moment: “What's this? A Ranger caught off his guard?” Arwen carries the dying hobbit herself on the white horse Asfaloth, the Nine riding her down to the river-ford below Rivendell. “Give up the halfling, she-elf!” — and her answer is the film's best line of defiance: “If you want him, come and claim him.” They come. She speaks a word in Elvish at the flood, and the river rises in white horses, and the Nine are swept away.",
        ],
        book: "Chapter 12, “Flight to the Ford”: the ford, the fading, the Nazgûl's boast and the flood that drowns them are the book's — but the rider is Glorfindel, an elven-lord of the First Age, and Frodo rides the last miles himself, drawing the Riders on by his own courage. The flood is raised by Elrond and Gandalf together, unseen.",
        screen: "Arwen replaces Glorfindel — the films' most argued swap — and the film gives her the rescue, the river, and a romance thread the book never wrote. “If you want him, come and claim him” is film-written and has outlived most of the trilogy's dialogue.",
      },
      {
        title: "Rivendell",
        paras: [
          "Frodo wakes in a bright room to a voice through the swirl of sleep — “You are in the house of Elrond, and it is ten o'clock in the morning, on October the twenty-fourth, if you want to know” — and then to a face he thought he had seen the last of: “Bilbo!” The reunion is spoiled only by old Bilbo's eyes going strange when the Ring comes near — he lunges for it, apologizes, and is grieved for it — and by Gandalf's tale, told on a balcony, of where he was: “I was delayed.” Frodo, healing, hears Aragorn singing in the dusk a lament in Elvish — the Lay of Lúthien — and asks who the woman in it is. “She is Arwen Undómiel,” he says, and it is not the whole of the answer.",
        ],
        book: "Chapters 12 and Book II, 1: the healing, Bilbo's reunion, and Bilbo's little lunge toward the Ring are book — the book calls the feeling a strange sensation, and Bilbo the only creature to give the Ring up twice. Gandalf's “delayed” is his own dry word for Orthanc. The Lay of Lúthien is the book's, sung in the hall at night.",
        screen: "The film moves the song outdoors, aims it at Arwen, and starts the romance the trilogy builds its second film on. The book's Arwen is a presence, barely a character; the film makes her a choice.",
      },
      {
        title: "The Council of Elrond",
        paras: [
          "The chapter every reader remembers, kept whole in spirit: Elves, Dwarves, Men and a Ring on a plinth. Boromir of Gondor takes it up and is staggered by a dream-verse — “Seek for the Sword that was broken” — and defends what he finds: “It is a gift. A gift to the foes of Mordor.” Gimli takes an axe to it and rebounds. Gandalf tells of Saruman's treachery — “I was delayed” — and Elrond tells of the war three thousand years old: “I was there, Gandalf. I was there three thousand years ago, when Isildur took the Ring. I was there the day the strength of men failed.” The Ring cannot be used, hidden, or sent away; it can only be destroyed, in the Mountain of Fire where it was made. Silence. Then a small voice from the ring of the mighty: “I will take the Ring, though I do not know the way.”",
        ],
        book: "Book II, chapter 2, “The Council of Elrond”, compressed from sixty pages to ten minutes and faithful: Boromir's dream, the counsel of despair, Gandalf's tale, and Frodo's offer are the book's own order and, often, the book's own words. The book's council is longer because it carries the backstory the film already showed at Isengard.",
        screen: "The film's additions are staging: Boromir's temptation at the plinth, the axe-blow, and the Eye's flash of menace. Aragorn's sword is shown broken here and reforged for the road.",
      },
      {
        title: "Nine companions",
        paras: [
          "The Fellowship walks out of Rivendell in the morning light: Frodo, Sam, Merry and Pippin; Gandalf; Aragorn; Boromir of Gondor; Gimli the Dwarf; Legolas of the Woodland Realm. Elrond's blessing names it: “Nine companions. So be it. You shall be the Fellowship of the Ring.” Pippin's answer is the trilogy's last laugh for a long while: “Great. Where are we going?”",
        ],
        book: "Book II, chapter 3, “The Ring Goes South”: the company is the book's own nine, but the book forms it by council and consent — Elrond picks the walkers, and Merry and Pippin force themselves in at the last minute over the Council's objections, which the film turns into comedy and keeps in spirit.",
        screen: "The oath, the montage, and the leaving-in-one-shot are film ceremony. The book's departure is drab, cold and wet, three days of scouting ahead — the film prefers an icon.",
      },
    ],
  },
  {
    title: "The Ring goes south",
    lede: "A mountain that hates them, a door that wanted a password for six hundred years, and the mines of Moria.",
    scenes: [
      {
        title: "Caradhras",
        paras: [
          "The Redhorn Gate in winter: a pass between peaks with the sky for a ceiling, and weather with a will in it. Snow buries the company chest-deep; Boromir carries the hobbits and, falling, lets the Ring ring in the snow until Frodo snatches it back — to the whole company's silent notice. Black birds wheel and vanish southward — “Crebain from Dunland!” — and the choice nobody wants gets made for them: the pass is closed against them by more than winter, and the road under the mountain is left. Boromir names his fear plainly, that they go into a place of darkness where the Dwarves died; Gandalf: “We have but one choice”; and Frodo, when asked, gives it: “We will go through the mines.”",
        ],
        book: "Book II, chapter 3: the storm on Caradhras is the book's, snow and drift and turning back, and the book keeps the weather's cause an open question — Caradhras is evil, or Saruman's doing, or neither. The Ring in the snow is book; Frodo's grabbing it back and the company's glance are too.",
        screen: "The film settles the book's open question: Saruman chants the storm, lightning for a voice. The crebain spies are the film's scouting alarm. The book's Moria debate is a council of grown-ups arguing geography; the film's is Frodo's quiet vote against the fear.",
      },
      {
        title: "Speak, friend, and enter",
        paras: [
          "Night in the firs, and the howls are real: Wargs and riders, driven by the enemy, are on the road to Moria's gates, and the company defends a rock in the dark until the wolf-light dies. At the wall of the mountains, Gandalf finds the West-gate — invisible by day, silver-line by moon — and reads the ring of letters around its arch: “The Doors of Durin, Lord of Moria. Speak, friend, and enter.” He tries every tongue he owns; the door stays shut until Merry, asking the simple question — what's the Elvish word for friend? — lets the wizard answer himself: “Mellon.” The stone parts on the night-black of a flooded stair. And in the black water of the pool, something with tentacles has been waiting: the Watcher seizes Frodo at the threshold, the company fights it off, and it collapses the doors behind them, closing the way home with a noise like a mountain clearing its throat.",
        ],
        book: "Book II, chapter 4, “A Journey in the Dark”, kept almost whole: the Warg attack is the book's (moved from the gate's first night to the road), the door's riddle is verbatim book, “Mellon” and Merry's question are the book's own, and the Watcher in the Water seizes the company at the door exactly as filmed. The book's Watcher takes Bill the Pony's dignity with it — the film simply loses the pony.",
        screen: "The film's Watcher is one monster with one appetite; the book's is a horror with too many limbs to count. Bill the Fox and the pony's goodbye are casualties of the film's pace.",
      },
      {
        title: "The mines of Moria",
        paras: [
          "Three dark days' walk in the film's telling, a maze of vast halls under a dead kingdom. Frodo senses something following — Gollum, who has smelled the Ring out of the mines' every crack — and Gandalf tells him the trilogy's kindest sentence: “Do not be too eager to deal out death in judgement… All we have to decide is what to do with the time that is given us.” Then Pippin, bored, tips a skeleton and a bucket into a well, and the drums answer. “Fool of a Took!” The company runs the halls to a chamber of bones and a white slab: Balin, Lord of Moria, and the last book of his colony — “They have taken the Bridge and the Second Hall… We cannot get out.” The door the drum-beat comes through opens on the orc-host, and on something worse: “They have a cave troll!” The fight is knives and axes and the troll's club, and Gandalf's fire, and flight — “Swords are no more use here” — with the whole mountain howling behind.",
        ],
        book: "Book II, chapter 4, nearly whole: the well-noise (in the book it is a dropped stone), the drum-beats, Balin's tomb, the book of Mazarbul quoted verbatim — “We cannot get out” — the orc-raid, the troll, and Gandalf's judgement sentence are all Tolkien's. The book's Moria is a week's journey; the film compresses it to one night's terror.",
        screen: "The cave-tight staging of the troll fight is film spectacle; the book's troll is killed by Sam's stroke as the company is rescued by Gandalf's light. The film's Gollum is a shadow glimpsed, which is exactly the book's arrangement — he follows them in, and says so later.",
      },
      {
        title: "The Bridge of Khazad-dûm",
        paras: [
          "The flight ends at a stairway of fire: the Balrog, a shadow of flame with a whip, comes out of the dark of the world, and the company runs for the narrow bridge that crosses the abyss. Gandalf stands on the span and forbids it — “YOU SHALL NOT PASS!” — the mountain splits under his staff, the bridge cracks, and the Balrog falls. The whip-tail takes the wizard down with it. He holds the bridge-edge one breath: “Fly, you fools!” — and is gone. Aragorn hauls the company out of the burning hall into daylight, and Boromir is the one who has to carry the news in his face.",
        ],
        book: "Book II, chapter 4's ending, kept to the word almost: the Balrog, the bridge, the counter-spell, the whip. The book's Gandalf says “You cannot pass”; the film's “You shall not pass” has become the line the world knows. “Fly, you fools!” is book-verbatim.",
        screen: "What the film adds is scale — the fires, the falling fight, the forty-second drop — and one cut the book refused: the book keeps Gandalf's fall offstage, one yell and then grief. The film's grief, in the woods beyond the gate, is the scene the whole audience remembers.",
      },
    ],
  },
  {
    title: "The breaking of the fellowship",
    lede: "The golden wood, the river, and a hill where nine become two.",
    scenes: [
      {
        title: "Lothlórien",
        paras: [
          "Grief, and a forest of silver that stops it: Lórien, the Golden Wood, where time runs slow and the Lady Galadriel looks at each of them in turn and finds the inside. To Frodo she shows the mirror of water, and in it he sees what the Ring sees: fire, smoke, a wheeling Eye, the Shire in chains, Bag End dug into slag. “I know what it is you saw,” she says, “for it is also in my mind.” Her own temptation is the film's quiet summit — she offers to take the Ring, describes herself as its queen, and then lets it go: “I pass the test. I will diminish, and go into the West, and remain Galadriel.” Her parting gift is a phial of her fountain's light: “May it be a light to you in dark places, when all other lights go out.”",
        ],
        book: "Book II, chapters 6–8, compressed into one night: the mirror scene, Galadriel's temptation and refusal, and the gifts are the book's own — the phial is Frodo's book-gift, with the film's blessing words close to Tolkien's. The book's Lórien is days of rest, songs, and laws (Gimli's blindfold quarrel, quietly comic); the film spends one night on the wood and one line on the Dwarf's heart being changed.",
        screen: "The film adds Galadriel's test as a scene of its own — the book's refusal is one cold sentence over a page — and films the Eye in the mirror as the trilogy's first full look at Sauron.",
      },
      {
        title: "The Great River, and the Argonath",
        paras: [
          "South by water, in three boats, past the walls of the Argonath — two colossal kings, carved in stone on either shore, arms raised in warning. “Long have I desired to look upon the kings of old,” Aragorn says, “my kin.” The company lands at Parth Galen, a green lawn above the falls, where Boromir's unease stops hiding: “A shadow and a threat has been growing in my mind.” Upstream, unnoticed, a small boat with a thin shadow paddles after: Gollum, faithful to the Ring at any distance.",
        ],
        book: "Book II, chapter 9, “The Great River”: the Argonath, the landing at Parth Galen, and Gollum trailing the boats are the book's own, down to Boromir's growing restiveness. The book's river runs with pages of geography and worry; the film runs it with one tracking shot.",
        screen: "The film gives Aragorn the kings-of-old line at the gates his ancestors built. The book's break of the Fellowship is still a secret here — the film lets Legolas say the dread out loud, a day early.",
      },
      {
        title: "The breaking",
        paras: [
          "Boromir follows Frodo up the hill, and asks for the Ring with every honourable lie he owns: use it, save your city, a captain's need. “It should be mine. Give it to me! Give it to me!” — and Frodo runs, and puts it on, and the hilltop becomes a tower of fire and one Eye, and he takes it off and runs. Boromir sits down in the leaves and weeps: “What have I done?” The Uruk-hai come out of the forest at the lawn; Boromir stands over Merry and Pippin with the horn of Gondor until the arrows take him, one by one by one. Aragorn comes to him where he has fallen, and Boromir keeps his last word for it: “I would have followed you to the end… my brother. My captain. My king.” “Be at peace, son of Gondor,” Aragorn says, and sends the boat down the falls with the bows and the shield on it, the Send-up done as Men do it no more.",
        ],
        book: "Book II, chapter 10, “The Breaking of the Fellowship”: Boromir's attempt on the hill is the book's, nearly word for word, and his death is the book's own — he falls defending Merry and Pippin, confessed and forgiven, and his funeral-boat goes over Rauros with the elven-gifts laid on it. The book's attack comes hours later, in the woods; the film brings it to the lawn.",
        screen: "Lurtz, the Uruk captain, is invented, and with him the single combat that finishes Boromir. The film's Boromir dies in Aragorn's arms; the book's dies alone with Merry and Pippin carried off, which is crueler and quieter.",
      },
      {
        title: "Two futures",
        paras: [
          "Frodo, on the seat of sight, has seen what the Ring would make of the world, and decides the only sane thing: to go to Mordor alone, and unhook the boat, and push off. Sam is at the water's edge before the boat is ten feet out, chest-deep, drowning on his feet: “I made a promise, Mr. Frodo. A promise. Don't you lose him, Samwise Gamgee” — Gandalf's words, and Sam's law. Frodo hauls him in, and the last shot of the film is the two of them rowing east, small on the water, with the Mountain of Fire red on the horizon of the world.",
        ],
        book: "Book II, chapter 10's ending, kept whole: Frodo's solitary departure, Sam's wading — “Coming, Mr. Frodo! Coming!” — and the rescue. The book ends with the two of them standing on the far bank, with the orcs between them and the Ring; the film ends with the boats gone and the mountain waiting.",
        screen: "The film trims the book's bitter arithmetic — Frodo leaving to save his friends, not to abandon them — into one silent decision, and adds the Mount Doom vista. The promise is Sam's, but the words are Gandalf's, and the film says so.",
      },
    ],
  },
];

function note(kind, text) {
  return `<div class="reading-help ${kind}"><span class="reading-help-tag">${kind === "screen" ? "on screen only" : "in the book"}</span><p>${esc(text)}</p></div>`;
}

function sceneHtml(scene, n) {
  const num = `<span class="reading-ch-num">${n}</span>`;
  const paras = scene.paras.map((p) => `<p>${esc(p)}</p>`).join("");
  return `
    <details class="reading-chapter">
      <summary>${num}<span class="reading-ch-title">${esc(scene.title)}</span></summary>
      <div class="reading-ch-body">${paras}${note("book", scene.book)}${note("screen", scene.screen)}</div>
    </details>`;
}

function partHtml(part, start) {
  return `<section class="reading-part"><h2>${esc(part.title)}</h2><p class="reading-part-lede">${esc(part.lede)}</p>${part.scenes
    .map((s, i) => sceneHtml(s, start + i))
    .join("")}</section>`;
}

export async function renderWatchingLotr() {
  saveHub("/guide/watching-lotr", "Watching guide");
  setTitle("The Fellowship of the Ring on screen — watching guide");
  setDescription("Film one of three: The Lord of the Rings — The Fellowship of the Ring (2001) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the first film of the larger tale, taken a scene at a time</p>
      <h1>A watching guide to The Fellowship of the Ring</h1>
      <p class="desc intro">The first film of The Lord of the Rings — The Fellowship of the Ring (2001) — scene by scene against the book it comes from (chapters 1–12 and Book II, chapters 1–10). The Hobbit films have their own guides: <a href="/guide/watching">film one</a>, <a href="/guide/watching-2">two</a> and <a href="/guide/watching-3">three</a>. This page covers the first LOTR film only; <a href="/guide/watching-lotr-2">The Two Towers is here</a> and <a href="/guide/watching-lotr-3">The Return of the King is here</a>. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, start to finish.</p>
      <p class="center quiet"><button type="button" class="details-toggle" id="watching-toggle">open every scene</button></p>
      ${parts.reduce(([html, n], p) => { html += partHtml(p, n); return [html, n + p.scenes.length]; }, ["", 1])[0]}
    </div>`;
  const toggle = document.getElementById("watching-toggle");
  toggle?.addEventListener("click", () => {
    const open = toggle.textContent.trim().startsWith("open");
    document.querySelectorAll("#content .reading-chapter").forEach((d) => { d.open = open; });
    toggle.textContent = open ? "close every scene" : "open every scene";
  });
}
