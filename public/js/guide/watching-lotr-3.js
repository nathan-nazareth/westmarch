// Watching guide: scene-by-scene companion to The Lord of the Rings: The
// Return of the King (2003), against the book's Book V chapters 1–10 and
// Book VI chapters 1–9. The scene numbers follow the film itself — each
// scene carries what happens on screen, what Tolkien wrote, and what the
// film changed. Static data: nothing to fetch.

import { content, esc, setTitle, setDescription, saveHub } from "./core.js";

const parts = [
  {
    title: "The Steward's city",
    lede: "How Gollum became Gollum, how a captain is broken by his father, and how hope is sent up a mountain in flame.",
    scenes: [
      {
        title: "Deagol's birthday",
        paras: [
          "The film opens where the Ring's story began: two river-hobbits, cousins, boating on the Anduin. Deagol is pulled under by a great fish, and comes up from the riverbed with gold in his palm. “Give us that, Deagol, my love,” says Sméagol — it's my birthday, and I want it — and when the answer is no, Sméagol's hands find his cousin's throat. The murder shrinks him year by year, out of his family's halls, into a hole under the mountains, into the thing the whole story knows. And then the frame comes full: Sméagol, in the present, climbing the Emyn Muil toward the hobbits he has sworn to serve.",
        ],
        book: "The murder of Deagol is book — but told as Gandalf's fireside tale in The Fellowship of the Ring, chapter 2, “The Shadow of the Past”: the birthday, the demand, the strangling, and the slow shrinking of Sméagol under the mountains. The film moves it here, as the trilogy's last prologue.",
        screen: "The staging is the film's invention, and it is the film's mercy: the audience enters the third film already knowing what Gollum is, and what Frodo's pity is spending.",
      },
      {
        title: "The lembas frame",
        paras: [
          "Gollum's plot needs only one door open, and it is Sam. While the hobbits sleep on the ledge above the stairs, Gollum tips the lembas out of Sam's pack and scatters the crumbs on Sam's shirt. Frodo wakes to a liar's proof: the faithful servant has eaten the waybread. “You are a fool, Sam Gamgee,” Frodo says, in the Ring's own voice, and sends his oldest friend down the stairs alone — a few hours' climb from Shelob's nest, exactly where Gollum wants him.",
        ],
        book: "No such frame: the book's Gollum never makes Sam a traitor, and the book's Sam is at Frodo's shoulder in the tunnel when the sting comes. The book's Frodo is loyal to Sam to the last — their parting, such as it is, is the film's cruelest invention.",
        screen: "The scene exists to make the audience scream, and to place Frodo's final fall on Gollum's account. What the film costs itself in fidelity it pays back in horror: the Ring itself is the liar, speaking through a friend's mouth.",
      },
      {
        title: "Minas Tirith",
        paras: [
          "The White City in seven layers, built against the mountain, and a Steward in the high hall eating while the world ends. Gandalf brings Pippin, and the halfling swears his sword to Gondor for Boromir's sake. Denethor's grief has gone rotten: “I will not bow to this Ranger from the North,” he says of Aragorn — and to Faramir, Boromir's brother, he gives the thanks of a father: none. Faramir rides out to re-take Osgiliath because his father wishes Boromir had lived, and says so: “If I should return, think better of me, father.” “That will depend,” says Denethor, “on the manner of your return.”",
        ],
        book: "Book V, chapter 1, kept nearly whole: the city, the Steward's despair, Pippin's oath in payment of Boromir's death, and Denethor's preference for a dead son over a living one are all Tolkien. “If I should return, think better of me, father” is the book's own sentence, and Denethor's cold answer with it.",
        screen: "The film trims the book's long halls of lore and plays Denethor's madness as spectacle from the first minute. The book's Denethor is subtler: a ruler who has looked in a palantír once too often, and believes he is the only realist left.",
      },
      {
        title: "The beacons",
        paras: [
          "Faramir's charge fails; he is dragged back to the city behind horses, half-alive. And Gandalf, on the walls, watching the East fill with fire, spends the last coin he has: “Light the beacons.” The fire passes peak to peak along the White Mountains — Amon Dîn, Eilenach, Nardol — and at Edoras, a watchman's cry brings the news: “The beacons of Minas Tirith! The beacons are lit!” Théoden, who has asked his council why Rohan should ride for those who never rode for them, answers by mounting: “I ride for Minas Tirith.”",
        ],
        book: "The beacons of Gondor are book — hills of signal-fires between the realms, named in the book's geography — but the book's summons is a Red Arrow and a messenger, and the book's Rohan rides at once. The film's mountain-relay sequence is its own invention, and one of the trilogy's best shots.",
        screen: "Théoden's bitterness at Gondor (“why should we ride to the aid of those who did not come to ours?”) is film-written from book fact — Rohan's old grievance is real, and its answer is Aragorn's promise, made in this film's council.",
      },
    ],
  },
  {
    title: "The Dimholt Road",
    lede: "A sword reforged, an oath kept three thousand years late, and a shieldmaiden who will not be left behind.",
    scenes: [
      {
        title: "Arwen's fate, and Andúril",
        paras: [
          "Arwen, riding to the Grey Havens, is turned by a vision of a son she will not have, and gives up her ship for a mortal life — which Elrond can no longer prevent, only reckon: “The light of the Evenstar is failing. As Sauron's power grows, her strength wanes. Arwen's life is now tied to the fate of the Ring.” Her father rides to Rohan's camp with the answer to Gondor's oldest grief: Andúril, the sword that was broken, reforged from Narsil's shards. “Sauron will not have forgotten the sword of Elendil. The blade that was broken shall return to Minas Tirith.” And his counsel to Aragorn is the trilogy's last dare: “Put aside the Ranger. Become who you were born to be. Take the Dimholt Road.”",
        ],
        book: "None of this happens here: Narsil is reforged in Book I, at Rivendell, before the Fellowship sets out, and Elrond never brings a sword to Rohan. Arwen's bargain — trading her place in the West for Aragorn — is told long afterward, in the appendix, “The Tale of Aragorn and Arwen”.",
        screen: "The film moves the reforging to the third film's eve for drama, and turns Arwen's appendix fate into a visible stake that runs through the whole picture. The Evenstar's failing light is film-canon, not book-canon, and the book's Arwen would not recognise her own sacrifice staged so early.",
      },
      {
        title: "The Paths of the Dead",
        paras: [
          "Under the mountain, on the road of ghosts: “The way is shut” — and shut it is, past skulls and cold air, to the halls where the dead of the White Mountains have stood since the Second Age, men who swore to Isildur and then broke the oath. Aragorn claims his inheritance in their own dark: the heir of Isildur has come to collect. The King of the Dead's answer is fear, then bargain; the army follows the true king out of the mountain, and the film lets them pour over the rock like smoke with weapons.",
        ],
        book: "Book V, chapters 2–3, plus Appendix A: the Paths of the Dead, the summit of Dwimorberg, and the oath of the Dead men who failed Isildur are the book's, and the book's Dead are as terrifying — but the book's Aragorn uses them as a shadow-army to seize the corsair ships, and the terror of his passage does the fighting. The book never shows the Dead in battle.",
        screen: "The film makes the Dead a green flood of soldiers who sweep Pelargir's harbor — and releases them there, their oath fulfilled, the film's single most merciful invention. The book's Dead are released on the river, having done their work by being seen.",
      },
      {
        title: "The corsair fleet",
        paras: [
          "Pelargir, and the black sails of the corsair ships that Elrond foretold — “a fleet of Corsair ships sails from the south… they will be in the city in two days” — and the city of the ships is taken in the night by an army no one can fight: the Dead, arriving with their king. Aragorn releases the oathbreakers on the quays, and takes the fleet north with what fighting men the southern fiefs had left, up the Anduin toward a city at its last hour.",
        ],
        book: "Book V, chapter 2: the taking of the ships at Pelargir is the book's own, done with terror rather than ghost-soldiers, and Aragorn's release of the Dead is the book's as well — he lets them go before the ships ever leave the harbor, having kept his word as the book's heroes keep their words.",
        screen: "The film's timing is everything: in the book the ships reach Minas Tirith after the battle has turned; the film sails them in at the battle's worst hour, which is better cinema and worse bookkeeping.",
      },
      {
        title: "The muster at Dunharrow",
        paras: [
          "Rohan rides out, and a woman rides in it hidden. Théoden has refused Éowyn a place — “I know your loyalty, but you shall be a shieldmaiden no more” is the shape of his refusal — and she goes anyway, in a man's mail, with Merry on her saddle-bow, whom nobody else would take. Aragorn's farewell to her at the camp is the film's quietest romance: hope spoken in the conditional, by two people who cannot promise each other anything. And Théoden, armoured again, rides east at last: “I ride for Minas Tirith.”",
        ],
        book: "Book V, chapter 3: the muster, Éowyn's disguise as Dernhelm, and Merry riding with her against Théoden's word are the book's own — the book's Elfhelm gives Merry a place and looks away. The book's Théoden never knows until the field.",
        screen: "The Aragorn–Éowyn farewell is film-built around book sentences, and the film gives their whole courtship three scenes the book spends on one. Elrond's arrival with Andúril is stitched into this camp, where it has no book counterpart at all.",
      },
    ],
  },
  {
    title: "The fields of Pelennor",
    lede: "A battering ram, a father's pyre, six thousand riders at dawn, and a prophecy kept by a woman.",
    scenes: [
      {
        title: "The pyre, and the song",
        paras: [
          "Faramir lies fevered under his father's eye, and Denethor — the palantír's patient — has decided the war is lost and the death shall be staged: wood, oil, and his wounded son laid in it with him. He takes Pippin for music on the way: “Can you sing, Master Hobbit?” — “Well, yes, at least well enough for my own people… but we have no songs for great halls and evil times.” “And why should your songs be unfit for my halls? Come — sing me a song.” And Pippin sings, while the charge goes out and the boy comes back burned: “Home is behind, the world ahead, and there are many paths to tread. Through shadow to the edge of night, until the stars are all alight.” Gandalf's rebuke — that authority is not given to a Steward to order the hour of his death — arrives with the wizard himself, and saves Faramir; Denethor burns alone, and runs, and keeps burning.",
        ],
        book: "Book V, chapter 4: the madness, the pyre, and Faramir saved from his father's fire are the book's, in the same order. Pippin's song is film-written, and it plays under Faramir's charge — a scene the book has no room for. The book's Denethor takes the stone's lies as gospel; the film's just sits in the dark.",
        screen: "The film's pyre is one of its best and grimmest inventions, staged on the tomb of Rath Dínén. Billy Boyd's voice does the rest.",
      },
      {
        title: "Grond",
        paras: [
          "The Witch-king comes to the gates with the thing the gates were built against: Grond, the battering ram of Angmar, a wolf's head of iron, drawn by beasts and chanted by armies. The Gate of Gondor — men have sung about its gate for an age — breaks in two blows, and the Nazgûl lord enters the breach alone, and it is Gandalf who stands in the doorway. The stand is interrupted: horns, east and north, six thousand riders, and the sun coming up behind them.",
        ],
        book: "Book V, chapter 4: Grond — “the Devilry of Isengard has followed us” would be wrong; this one is Mordor's own — the breaking of the Gate, and Gandalf alone against the Witch-king are the book's, with the same interruption. The book's Rohirrim arrive by dawn because the book promises them dawn; the film promises them the beacons.",
        screen: "The chanting of “Grond” by ten thousand orcs is film-added dread. The Witch-king's entrance in smoke and the wizard's stand are the scene the book sketched in two sentences and the film spends a full minute on.",
      },
      {
        title: "Arise, Riders of Théoden",
        paras: [
          "The Rohirrim crest the ridge above the Pelennor in the sunrise, and Théoden gives them the speech the whole third film has been riding toward: “Arise, arise, Riders of Théoden! Spear shall be shaken, shield shall be splintered! A sword-day, a red day, ere the sun rises! Ride now! Ride now! Ride! Ride for ruin, and the world's ending! Death! Death! Death! Forth Eorlingas!” And six thousand riders go down the field into ten times their number, and the film gives the charge a full gallop of it.",
        ],
        book: "Book V, chapter 6, kept nearly verbatim: “Arise, arise, Riders of Théoden” is Tolkien's own verse-rhythm, and the film gives it to Théoden's horn and the sunrise whole. The book's charge is six thousand against an army, exactly as filmed.",
        screen: "What the film adds is Mumakil — war-elephants the size of hills — which the book's Rohirrim meet only afterward. The charge is the film's largest set piece, and the book's largest set piece too.",
      },
      {
        title: "No man can kill me",
        paras: [
          "The Witch-king finds Théoden in the rout, and the king's horse goes down on him, and the Nazgûl lord stoops over the body — to be stopped by a soldier in Dernhelm's mail who will not move: “You fool. No man can kill me. Die now.” And the helmet comes off, and the wind takes the hair: “I am no man.” Éowyn kills the Lord of the Nazgûl with her sword and Merry's dagger-stroke — the prophecy of Glorfindel's old saying, kept by a woman and a gardener's master — and Théoden dies under the eyes of both: “My body is broken. I go to my fathers, in whose mighty company I shall not now feel ashamed.”",
        ],
        book: "Book V, chapter 6, kept to the word almost: the prophecy (“not by the hand of man shall he fall”), Éowyn's “I am no man”, Merry's stroke in the Nazgûl's heel, and Théoden's death-speech are Tolkien's own, and the film quotes them nearly whole.",
        screen: "The film adds the helmet-drop as its one theatrical flourish on a scene the book wrote perfectly. The book's Éowyn is found unconscious afterward, poisoned by the Nazgûl's touch; the film heals her quickly off-screen.",
      },
      {
        title: "The ships come up the river",
        paras: [
          "The battle hangs on the water: corsair sails at the quays — and out of the ships come Aragorn, Legolas, Gimli, and the men of the southern fiefs, the Dead having kept the fleet for the heir of Isildur. The field turns all at once, and the last hour of the battle belongs to the living. On the field the Ring's war is won without the Ring, which is the whole point of it, and the film lets a funeral horn play over the counting of costs.",
        ],
        book: "Book V, chapter 6: the ships and the surprise are the book's, and so is the argument among the heroes about hope — “a fool's hope” is Gandalf's own word for it, kept for the Black Gate.",
        screen: "The film's Dead-army does the quays' fighting, which the book gives to terror and rumor; the film's Aragorn lands like a legend arriving, which is exactly the book's intent.",
      },
    ],
  },
  {
    title: "The long stair",
    lede: "A tunnel, a spider, a tower of orcs, and a mountain with a door at the top of the world.",
    scenes: [
      {
        title: "Shelob",
        paras: [
          "Frodo climbs the Stair alone, Sam sent away by Gollum's lie, and the tunnel at the top of the stairs is the eldest thing in the story: Shelob's nest, the Great Spider, “she's always hungry, she always needs to feed” — older than Sauron, older than the wars, drinking the valley dry for ages. Gollum's plan runs its course: the sting, and Frodo's body grey in the dark. And then Sam, come back up the stairs on his own promise, with Sting in one hand and the Phial in the other, does the thing the whole film has been waiting for: “You shall not have him.” The spider is blinded, stung, and flees into her dark, and Sam sits by his dead friend and makes the bravest decision in the trilogy: he takes the Ring — not to rule with, but because the quest needs someone to finish it, and he is what there is.",
        ],
        book: "Book IV, chapters 8–10, told here as Book VI: Shelob's lair, the sting, and Sam's fight are the book's — the book's Sam quotes the Phial and the star above the clouds in the same breath. The book's Sam is present all along, since the book has no lembas frame; the film's Sam climbs to a friend already gone.",
        screen: "The film's Sam takes the Ring with the orc-horns already in the valley, which compresses the book's hours of grief and decision into one terrible minute. The book lets Sam sit by Frodo's body through a whole chapter of thinking; the film spares the audience nothing but the time.",
      },
      {
        title: "The tower of Cirith Ungol",
        paras: [
          "Sam hears the orc-host argue its way up the tower — Frodo alive after all, a captive, searched for the mithril shirt. Two squabbling captains and a rebellion of orcs empty the gate for him: the book's orc-quarrel does half Sam's fighting for him. He climbs past the Watchers, breaks them with the Phial, finds Frodo in the top chamber stripped and dazed, and gives the Ring back — the second creature in the story to hand it over willingly, and the first to do it twice.",
        ],
        book: "Book VI, chapter 1, “The Tower of Cirith Ungol”, kept nearly whole: the orc-feud, the Watchers, the rescue, and Sam's return of the Ring are Tolkien's own. The book's Sam keeps the Ring longer, in the book's only account of a Ring-bearer's day of possession; the film hurries him.",
        screen: "The film's tower fight is smaller than the book's — the book's Sam clears the tower with a soldier's patience the films rarely grant him — but the scene's heart, the Ring's return, is kept exactly.",
      },
      {
        title: "Mount Doom",
        paras: [
          "The last march: Gollum found them again at the mountain's foot, and the three of them claw up the slopes of Orodruin while the world's war is spent to keep Sauron's Eye elsewhere. At the Crack of Doom the Ring wins: Frodo turns, and claims it — “The Ring is mine.” And Gollum, for whose pity the whole story was written, takes the finger and the Ring together, dances his one happy dance on the edge, and falls. The Mountain erupts; the Ring is gone where it was made; and Frodo, crawling back from the fire, says the film's truest sentence: “I'm glad to be with you, Samwise Gamgee, here at the end of all things.”",
        ],
        book: "Book VI, chapter 3, “Mount Doom”, kept whole: the claiming, Gollum's bite, the fall, and Frodo's sentence are the book's own words nearly verbatim — the book's Frodo says “I am glad you are here with me… at the end of all things, Sam.”",
        screen: "The film gives Gollum's end its comedy back — the book's Gollum simply steps too far — and adds the fire-flood for the eagles to beat. The book's last line of the chapter is Frodo's wish that he had never known the Ring; the film trades it for the gladness.",
      },
      {
        title: "The Eagles",
        paras: [
          "At the Black Gate, Aragorn's small army holds the line of fools' hope — “For Frodo,” Aragorn says, and leads the charge himself, the last argument of the West spent to buy two hobbits two minutes. The two minutes are bought. The Ring is undone in fire, the Eye dies in light, Barad-dûr falls, the fields of Mordor open into earthquake, and the Eagles come down the wind over the ruin — Gwaihir and his brothers, carrying two burnt hobbits out of the furnace of their own story.",
        ],
        book: "Book V, chapter 10 and Book VI, chapter 3: the Black Gate, “For Frodo” as Aragorn's last word before the charge (the book's Aragorn speaks it as he rides), and the eagles' rescue are all the book's. The book's battle ends when the Ring does; the film's ends when the earthquake does.",
        screen: "The film's Barad-dûr collapse is spectacle around book fact: the tower falls because the Ring that made it is gone. The book's Sauron passes “away out of thought and time”, and the film stages exactly that, at scale.",
      },
    ],
  },
  {
    title: "The return journey",
    lede: "A crowning, a book of pages, a ship going west, and the best last line in the language.",
    scenes: [
      {
        title: "The crowning",
        paras: [
          "The field is won and the city stands, and Aragorn son of Arathorn is crowned King of Gondor and Arnor in the circle of the White City — and bows to the four hobbits standing small in the crowd. “My friends,” he says, “you bow to no one.” And a city of men bows to four halflings, who shook the world at ankle-height. The White Tree flowers again; Faramir takes Ithilien; Éowyn and Faramir find each other over their wounds; Gandalf the White goes home to his own errands, satisfied.",
        ],
        book: "Book VI, chapters 4–6, compressed to one ceremony: the crowning, the hobbits' bow, and “you bow to no one” are the book's own — the book adds the song of the minstrel, the betrothal of Éowyn and Faramir, and Aragorn's long forgiveness of the Steward's house.",
        screen: "The film cuts the book's Ship-kings and the passing of the Guard, and stages the crowning in one sunlit shot. What the film drops entirely is the book's next chapter — and that is the film's one real omission, noted below.",
      },
      {
        title: "The Grey Havens",
        paras: [
          "Frodo's book is written — “There and Back Again, a Hobbit's Holiday” — and it will not stop hurting. “How do you pick up the threads of an old life?” his voice asks, over a Shire that healed without him: “How do you go on, when in your heart you begin to understand — there is no going back? There are some things that time cannot mend. Some hurts that go too deep… that have taken hold.” At the Havens, a ship waits for the ring-bearers: Bilbo — “I think I'm quite ready for another adventure” — and Gandalf, and Galadriel, and Elrond. Frodo leaves Sam the book. “The last pages are for you, Sam.” And the ship goes west, and Sam walks back up the lane to Bag End and a small yellow light, and says the last line of the whole story: “Well, I'm back.”",
        ],
        book: "Book VI, chapters 8–9: the Havens, Frodo's wound that never healed, the gift of the Red Book, and “Well, I'm back” — the book's final sentence, kept by the film as its final sentence. Bilbo's readiness for “another adventure” is the book's own humour.",
        screen: "The film's largest cut lives here, and the film barely mentions it: the Scouring of the Shire — Book VI, chapter 8 — where the hobbits come home to a Shire ruled by Saruman's gang and take it back themselves, is dropped entirely. The book's Shire needs saving; the film's is saved by decree. It is the one place where the film changes the meaning of the story: the book's point is that the little folk can clean up their own gardens; the film's point is that they cannot come home unchanged.",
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

export async function renderWatchingLotr3() {
  saveHub("/guide/watching-lotr-3", "Watching guide");
  setTitle("The Return of the King on screen — watching guide");
  setDescription("Film three of three: The Lord of the Rings — The Return of the King (2003) scene by scene against the book — what happens, and what the film changed.");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the third film of the larger tale, taken a scene at a time</p>
      <h1>A watching guide to The Return of the King</h1>
      <p class="desc intro">The third film of The Lord of the Rings — The Return of the King (2003) — scene by scene against the book it comes from (Book V, chapters 1–10 and Book VI, chapters 1–9). Film one is <a href="/guide/watching-lotr">here</a>; film two is <a href="/guide/watching-lotr-2">here</a>. Each scene tells what happens on screen, and carries two notes: what Tolkien wrote, and what the film changed. Scenes follow the film’s running order, with the film’s two parallel stories — the war of the West, and Frodo’s road — grouped in turn.</p>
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
