// Watching guide: scene-by-scene companion to The Lord of the Rings: The Two
// Towers (2002), against the book's Book III chapters 1–11 and Book IV
// chapters 1–8. The scene numbers follow the film itself — each scene
// carries what happens on screen, what Tolkien wrote, and what the film
// changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "The fall, and the taming",
    lede: "A wizard's last argument with fire, a rope's end, and a creature that swears too easily.",
    scenes: [
      {
        title: "The Flame of Udûn",
        paras: [
          "The fight the last film left unfinished, finished: Gandalf and the Balrog fall from the Bridge of Khazad-dûm through the deeps of Moria, down waterslides and over ruined stairways, sword against sword and whip against staff, to the highest peak of Zirakzigil. There, on the Tower of the teeth, Gandalf names his enemy — “I am a servant of the Secret Fire, wielder of the flame of Anor. The dark fire will not avail you, Flame of Udûn!” — and breaks it on the mountain, and dies with it. “He fell,” as the narration says later, “and his smoke was taken up into the sky.”",
        ],
        book: "Book III, chapter 5: the book tells this fight afterward, as Gandalf's own account at Fangorn — ten days of falling and climbing, the Balrog caught on the mountain-top, and the death that was not death, “sent back until my task is done”. The film spends its whole prologue showing it, which the book never does.",
        screen: "The extended duel — fire and ruin down the halls, the waterslide chase — is pure film spectacle around a true skeleton. The book's fight is one chapter of quiet retelling; the screen's is rock, ice and whip.",
      },
      {
        title: "The taming of Sméagol",
        paras: [
          "Two hobbits alone in the Emyn Muil, climbing rocks with elven-rope and dropping it on their own heads. And at night, on the cliff face, the creature: Gollum, on Frodo's back, hands at his throat — “my precious” — until Sting's edge finds his neck. Frodo's mercy does the rest: bound by the elven rope, sworn on the Precious itself, the creature promises to serve the master of the precious. “Swear on the precious,” Frodo says. And when Gollum tries to lead them back to the swamps, Frodo turns him with one line: “You will lead us to the Black Gate.”",
        ],
        book: "Book IV, chapter 1, “The Taming of Sméagol”, nearly whole: the night attack on the rocks, the rope, the oath on the Ring, and Frodo's strange pity — “I dare not risk the Ring on a creature's word” is the book's debate, and the film plays the same argument on Sam's face.",
        screen: "The book's rope scorches Gollum (Elvish rope, it turns out, and Elvish knots); the film keeps the burn and the wail. The film's Gollum is CGI-performed, and the performance is the scene: two hobbits and one wretched thing, argued over in whispers.",
      },
      {
        title: "The three days' chase",
        paras: [
          "West of the mountains, three hunters: Aragorn, Legolas and Gimli running the plains of Rohan after the orc-host that took Merry and Pippin, over hill and down field, three days without rest. What they find is worse than a trail: at the forest's edge, the orcs' own people have burned the captives with them — a pyre of armor and melted metal, and on it, cut from a cloak, the green leaf-brooch of Lórien. “Not idly do the leaves of Lórien fall,” Aragorn says — and the trail ends.",
        ],
        book: "Book III, chapters 1–2, compressed: the chase is the book's own, with Legolas the tireless one and Gimli the gallant one. The pyre and the brooch are the book's, and “not idly do the leaves of Lórien fall” is Tolkien's line.",
        screen: "The film's Rohirrim find the hunters before the hunters find the pyre, and Éomer's interrogation — “What business does an Elf, a Man and a Dwarf have in the Riddermark?” — is played colder than the book's, which is already cold. Gimli's gallows reply about cutting off heads is the book's own.",
      },
    ],
  },
  {
    title: "The forest, and the White Rider",
    lede: "A wood with a mind, a wizard back from death, and the poisoned court of Rohan.",
    scenes: [
      {
        title: "Treebeard",
        paras: [
          "Merry and Pippin, dropped by a dying orc into the deeps of Fangorn, climb a tree that picks them up instead. Treebeard, oldest of the Ents, shepherd of the trees, who introduces himself the way trees introduce themselves — “I am not going to tell you my name, not yet, at any rate… Treebeard, some call me” — and delivers the film's other oath of independence: “I am not on anyone's side, because nobody is on my side, little orc.” The Entmoot is called: three days of Ents talking, argued over by two very patient hobbits.",
        ],
        book: "Book III, chapter 4, kept almost whole: the tree that moves, the naming-ritual, the “not on anyone's side” speech — Tolkien's own — and the Entmoot with its drumming feet. The book's Quickbeam, the young hasty Ent, is cut for time.",
        screen: "The film adds the comedy of the hobbits coaching the Entmoot toward war (“Don't be hasty” becomes a refrain). In the book the Ents decide on their own and keep the hobbits out of the argument entirely.",
      },
      {
        title: "I am Gandalf the White",
        paras: [
          "The hunters walk into Fangorn after the trail of their hobbits and meet a white figure in the shadows — Saruman, they are sure of it — who steps into the light: “I am Gandalf the White.” Back from death, no longer grey, and changed in the change: he does not remember the hole at the bridge's end, he knows the hobbits are alive because Gollum could not eat them, and he sends the three west, to Rohan, where “the heir of Isildur” is needed. Of Frodo he says only what he must: “Frodo is not here. He is far ahead of us now.”",
        ],
        book: "Book III, chapter 5: the meeting, the revelation, and the errand to Rohan are the book's own — the book's Gandalf returns in the white robe of the order's new head, with the news of his fall told across a long afternoon. The film compresses the telling and adds the wizard's flash of temper.",
        screen: "The staged menace of the reveal (a white shape that might be Saruman) is film. The book's Gandalf never suspects his friends would fear him; the screen's plays one beat of dread before the light.",
      },
      {
        title: "Edoras, and the poison in Meduseld",
        paras: [
          "Rohan's hill-city, and its king gone old in a fortnight: Théoden sits in the dark of his own hall, aged past his years, while a counselor named Gríma Wormtongue leans at his ear. Gandalf walks into the court with the courtesy of an axe — “The courtesy of your hall is somewhat lessened of late, Théoden King” — and casts the whisperer out of the king's mind: the old man shrinks, crumbles, and is himself again, weeping for the years stolen. Outside, a woman with a sword-shape under her cloak watches the king she could not save. Éowyn. Théodred, the king's son, is burned on the tomb; the king's grief is real and recent.",
        ],
        book: "Book III, chapter 6, “The King of the Golden Hall”, one of the book's great scenes, kept nearly whole: the dark hall, Wormtongue's hiss, Gandalf's staff against it, and Théoden straightening out of age — “Arise, arise, Lord of Rohan” is the book's music. The exorcism staging (black veins, white flash) is film; the book's Théoden simply wakes.",
        screen: "Éowyn's introduction is the film's expansion: the book gives her a few aching sentences at the hall's door, and the films build her whole story from them. Théodred's funeral is film-stitched from book facts.",
      },
      {
        title: "Wargs, and the cliff",
        paras: [
          "The road to Helm's Deep, and the hunt catches them at a mountain ford: wargs and their orc-riders, out of Isengard, and the fight goes into the river. Aragorn is dragged to the cliff-edge and goes over — a fall of days — and is found by his own horse, Brego, who carries him back to the gates of the Hornburg half-drowned. Éowyn tends him at night. “I fear neither death nor pain,” she tells him when he wakes, and names the thing she does fear: “A cage. To stay behind bars until use and old age accept them, and all chance of valor has gone beyond recall or desire.”",
        ],
        book: "The warg ambush is the film's invention — the book's wargs fall on the company long before Rohan, outside Moria's gates. Aragorn's fall, Brego the horse, and the rescue are film-built too; the book's Aragorn is never separated from the company in Rohan.",
        screen: "Éowyn's fear speech is nearly book-verbatim — chapter 6 gives her the words, at the same hour, to Aragorn's sleeping presence — and it is the scene the whole Éowyn thread hangs on. The film stages it over a sickbed; the book, over a night watch.",
      },
    ],
  },
  {
    title: "Helm's Deep",
    lede: "Ten thousand Uruk-hai in the rain, and dawn promised on the fifth day.",
    scenes: [
      {
        title: "The refuge",
        paras: [
          "The women and children of Rohan walk the mountain road to the old fortress in the rocks — Helm's Deep, the Hornburg, the Deeping Wall, names out of Rohan's first wars. Théoden's counsel is bitter wisdom: “Where was Gondor when the Westfold fell?” No one is coming. Aragorn counts defenders, Legolas counts arrows, Gimli counts everything else, and Éowyn counts the days to the point where a shieldmaiden's courage has nowhere to go. The refugees come in under the rain, and the rain does not stop.",
        ],
        book: "Book III, chapters 6–7: the retreat to Helm's Deep, the refugees, and the fortress are the book's — so is the hopelessness of the odds. “Where was Gondor when the Westfold fell?” is the film's line, but the book's Théoden says the same thing in other words all through his chapters.",
        screen: "The film's rain, mud and refugees are staging around a book-true siege. The Éowyn–Aragorn farewells are interleaved here from the book's chapter 6 conversations.",
      },
      {
        title: "Ten thousand, and the wall",
        paras: [
          "They come out of Isengard in the dusk — ten thousand Uruk-hai, armoured, pike-lined, in the rain — and the film lets the women and children hear them first. The battle runs all night: ladders on the wall, a berserker's torch into the culvert, the Deeping Wall blown open in a sheet of fire, the Ring-bearer's friends thrown from rampart to court, the flood of orcs into the Hornburg itself. “Is this all you can conjure, Saruman?” Aragorn asks the sky, and the sky answers with more. Legolas and Gimli keep their running score through all of it — forty-two, forty-three.",
        ],
        book: "Book III, chapter 7, “Helm's Deep”, kept whole in shape: the night storming, the wall breached — by Saruman's blasting fire, which the book calls the Devilry of Isengard — the last stand in the Hornburg, and the counting-game between Legolas and Gimli, which is the book's own running joke.",
        screen: "The berserker, the scale, the trenches of the charge are film. The book's battle is one chapter of iron dark; the film spends fifteen minutes of rain and fire on it and misses only the book's comic beat, where Gimli claims the tally and Legolas does not dispute it.",
      },
      {
        title: "The red dawn",
        paras: [
          "The gate is cracked, the king is out of hope, and Théoden does the thing kings are for: “Ride out with me. Ride out and meet them head-on.” Down the causeway into the pikes, “Fell deeds awake: now for wrath, now for ruin, and the red dawn!” — and on the ridge above, at first light exactly as promised: “Look to my coming at first light on the fifth day. At dawn, look to the east.” Gandalf, and Éomer's riders, down the slope with the sun behind them. “You're late,” the wizard says, afterward, mildly. “You look terrible.”",
        ],
        book: "Book III, chapters 7–8: the dawn rescue is the book's — Gandalf comes down from the mountain with Erkenbrand's men, horn and sunrise — and Théoden's charge out the gate is the book's own heroism. “Look to my coming at first light on the fifth day” is Tolkien, said in Rivendell in the book and kept for the screen.",
        screen: "The film merges Erkenbrand's foot-soldiers into Éomer's riders, and stages the charge in long golden lines. “You're late” is film-written and has become the trilogy's best greeting.",
      },
    ],
  },
  {
    title: "The window on the west",
    lede: "Rabbits, lembas, a captain who wants the Ring for Gondor, and a ruined city full of sky.",
    scenes: [
      {
        title: "Leave now, and never come back",
        paras: [
          "The Gollum–Sam war runs all through the journey, and it is won by Frodo at night, alone: “You will never touch Smeagol again” — the creature falls to the ground in a fit — and when he rises, he is someone else. “Leave now, and never come back.” Sméagol, free of Gollum for an hour, dances on the stones and swears service. The peace lasts exactly as long as the rabbit stew: Sam wants taters — “Po-ta-toes! Boil 'em, mash 'em, stick 'em in a stew” — and Sméagol spits at the very word. “Give it to raw and wrrriggly,” says Sméagol, and the two of them are at war again by supper.",
        ],
        book: "Book IV, chapters 1 and 4: Frodo's night exorcism of Gollum — one moment of pity that “might have been the seed of something greater” — is the book's, at the same hour, with the same words nearly. The rabbits-and-taters argument is Tolkien's own comedy, chapter 4, and the film keeps its best lines whole.",
        screen: "The film's Sméagol is one performance wearing two faces, and the transformation scene is staged as an exorcism the book only reports. The taters verse is screen-polished book.",
      },
      {
        title: "The Black Gate, and the other way",
        paras: [
          "Dawn, and Mordor's front door: the Morannon, towers of iron between rock walls, an army at drill inside the arch, and a stench on the wind that makes Sam gag. Frodo nearly walks in — he is stopped at the last step by the sight of what waits. Gollum, who has known this land in its older life, has the way out of the argument: “Master did not ask” — and then the offer: there is another way, south, a path Sméagol knows, up into the mountains where the Watchful Eye cannot follow.",
        ],
        book: "Book IV, chapter 3, “The Black Gate is Closed”: the Gate, the despair, and the turning-away are the book's. Gollum's “other way” is the book's too — proposed in the book much later, in whispers, to Frodo alone. The film puts it on the table at the Gate, which makes the audience ask the right question early: why would Gollum help?",
        screen: "The film's Gollum-Sméagol split does the dramatic work of the book's long private scheming, and the answer to “why” is shelved for the coda. The book's Frodo names Cirith Ungol first; the film's Frodo is told the name.",
      },
      {
        title: "Faramir",
        paras: [
          "Ithilien, the garden of Gondor gone to seed, and a dead Southron in the leaves with the fear still on his face. Then the ambush: rangers out of the stones take Frodo and Sam, and their captain is Boromir's brother. Faramir questions the “gift” his brother died carrying: “The Ring will betray you. Yes, at the end… it will betray you.” His decision is Gondor's need — the Ring goes to his father, the Steward, as a weapon against the war on the river. He ties them to a saddle and marches them to Osgiliath.",
        ],
        book: "Book IV, chapters 4–6, and the trilogy's biggest change: Faramir of Gondor, the book's gentlest captain, meets Frodo at the Window on the West, hears the Ring's story — and refuses it outright. “I would not take this thing,” he says, “were it lying by the highway.” The film gives his refusal to Aragorn's arc and his temptation to the plot, and sends the hobbits to Osgiliath as prisoners, which never happens in the book.",
        screen: "Jackson's Faramir is one man doing two jobs: the book's Faramir and the film's need for a third act of danger. What the screen keeps true is the face — the book's Faramir is Boromir's brother, judged by a father who never wanted him, and the film lets that show.",
      },
      {
        title: "Osgiliath",
        paras: [
          "The ruined city on the river, breached and burning, and over it the Nazgûl — the Witch-king on his fell beast, hunting the Ring by smell. Frodo goes ring-sick in the open street, sees the Eye, feels the Ring turn on his hand, and Sam pulls him back with the speech the film has been building toward: “It's like in the great stories, Mr. Frodo. The ones that really mattered… The folk in those stories had lots of chances of turning back, only they didn't… There's some good in this world, Mr. Frodo, and it's worth fighting for.” Faramir hears it, and lets them go. “War will make corpses of us all,” he says — the mercy that costs him his father's love, and gives the Ring its road.",
        ],
        book: "Book IV, chapters 5–8, remixed: the book's Faramir releases the hobbits at Henneth Annûn without the Osgiliath detour, and the book's Sam speech — the brave things in the old tales, “the ones that really mattered” — is Tolkien's, kept for the film's last hour almost whole. The book's Osgiliath is ruins the hobbits never enter.",
        screen: "The Nazgûl hunt, the bridge, and the possession-by-proxy are film staging of Sam's book-speech, which the film moves here to be the emotional spine of the ending. It works: it is the scene the audience quotes.",
      },
    ],
  },
  {
    title: "The trees, and the eye",
    lede: "The forest answers Isengard, a stone answers a hobbit's hand, and Sméagol smiles at the wrong thing.",
    scenes: [
      {
        title: "The Ents go to war",
        paras: [
          "The Entmoot ends against the hobbits' hopes: after three days of Entish deliberation, the Ents decide the war is not their business and let it be. Merry and Pippin lead him, weeping, on the long walk south — and south is the wrong direction, and that is the trick: the glade where Saruman's orcs have felled and burned the trees. Treebeard's roar empties the hills: “There is no curse in Entish or any tongue for this treachery.” The Ents of Fangorn rise out of the forest and march on Isengard, and the film gives the march its own weather.",
        ],
        book: "Book III, chapters 8–9, kept nearly whole: the Entmoot's refusal, the walk south, the burned glade, and the war-cry — Tolkien arranged this exact plot, with the hobbits doing the leading and the Ents doing the rising. “Deep roots are not reached by the frost” is the book's Treebeard, kept for the aftermath.",
        screen: "The flood of Isengard is film spectacle around book fact — the book's Ents dam the river and drown the fires of Isengard in their absence. The film's Treebeard carries the hobbits into battle like cavalry; the book's Ents keep them well behind the lines.",
      },
      {
        title: "Isengard falls",
        paras: [
          "Water where the war-forges were: the Ring of Isengard drowned in its own machinery, Saruman on his tower with the wheels and fires under him gone cold and wet, and Merry and Pippin on Treebeard's shoulders surveying the ruin with the unconcerned delight of two hobbits who have never had a better day. And among the wreckage lies a globe of glass, and Pippin's hand is on it before Gandalf's eye arrives.",
        ],
        book: "Book III, chapters 9–10: the flood, Saruman's silence in Orthanc, and the hobbits' pleasure in the wreckage are the book's own, with the tobacco left in. The palantír among the ruins is the book's; the film gives Pippin the first touch, where the book gives it to him at night.",
        screen: "The film trims the Voice of Saruman — the book's chapter of hypnotic rhetoric, where Gandalf refuses Saruman's softest arguments — and the trilogy never stages it, which readers mourn and filmgoers never notice.",
      },
      {
        title: "The palantír",
        paras: [
          "Night, and a hobbit's curiosity: Pippin takes the glass from the sleeping wizard and looks — and the Eye looks back. Sauron's question tears through him; Gandalf wrests the stone from his hands and answers the Dark Lord himself, alone, without telling what he saw. The counsel that follows is Gandalf's act of war: Sauron now believes the Ring is in Orthanc's hands, in Rohan, held by a Steward's prisoner — which means Saruman's fall has given the West its one false trail. And Gandalf rides for Minas Tirith, the city that will need him, with Pippin's oath following.",
        ],
        book: "Book III, chapter 11, “The Palantír”, kept whole in substance: Pippin's stolen look, the wrestling, and Gandalf's covering move are the book's, nearly beat for beat. The book adds what the film defers: the stone's history, and the price paid in Gondor the last time a Steward looked into it.",
        screen: "The film keeps the danger and hides the content of what Gandalf saw — which is the book's own discretion, turned into a cliffhanger. The ride to Minas Tirith is the book's ending of Book III, kept as the film's pivot to the third film.",
      },
      {
        title: "The way Sméagol will show you",
        paras: [
          "The road south, toward the dead city and the stairs beyond it, and Gollum walks ahead talking to himself in the two voices, with the hobbits just out of earshot: “Master betrayed us… we ought to wring his filthy little neck… Kill him! Kill them both. And then we take the precious, and we be the master.” The fat hobbit knows, he says; so the eyes must go. “Then we stabs them out… And make HIM crawl.” And then the plot speaks its own name: “We could let HER do it. Yes. She could do it… and then we takes it once they're dead.” Sméagol turns, smiling: “Come on, hobbits. Long ways to go yet. Sméagol will show you the way.” Behind them, over the desolation of Mordor, the Eye and the Mountain burn.",
        ],
        book: "Book IV, chapters 7–8, seeded early: the book's Gollum plots exactly this — to bring the hobbits to Shelob and take the Ring from their corpses — and the book lets Sam half-hear it at just the wrong moment, trusting Frodo instead. The film makes the audience the one who hears, and gives nobody else the knowledge. That is the difference, and it is cruel.",
        screen: "The closing shot — the Eye, Mount Doom, the fell beasts over the Ephel Dúath — is the film's own promise. The book ends Book IV with Sam alone, holding the Ring, deciding not to take it, which the third film owes its audience; the screen saves the same dread for the coda.",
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

export async function renderWatchingLotr2() {
  saveHub("/guide/watching-lotr-2", "Watching guide");
  setTitle("The Two Towers on screen — watching guide");
  setDescription("Film two of three: The Lord of the Rings — The Two Towers (2002) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the second film of the larger tale, taken a scene at a time</p>
      <h1>A watching guide to The Two Towers</h1>
      <p class="desc intro">The second film of The Lord of the Rings — The Two Towers (2002) — scene by scene against the book it comes from (Book III, chapters 1–11 and Book IV, chapters 1–8). Film one is <a href="/guide/watching-lotr">here</a>. This page covers the second film only; The Return of the King is not here yet. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, with the film’s two parallel stories — the chase, and Frodo’s road — grouped in turn.</p>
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
