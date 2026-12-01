// Watching guide: scene-by-scene companion to The Hobbit: An Unexpected
// Journey (2012), against the book's first six chapters. The scene numbers
// follow the film itself — each scene carries what happens on screen, what
// Tolkien wrote, and what the film changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "Bag End",
    lede: "The Shire, one long morning sixty years after the dragons: a birthday, a wizard, thirteen dwarves, and a hobbit who says no.",
    scenes: [
      {
        title: "A party morning, and the fall of Erebor",
        paras: [
          "The film opens not on the quest but on its echo. In Bag End, an old Bilbo scribbles the first page of his memoir — “There and Back Again” — while hobbits hammer up party tents outside: it is the morning of his birthday, and young Frodo, sent off to catch Gandalf on the road, leaves his uncle to his memories. “I told you everything,” old Bilbo murmurs to the boy. “I told Frodo everything. Everything… almost.”",
          "His narration carries us far away and long back, to the Lonely Mountain in its glory: the dwarves of Thrór’s line digging deeper than any people before them, the town of Dale rich and loud at the mountain’s feet, and the Arkenstone, the great jewel, found at the heart of the hill. But the gold works on the old king like a fever — the film shows Thrór hoarding and darkening before any dragon comes. Then Smaug descends out of the north: fire on Dale, the mountain taken, dwarves streaming out of the gate in a blizzard of ash while young Thorin, a prince with a sword, sees his grandfather’s greed and his people’s ruin in a single night. Exile follows, under Thorin’s lead, in the Blue Mountains far to the west.",
        ],
        book: "The book’s first chapter tells the fall in a handful of sentences: Smaug sacked hall and town, and the survivors went into exile. The fuller history — how Thrór died at Moria’s gate, how Thráin wandered and vanished — lives in Appendix A of The Lord of the Rings. The visible “dragon-sickness” of Thrór, the burning gate, and the flight under Thorin’s lead are the film’s staging, and the film squeezes the gap between the fall and the quest from about 170 years down to a single lifetime — no dwarf in the company was alive to see the mountain fall in the book.",
        screen: "The whole frame — Frodo, the birthday morning, the memoir — is invented for the films, borrowed from the opening mood of The Lord of the Rings to stitch the two stories together. The book is told as plain narration, with no Frodo anywhere.",
      },
      {
        title: "“Good morning”: Gandalf comes calling",
        paras: [
          "Sixty years earlier: a cart rolls into Hobbiton, and Gandalf finds Bilbo Baggins trimming his door-step with a pipe in his teeth. Bilbo offers the wizard a good morning; Gandalf, delighted, makes a game of the phrase until the poor hobbit has wished him every kind of good morning there is. Then the point: “I am looking for someone to share in an adventure — and it is very difficult to find anyone.”",
          "Bilbo refuses flatly. Adventures are nasty, disturbing, uncomfortable things — they make you late for dinner. Gandalf leaves him with it, laughing at the little door in the hill; and as he goes, the film shows him scratch a small sign into the green paint of Bilbo’s door.",
        ],
        book: "Nearly word for word the book’s first chapter: the Good-morning game, the refusal, the sign on the door. This is the film at its most faithful.",
        screen: "Little is changed beyond the camera. The scratched sign — a mark meaning a burglar is wanted — is the film making visible what the book only explains later, when thirteen dwarves turn up at the door.",
      },
      {
        title: "An unexpected party",
        paras: [
          "That evening the door rings like a bell. Dwalin first, then Balin, then Fili and Kili, then a tide of the rest — thirteen dwarves in the end — who invade the pantry, interrogate the larder, and set the dishes flying to a mocking song: “Blunt the knives and bend the forks! Smash the bottles and burn the corks!… That’s what Bilbo Baggins hates.” The crockery washes itself, the cups stack themselves, and Bilbo, a host under siege, gives up on supper entirely.",
          "Then a knock with weight in it, and Gandalf’s voice: “He’s here.” Thorin Oakenshield, king under the Mountain in exile, steps into his own round green door and looks around at a grocery. Gandalf lays the map of the Lonely Mountain and a small iron key on the table; Balin voices what they all think — can this soft little creature really be a burglar? — and Gandalf fires back that there is a lot more in this hobbit than any of them suppose. Thorin, for one, is not persuaded.",
        ],
        book: "The party is chapter one’s centrepiece, and the film keeps its shape: dwarves arriving in waves, the pantry wrecked to a mocking song (the film’s “Blunt the knives” is built from a verse of the book’s pantry song), the doubt, and Gandalf’s defence of his burglar. The map and the key come out at the party in the book too — produced by Gandalf, who had them in keeping from Thráin (Appendix A tells how he got them, in the dungeons of Dol Guldur).",
        screen: "The dish-washing spectacle is blown up into showmanship, and the film’s dwarves interrogate the pantry like professionals. Bilbo faints only in the film — in the book he holds up through the evening.",
      },
      {
        title: "The quiet evening, and the Misty Mountains song",
        paras: [
          "Late in the night the house goes quiet, and Gandalf finds Bilbo on the bench outside. “You’ve been sitting quietly for far too long,” the wizard says — too long remembering comfort and forgetting better things. He reminds Bilbo of his mother, of Bullroarer Took his great-great-great-grandfather, who knocked the goblin king Golfimbul’s head clean off with a wooden club so that it sailed through the air and landed in a rabbit-hole — “and that, my lad, is how golf was invented.”",
          "Bilbo hears it all, thanks him kindly, and declines: “I’ve got the wrong hobbit. I have guests… you have guests.” Inside, by the fire, Thorin and Balin talk low — of the mountain, of what was lost, of whether Thorin will really take the road — and then the dwarves sing, low and slow, the old song of the Misty Mountains: far over the misty mountains cold, to dungeons deep and caverns old. The song goes through the house like weather. Bilbo listens at his door with his hand on the wood, and the film lets the song finish before the night does.",
        ],
        book: "The song is chapter one’s: the dwarves sing “Far over the misty mountains cold” and it stirs something in Bilbo that never quite goes back to sleep — the book says so plainly. Bullroarer Took and the invention of golf at the Battle of Greenfields are book too, though the book tells it as narration. The quiet evening itself, the refusal on the bench, and the dwarves’ low talk are the film’s arrangement of that chapter’s closing mood.",
        screen: "The film gives the song a full, staged performance and films Bilbo listening from the dark of his hallway — the turning point of the whole first act, done without a word.",
      },
      {
        title: "Out the green door",
        paras: [
          "Morning. The house is empty, the bargain is off, and Bilbo says so to no one — and then cannot bear it. He runs out of Bag End at full tilt, through the lanes and over the bridge of Hobbiton, shouting “I’m going on an adventure!” — and catches the dwarves on the road out of town, puffing like a kettle.",
          "The contract is produced — Fili and Kili hold the scroll, Balin reads the terms, and the dwarves wager among themselves whether the hobbit will actually sign. Bilbo signs, and is one of the company from that moment. He forgot handkerchiefs, he announces; nobody packed him any. Talk turns darkly to orcs — what they are, what they did to the dwarves of old — and Balin, at the evening fire later, tells it: how the dwarves came to Moria’s gate to bury their dead king Thrór, and Azog the Defiler came out at them. Thorin charged without a shield, broke an oak bough for one, and cut off Azog’s arm — Oakenshield, a name earned in blood. But Azog was dragged back inside Moria alive, and an orc scout on a crag is even now watching the company’s road, carrying word of Thorin to someone waiting in the dark.",
        ],
        book: "The change of heart is the seam of chapter one and chapter two: Bilbo runs down the lane before breakfast and catches the dwarves — “where’s my hat? and my handkerchief?” The handkerchief line, the wagers and the contract are all book. The rest of the scene is film: the talk of orcs on the road, and Balin’s tale of the Battle of Azanulbizar, which the book keeps in Appendix A.",
        screen: "The great change is Azog. In the book’s history the Defiler died at that battle — beheaded by Dáin Ironfoot, Thorin’s cousin, in vengeance for Thrór. The film keeps Azog alive, one arm short, and makes him the hunter of all three films. Dáin’s kill is dropped entirely (Dáin turns up, alive and grumpy, in the second film).",
      },
    ],
  },
  {
    title: "The wide world",
    lede: "Trolls, a brown wizard, a sick forest, and the hidden valley: the road gets real.",
    scenes: [
      {
        title: "Five wizards, and ponies gone in the night",
        paras: [
          "On the road Bilbo plucks up courage and asks Gandalf about wizards. Gandalf, tickled, counts them off: “There are five of us. The greatest of our order is Saruman the White. Then there are the two Blue Wizards — you don’t remember their names. And then there is me. And Radagast the Brown.” Radagast, meanwhile — wild-haired, bird-nesting in his hat and sleeves — is somewhere out in the greenwood, kneeling over a dying hedgehog. Gandalf, out of patience with dwarves and hobbits both, walks off into the trees in a huff and is not seen again that night.",
          "At the camp, the night watch turns up a real problem: the ponies are gone. Kili and Fili spot a fire in the woods and Bilbo, burglar by trade now, is sent to scout it — hooting like an owl if there is trouble.",
        ],
        book: "None of this is in the book. The Hobbit knows only Gandalf; the five wizards and their order belong to the wider history (The Lord of the Rings and its appendices name them). The stolen ponies do come — but from trolls, not for scenery — and in the book it is the trolls’ firelight Bilbo is sent to scout, straight out of chapter two.",
        screen: "The scene plants two things the book never gives the first film: the wider order of wizards (whose politics matter at Rivendell) and Radagast, who has no part at all in The Hobbit.",
      },
      {
        title: "The trolls",
        paras: [
          "The light is a troll-camp: three great trolls — Bert, Tom and William — arguing over roast mutton and the filleting knife. Bilbo, meaning only to cut a pony loose, is caught by the hand mid-pocket; the dwarves who come looking for their burglar are bagged one by one into sacks; and Bilbo, the first of them caught, saves all their lives by talking — the dwarves, he tells the trolls, are riddled with parasites, unfit to eat, and the trolls argue about the cooking while their supper argues back.",
          "Gandalf walks out of the dark at last. Where was he? Looking ahead, he says — and looking behind. He throws his voice from stone to stone, letting the trolls think the mountain itself is against them, and keeps the argument boiling until the first crack of daylight splits the rock above their fire. “The dawn will take you all!” — and the trolls turn to stone mid-quarrel, exactly as they stand.",
        ],
        book: "Chapter two, “Roast Mutton”, nearly whole: the stolen ponies, the pocket-picking, the sacks, the arguing, the voice-trick, the dawn, the stone. Bert, Tom and William are the book’s own trolls, names and all.",
        screen: "The film gives the stalling speech to Bilbo — a new beat, to make the new hero earn his keep — and brings Gandalf back precisely as the sun splits the rock, where the book’s Gandalf does the delaying himself until dawn.",
      },
      {
        title: "The trolls’ hoard",
        paras: [
          "Dawn shows them what the trolls guarded: a cache hidden under the ground — gold, and two long blades too fine for troll-forging. Gandalf takes the greater sword and Thorin the other; Gandalf presses a little knife on Bilbo, light as a feather and sharp as a needle, made by the same forgotten hands. “True courage is about knowing not when to take a life, but when to spare one,” the wizard says, quietly, as he gives it — a line Bilbo does not yet understand.",
        ],
        book: "Chapter two again: Gandalf and Thorin take the swords, Bilbo the little knife; in the book the rest of the gold is buried under the trolls’ camp and is never seen again. The swords’ names are not known here — Elrond names them in chapter three. The book’s Bilbo never hears a word about mercy until much later, in the dark, when it counts.",
        screen: "The film moves the mercy forward and hangs it on the little sword: Gandalf’s “spare a life” line is invented for the screen, planting chapter five’s great moment one act early. When the blade glows later, the audience is meant to remember it.",
      },
      {
        title: "Radagast the Brown",
        paras: [
          "“Thieves! Fire! Murder!” — out of the trees on a sled pulled by giant rabbits comes Radagast the Brown, a dying hedgehog (Sebastian) wrapped in his hat, and bad news. At his house, Rhosgobel, he shows Gandalf his findings: the great forest south of the road is going dark — spiders spinning strangeness in the glades, the beasts fleeing — and he has been to Dol Guldur, the ruined fortress in the south of the wood, where he saw a shadow, and a figure, and something else: a black-bladed thing that stung his hedgehog — a Morgul-blade, a weapon of sorcery. The Necromancer is in Dol Guldur, he tells them; and something in the way Gandalf takes the black blade says the news is worse than any of them know.",
        ],
        book: "Radagast does not appear in The Hobbit at all — his house, his sled, his rabbits and his hedgehog are all invented for the screen. What is book-true underneath is the shadow: the darkening of the Greenwood by the power in the south is real (the book’s forest is already sick with it by chapter eight), and Gandalf’s secret fear of the Necromancer of Dol Guldur is genuine lore — Appendix A says plainly who the Necromancer was. The book’s Gandalf simply vanishes from the story now and then on unexplained business; the film decides to show us the business.",
        screen: "The Morgul-blade is borrowed from The Lord of the Rings’ imagery, and Radagast’s hunt-and-hurry plot exists to drag the Necromancer war on-screen, one act before the book would ever allow it.",
      },
      {
        title: "Wargs, and the rabbit-sled chase",
        paras: [
          "The wood goes quiet, and then it howls: warg-riders on the ridge, hunting, and the company is seen. Radagast, told they cannot outrun wargs, asks who said anything about running — and his sled flashes past with the whole pack after it, drawing the hunters off. On foot the company runs for the rocks, is cornered under a cliff — “we’re surrounded!” — and finds the way out only when Gandalf discovers the hidden path: a crack in the mountainside that opens on a steep stair descending into a hidden valley. The elves, it turns out, have been hunting the same orcs.",
          "In the orcs’ own camp, the news of failure is received badly: the warg-riders’ captain is dragged off to answer for it, and the film cuts briefly to a pale figure on a throne of ruins, watching, one-armed, with a name that will matter soon.",
        ],
        book: "There are no wargs and no orcs anywhere near this stage of the book — the wolves belong to chapter six, after Goblin Town, and Radagast is not in the story at all. The sled chase is pure film.",
        screen: "What the scene does with book material is atmosphere: the dread of wolves, the sense of a hunt. The one-armed watcher on the throne is Azog, alive against all the book’s history, and this is his first appearance in the flesh.",
      },
      {
        title: "Rivendell: swords and moon-runes",
        paras: [
          "The hidden path lets out into Rivendell, the last homely house — waterfalls, song, and light everywhere — and the dwarves hate every minute of it. Old grudges die hard, and the elves, politely, find the whole company hilarious. Elrond, lord of the valley, comes in from hunting the very orcs who chased them, and the find of the trolls’ hoard is laid before him: “Orcrist, the Goblin-cleaver — that’s a name that’s been much spoken of of late. And Glamdring, the Foe-hammer — sword of King Turgon himself.” Bilbo’s little blade is a letter-opener, the dwarves agree; it has no name yet.",
          "That night Elrond holds the map up to a crescent moon and reads what daylight hides: moon-letters, written in silver pale fire only the moon can wake. “Stand by the grey stone when the thrush knocks, and the setting sun with the last light of Durin’s Day will shine upon the key-hole.” Durin’s Day, the dwarves’ new year, when the last light of the sun and the new moon fall together — a door on the mountain’s west side, five feet high, that opens on that one evening only.",
        ],
        book: "Chapter three, “A Short Rest”: Elrond does exactly this, names the swords and reads the moon-runes and Durin’s Day, and the thrush line is quoted whole. In the book the stay is simply pleasant — weeks of rest and full meals — and Elrond sends them off gladly.",
        screen: "The film adds Thorin’s grudge against the elves, the elves’ teasing, and the reading of the map as a small ceremony under the crescent moon. The book’s moon-letters are read in a daïs with the moon high; the film’s version is its own staging.",
      },
      {
        title: "The White Council",
        paras: [
          "While the dwarves count their axes, the great folk of the age sit in ring of stone: Gandalf, Elrond, Galadriel of Lothlórien, and Saruman the White, head of the order. Gandalf lays the Morgul-blade on the table and says what he fears: the Necromancer of Dol Guldur is not a mere sorcerer — the shadow that has taken the Greenwood is the old Enemy stirring again. Saruman is having none of it: the Enemy is long dead, he says; a hobbit’s treasure-hunt will only stir the mountain and wake the dragon, and Gandalf is answerable to no one for his private fears — least of all the Council.",
          "The dwarves, uninvited and unwelcome, slip out of Rivendell at first light. Galadriel finds Gandalf alone. Why the Halfling? she asks. And Gandalf gives the film its creed: “Saruman believes it is only great power that can hold evil in check. I find I do not — it is the small things, everyday deeds of ordinary folk that keep the darkness at bay. Small hands do them, because they must, while the eyes of the great are elsewhere.” They part with a thought rather than a word.",
        ],
        book: "There is no such scene in The Hobbit. The lore beneath it is true: Appendix A records Gandalf’s fear of the Necromancer and the Council that in this very year drove the shadow out of Dol Guldur — and that is the book’s unspoken reason for Gandalf’s absences. The book never shows the Council, never shows Saruman’s obstruction, and never explains why Gandalf keeps leaving.",
        screen: "Everything on screen here is dramatized lore: the council ring, Saruman’s refusal, Galadriel’s private loyalty, and the dwarves’ sneaking departure — the book’s company simply rides out with Elrond’s blessing.",
      },
    ],
  },
  {
    title: "Under the mountains",
    lede: "The high pass in a storm, a trap in the dark, and a riddle game played for a life.",
    scenes: [
      {
        title: "The stone giants",
        paras: [
          "The pass into the Misty Mountains, in a storm that is not weather: the thunder-battle of the mountain is giants at war, hurling rocks across the valley for sport, and the company runs the ridgeline between volleys. The ledge splits under their feet; Bilbo hangs from the cliff-edge, slips — and is caught at the last by Thorin, who hauls him up and lets him know, coldly, what he thinks of a burglar who nearly gets himself and his rescuers killed. The company finds shelter in a cave hollowed from the rock, and Thorin posts watch.",
          "In the dark, Bofur finds Bilbo awake and, without ceremony, tells him the truth of it: the dwarves have no home to go back to either — no cheerful fires, no second breakfasts — and that Bilbo has been kind to them in a way the world has not lately been to dwarves. It is the warmest talk in the film. And then: “What’s that?” The floor of the cave opens like a lid.",
        ],
        book: "Chapter four gives the giants as legend glimpsed from the pass — “giants were out, and throwing rocks” — with the company running from the thunder-battle. The film makes the giants enormous, on-screen, and personal, and invents the near-fall so its hero can be set apart. Bofur’s night talk is wholly the film’s.",
        screen: "The capture changes shape too: the book’s goblins creep through a hidden crack in the cave wall and carry the sleepers off quietly; the film engineers a collapsing floor-trap that swallows the whole company at once.",
      },
      {
        title: "Goblin Town",
        paras: [
          "Down, down, singing — the goblins drag the company through miles of the deep to the Great Goblin’s court, a huge grotesque thing of wood and platforms and fires hanging in the dark. The Great Goblin works through his welcome with theatrical menace, and the dwarves are questioned one by one — until the Great Goblin’s eye falls on the stolen swords, and the room goes cold: “Swords are named for the great deeds they do in war… Orcrist? The Goblin-cleaver — the Biter! Glamdring — the Beater!” Blades the goblins have hated for ages of the world. He rises in fury — and Gandalf, back from nowhere, puts his own sword through him in a flash of light and smoke. “That’ll do it.” What follows is a running battle down the halls and over the burning bridges, goblins pouring from every crack.",
          "Bilbo is not among them. Missed by the trap, attacked by a lone goblin in the dark, he fell further than the rest — down, and down again — to a black tunnel that opens on deeper dark.",
        ],
        book: "Chapter four, “Over Hill and Under Hill”: the goblins seize the company and drag it to the Great Goblin, whose court the book sketches almost as the film builds it; the swords are known and hated — Biter and Beater are the goblins’ own book-words — and Gandalf kills the Great Goblin in a flash and leads the escape, goblins howling after. The book’s goblin song (“Clap! Snap! the black crack! … Down, down to Goblin-Town”) is the film’s goblin song too, re-set to music.",
        screen: "The film drops Bilbo out of the capture at the start, so his chapter can begin before the dwarves’ does; the book knocks him out in the dark and leaves him in a tunnel during the escape.",
      },
      {
        title: "Gollum: riddles in the dark",
        paras: [
          "Groping in the black, Bilbo puts his hand on something small and cold: a ring, metal, light in his palm. He pockets it and does not think of it again — the film holds on his closed fist a beat longer than the book ever does. Down by a black lake something is fishing from a boat, muttering to itself in two voices about fish and birthday presents and its precious: Gollum, small, bone-pale, and very old. Gollum sees him — and a bargain is struck over the edge of a knife: riddles, against Bilbo’s life. If the hobbit wins, Gollum shows him the way out. If Gollum wins… he eats him.",
          "The game plays almost whole, riddles out of the book: thirty white horses on a red hill; a voiceless thing that cries; the sun on the daisies; an eye in a blue face; eggses; fish on a little table, man on a stool; and at last, when Bilbo has nothing left, the question that is not a fair riddle — “What have I got in my pocket?” Handses, Gollum guesses. Knife. String. Nothing. Wrong, guess again — and at three fails the bargain turns: Bilbo wins the way out, and Gollum goes to fetch his “birthday present” to kill the winner. The ring is gone.",
          "The mountain rings with it — “Thief! Baggins! We hates it forever!” — and in the dark Bilbo slips the ring on to hide, and vanishes. Invisible, he follows the grieving creature up toward the goblin gate, corners him with the little blade at his throat — and does not kill him. A long breath; the pity wins. He steps past, walks through the goblin gate unseen, and leaps the last great gap to the light where the dwarves are shouting his name.",
        ],
        book: "Chapter five, nearly whole: the ring found in the dark, the riddle game and its stakes, the pocket-question, the rage, the invisible escape. The book’s Bilbo pockets the ring without ceremony and never knows what he has; Gollum calls it his birthday present, a lie the book lets stand. The book’s mercy is a thought, mid-leap — Bilbo jumping clean over Gollum’s head, sparing him on the way — and the book calls that thought the turning point of his whole life.",
        screen: "The film stages the mercy: blade at the throat, a held breath, a spared life — Gandalf’s hoard-side line paying off. And where the book of 1937 could be innocent about the ring, the film cannot: every close-up is aimed at an audience that knows exactly what Bilbo has found and what it will cost. The leap over Gollum becomes a leap over a goblin-chasm at the gate.",
      },
    ],
  },
  {
    title: "Out of the dark",
    lede: "A reunion on the mountainside, a pale orc out of the past, and the first sight of the mountain.",
    scenes: [
      {
        title: "Out of the frying-pan: Azog at the pines",
        paras: [
          "Out of the mountain into open dusk, and the reunion is counted twice — thirteen dwarves, one wizard, and, found at last, one burglar, who explains himself simply: he came back for them. It is not the cheering answer he might have wanted, but it is the true one, and it lands. Then Bilbo’s little blade begins to burn blue at the edge: orcs near.",
          "They come howling out of the trees — wargs and riders, and at their head, walking out of the dusk like a bad memory: the pale orc himself. Azog the Defiler, alive, one-armed, and saying Thorin’s name. The company climbs for the pines as the hunt closes below; Azog orders the great tree itself brought down, and as it tips over the cliff-edge Thorin does the maddest thing in the film: he charges down alone to duel the Defiler, and is beaten to the ground at Azog’s mercy. The orc sent to take his head is stopped by nothing on earth — a shaking burglar with a little sword, who kills it and stands between the fallen king and the whole pack. Gandalf whispers to a moth; the sky darkens with wings; and the eagles come, sweeping the wargs and riders off the cliff-faces and lifting the company out of the hunt into the dawn.",
        ],
        book: "Chapter six, “Out of the Frying-Pan into the Fire”, supplies the wargs and the trees — but the book’s goblins fire the pines, and its eagles come because they hate goblins and owe Gandalf a debt, snatching the company out of the burning trees. Thorin is never nearly killed. Azog is a generation dead in the book, and no moth is involved anywhere.",
        screen: "The whole climax is rebuilt on the film’s own villain: Azog’s hunt, Thorin’s duel, Bilbo’s rescue and the eagles’ swoop are staged for the screen, and they give the film its first proof of the argument Gandalf made to Galadriel — that the small deeds of ordinary folk hold the dark at bay.",
      },
      {
        title: "The Carrock, and the mountain ahead",
        paras: [
          "The eagles set them down on a great flat stone standing in the river, and Gandalf names it for Bilbo’s benefit: the Carrock. Thorin, who doubted the hobbit at his own table and said so, comes to him and unsays it — plainly, without excuse: he has never been so wrong about anyone in his life, and he is sorry he doubted him. The company walks east along the river, thinner, quieter, one hobbit the richer in name.",
          "On the stone, an old thrush knocks a snail-shell against the rock, and the dwarves watch it like a sign — which, the book will show much later, it is. Ahead, for the first time, past the river and the waste, they see it: the Lonely Mountain, alone in the sky. “The worst is behind us,” Bilbo says, at the exact spot where the film — and the audience — knows it cannot possibly be true. The film’s last shot swings away north, into the mountain, deep under the gold: and an eyelid opens.",
        ],
        book: "The Carrock is book-true — chapter six ends with the eagles setting them on the stone, Gandalf naming it, and the thrush knocking the snail, an omen the book pays off in chapter fifteen. Thorin’s apology is book too: at the Carrock he publicly takes back what he said about Bilbo — that he was more like a grocer than a burglar. The film’s closing shot is its own invention: the book’s dragon stays asleep and unseen for the whole rest of the journey, and the book’s company leaves the Carrock for the house of Beorn, not the mountain gates.",
        screen: "“The worst is behind us” is the film’s joke against its own audience, and the opening eye is the trilogy’s contract: everything from here is about waking the dragon.",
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

export async function renderWatching() {
  saveHub("/guide/watching", "Watching guide");
  setTitle("An Unexpected Journey on screen — watching guide");
  setDescription("Film one of three: The Hobbit — An Unexpected Journey (2012) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the first film, taken a scene at a time</p>
      <h1>A watching guide to An Unexpected Journey</h1>
      <p class="desc intro">The first film of the trilogy — The Hobbit: An Unexpected Journey (2012) — scene by scene against the book it comes from (chapters 1–6). This page covers the first film only: The Desolation of Smaug and The Battle of the Five Armies are not here. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, start to finish.</p>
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
