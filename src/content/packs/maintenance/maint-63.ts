// ─── Maintenance pack 63 — Guide-entry corrections (characters) ───────────
// VERIFIED against the corpus (.tmp-books/*.txt) with grep -n -i.
// Rule: copy the current text in full; then make small, book-attested fixes.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. LEAFLOCK — deep text was invented ("roots down, seasons passing unnoticed")
//    and claimed the tale leaves open what it states plainly. Treebeard, in
//    The Two Towers (ch. 4) and in the Appendices ("Treebeard and the Ents"):
//    "Only three remain of the first Ents that walked in the woods before the
//    Darkness: only myself, Fangorn, and Finglas and Fladrif – to give them
//    their Elvish names; you may call them Leaflock and Skinbark if you like
//    that better. And of us three Leaflock and Skinbark are not much use for
//    this business. Leaflock has grown sleepy, almost tree-ish, you might say:
//    he has taken to standing by himself half-asleep all through the summer
//    with the deep grass of the meadows round his knees. Covered with leafy
//    hair he is. He used to rouse up in winter; but of late he has been too
//    drowsy to walk far even then."
//    (.tmp-books/02 - The Two Towers.txt:670; lotr-appendices.txt:23643)
//    The index at the back of the volume gives "Leaflock (Finglas)".
//    Books tag "l" is right (Two Towers + LOTR Appendices).
//
// 2. MAUHÚR — the deep text said he was caught in the Riders' ring with
//    Uglúk, and that he was "part of the general ruin". The books say
//    otherwise: his lads were waiting in the forest, the newcomers came from
//    "the direction of the forest and the mountains", they fell on the
//    besieging Riders, a company of riders rode off to deal with them, and
//    afterwards "Evidently Mauhúr and his 'lads' had been killed or driven
//    off" — the books do not say which.
//    (.tmp-books/02 - The Two Towers.txt:470,476; lotr-appendices.txt:22661,
//    22795, 22837)
//    Books tag "l" is right (Two Towers + LOTR Appendices).
//
// 3. ANGBOR — the deep text said his men stood firm; the books say the
//    opposite: "defenders and foes alike gave up the battle and fled when we
//    came... Only Angbor, Lord of Lamedon, had the heart to abide us." It
//    also gave him "hillmen" at a muster; the books say "all the horsemen
//    that he could muster", and give him the name "Angbor the fearless".
//    (.tmp-books/03 - The Return Of The King.txt:1220,1243,1277;
//    lotr-appendices.txt:45540)
//    Books tag "l" is right (Return of the King + LOTR Appendices).
//
// 4. TILION — the deep text said Morgoth's spirits set on him "at his first
//    journeying" and that "he wars with them yet". The Silmarillion says the
//    assault came later, and that "there was strife in Ilmen beneath the
//    paths of the stars; but Tilion was victorious."
//    (.tmp-books/silmarillion.txt:190,192,194)
//    Books tag "s" is right (Silmarillion only).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-63",
  title: "Guide corrections: Leaflock, Mauhúr, Angbor, Tilion",
  scope:
    "Verify four character entries against the corpus and fix invented or contradicted claims: Leaflock's treeishness, Mauhúr's fate, Angbor's men, Tilion's victory over Morgoth's spirits.",

  characters: {
    // ── Ents ──
    "leaflock": ["l",
      "One of the three oldest Ents left \u2014 Treebeard himself, Leaflock and Skinbark \u2014 and his Elvish name is Finglas. He has grown sleepy and almost tree-ish, and stands by himself half-asleep through the summer with the deep grass of the meadows round his knees.",
      "Treebeard counts him among the three who remain of the first Ents that walked in the woods before the Darkness: \"Only three remain of the first Ents that walked in the woods before the Darkness: only myself, Fangorn, and Finglas and Fladrif \u2014 to give them their Elvish names; you may call them Leaflock and Skinbark if you like that better.\" Of those three, he says, \"Leaflock and Skinbark are not much use for this business\", so Treebeard looked to the younger Ents for his host. Leaflock, he says, \"has taken to standing by himself half-asleep all through the summer with the deep grass of the meadows round his knees. Covered with leafy hair he is. He used to rouse up in winter; but of late he has been too drowsy to walk far even then.\" The books say no more of him."],

    // ── Orcs ──
    "mauhur": ["l",
      "The reinforcement Ugl\u00fak was counting on: Mauh\u00far and his lads were in the forest while the Riders of Rohan ringed the camp in the eaves of the wood, and he came up too late to save it.",
      "Ugl\u00fak told his guards the one thing the riders did not know: \"Still there's one thing the fine fellows don't know: Mauh\u00far and his lads are in the forest, and they should turn up any time now.\" They did come, \"from the direction of the forest and the mountains\", and fell on the besieging riders; the riders drew their ring close round the knoll to prevent any sortie, \"while a company rode off to deal with the newcomers.\" By the time the sounds had died away it was plain what had happened: \"Evidently Mauh\u00far and his 'lads' had been killed or driven off.\" Which of the two the books do not say, and they leave no word of him after that."],

    // ── Men of Gondor ──
    "angbor": ["l",
      "The lord of Lamedon, and the one lord of Gondor who held his ground when the King of the Dead came over the fords of the Gilrain \u2014 Aragorn called him \"Angbor the fearless\".",
      "At Linhir above the mouth of Gilrain the men of Lamedon contested the fords with fell folk of Umbar and Harad who had sailed up the river. \"But defenders and foes alike gave up the battle and fled when we came, crying out that the King of the Dead was upon them. Only Angbor, Lord of Lamedon, had the heart to abide us;\" and Aragorn bade him gather his folk and come behind, if they dared, when the Grey Host had passed. With the fear of the Dead gone, \"there was a great gathering of men out of Lebennin and the Ethir, and Angbor of Lamedon came up with all the horsemen that he could muster\", to look on the Heir of Isildur. Aragorn counted him forward again: \"Four thousands I sent marching from Pelargir through Lossarnach two days ago; and Angbor the fearless rides before them.\" What became of him after that the books do not say."],

    // ── Powers ──
    "tilion": ["s",
      "The hunter of Orom\u00eb's company who steers the Moon, wayward and uncertain in his speed \u2014 one reason, the books say, why the world still has its shadows and its half-light.",
      "He was \"a hunter of the company of Orom\u00eb, and he had a silver bow. He was a lover of silver\"; when he would rest he forsook the woods of Orom\u00eb and, going into L\u00f3rien, lay his dream by the pools of Est\u00eb in Telperion's flickering beams, \"and he begged to be given the task of tending for ever the last Flower of Silver.\" Arien the maiden was mightier than he, and she was chosen for the Sun; Tilion was given the Moon, and the Noldor called the two lights R\u00e1na, the Wayward, and V\u00e1sa, the Heart of Fire. \"Tilion had traversed the heaven seven times\" before the vessel of Arien was made ready, and afterwards \"Tilion was wayward and uncertain in speed, and held not to his appointed path; and he sought to come near to Arien, being drawn by her splendour, though the flame of Anar scorched him, and the island of the Moon was darkened.\" \"Because of the waywardness of Tilion, therefore, and yet more because of the prayers of L\u00f3rien and Est\u00eb, Varda changed her counsel, and allowed a time wherein the world should still have shadow and half-light.\" Morgoth came against him at last, \"sending spirits of shadow against him, and there was strife in Ilmen beneath the paths of the stars; but Tilion was victorious.\" He goes still, as he shall ever be."],
  },

  // No places, dictionary, canon duels, or lore checks changes this batch
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
