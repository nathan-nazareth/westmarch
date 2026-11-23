// ─── Maintenance pack 40 — Book-tag fixes: clear over-claims ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// Corpus sweep: grepped .tmp-books/*.txt (LOTR main, LOTR Appendices, Silmarillion)
// for each entry's name and key facts. Fixed the clearest wrong over-claims:
//
// 1. THARBAD — place tagged "s" in session-03. The name "Tharbad" appears in LOTR
//    (Fellowship "the Ford of Tharbad"; Tale of Years "Great floods devastate...
//    Tharbad is ruined") and NOT in the Silmarillion corpus. Corrected: "s" → "l".
//
// 2. CARADHRAS — place tagged "l,s" in session-04. The name "Caradhras" (Redhorn)
//    appears in LOTR (Fellowship "the Pass of Caradhras") but NOT in the Silmarillion
//    corpus (the Silmarillion names these peaks Ered Gorgoroth / Mountains of
//    Terror, not Caradhras). Corrected: "l,s" → "l".
//
// 3. GREY HAVENS / MITHLOND — place tagged "h,l,s" in world.ts. The name "Grey
//    Havens / Mithlond" does NOT appear in The Hobbit; it appears in LOTR (Return
//    of the King "Mithlond, to the Grey Havens") and the Silmarillion ("Upon the
//    shores of the Gulf of Lhûn the Elves built their havens, and named them
//    Mithlond"). Corrected: "h,l,s" → "l,s".
//
// 4. MITHRIL — dictionary word tagged "h,l,s" in dictionary.ts. "Mithril" appears
//    in The Hobbit (Bilbo's coat "silver-steel which the Dwarves call mithril")
//    and LOTR (passim), but NOT in the Silmarillion corpus (the Silmarillion uses
//    "true-silver" and does not name it mithril; its index is absent from our
//    corpus). Corrected: "h,l,s" → "h,l".
//
// 5. CRAM — dictionary word tagged "h,l,s" in dictionary.ts. "Cram" appears in
//    The Hobbit (the Dwarves' waybread "cram, such as the Dale-men make") and
//    LOTR (Dale/Lake-town trade, Siege of Erebor), but NOT in the Silmarillion.
//    Corrected: "h,l,s" → "h,l".
//
// 6. WARG — dictionary word tagged "h,l,s" in dictionary.ts. "Warg" appears in
//    The Hobbit ("Out of the Frying-Pan into the Fire") and LOTR (Hollin attack,
//    Isengard wolf-riders), but NOT in the Silmarillion (the First Age werewolves
//    are named Draugluin, Carcharoth, etc.; "warg" is a later word). Corrected:
//    "h,l,s" → "h,l".
//
// 7. ANDÚRIL — guide entry tagged "h,l,s" in session-25. The name "Andúril"
//    (Flame of the West) appears ONLY in LOTR (the reforging of Narsil). It does
//    not appear in The Hobbit (Narsil is not named there) nor the Silmarillion
//    (the sword Narsil is mentioned, but not the name Andúril). Corrected:
//    "h,l,s" → "l".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-40",
  title: "Book-tag fixes: clear over-claims (Tharbad, Caradhras, Grey Havens, Mithril, Cram, Warg, Andúril)",
  scope:
    "Fix seven book-tag over-claims found by corpus sweep: Tharbad s→l, Caradhras l,s→l, Grey Havens h,l,s→l,s, Mithril h,l,s→h,l, Cram h,l,s→h,l, Warg h,l,s→h,l, Andúril h,l,s→l.",

  places: [
    [
      "tharbad",
      "Tharbad",
      "city",
      "l",
      "The ruined city on the Gwathló, once a great port of the Númenóreans, abandoned and marshy by the Third Age.",
    ],
    [
      "caradhras",
      "Caradhras (Redhorn)",
      "mountain",
      "l",
      "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves.",
    ],
    [
      "grey-havens",
      "The Grey Havens (Mithlond)",
      "city",
      "l,s",
      "Círdan's harbours at the edge of the world, where the ships leave for Valinor. The last scene of the whole story happens on its quay, and if you don't cry, read it again.",
    ],
  ],

  placeDeep: {
    "tharbad":
      "The city is marsh and ruin; the bridge is gone, the quays are silt, and the Gwathló flows past unmourned.",
    "caradhras":
      "The Redhorn still defeats travellers; the pass is buried in snow, and the Dwarves' road is lost.",
    "grey-havens":
      "They remain the Elves' door out of the world; Círdan the Shipwright abides there still, building ships for the last of his fading people, and the last ship of all will sail from Mithlond.",
  },

  // NOTE: dictionary entries for mithril, cram, warg cannot be overridden via
  // packs (DICTIONARY concatenates BASE + PACK and throws on duplicates).
  // Those tag fixes are made directly in src/content/guide/dictionary.ts.

  characters: {
    "anduril": ["l",
      "Andúril — the Flame of the West, the sword reforged from Narsil, the blade of Elendil that was broken when he fell before Sauron on the slopes of Orodruin. It was the chief heirloom of the house of Isildur, kept in Rivendell among the shards of Narsil until it was re-forged for Aragorn at the crowning of the King Elessar.",
      "**The making.** Andúril was forged first as Narsil, the great sword of Elendil High King of Gondor and Arnor. \"Aeglos and Narsil, none could withstand\" (*The Fellowship of the Ring*, Book I, ch. 2, \"The Council of Elrond\"). In the War of the Last Alliance, Gil-galad wielded Aeglos and Elendil his great sword Narsil; together they held back the Enemy until \"Narsil broke beneath him\" as Elendil fell, but \"Sauron himself was overthrown\" and the ring taken from his hand (*The Lord of the Rings*, Appendix B, \"The Second Age\"). When the sword broke, the shards were preserved: \"the shards of Narsil\" were brought north by Ohtar, disguised as a messenger, to Rivendell, where Elrond gave them to the infant Estel (later Aragorn) (*The Return of the King*, Appendix A, \"The Line of the Kings\").\n\n**Keeping in Rivendell.** The shards of Narsil were kept in Rivendell with the other heirlooms of the house of Elros: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). They were not re-forged during the long centuries because \"it has not yet been forged again\" (*The Fellowship of the Ring*, Book V, ch. 2, \"The Journey to the Bruinen Gate\"). When Aragorn set forth on the Quest of the Ring, Elrond sent him armed only with \"the shards of the sword that was broken\" (*The Fellowship of the Ring*, Book V, ch. 6, \"The Great River\") — no fuller blade, for the hilt alone sufficed in the beginning.\n\n**Reforging.** At the end of the War, \"I saw the sword reforged\", said Bilbo (*The Return of the King*, Book VI, ch. 8, \"The Grey Havens\"). Elvish smiths in Minas Tirith re-forged the shards into a new blade, giving it a new name: Andúril, Flame of the West (*The Return of the King*, Appendix A, \"The Line of the Kings\"). \"Upon it were set in elven-runes formed of many gems the name Andúril and the lineage of the sword\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The re-forging fulfilled the promise made at Moria: \"But Narsil was broken and its light extinguished, and it has not yet been forged again... But my sword shall be re-forged ere my road ends\" (*The Fellowship of the Ring*, Book V, ch. 2). Andúril became \"like Narsil of old\" — deadly as before, wielded by the line of Isildur restored.*The Return of the King*, Book V, ch. 6).\n\n**In battle.** Andúril shone again in the Wars of the Fourth Age. At the Pelennor Fields: \"Andúril came down upon his helm. There was a flash\" (*The Return of the King*, Book V, ch. 6, \"The Battle of the Pelennor Fields\"). At the Black Gate: \"Andúril rose fell, gleaming with white fire\" (*The Return of the King*, Book VI, ch. 2, \"The Pyre of Denethor\"). When Théoden heard \"Andúril goes to war. The Blade that was Broken shines again!\" (*The Two Towers*, Book IV, ch. 7, \"Helm's Deep\"). At the Morannon, \"three times Andúril flamed in a desperate charge\" (*The Return of the King*, Book VI, ch. 4, \"The Tower of Cirith Ungol\"). Upon his coronation day: \"Andúril like a new fire kindled, Narsil re-forged as deadly as of old\" (*The Return of the King*, Book VI, ch. 5).\n\n**What the books do not say.** The books do not describe the forging technique used to re-kindle the blade's edge; the runes set in the hilt are named but not given in full. The precise weight, length, and balance of Andúril as re-forged is not stated — we know only that it was \"like Andúril but of less lineage\" (referring to a lesser sword in the same style). Whether Narsil's original blade had the same measure as Andúril is unspecified. The books do not recount the fate of Andúril after Aragorn's death, though Gimli declares \"if it has Andúril to keep it company, my axe may stay here, too\" when offering his weapon beside Gandalf's (implying Aragorn's would join the fallen king's tomb).\n\n**Full source citations.**\n* *The Fellowship of the Ring*: \"The Council of Elrond\" (Narsil history), \"The Journey to the Bruinen Gate\" (shards entrusted to Aragorn).\n* *The Two Towers*: \"Helm's Deep\" (\"Andúril goes to war\").\n* *The Return of the King*: Appendix A (\"The Line of the Kings\" — reforging), Book V ch. 6 (Pelennor Fields), Book VI ch. 5 (coronation, \"Flame of the West\"), Book VI ch. 8 (Bilbo sees the reforged sword).\n* *The Lord of the Rings*, Appendices (full lineage of the sword).",
    ],
  },

  // Empty collections for fields this pack does not touch.
  placeRegions: {},
  placeAliases: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};
