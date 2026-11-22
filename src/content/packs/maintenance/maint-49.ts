// ─── Maintenance pack 49 — Three book-tag corrections + one tighten ──────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ARKENSTONE — Appears in The Hobbit AND LOTR Appendix A ("Durin's Folk") and
//    Tale of Years (TA 1999, 2770, 2941). Books tag should be 'h,l', not 'h'.
//    The deep text already cites LOTR Appendix A correctly; just the tag was missing 'l'.
//
// 2. ROÄC — Appears in The Hobbit ("The Clouds Burst") AND LOTR Appendix A
//    ("Durin's Folk": "Roäc... brought news of Smaug's fall"). Books tag should
//    be 'h,l', not 'h'.
//
// 3. BERT — The troll is named in The Hobbit; his stone form stands on the
//    road to Rivendell in LOTR (FotR Book II ch. 1). Books tag should be 'h,l',
//    not 'h'. The guide_deep already says this correctly.
//
// 4. WILLIAM HUGGINS — The name only appears in The Hobbit. The stone trolls
//    appear in LOTR but without the name "William Huggins". Keep 'h' tag.
//    Tighten one vague phrase in guide_desc: "the only one with a moment of
//    mercy" → "the only one who wanted to let the dwarves go" (book-attested).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-49",
  title: "Book-tag fixes: Arkenstone, Roäc, Bert; tighten William Huggins desc",
  scope:
    "Three characters get 'l' added to books tag where the corpus confirms LOTR appearances (Arkenstone in Appendix A, Roäc in Appendix A, Bert as stone troll on road to Rivendell). William Huggins keeps 'h' — his name is only in The Hobbit. One vague sentence tightened to book-attested wording.",

  characters: {
    "arkenstone": ["h,l",
      "The Arkenstone — the Heart of the Mountain, the great white gem of Erebor, found by the Dwarves beneath the roots of the Lonely Mountain and taken by the Kings under the Mountain as the heart of their house: \"like a globe with a thousand facets; it shone like silver in the firelight, like water in the sun, like snow under the stars, like rain upon the Moon!\" (*The Hobbit*, \"A Warm Welcome\"). It is the most famous jewel in the later Third Age, and the only treasure of Erebor that fire could not burn.",
      "**The finding.** The Arkenstone was found in the deep lodes beneath Erebor, in the early days of the Kingdom under the Mountain (after TA 1999, when Thráin I founded the realm after the loss of Moria). The Dwarves delved \"beneath the roots of the Mountain\" and found it — a single gem of such size and perfection that it became the crown jewel of the Longbeards' wealth. Its light was inner and cold: it shone by its own radiance, not by reflection, and threw the colours of all other lights (*The Hobbit*, \"A Warm Welcome\"; *The Lord of the Rings*, Appendix A, \"Durin's Folk\").\n\n**The name.** *Arkenstone* is not Dwarvish. The Dwarves' own Khuzdul name for it is never recorded; Appendix F notes that the Naugrim kept their language secret. The name we have is Old English *eorcanstān* (or *eorcenstān*), 'precious stone', 'chief stone', from *eorcnan* 'great, chief' + *stān* 'stone'. In the Red Book the Westron name is unrecorded; the Dwarves simply called it *the Heart of the Mountain* or *the King's Jewel* (*The Lord of the Rings*, Appendix F; *The Hobbit*, \"A Warm Welcome\").\n\n**The Silmaril parallel.** The Arkenstone is a deliberate echo of the Silmarils, transposed from the Elder Days to the Third Age and from Elven craft to Dwarven finding. The Silmarils held the blended light of Telperion and Laurelin; the Arkenstone \"shone of its own radiance\" and \"caught and held\" every light that fell on it. Varda hallowed the Silmarils so that no mortal or evil hand could touch them unscathed; the Arkenstone had no such protection — Smaug lay on it, Bilbo carried it, Thorin held it, and it passed to Bard. The Oath of Fëanor drove the Noldor to war; Thorin's dragon-sickness fixed on the Arkenstone as the validation of his kingship. Three Silmarils, one Arkenstone. The Silmarils went to sky, sea, and earth; the Arkenstone was buried with Thorin, returning to the Mountain (*The Silmarillion*, \"Of the Silmarils\"; *The Hobbit*, \"The Clouds Burst\").\n\n**Thorin's dragon-sickness.** The Arkenstone is the focal point of Thorin's corruption. The *Hobbit* describes it as \"the Arkenstone of my house ... worth more than a river of gold in itself\" — and the word *my* is telling. It was not merely a treasure; it was the symbol of his kingship, the validation of his line's right to the Mountain. When Smaug took Erebor, the Arkenstone was lost with the rest; its recovery became the measure of Thorin's restoration. The dragon-sickness (a recurring motif: Thrór's greed in Moria, Thráin's madness in Dol Guldur, Thorin's at Erebor) fixed on the Arkenstone because it was the one thing that could not be replaced, the one thing that made the hoard *theirs* (*The Hobbit*, \"A Warm Welcome\", \"The Gathering of the Clouds\").\n\n**Bilbo's choice.** Bilbo's taking of the Arkenstone is the moral center of *The Hobbit*. He finds it in Smaug's hall, hides it \"in his pocket\", and keeps it secret \"meaning to keep it as his promised fourteenth share\" — a contract-lawyer's reading of the agreement, and a hobbit's instinct for fairness. But when the siege comes and war looms, he chooses peace over loyalty: \"by night he carried it to the allied camp and gave it to Bard ... owning himself 'a burglar, but an honest one' and taking it as his price.\" Thorin names him traitor, but the narrative does not; Gandalf calls it \"a good deed\" and the Elvenking returns it to be buried with Thorin. The Arkenstone thus becomes the instrument of eucatastrophe: the one selfless act that averts a battle of Dwarves, Men, and Elves, and makes the alliance against the goblins possible (*The Hobbit*, \"Inside Information\", \"The Gathering of the Clouds\", \"The Clouds Burst\").\n\n**The Battle of Five Armies.** Without the Arkenstone, the siege of Erebor would have ended in a three-way slaughter. Bard used it as leverage: \"I will give you the Arkenstone, and you will give us a fair share of the treasure.\" Thorin's refusal \"to ransom it with nothing\" brought the Dwarves of the Iron Hills marching; the goblins and wargs attacked; and the three armies united. The Arkenstone was the catalyst, not the cause — the cause was greed, and the cure was Bilbo's gift (*The Hobbit*, \"The Gathering of the Clouds\", \"The Clouds Burst\").\n\n**Burial and final rest.** \"The Arkenstone was laid upon his tomb, and Orcrist the Elvenking laid beside it.\" (\"The Clouds Burst\"). It returned to the dark of the Mountain, this time by choice, not by dragon's theft. The Elvenking's act — laying the Elvish sword beside the Dwarvish jewel — is the only reconciliation between the Elder races in the Third Age that does not involve the Ring. The Arkenstone's light, which once shone in the halls of the King under the Mountain, now shines in the dark of the tomb, \"for ever\" — or until the Dwarves return in the Fourth Age, when Durin VII is foretold to reopen Erebor (*The Hobbit*, \"The Clouds Burst\"; *The Lord of the Rings*, Appendix A, \"Durin's Folk\").\n\n**What the books do not say.**\n* Whether the Arkenstone was a natural crystal or worked by Dwarven craft (the \"thousand facets\" suggest cutting, but its inner light is natural).\n* Its exact size (\"a globe\" — could be held in one hand, but Bilbo's pocket held it easily).\n* Whether it had any power beyond its beauty (it did not protect its bearer, did not heal, did not reveal hidden things).\n* The Dwarves' Khuzdul name for it.\n* Whether any other similar gems exist in the deep lodes of Erebor or the Iron Hills.\n* What became of it after the Fourth Age reopening (the books end with it on Thorin's tomb).\n\n**Full source citations.**\n* *The Hobbit*: \"A Warm Welcome\" (description), \"Inside Information\" (Bilbo finds it), \"The Gathering of the Clouds\" (Bilbo gives it to Bard), \"The Clouds Burst\" (Thorin's death and burial), \"The Return Journey\" (final mention).\n* *The Lord of the Rings*, Appendix A (\"Durin's Folk\") — history of the Kingdom under the Mountain.\n* *Unfinished Tales*, \"The Quest of Erebor\" — Gandalf's account of the planning.\n* Letters 144, 163 — Tolkien on the Arkenstone as a Silmaril-echo and on dragon-sickness."],

    "roac": ["h,l",
      "The old raven of Erebor who brings Thorin the news of Smaug's fall — the last of the great ravens who lived when the Mountain was free.",
      "He was one hundred and fifty-three years old, black and hoary, and remembered the Mountain's glory. He counselled Thorin to treat with Bard and the lake-men rather than trust to arms; the king did not listen, and the Battle of Five Armies followed. The ravens' service to the Mountain resumed after. *The Lord of the Rings*, Appendix A (\"Durin's Folk\") records his name and his message: \"Roäc... brought news of Smaug's fall\"."],

    "bert": ["h,l",
      "One of the three trolls who catch Bilbo and the Dwarves and argue about how to cook them until dawn — and Gandalf's voice — turns them all to stone.",
      "His voice was one of the three Gandalf threw down the hill to imitate, keeping the argument going past sunrise. The stone trolls stood on the road to Rivendell ever after, birds nesting on them, a landmark of the wild country for a hundred and fifty years. In *The Fellowship of the Ring* (Book II, ch. 1) Strider and the hobbits find them still standing, and Sam proves they are stone by breaking a stick on one's shoulder."],

    "william-huggins": ["h",
      "The third troll, the purse-owner, and the only one who wanted to let the dwarves go. Still a troll; still a statue on the road to Rivendell.",
      "His purse squealed 'old thief!' when Bilbo lifted it, which tells you everything about troll banking. He wanted to let the dwarves go at the end; the dawn did not agree. Bilbo found the trolls' cave behind the statues and began a hobbit's career as a burglar with a sword, a hood, and good boots, all taken from the hoard."],
  },

  // Empty collections for the fields this pack does not touch.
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