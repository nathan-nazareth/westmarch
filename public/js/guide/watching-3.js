// Watching guide: scene-by-scene companion to The Hobbit: The Battle of the
// Five Armies (2014), against the book's chapters 14–19 (Fire and Water to
// The Last Stage), with the White Council's Dol Guldur episode from the
// Appendix B timeline. The scene numbers follow the film itself — each scene
// carries what happens on screen, what Tolkien wrote, and what the film
// changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "Fire and water",
    lede: "The film pays the second one's bill at once: a dragon over a wooden town, and a bargeman's last arrow.",
    scenes: [
      {
        title: "The dragon comes to the lake",
        paras: [
          "No rest after the last film: Smaug is over Lake-town before the credits are gone, and the town burns under him. The Master of Lake-town loads his own gold on a boat while his people run. “My gold, my gold!” is all he can say. Smaug works down the burning streets announcing himself — the fire, the death — while Bard, who stayed, gets his children to the water.",
        ],
        book: "Chapter 14, “Fire and Water”. The book's town burns too, and its people are helpless before a dragon — that is Tolkien. But the book's attack is almost over before it begins: Bard shoots Smaug from the bathing-stand early in the assault, and the chapter is mostly aftermath. The film stretches the attack into the whole first movement.",
        screen: "The Master's looting escape is film, building on his comic cowardice; the book's Master is still in Lake-town when the dragon falls. Smaug's self-announcing flight is kept from the last film's cliffhanger.",
      },
      {
        title: "The last black arrow",
        paras: [
          "Lake-town has one weapon that can open a dragon: a great windlance, and one arrow left of the black arrows of Girion, Bard's forefather. The bowstring is cut in the panic; it is Bain, Bard's son, who retrieves the shaft from the tower where it was hidden, and Bard who loads it lying in the windlance's bed as Smaug comes down the flames. “Black arrow,” Bard tells it. “You've served me well.”",
        ],
        book: "The book gives Bard the ancestry — he is Girion's heir, descended from the lord of Dale whom Smaug killed — and the film gave that legend its flashback in the last film. The book's Bard is a bowman of the town guard, grim-voiced and glad of heart; his shot is skill and nerve, not staging.",
        screen: "The windlance, the cut bowstring, the son with the arrow, and the boat-and-shield duel are all film staging. The weapon matters: Bard kills Smaug with the town's one relic of Dale, on screen where the book kills him with a guarded tower and one steady voice.",
      },
      {
        title: "Smaug falls",
        paras: [
          "The arrow goes in where the dragon's armour is missing — the bare patch Bilbo glimpsed in the mountain — and Smaug comes down on the Master's fleeing boat, gold and all, drowning the town's one honest coward and his treasure. The kill is Bard's. The people pull themselves ashore among the wreckage and look north, at the mountain that caused all of it, and Bard tells them the truth: the dragon's death does not feed anyone.",
        ],
        book: "The book's Smaug falls on Lake-town itself and the boiling lake hides the wreck; the chapter names Bard's shot the talk of songs. The book also keeps the aftermath economy: the Master bungles the rebuilding and dies later in the wilderness, starved of the gold he stole.",
        screen: "The film compresses the Master's fate into one piece of falling-dragon irony, then hands the town to Alfrid's antics. Bard becomes the town's leader here on screen; in the book the men of the lake make him their master in all but name within days.",
      },
      {
        title: "Dol Guldur: the White Council",
        paras: [
          "Cut back south, to the cage where Gandalf has hung since the last film. He is brought before the Necromancer and fights alone against the shadow, and is losing, when the White Council comes: Saruman, Elrond, Galadriel — and Radagast with his sled, sent to fetch them. The Nine attack; Saruman and Elrond cut them down; and Galadriel, with the light of Eärendil's star, speaks the shadow out of the fortress. Sauron flees east, toward Mordor. “Leave Sauron to me,” says Saruman — the first, quiet lie of his long treachery.",
        ],
        book: "The book has only the result: in the same year the dragon dies, the White Council attacks Dol Guldur and the Necromancer flees — Gandalf's errand, done too late and too quietly, told in one line of The Hobbit and a page of Appendix B. The film stages the assault nobody ever saw.",
        screen: "Invented staging of canon events: the Nine as fighters, Galadriel's banishment, Saruman claiming the credit. Galadriel carries Gandalf out — “Take her to Lórien,” Elrond says of her failing — and Gandalf rides north alone to the mountain, arriving in time for the gathering clouds.",
      },
    ],
  },
  {
    title: "The ruin by the lake",
    lede: "Survivors in a ruined town, a king gone strange inside his own gold, and an army at the gate.",
    scenes: [
      {
        title: "Dale again",
        paras: [
          "The refugees of Lake-town shelter in the ruined halls of Dale, the dead town at the mountain's foot. Bard, who killed the dragon, is asked to lead, and refuses the title — “I'm not the master of this town” — while Alfrid hoards the office and does nothing with it. Gandalf arrives out of the south, looks at the mountain, and says what everyone fears: there is no company any more, and he does not like to think what Thorin will do when he finds he cannot keep the treasure from the world.",
        ],
        book: "Chapter 15's prelude: the survivors do shelter in Dale, and Bard does become their spokesman and leader. The book has no Alfrid at all; the office politics are film comedy threaded through a grim hour.",
        screen: "Gandalf's dread speech is film-built but book-true in substance: Thorin's hoard-sickness is the book's own forecast, spoken by Thorin himself at the gate (“I will not part with a single coin” is a close cousin of the book's Thorin).",
      },
      {
        title: "The sickness of the hoard",
        paras: [
          "Inside Erebor the company digs for the Arkenstone and does not find it. Thorin grows stranger by the hour: the gold is his and his alone, every dwarf is a thief in waiting, and a fourteenth share promised on the road is remembered nowhere. He orders the gate sealed and the approaches armed against the world. Bilbo, who has the stone in his pocket and has had it since the first day in the hoard, watches a friend turn to metal.",
        ],
        book: "Chapter 15 and 16: Thorin's hardness is the book's own. “The dragon-sickness” is Tolkien's word for it, and it is said of Thorin in the book as plainly as it is shown here. The sealed gate, the siege, the paranoia — all book. The film's additions are visual: the gold-heat visions, Smaug's swimming shape inside the gold, Thorin drowning in his inheritance.",
        screen: "The buried-sane-Thorin tease — a flash of the old Thorin asking for help out of the gold — is invention, and the film's bluntest picture of what the hoard does.",
      },
      {
        title: "Thranduil comes to the gate",
        paras: [
          "The elf-king's army arrives at the mountain with supplies for the ruined town and demands of the mountain what it owes: the town's promised share, and the white gems of Lasgalen promised a lifetime ago. Thorin, armoured and unreachable, answers from the sealed gate that he will part with nothing — not with a single coin — and Bard's appeal cuts no ice: “What of your conscience? My people offered you help, and now you will not help mine.” The siege closes.",
        ],
        book: "Chapter 15, “The Gathering of the Clouds”: Bard and the Elvenking march north when the ravens bring the news, and Thorin bars the gate against them. The book's bargaining is blunter — Thorin offers a fourteenth share for the town's help and the elves want their own debts paid — and the white gems bargain comes due exactly as the last film set it up.",
        screen: "The face-to-face parley at the gate is staged for the cameras; the book's Thorin speaks from the wall and lets arrows do the answering. Thranduil's reasons are made more human here than the book ever allows the Elvenking to be.",
      },
      {
        title: "A thief in the night",
        paras: [
          "Bilbo slips out of the gate in the dark — down through the camp, past the elves, into the tent where Bard and Thranduil sit — and puts the Arkenstone in their hands. Not to sell it: to spend it. Hold the stone back from Thorin until he pays what he promised, and let the stone buy peace. Gandalf, awake by the fire, does not stop him; he says the hobbit's plan is madness, and asks anyway what he intends. Bilbo goes back up the mountain in the dark, wearing the mithril shirt Thorin gave him.",
        ],
        book: "Chapter 16, “A Thief in the Night”, nearly whole — the film keeps the book's scene, the book's courage and the book's guilt. In the book Bilbo gives the stone to Bard and the Elvenking as bargaining security and then returns to Thorin to take his punishment; even the old cloak-and-cold-night texture is kept.",
        screen: "The mithril shirt comes from a later book chapter and is worn here as a promise of the scene to come. Gandalf's night-watch presence is film bookkeeping — in the book he arrives after the theft, in time to stop Thorin killing the thief.",
      },
      {
        title: "“But what, thief?”",
        paras: [
          "Thorin knows the stone is gone, and the mountain goes mad with him. He finds the burglar on the rampart and shakes the truth out of him: given away — to Thranduil, to Bard, as leverage. Thorin lifts the hobbit over the edge of his own gate to drop him into the dark, and it is Gandalf's voice that stops him. Bilbo is banished down the mountain; the last Thorin says to him is that he will never see the dwarves again, and the hobbit walks out of the mountain alive only because the shirt stops what his friend cannot.",
        ],
        book: "Chapter 16's ending and chapter 17's beginning: Thorin's rage at the betrayal is the book's own, and Bilbo escapes the gate alive because Gandalf comes striding up the valley in time to name himself and stop it. The book's Bilbo is never thrown; the fury is quieter and colder, which is somehow worse.",
        screen: "The near-murder on the rampart is film escalation — Thorin lifted Bilbo in the book only in fury of speech. The banishment, the mithril shirt's small mercy, and Thorin's hollow “never come back” are staged to pay off at Ravenhill.",
      },
    ],
  },
  {
    title: "The gathering of the clouds",
    lede: "Cousins from the Iron Hills, a standoff that never gets its battle, and the war that was waiting behind it.",
    scenes: [
      {
        title: "Dáin Ironfoot",
        paras: [
          "Thorin's word has gone out to his kin, and it is answered: Dáin Ironfoot of the Iron Hills comes over the ridge at the head of armed dwarves, and Gandalf, watching him come, names him flatly — “Ironfoot” — to the folk from the lake who know the stories. Dáin offers the elves and men the mountain's business in one breath and nothing in the next, and the armies of elves and dwarves stand their distance apart on the plain below Erebor while Bard asks for food for children and Thranduil asks for gems.",
        ],
        book: "Chapter 15 and 17: Dáin comes because Thorin sent for him, five hundred dwarves in armour, told by the raven Roäck what stands at the gate. Gandalf's naming of him, his stubbornness and his sudden good sense are all book. The standoff and the demand are the book's own — the book only does it in talking, and the film does it in ranks.",
        screen: "The war-pig, the drinking of the rivalry, Dáin's contempt played for laughs — film furniture. In the book Dáin turns on the elf-king's terms once, then marches to the mountain and holds for Thorin.",
      },
      {
        title: "The clouds burst",
        paras: [
          "The standoff is at its worst — Bard pleading, Thranduil unbending, Dáin spoiling, the first rank drawn — when the ground opens. Orcs have tunnelled under the whole valley, and they come up between the armies with the winter dark: Bolg's host, and behind it a second army out of Gundabad, and above the lot, bats. The battle nobody wanted begins with everybody in it. Gandalf's counsel to all three leaders is the same word: together, and now.",
        ],
        book: "Chapter 17, “The Clouds Burst”, exactly: the battle is joined by orcs just as the armies are about to fight each other. The book's clouds are thunder; the film's are bats and worm-tunnels. The book's orc host is led by Bolg, Azog's son, for the old grudge — kept.",
        screen: "The scale is film: a second army, the diggers, the bat-cloud. The book's battle is fought in one winter morning and told from the mountain wall; the film gives it most of its running time.",
      },
      {
        title: "“Will you follow me, one last time?”",
        paras: [
          "Inside the mountain Thorin hears what is happening to his kin, and the sickness loses him for a moment — long enough to see plainly. The company arms in the dark of Erebor, and Thorin, who drove his friends out, asks them for the thing he has no right to: to follow him out of the gate one last time, for Dáin, for the mountain, for themselves. They follow. The gate opens, and the dwarves charge out of the story's whole morning into the war.",
        ],
        book: "Chapter 17: Thorin bursts from the gate with his companions to reach Dáin — “Who will follow me?” is close to the book's own gesture, done without speeches, at the moment the orc host seems victorious. The armour-ceremony staging is film.",
        screen: "The speech is invented, and it is the film's hinge: it is where Thorin comes back to himself. The book never lets Thorin address the company before the sally; the film gives him the sentence the whole trilogy has been waiting for.",
      },
      {
        title: "Ravenhill",
        paras: [
          "Thorin takes the company at Ravenhill, the high watch over the battle, where Azog's second army is massed. Bilbo, ring on, has seen the trap from the camp and run the whole battlefield to say so: the war was never the point — Azog is hunting Thorin himself. The warning is received too late to be a warning. Bolg's orcs close on the watchtower; Fili and Kili stand the stair; and Thorin's answer to the hunting is to go hunting back, down onto the frozen river, alone with his hatred.",
        ],
        book: "Chapter 17's battlefield sketch keeps Ravenhill and the company's stand; Bilbo is on the wall, not in the field. The book never splits Fili and Kili from Thorin's side, and never sends Thorin out after Azog — the last fight finds him.",
        screen: "The Bilbo warning-run is film, giving the hobbit his part in the battle and setting the ice. The Fili–Kili last stand on the stair is the film's arrangement of the book's one sentence: they fell defending Thorin.",
      },
    ],
  },
  {
    title: "The last stand",
    lede: "The ice, the stair, and the rampart where the story stops pretending anyone wins.",
    scenes: [
      {
        title: "The battle on the ice",
        paras: [
          "Azog's trap is the frozen river: the ice breaks under the charge and the fight goes into the black water and the floating pans. Thorin and Azog end up on one floe, the war a long way off, and finish what Azanulbizar started. Thorin drives Orcrist home and takes the wound the same breath; the enemy goes under, and so does the king's luck. Out of the water he will not come whole.",
        ],
        book: "The book never brings Thorin to Azog; Bolg leads the orcs, and the book's great duel is fought by Dáin's folk and Beorn in the shallows. Thorin's mortal wounding happens at Ravenhill's fight, off-page.",
        screen: "The whole ice battle is film invention — Azog's personal vendetta given its staged ending. Beorn's bear-charge and the eagles arrive as the book arranges them, when the day is all but lost.",
      },
      {
        title: "The stair at Ravenhill",
        paras: [
          "Bolg takes the stair. Fili is taken first and shown dead; Kili dies on the steps covering Tauriel from Bolg's blade, saying the thing he crossed a world to say. Legolas comes up the falling tower and finishes Bolg, and asks the only question there is: “What is his name?” Tauriel holds the dead dwarf and asks why it hurts so much, and the elf-king, who has buried a wife and a war, gives the only answer there is: because it was real.",
        ],
        book: "The book's sentence is one line in chapter 18: Fili and Kili fell defending Thorin with shield and body. There is no Tauriel, no romance, and no scene — the deaths are reported, not shown.",
        screen: "The love story is the films' invention, and this is its bill. The Kili–Tauriel–Bolg stair fight and the “because it was real” exchange are new; Thranduil's grief is his own, made deeper than the book's cool Elvenking ever shows.",
      },
      {
        title: "The death of Thorin Oakenshield",
        paras: [
          "Bilbo finds him after, on the ice, in the mithril shirt Thorin gave him, and sits with the dying king. Thorin asks forgiveness for the gate, for the gold-fever, for every word since the hoard: he would take back his words and his deeds; Bilbo did what only a true friend of the mountain would do — went into a dragon's bed, came out, and still gave the stone away for peace. “Farewell,” he says, and asks Bilbo to go home to his books and his armchair and plant his trees and watch them grow. The king under the mountain dies with a hobbit's hand in his.",
        ],
        book: "Chapter 18, “The Return Journey”, kept nearly whole in spirit: the book's Thorin says he would amend the parting words at the gate, calls the parting bitter, and says the hoard's famous sentence — that if more of us valued food and cheer and song above hoarded gold it would be a merrier world. The film trades that sentence for the books-and-armchair farewell; both are Tolkien-flavoured, only the second is film-written.",
        screen: "The mithril shirt's quiet scene — the gift that stops the arrow the king never meant — is film stitching of book parts. Bilbo's role at the death is the book's own.",
      },
      {
        title: "The mountains of treasure, and the graves",
        paras: [
          "The battle ends when it is over, not before: Beorn comes out of the woods in his bear-shape and breaks the orc host's back, and the Eagles come down the wind, and there is no more war. They bury the dead under the mountain's shadow: Thorin with the Arkenstone on his breast and Orcrist — the elvish blade that will gleam over his tomb — and the elf-king lays Orcrist back and calls him a worthy king. Dáin of the Iron Hills becomes King under the Mountain, and Bard takes the ruined town's share and rebuilds Lake-town and Dale with it.",
        ],
        book: "Chapter 18, kept: the Arkenstone buried with Thorin — the book has Thorin's own wish for it — the Orcrist on the tomb, the fourteenth share paid, Dáin crowned, Bard the dragonslayer governing Dale. The book's Bilbo takes two small chests, one gold and one silver, and no more, having carried a burden home instead.",
        screen: "The film's burial tableau invents little; its peace is the book's. What the film drops is the book's clean economy — the winter of rebuilding, the Master's sordid end in the wilds, Bilbo's two chests — for one long farewell feast under the mountain.",
      },
    ],
  },
  {
    title: "The return journey",
    lede: "The road home is the point of every road.",
    scenes: [
      {
        title: "The farewell under the mountain",
        paras: [
          "On the last evening in Erebor the company sits down together one more time, and it is almost the story's beginning again: dwarves laughing, food in plenty, a wizard at the table, and Gloin showing off his family — a wife and a small red-headed son at home called Gimli, whom some later story will know. Bilbo takes almost nothing. He says goodbye to the dwarves a dwarf at a time, and finds it harder than any dragon.",
        ],
        book: "Chapter 19's spirit: Bilbo's homeward farewells, the gifts refused, the emeralds of Girion's line given him by Bard. Young Gimli at the feast is the films' family-tree joke — Gloin's son, born long after this tale by the book's own dates, visiting early.",
        screen: "The feast is staged where the book has quiet leave-takings. The Gimli mention is a wink across the trilogy wall; the book keeps its chronologies honest.",
      },
      {
        title: "The road, and the wizard's word",
        paras: [
          "Gandalf rides home with the hobbit as far as the edge of the wild, and at the last camp the talk turns to what comes after adventures. Gandalf tells Bilbo what he has told him all along, in the book's own words: a very fine person, and very fond of him, but only quite a little fellow in a wide world after all. Bilbo is glad of it — and the wizard looks east, where the shadow that left Dol Guldur has gone, and says the world is about to change in ways neither of them can stop.",
        ],
        book: "Chapter 19, “The Last Stage”: the parting words are the book's verbatim — “You are a very fine person, Mr Baggins…” — and Bilbo's “Thank goodness for that!” with them. The book adds the song the hobbit composes walking into his garden; the film keeps the words and drops the verse.",
        screen: "The shadow-in-the-east foreboding is film, hooking The Hobbit to the larger story waiting in the reader's memory. The book's wizard worries too, in the same year, in Appendix B — the film only says it out loud.",
      },
      {
        title: "Bag End, and the ring in the pocket",
        paras: [
          "Home, and the hill is having an auction: the Sackville-Bagginses have had Bilbo declared lost, and his own spoons are going under the hammer. He puts it right, settles his hill back into order, and stands at last in his own hall, taking the little gold ring from his pocket — the ring the whole story forgot, and the story after this one will never forget. Gandalf's knock at the green door closes the tale: the wizard who started it, come up the path to a friend who is home, and changed, and glad of it.",
        ],
        book: "Chapter 19, “The Last Stage”, the book's own ending: the auction of the effects of the late Bilbo Baggins, the restoring of Bag End, the ring kept quiet, and the wizard at the door. The book's last page also has the hobbits' new respect for Bilbo and the joke about his “mad” adventures — the film keeps only the door.",
        screen: "The final shot is the trilogy handing its reader to another trilogy: the ring in the pocket, the wizard at the door. The book's Hobbit ends in its own garden with its own song; the film ends already listening for the next one.",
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

export async function renderWatching3() {
  saveHub("/guide/watching-3", "Watching guide");
  setTitle("The Battle of the Five Armies on screen — watching guide");
  setDescription("Film three of three: The Hobbit — The Battle of the Five Armies (2014) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the third film, taken a scene at a time</p>
      <h1>A watching guide to The Battle of the Five Armies</h1>
      <p class="desc intro">The third film of the trilogy — The Hobbit: The Battle of the Five Armies (2014) — scene by scene against the book it comes from (chapters 14–19, with the White Council’s Dol Guldur episode from Appendix B). Film one is <a href="/guide/watching">here</a>; film two is <a href="/guide/watching-2">here</a>. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, start to finish.</p>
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
