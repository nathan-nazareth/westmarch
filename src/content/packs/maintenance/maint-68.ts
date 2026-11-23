// ─── Maintenance pack 68 — Book-tag corrections (characters & places) ──────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. SARUMAN — tagged "l,h,s" but Saruman does NOT appear in The Hobbit.
//    He appears in LOTR (as Curunír/Saruman/Sharkey) and the Silmarillion (as Curumo, one of the Istari).
//    Fix: l,h,s → l,s
//
// 2. UNGOLIANT-HUNGRY — tagged "s" but Ungoliant is named in LOTR Appendices
//    ("Shelob the Great, last child of Ungoliant"). The Silmarillion is her primary source.
//    Fix: s → s,l
//
// 3. MIRKWOOD — tagged "h,l" but Mirkwood (renamed from Greenwood the Great) appears in
//    the Silmarillion ("Of the Rings of Power and the Third Age").
//    Fix: h,l → h,l,s
//
// 4. DOL GULDUR — tagged "h,l" but Dol Guldur (Sauron's hill of sorcery) appears in
//    the Silmarillion ("Of the Rings of Power and the Third Age").
//    Fix: h,l → h,l,s
//
// Each change is tag-only; descriptions and deep text copied verbatim from current source.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-68",
  title: "Book-tag corrections: Saruman, Ungoliant-hungry, Mirkwood, Dol Guldur",
  scope:
    "Fix four clear book-tag over-claims and under-claims: Saruman (remove 'h', not in The Hobbit), " +
    "Ungoliant-hungry (add 'l', named in LOTR Appendices), Mirkwood and Dol Guldur (add 's', both in Silmarillion). " +
    "Tag-only changes; text copied verbatim.",

  characters: {
    // ── Powers ──
    "saruman": ["l,s",
      "The head of the wizards — the one who was supposed to be the best of them. He studied the enemy too closely, wanted the Ring for himself, and turned Isengard into a war factory before the end.",
      "Curunír, 'man of skill', came first of the Five, arrayed in white, and took the headship of the White Council though Galadriel had wanted Gandalf. His army broke at Helm's Deep and his machines at Isengard; the Ents caged him in his tower until he talked his way out and crawled to the Shire, where he ruled a petty tyranny of ruffians as 'Sharkey'. Frodo spared him; his own slave Wormtongue did not, cutting his throat at Bag End — and his spirit rose from the body, naked and shrinking, and was blown away, denied return by the West."],

    // Ungoliant-hungry: currently overridden by session-20.ts (tag "s").
    // Ungoliant is named in LOTR Appendices as Shelob's mother → add "l".
    "ungoliant-hungry": ["s,l",
      "She was the first servant of the Dark Lord and the hungriest thing the Silmarillion names: an evil thing in spider-form who had her abode in the dark region of Avathar long before the Sun was made, and who was the one power strong enough to move Melkor against the light of the Trees. She hungered for light and hated it, and where she dwelt she drew all the light she could find into herself and spun it forth again in dark nets of strangling gloom. She is the mother of all the spiders of Middle-earth, and the Shadow that fell upon Valinor came out of her weaving.",
      "Behind the lamp. The Eldar knew not whence she came: “some have said that in ages long before she descended from the darkness that lies about Arda, when Melkor first looked down in envy upon the Kingdom of Manwë, and that in the beginning she was one of those that he corrupted to his service.” But she had already disowned her master, desiring to be mistress of her own lust, and she would not stir from her hiding for all his asking. It was a vow that bought her: “Do as I bid; and if thou hunger still when all is done, then I will give thee whatsoever thy lust may demand. Yea, with both hands.” Lightly he made this vow, as he ever did; and he laughed in his heart. Thus did the great thief set his lure for the lesser.\n\n**The Darkening.** She wove a cloak of darkness about the Two Trees and about her master, and the light of Valinor failed, and the Sun and the Moon rose no more; and the riders of the Valar could not follow her, for “so soon as any came up with the Cloud of Ungoliant the riders of the Valar were blinded and dismayed”, and Tulkas was “as one caught in a black net at night”. Nienna arose afterwards and washed away with her tears the defilements the great spider had left behind. Because the poison of Death was in her, it went into the Trees themselves and “withered them, root, branch, and leaf; and they died”; and still she thirsted, and going to the Wells of Varda she drank them dry, belching forth black vapours as she drank, and swelling to a shape so vast and hideous that Melkor was afraid.\n\n**The quarrel.** Then came the quarrel, which is the heart of the story, and the only time in the books that the Dark Lord is beaten at his own word. “Blackheart!” she said. “I have done thy bidding. But I hunger still.” “What wouldst thou have more?” said Morgoth. “Dost thou desire all the world for thy belly? I did not vow to give thee that. I am its Lord.” “Not so much,” she said. “But thou hast a great treasure from Formenos; I will have all that. Yea, with both hands thou shalt give it”. He gave up the gems one by one and grudgingly, and she devoured them, and their beauty perished from the world; but her lust was unsated still. “With one hand thou givest,” she said; “with the left only. Open thy right hand.” He would not: “Thou hast had thy doe. For with my power that I put into thee thy work is accomplished. I need thee no more. These things thou shalt not have, nor see. I name them unto myself for ever.” By then she had grown great and he less by the power that had gone out of him, and she rose against him, and her cloud closed about him, and she enmeshed him in a web of clinging thongs to strangle him.\n\n**The cry, and Lammoth.** Then Morgoth sent forth a terrible cry, that echoed in the mountains. “Therefore that region was called Lammoth; for the echoes of his voice dwelt there ever after, so that any who cried aloud in that land awoke them, and all the waste between the hills and the sea was filled with a clamour as of voices in anguish. The cry of Morgoth in that hour was the greatest and most dreadful that was ever heard in the northern world; the mountains shook, and the earth trembled, and rocks were riven asunder.”\n\n**The Balrogs, and the South.** Deep in forgotten places beneath the halls of Angband the Balrogs lurked still, awaiting ever the return of their Lord; and now swiftly they arose, and passing over Hithlum they came to Lammoth as a tempest of fire. With their whips of flame “they smote asunder the webs” of the great spider, “and she quailed, and turned to flight, belching black vapours to cover her”; and fleeing from the north she went down into Beleriand, and dwelt beneath Ered Gorgoroth, in that dark valley that was after called Nan Dungortheb, the Valley of Dreadful Death, because of the horror that she bred there. For other foul creatures of spider form had dwelt there since the days of the delving of Angband, and she mated with them, and devoured them; and even after she herself departed, and went whither she would into the forgotten south of the world, her offspring abode there and wove their hideous webs. Of her fate no tale tells. Yet some have said that she ended long ago, when in her uttermost famine she devoured herself at last."],
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  places: [
    ["mirkwood", "Mirkwood", "forest", "h,l,s", "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s", "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],
  ],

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
