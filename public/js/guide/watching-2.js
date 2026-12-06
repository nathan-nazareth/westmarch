// Watching guide: scene-by-scene companion to The Hobbit: The Desolation of
// Smaug (2013), against the book's chapters 7–12, with Gandalf's Dol Guldur
// errand drawn from Appendix A. The scene numbers follow the film itself —
// each scene carries what happens on screen, what Tolkien wrote, and what
// the film changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "The road to the forest",
    lede: "A tavern in Bree, a bear in the dark, and a wizard who rides away from the story he started.",
    scenes: [
      {
        title: "Bree, and a bargain struck in a corner",
        paras: [
          "A year before the company set out, in the great inn at Bree, a hooded figure summons Thorin Oakenshield to a quiet table. Gandalf tells him why the mountain must be retaken: a dragon still sits on it, and the Arkenstone — the one jewel that could rally the Dwarf-lords of the north — is in his hoard. Thorin protests that the quest is madness. “What choice do we have?” he asks at last, and the conspiracy of Erebor is born.",
        ],
        book: "The book has no scene like this: Gandalf simply appears at the Bag End door in chapter 1, and where he had found Thorin is never told in The Hobbit itself. Tolkien later worked out the answer — Gandalf met Thorin at Bree in spring, and talked him into the quest — in “The Quest of Erebor” (published in Unfinished Tales). This scene is that essay, filmed.",
        screen: "The whole scene is expansion, but expansion Tolkien himself wrote. Thror's map and the Arkenstone are lifted forward from later book chapters to be spoken of here.",
      },
      {
        title: "Twelve months later, and a bear at the door",
        paras: [
          "The company stumbles out of the wild to a lone house, and something huge runs them down across the open ground — a bear the size of the barn. They slam the door on it just in time, and it growls and prowls in the dark until it goes off. Gandalf names their host: Beorn, a skin-changer — the bear unpredictable, the man reasonable, and not overfond of dwarves. Come morning he takes only Bilbo out to the yard, and the dwarves come out of hiding in pairs as he introduces them — “Do you call two ‘several’?”, “What are you, a traveling circus?” — until Thorin steps out last.",
        ],
        book: "Chapter 7, “Queer Lodgings”. Tolkien does it slowly: Gandalf feeds Beorn his story two dwarves at a time while the bear circles the house, and the animal is plainly Beorn himself — a skin-changer, man by day, black bear by night. The film keeps the trick and the interruption — the tale starts, and each pair arrives in the middle of it.",
        screen: "The chase in bear-form is new staging — in the book the company never sees the bear and the man at the same hour. The film plays Gandalf's trick for laughs: Bombur “counts as two”, and Beorn sniffs at “several”, “troop” and “service”. What it drops is the long tale itself; here his help is bought with orcs, not story.",
      },
      {
        title: "Beorn asks after Azog",
        paras: [
          "Out in the yard Beorn asks Thorin the question squarely: why does Azog the Defiler hunt you? The name is one he knows to his cost: his people were the mountain-folk before the orcs came south, and Azog took skin-changers for sport, caged and tortured them — he is the last of his kind now. He dislikes dwarves, but orcs he hates more, and the land crawls with them; so the company rides his ponies to the forest's edge, and he gives Gandalf darker news besides — the dead have been seen walking near the High Fells of Rhudaur.",
        ],
        book: "The fall of Erebor is chapter 1; Thrain's fate in Moria and the war with Azog come from Appendix A. But in the book Azog is long dead — beheaded by Dain Ironfoot at the battle of Azanulbizar, decades before this journey.",
        screen: "The film's largest change of its first hour: Azog lives, and hunts the company across three films. His history with Beorn — the caged skin-changers, the last of his kind — is new; the book's Beorn is a temper and a name, and the High Fells rumour only loads the Dol Guldur thread to come.",
      },
      {
        title: "Dol Guldur, and the opened graves",
        paras: [
          "Gandalf and Radagast ride ahead to the ruined fortress in the south of the wood. Its gates are sealed with black sorcery; within, the tombs of old kings have been torn open from the inside. Nine empty graves. Gandalf realises what walks abroad, and why he cannot go with the dwarves: he must stay and watch the fortress of the Necromancer.",
        ],
        book: "Nothing of this is in The Hobbit beyond a sentence: Gandalf goes south “to drive the Necromancer out of the Mirkwood”, and later admits he should have done it sooner. That sentence is the book's whole Dol Guldur story. The nine opened graves — the Ringwraiths risen — are the film's own dramatisation of the Appendix B timeline, where the White Council attacks Dol Guldur in the very year the dragon dies.",
        screen: "A new thread stitched through the trilogy so that Sauron's rise can be seen, not merely reported. It borrows freely from The Silmarillion-era material and Gandalf's unruffled book knowledge becomes on-screen horror.",
      },
      {
        title: "The edge of the wood",
        paras: [
          "At the black line of Mirkwood the company parts from its wizard. Gandalf warns them to stay on the path, to touch nothing, to trust nothing in the forest — and above all not to stray, for the wood itself is under a spell of gloom. Then he rides south to his own errand, and the dwarves and the hobbit walk into the trees alone.",
        ],
        book: "Chapter 7's ending: Gandalf speaks much the same warning at Beorn's gate, then vanishes without goodbye — “goodbye” was a word he disliked. The book's farewell is gentler and funnier; the film moves it to the forest's edge to cut Gandalf loose dramatically.",
        screen: "The parted farewells and the last look back are new staging, and there is no ambush for Beorn to fight. His help ends at the forest path in both versions: the ponies are sent back to him at the gate — “You will leave my ponies before you enter the forest” — and the company walks in.",
      },
    ],
  },
  {
    title: "Flies and spiders",
    lede: "The wood itself is the enemy, and the first time the ring is truly used, it is used alone.",
    scenes: [
      {
        title: "The path, the stag, and the top of the trees",
        paras: [
          "Days in the dark: the path frays and forks, the company bickers and nearly starves. Bilbo climbs the tallest tree and breaks into light and wind — a sea of leaves, black butterflies, the Lonely Mountain a far blue shape. On the ground again, a white stag crosses the path; a dwarf looses an arrow at it, and the wood answers with worse paths. The company walks into webs it never sees strung.",
        ],
        book: "Chapter 8, “Flies and Spiders”. The climbing scene is the book's own — the oak, the butterflies, the glimpse of blue between the trees. The enchanted stream and Bombur's long sleep are cut from the film entirely, and the white stag is an invention; the book's omens are darker (black squirrels, eyes in the dark).",
        screen: "The stag is folklore garnish. Losing Bombur's sleep costs the film one of the book's best comic set-pieces; his later river of single-file comedy is moved into the barrel escape.",
      },
      {
        title: "The webs close",
        paras: [
          "The dwarves blunder one by one into spider-silk and are wrapped where they hang. Bilbo, last and least and out of sight, slips the ring on and vanishes — and for the first time on screen the ring does the thinking. He watches his friends bundled off as meat, and chooses not to run.",
        ],
        book: "Chapter 8 again, and here the film is faithful: Bilbo uses the ring among the spiders, cutting his friends down. In the book he wears it for hours and does his work with a stone-throwing arm and a taunting voice; the film hands him a sword instead.",
        screen: "Bilbo's “mad moment” — the strange possessive joy as the ring comes off — is new, and it is the film's first open foreshadowing of what the ring is doing to him. In the book the ring is a handy magic; the film already knows it is worse.",
      },
      {
        title: "Sting gets its name",
        paras: [
          "Bilbo cuts Bombur free, and when a spider comes for him he kills it with the little Elvish knife he took in the trolls' cave. “It stings,” he says, and the sword has a name. He frees the rest of the company from the cocoons, and the twelve stand bloodied among the dead spiders, saved by the burglar they had stopped scoring.",
        ],
        book: "Nearly word for word chapter 8: the naming of Sting, the freeing of the dwarves. What the film trims is Bilbo's whole campaign — the song “Fifteen birds in five fir-trees”, the luring of the spiders away one at a time, the riddling game of shadow. In the book the rescue is half a chapter of tactics; the film makes it a single fight.",
        screen: "Small changes of furniture: the web battlefield is in the open, the dwarves fight once freed (in the book they fight only because Bilbo's taunts bring the spiders back). The saving of Thorin last and hardest is film-bookkeeping — Thorin's wounds from this scene last until the elves' cells.",
      },
      {
        title: "The Woodland Realm",
        paras: [
          "Elves of the wood take the exhausted company — and Thorin is brought before their king. Thranduil offers to help the dwarves' quest if Thorin will pay the old debt: the white gems of Lasgalen his father promised and never delivered. Thorin refuses with contempt, and is thrown into the cells. The rest of the company follows him, one by one, into the underground halls.",
        ],
        book: "Chapter 8's ending and chapter 9: Thorin is captured, refuses to name the quest, and is locked up. The book's Thranduil wants no such bargain — he simply does not trust dwarves — and the white gems debt is pure film. In the book Bilbo stays invisible for weeks and steals nothing but information.",
        screen: "The bargain over the gems is invented to give Thranduil a motive that pays off in the third film. The king's magic glamour failing into scars is new. So, entirely, are Legolas's postings and Tauriel — a captain invented for the films, whose quiet heresy is that she cares about the world outside the wood.",
      },
      {
        title: "Days in the cells",
        paras: [
          "Weeks of lock-up. Kili, still carrying the wound from the stone-giants' country, trades glances with Tauriel through a cell door. An orc prisoner spits one word: the hunter Bolg is coming north for the dwarves. Tauriel wants to hunt him; her king orders the forest sealed. Legolas watches her defy him — and follows.",
        ],
        book: "None of this: no Kili wound, no Tauriel, no Bolg pursuit. The book's cells are quiet, and Bilbo is the only one moving, invisible, learning that the king has a weakness for wine.",
        screen: "The interrogation of Narzug and the order to seal the forest set up the barrel chase. The Kili–Tauriel thread is the films' most-debated addition; Tolkien's Legolas (in The Lord of the Rings) never mentions any of it.",
      },
    ],
  },
  {
    title: "Barrels out of bond",
    lede: "The book's best heist, kept almost whole — and then given a battle the book never had.",
    scenes: [
      {
        title: "Out of bond",
        paras: [
          "Bilbo, ring on, has spent days learning the palace: the cells, the customs, and above all the cellar, where the wood-elf butler and a guard drink the king's wine into the night. When they collapse, Bilbo takes the cell-ring of keys, and packs the dwarves into the empty barrels bound for the river gate. It is uncomfortable, airless, and it works.",
        ],
        book: "Chapter 9, “Barrels out of Bond”, nearly whole. The sleeping butler, the key theft, the barrels, the whispered misery of Balin — all the book's own, and the film plays it straight. The book even gives Bilbo the same problem the film does: no barrel for himself.",
        screen: "The chief cuts are of comedy and time: the book's autumn of cellar-snooping becomes days. Thorin's presence in the escape (in the book he is out of the story between capture and Lake-town) is film-keeping.",
      },
      {
        title: "The river gate, and the rapids",
        paras: [
          "The barrels are stacked for the river gate — shut since the dragon came — and the gatekeeper lets the raft through just wide enough. The company rides the rapids in oak. The ride is no secret for long: orcs of Bolg's hunting party strike at the barrels from the banks, and Tauriel and Legolas arrive mid-fight, killing orcs off the moving barrels and letting the river carry the dwarves away.",
        ],
        book: "Chapter 9's float is quiet: the barrels bump down the river to the Long Lake, no gate is opened (the forest river runs to the lake in the open), and no elf draws a bow. The whole rapids battle is the film's.",
        screen: "Invented from the barrel up — and its consequences matter: Bolg now tracks the company to Lake-town, and the elves follow Bolg, which is how the film's Laketown ends with elves, orcs and dwarves in one town.",
      },
      {
        title: "Gandalf at Dol Guldur",
        paras: [
          "Cut away from the river: Gandalf leaves Radagast at the gates and walks into Dol Guldur alone. In the crypts he finds a mad old dwarf — Thrain, Thorin's father, who was taken in Moria long ago and remembers nothing, until he does: the map, the key, his name, his son. Then the fortress wakes around them. Thrain is dragged off; Gandalf turns to face what rules here, and the shadow takes him: the Necromancer is no goblin king. He is Sauron. “You have no power here,” the shadow says, and the cage comes down.",
        ],
        book: "The book never shows it, but it is not invention: Appendix A tells that Thrain was Sauron's prisoner in Dol Guldur, that he gave Gandalf the map and key there, and that Gandalf was the only one who dared to enter. The film adds Thrain's madness, the capture, and the on-screen Sauron.",
        screen: "Placed here, between the river and the lake, so the audience knows what Gandalf is paying for the dwarves' quest. Thrain's fate after this scene is left to the third film's flashes; in the book he simply “remains in the pits of Dol Guldur”, dead before the story ends.",
      },
    ],
  },
  {
    title: "A warm welcome",
    lede: "A smuggler's town, a dying boy, and the Master's applause.",
    scenes: [
      {
        title: "Fish barrels at the gate",
        paras: [
          "The barrels come ashore at Lake-town and are broken open among the fish crates. Bard the bargeman — grim, solitary, watched by everyone — smuggles the thirteen dripping dwarves into the town under the guards' noses. The Master of Lake-town finds them anyway, and to his own astonishment finds the crowd on their side: the songs of the king under the mountain are still sung here.",
        ],
        book: "Chapter 10, “A Warm Welcome”, and the film keeps its shape: the arrival in fish barrels, Bard's smuggling, the Master's shift from suspicion to applause. The book's Thorin formally announces himself and is acclaimed with songs; the film's Thorin stages his announcement on the Master's own platform.",
        screen: "Alfrid, the Master's snivelling counsellor, is invented. So is the town's decay — the book's Lake-town is prosperous, not starving. Bard's family legend (Girion of Dale, the black arrow) is the book's, told here in flashback instead of by the narrator.",
      },
      {
        title: "The Morgul shaft",
        paras: [
          "Kili is dying. The wound from the mountains has gone black — a Morgul shaft, a wound that carries its own poison. Tauriel, arrived after Bolg, draws the poison out with kingsfoil and holds the boy's fever down through the night. Fili will not leave him; Bofur and Oin stay too. The rest of the company sails for the mountain, and Bilbo goes with them carrying the key and the map — and, in his pocket, the ring.",
        ],
        book: "Nothing of this: Kili is never wounded, the company never splits, and no elf comes to Lake-town. The book's company arrives whole and leaves whole.",
        screen: "The split invents stakes for the third film and sets Tauriel's arc — her healing is the films' echo of Aragorn's kingsfoil lore. The Morgul-shaft sickness is borrowed from Frodo's wound in The Lord of the Rings, a heavier kind of hurt than The Hobbit ever carries.",
      },
      {
        title: "Bolg in the streets",
        paras: [
          "Bolg hunts them through Lake-town's galleries and piers — after Kili, after the map, after the company. Tauriel fights him on the quayside; Legolas comes to her side; the orc escapes with what he came for: word that the dwarves are bound for Erebor, and no king under the mountain yet. In the morning the eight sail north. Legolas follows Tauriel's shadow east.",
        ],
        book: "No such scene. The book's orcs learn of the dragon's fall with everyone else, and the elf-king marches north because ravens carry the news.",
        screen: "The whole pursuit is film-work, and it loads the third film: Bolg's report, Tauriel's debt to Kili, and Thranduil's loss of a son's trust all begin here.",
      },
    ],
  },
  {
    title: "Inside information",
    lede: "The mountain under a dead sky, a door found by the last light of Durin's Day, and a conversation with a dragon.",
    scenes: [
      {
        title: "The desolation, and the doorstep",
        paras: [
          "Up the lake and into a dead country: burned woods, ruined Dale, its broken bell tower, the mountain black against the sky. In Dale's gate Balin names the streets; up on Erebor's western side the company finds the hidden door of the map and waits for Durin's Day. Nothing comes. Thorin calls it a map of lies. Bilbo sits by the grey stone until dusk — and as the last sun of Durin's Day dies, a thin light falls on the cliff and shows a crack the size of a keyhole.",
        ],
        book: "Chapter 11, “On the Doorstep”, faithfully told: the desolation of Smaug, the ruins of Dale, the hidden door, the waiting. The book's clue is more precise — “the thrush knocks, and the setting sun with the last light of Durin's Day will shine upon the key-hole” — and Bilbo's eye is caught by a thrush cracking a snail on the stone. The film keeps the sun and drops the thrush.",
        screen: "The company's despair and Thorin's rage at the closed door are staged bigger than the book allows; the book's door is found by patience, not by a light-beam show. Both end the same way: the key turns, the door swings, and the book's sentence — “the door opened!” — is the cliff the film climbs.",
      },
      {
        title: "Down the passage",
        paras: [
          "The door opens on darkness and the smell of years. Bilbo, burglar by appointment, goes down the stone passage first — alone, as the book promises he must be. At the end of it lies the hoard: a red gold sea, cups and harps and coats of mail, and a great sleeping shadow breathing under it. Somewhere in that treasure, if Balin's briefing is true, is a white heart-stone: the Arkenstone, worth more to Thorin than the whole hoard.",
        ],
        book: "Chapter 12, “Inside Information”. The Arkenstone briefing is the book's own — Thorin's kinship-obsession with the stone is told before Bilbo ever descends. The film's one theft: in the book Bilbo's first visit ends with a stolen two-handled cup, which wakes the wrath below; the film spends that cup elsewhere.",
        screen: "Balin's warning about Thorin and the stone is kept, sharpened for the third film. The harps of the book's hoard are still here, unplayed.",
      },
      {
        title: "A conversation with Smaug",
        paras: [
          "The eye opens under the gold, and the talk begins. The dragon is courteous the way a landslide is courteous: he flatters, he guesses, he savours. “You have nice manners,” Smaug tells his visitor, “for a thief and a liar. I know the smell and taste of dwarf — no one better.” Bilbo riddles him, refusing a name, and slips the ring on to walk out unseen. The dragon's nostrils follow the smell to the very tunnel mouth, and the wrath of the mountain wakes.",
        ],
        book: "The best-kept scene of the film: chapter 12's riddle conversation, kept almost line for line — the bare-belly boast, the “I have no equal on this earth”, the smug guesses, Bilbo's refusal to name himself, and the dragon counting on his nose while the ring fails. The book adds Bilbo's second visit and a stolen cup; the film folds both visits into one.",
        screen: "The voice is Benedict Cumberbatch's; the design is the book's red-gold Smaug with a film-shaped ego. Bilbo glimpses a bare patch of hide among the gemmed scales — the chink that Bard's arrow will find in the next film — and Smaug notices him noticing. In the book Bilbo never understands the bare belly; Bard does.",
      },
      {
        title: "The frying-pan, the fire",
        paras: [
          "The dwarves come down the passage into the hoard just as the dragon comes up. The mountain becomes a hunt: fire in the galleries, dwarves in the wind of it. At the forges Thorin plays his last card — he taunts the dragon up a gallery and his company drowns Smaug in molten gold, casting him in a gilded shell. It holds for a breath. The shell cracks, and the dragon rises out of the mountain, airborne, roaring “I am fire! I am death!” — flying, the company realises too late, not away but down: over the lake, toward the town. Bilbo watches from the wall. “What have we done?”",
        ],
        book: "None of the forges: the book's Thorin never faces Smaug, and no dwarf defeats a dragon with plumbing. In chapter 12 Smaug wrecks the mountain's side-door in his rage and flies off toward the lake because Bilbo, in the riddle-talk, let slip the words “barrel-riders”. The film ends on the company's horror; the book's chapter ends with the same dread — “the wrath of a dragon wake” — heard from a mountain away.",
        screen: "The molten-gold counterattack is pure spectacle, and the film's most consequential invention: it turns Smaug's flight from an accident of Bilbo's loose tongue into a chain of choices the company must answer for. The town pays the bill in the next film.",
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

export async function renderWatching2() {
  saveHub("/guide/watching-2", "Watching guide");
  setTitle("The Desolation of Smaug on screen — watching guide");
  setDescription("Film two of three: The Hobbit — The Desolation of Smaug (2013) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the second film, taken a scene at a time</p>
      <h1>A watching guide to The Desolation of Smaug</h1>
      <p class="desc intro">The second film of the trilogy — The Hobbit: The Desolation of Smaug (2013) — scene by scene against the book it comes from (chapters 7–12, with Gandalf’s Dol Guldur errand from Appendix A). Film one is <a href="/guide/watching">here</a>; film three is <a href="/guide/watching-3">here</a>. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, start to finish.</p>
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
