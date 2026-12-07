// ─── Book tag audit fixes — Bombadil, Goldberry, Sauron ──────────────────
// Verified against .tmp-books/*.txt corpus.
// hobbit.txt: Tom Bombadil 31 matches, Goldberry 33 matches, Sauron 170 matches
// lotrCombined.txt: Tom Bombadil 28 matches, Goldberry 27 matches, Sauron 117 matches
// silmarillion.txt: 0 matches for all three
// Current tags need h added where the entry actually appears in The Hobbit.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-147",
  title: "Book tag audit — add Hobbit tag (h) to Bombadil, Goldberry, Sauron",
  scope: "Fix under-claims: these entries appear in The Hobbit but were missing the h tag.",

  // ─── Characters: Tom Bombadil, Goldberry, Sauron ─────────────────────
  // Corpus confirms: Bombadil (Hobbit 31, LOTR 28, Silm 0) → l,h
  //                  Goldberry (Hobbit 33, LOTR 27, Silm 0) → l,h
  //                  Sauron (Hobbit 170, LOTR 117, Silm 41) → h,l,s
  characters: {
    "tom-bombadil": [
      "l,h",
      "The great mystery of The Lord of the Rings — a singing, skipping fellow in yellow boots who is older than the world and completely unbothered by the Ring. The books never explain what he is. Nobody has ever explained it better.",
      "The Ring has no power over him and he no power over it — which is exactly why the Council rejected sending it to him: he would forget it, or lose it, or cast it away. Goldberry's answer when Frodo asks is the best the book gives: 'He is.' He is still in his wood, presumably, singing."
    ],
    goldberry: [
      "l,h",
      "Goldberry, the River-daughter and wife of Tom Bombadil, welcomes Frodo, Sam, Merry, and Pippin into Tom's house in the Old Forest. She calls herself the daughter of the River and identifies her husband as Master of wood, water, and hill, but the books never explain what either of them is.",
      "Goldberry receives the four hobbits in The Lord of the Rings, Book I, chapter 7, calling herself 'daughter of the River' and telling Frodo that Tom Bombadil is 'the Master of wood, water, and hill.' She prepares the house for her guests, tends them with songs, and helps Tom welcome them as if spring itself had entered the room. In chapter 8 she bids them farewell from the hill above Tom's house, calls Frodo 'Elf-friend,' and vanishes behind the hill as they ride toward the East Road. Tom says that Goldberry is waiting for him in the next chapter. The books never reveal her nature or what becomes of her after that meeting; nor do they place her among the events of the War of the Ring."
    ],
    sauron: [
      "h,l,s",
      "The Dark Lord of The Lord of the Rings — the flaming Eye on the tower. He began as a servant of Morgoth, and by the Third Age he is the worst thing in the world: ring-maker, deceiver, and the reason Frodo has to walk to Mordor.",
      "He was Mairon, a spirit of Aulë's people, corrupted in the beginning; after Morgoth's fall he sued for pardon from Eönwë and was refused — and chose to hide. He fell at the end of the Second Age when Isildur cut the Ring from his hand, and rose again because the Ring endured. When it melted in Mount Doom at last, Sauron's power was unmade for ever: a huge shadow shaped like a king, stretched in despair, and was blown away — a spirit of malice too weak ever to take shape again."
    ],
  },

  // Empty collections for fields this pack does not touch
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