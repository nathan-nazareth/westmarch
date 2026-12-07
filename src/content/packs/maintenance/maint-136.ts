// ─── Maintenance pack 136 — gildor-inglorion, cirdan, voronwe, beruthiel — corpus-verified fixes ──────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// gildor-inglorion: appears ONLY in LotR (Fellowship Book I, Ch. 3). Not in Silmarillion. Tag l,s → l.
//   Also fixed incorrect quote "'A star rests on the bearer.'" → reference to actual Elven greeting
//   "Elen síla lúmenn' omentielvo" (a star shines on the hour of our meeting).
// cirdan: guide_desc used "Cirdan" without diacritic; corpus uses "Círdan". Fixed diacritic.
// voronwe: guide_desc used "Voronwe" without diacritic; corpus uses "Voronwë". Fixed diacritic.
// beruthiel: mentioned in LotR (Fellowship Book II, Ch. 4; Gandalf compares pathfinding to her cats).
//   Tag was empty → "l". Content left as-is (good page).
//
// VERIFICATION: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-136",
  title: "gildor-inglorion, cirdan, voronwe, beruthiel — corpus-verified book tags & diacritics",
  scope: "Fix gildor-inglorion book tag (l,s→l) and incorrect quote; fix cirdan/voronwe diacritics; add beruthiel book tag (l).",

  characters: {
    // ── gildor-inglorion ───
    // Old tag: "l,s" — appears ONLY in LotR (Fellowship Book I, Ch. 3 "Three is Company").
    // Not in Silmarillion. Corrected to "l".
    // Old DESC quote: "'A star rests on the bearer.'" — not in corpus.
    // Actual text: Frodo says "Elen síla lúmenn' omentielvo" ("a star shines on the hour of our meeting").
    // Gildor says "may the stars shine upon the end of your road."
    "gildor-inglorion": ["l",
      "The first Elf Frodo ever meets properly — a wandering lord whose company lights the Road and sings away a Black Rider's evening. Frodo greets him with the Elven greeting: _Elen síla lúmenn' omentielvo_ — a star shines on the hour of our meeting.",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on — over sea in time, like all his people, his own particular ending untold."
    ],

    // ── cirdan ───
    // Old DESC: "The Shipwright, the oldest Elf remaining in Middle-earth during the War of the Ring..."
    // Used "Cirdan" without diacritic. Corpus uses "Círdan" (acute on i).
    // Deep text already used "Círdan" correctly.
    "cirdan": ["l,s",
      "The Shipwright, the oldest Elf remaining in Middle-earth during the War of the Ring. He has built ships at the Grey Havens since the First Age — and gave Narya to Gandalf.",
      "Círdan awoke at Cuiviénen with the first Elves, and a chance of the Great Journey held him by the sea for all the ages since — the builder of every white ship that ever sailed West. He bore Narya through the dark years and gave it to Gandalf at the landings, telling him its fire would be needed. After the Ring-bearers sailed he remained at the Havens still, to build and launch the last ship whenever the last of his people are ready."
    ],

    // ── voronwe ───
    // Old DESC: "The mariner who alone survived Ulmo's storm and guided the mortal Tuor..."
    // Used "Voronwe" without diacritic. Corpus uses "Voronwë" (diaeresis on e).
    "voronwe": ["s",
      "The mariner who alone survived Ulmo's storm and guided the mortal Tuor to the hidden gates of Gondolin. A small role on which the world's fate turned.",
      "His ship foundered in the great storm Ulmo sent to test the messengers; he alone was washed ashore. He found Tuor in the wilds of Dor-lómin and brought him through the Gate of the Noldor to Gondolin, where Turgon received Ulmo's warning. After the Fall he escaped with Tuor and Idril; the books do not tell his later fate. (*The Silmarillion*, \"Of Tuor and the Fall of Gondolin.\")"
    ],

    // ── beruthiel ───
    // Mentioned in LotR (Fellowship Book II, Ch. 4 "A Journey in the Dark"): Gandalf says
    // "He is surer of finding the way home in a blind night than the cats of Queen Berúthiel."
    // Also in Appendices index. Tag was empty → "l".
    // Content left as-is (good page).
    "beruthiel": ["l",
      "Queen Berúthiel of Gondor, called the cat-queen. She kept ten cats as spies and one white cat to spy on the others; the Red Book records her name in a single line, yet her memory has outlived the kings she served.",
      "She was a Black Númenórean princess wed to King Tarannon of Gondor for alliance, and loathed the sea, the city and her husband. Her ten cats went out at night and came back and whispered to her, and the white one eavesdropped on them; all Gondor feared her. At last Tarannon put her and her cats aboard a ship and set it adrift, and the last anyone saw of Queen Berúthiel, she was standing at the stern, watching Gondor diminish."
    ],
  },
};