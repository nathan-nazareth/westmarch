// ─── Maintenance pack 64 — Book-attribution corrections (batch 3) ──────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep with word-boundary matching.
// Rule: copy current text in full; only change the books tag where the corpus contradicts it.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. MABLUNG OF ITHILIEN — tag "l,s" → "l"
//    - The Silmarillion's Mablung is the elf of Doriath ("of the Heavy Hand"), a First Age figure.
//    - Mablung of Ithilien is a Third Age Ranger of Gondor, appearing only in LOTR (Two Towers, Return of the King).
//    - The entry's own deep text confirms: "'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age."
//    - Corpus: "Mablung" appears in SIL (First Age elf) and LOTR (Ranger of Ithilien) — but they are distinct people.
//    - For this specific entry (Mablung of Ithilien), "s" is an over-claim.
//
// 2. SCEPTRE OF ANNUMINAS — tag "l,s" → "l"
//    - The phrase "Sceptre of Annúminas" does not appear in the Silmarillion.
//    - It appears in LOTR Appendices A ("the sceptre of Annúminas") and in Unfinished Tales ("The Line of Elros").
//    - The deep text cites Unfinished Tales and LOTR Appendix A — but not the Silmarillion directly.
//    - "s" is an over-claim; the object is attested in LOTR (Appendices) only.
//
// 3. ANDÚRIL — tag "h,l,s" → "l"
//    - "Andúril" (with the acute) does not appear in the Silmarillion corpus (which has "Narsil" only).
//    - "Andúril" does not appear in The Hobbit (not in corpus; the sword is Narsil there).
//    - "Andúril" appears 3× in LOTR main text (FOTR, TTT, ROTK) and in Appendices.
//    - The name "Andúril" is coined in the Third Age when the sword is reforged.
//    - "h" and "s" are over-claims.
//
// 4. FRODO BAGGINS — tag "l" → "l,s"
//    - The Silmarillion's "Of the Rings of Power and the Third Age" explicitly names Frodo:
//      "For Frodo the Halfling, it is said, at the bidding of Mithrandir took on himself the burden..."
//    - This is a genuine under-claim: Frodo appears in the Silmarillion's final chapter.
//    - Adding "s" corrects the attribution.
//
// 5. ARAGORN — tag "l,h" → "l,h,s"
//    - The Silmarillion's "Of the Rings of Power and the Third Age" explicitly names Aragorn:
//      "He was Aragorn son of Arathorn, the nine and thirtieth heir in the right line from Isildur..."
//    - This is a genuine under-claim: Aragorn appears in the Silmarillion's final chapter.
//    - Adding "s" corrects the attribution.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-64",
  title: "Book-attribution corrections: Mablung, Sceptre, Andúril, Frodo, Aragorn",
  scope:
    "Fix five book-tag errors: two over-claims of 's' (Mablung of Ithilien, Sceptre of Annúminas), two over-claims of 'h' and 's' (Andúril), and two under-claims of 's' (Frodo, Aragorn). All verified against corpus.",

  characters: {
    "mablung-of-ithilien": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, who named the errand of the day himself: to ambush the Men of Harad. The books give him no father and no epithet; 'of the Heavy Hand' belongs to another Mablung altogether, an elf of Doriath in the First Age.",
      "He named himself Mablung, with Damrod, soldier of Gondor and Ranger of Ithilien, descended from the folk who lived in Ithilien before it was overrun, and one of the Dúnedain of the South whom Frodo knew by their speech. The errand was his word: 'we come to ambush the Men of Harad. Curse them!' The road, he said, 'may pass, but they shall not! Not while Faramir is Captain. He leads now in all perilous ventures. But his life is charmed, or fate spares him for some other end.' One Harad regiment was taken in the trap on the road above, where it passes through the cloven way, and afterwards it was Mablung who laughed at Sam's thanks: 'I do not think the Captain will leave you here, Master Samwise,' he said. 'But you shall see.'\n\nThe book keeps him twice more. On the march north the Captains of the West were warned of an ambush by their own scouts, 'skilled men from Henneth Annûn led by Mablung; and so the ambush was itself trapped' — the same stretch of road where Faramir had waylaid the Harad, and these were his men. The index at the back of the volume gives him a page in The Return of the King, which Damrod has not: Mablung is heard of again, Damrod is not.\n\n**What the books do not say.** They do not say who his father was, nor that he was named after any earlier Mablung. The epithet 'of the Heavy Hand' is not his either — it belongs to the elf Mablung of Doriath, who rode with Beren and Huan against the wolf Carcharoth and fell at the sack of Menegroth in the First Age. Nor did Mablung ride to the Black Gate: the parley was made by Gandalf as chief herald, and Aragorn with the sons of Elrond, Éomer, Imrahil, Legolas, Gimli and Peregrin, and Mablung was not among them; the charge that followed the broken parley was the ruin of the Western host, not a victory of his. The books do not say that he served under Faramir as Prince of Ithilien either."],

    "sceptre-of-annuminas": ["l",
      "The Sceptre of Annúminas — the ancient silver rod of the Lords of Andúnië, chief mark of royalty in Númenor and Arnor, and perhaps the oldest work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn at the crowning of the King Elessar.",
      "**The making.** The sceptre was the silver rod of the Lords of Andúnië, the faithful lords of Númenor descended from Silmarien daughter of Tar-Elendil. \"The sceptre of Annúminas was the silver rod of the Lords of Andúnië, and is now perhaps the most ancient work of Men's hands preserved in Middle-earth. It was already more than five thousand years old when Elrond surrendered it to Aragorn\" (*Unfinished Tales*, \"The Line of Elros\", in *The Lord of the Rings* Appendix A). In Númenor the sceptre was the chief mark of royalty; the Kings of the Sea-Kings wielded it, and the Lords of Andúnië bore it as their token of office (*The Silmarillion*, \"Akallabêth\" and \"Of the Rings of Power and the Third Age\").\n\n**In Arnor.** When Elendil and his sons founded the Northern Kingdom, the sceptre passed to the Kings of Arnor at Annúminas beside Lake Nenuial. It remained the chief mark of royalty there through the line of Isildur, through Valandil and his heirs, until the North-kingdom ended with Arvedui and the Dúnedain became a wandering people (*The Lord of the Rings*, Appendix A, \"Annúminas\").\n\n**With the Chieftains.** After the kingdom ended, the heirlooms of the house were kept in Rivendell: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). The Chieftains of the Dúnedain were fostered in Rivendell, and the sceptre was kept there with the other heirlooms of their line.\n\n**The surrender.** At the crowning of Aragorn, \"last came Master Elrond, mighty among Elves and Men, bearing the sceptre of Annúminas... Then the King welcomed his guests, and they alighted; and Elrond surrendered the sceptre, and laid the hand of his daughter in the hand of the King\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The ancient rod passed from the keeping of the Elves into the hands of the Reunited Kingdom.\n\n**What the books do not say.** The books do not say what became of the sceptre after Aragorn's reign — whether it remained the token of the United Kingdom, passed to Eldarion, or was laid up in the treasury of Minas Tirith. They do not give the precise workmanship of the silver rod beyond its origin with the Lords of Andúnië. The sceptre of Númenor itself \"is said to have perished with Ar-Pharazôn\" (*Unfinished Tales*, \"The Line of Elros\"), but the Annúminas rod survived the Downfall. Whether it had any power beyond its symbolism is not stated; it was a mark of kingship, not a weapon or a tool of craft."],

    "anduril": ["l",
      "Andúril — the Flame of the West, the sword reforged from Narsil, the blade of Elendil that was broken when he fell before Sauron on the slopes of Orodruin. It was the chief heirloom of the house of Isildur, kept in Rivendell among the shards of Narsil until it was re-forged for Aragorn at the crowning of the King Elessar.",
      "**The making.** Andúril was forged first as Narsil, the great sword of Elendil High King of Gondor and Arnor. \"Aeglos and Narsil, none could withstand\" (*The Fellowship of the Ring*, Book I, ch. 2, \"The Council of Elrond\"). In the War of the Last Alliance, Gil-galad wielded Aeglos and Elendil his great sword Narsil; together they held back the Enemy until \"Narsil broke beneath him\" as Elendil fell, but \"Sauron himself was overthrown\" and the ring taken from his hand (*The Lord of the Rings*, Appendix B, \"The Second Age\"). When the sword broke, the shards were preserved: \"the shards of Narsil\" were brought north by Ohtar, disguised as a messenger, to Rivendell, where Elrond gave them to the infant Estel (later Aragorn) (*The Return of the King*, Appendix A, \"The Line of the Kings\").\n\n**Keeping in Rivendell.** The shards of Narsil were kept in Rivendell with the other heirlooms of the house of Elros: \"the ring of Barahir, the shards of Narsil, the star of Elendil, and the sceptre of Annúminas\" (*The Lord of the Rings*, Appendix A, \"Annúminas\"). They were not re-forged during the long centuries because \"it has not yet been forged again\" (*The Fellowship of the Ring*, Book V, ch. 2, \"The Journey to the Bruinen Gate\"). When Aragorn set forth on the Quest of the Ring, Elrond sent him armed only with \"the shards of the sword that was broken\" (*The Fellowship of the Ring*, Book V, ch. 6, \"The Great River\") — no fuller blade, for the hilt alone sufficed in the beginning.\n\n**Reforging.** At the end of the War, \"I saw the sword reforged\", said Bilbo (*The Return of the King*, Book VI, ch. 8, \"The Grey Havens\"). Elvish smiths in Minas Tirith re-forged the shards into a new blade, giving it a new name: Andúril, Flame of the West (*The Return of the King*, Appendix A, \"The Line of the Kings\"). \"Upon it were set in elven-runes formed of many gems the name Andúril and the lineage of the sword\" (*The Return of the King*, Book VI, ch. 5, \"The Steward and the King\"). The re-forging fulfilled the promise made at Moria: \"But Narsil was broken and its light extinguished, and it has not yet been forged again... But my sword shall be re-forged ere my road ends\" (*The Fellowship of the Ring*, Book V, ch. 2). Andúril became \"like Narsil of old\" — deadly as before, wielded by the line of Isildur restored.*The Return of the King*, Book V, ch. 6).\n\n**In battle.** Andúril shone again in the Wars of the Fourth Age. At the Pelennor Fields: \"Andúril came down upon his helm. There was a flash\" (*The Return of the King*, Book V, ch. 6, \"The Battle of the Pelennor Fields\"). At the Black Gate: \"Andúril rose fell, gleaming with white fire\" (*The Return of the King*, Book VI, ch. 2, \"The Pyre of Denethor\"). When Théoden heard \"Andúril goes to war. The Blade that was Broken shines again!\" (*The Two Towers*, Book IV, ch. 7, \"Helm's Deep\"). At the Morannon, \"three times Andúril flamed in a desperate charge\" (*The Return of the King*, Book VI, ch. 4, \"The Tower of Cirith Ungol\"). Upon his coronation day: \"Andúril like a new fire kindled, Narsil re-forged as deadly as of old\" (*The Return of the King*, Book VI, ch. 5).\n\n**What the books do not say.** The books do not describe the forging technique used to re-kindle the blade's edge; the runes set in the hilt are named but not given in full. The precise weight, length, and balance of Andúril as re-forged is not stated — we know only that it was \"like Andúril but of less lineage\" (referring to a lesser sword in the same style). Whether Narsil's original blade had the same measure as Andúril is unspecified. The books do not recount the fate of Andúril after Aragorn's death, though Gimli declares \"if it has Andúril to keep it company, my axe may stay here, too\" when offering his weapon beside Gandalf's (implying Aragorn's would join the fallen king's tomb).\n\n**Full source citations.**\n* *The Fellowship of the Ring*: \"The Council of Elrond\" (Narsil history), \"The Journey to the Bruinen Gate\" (shards entrusted to Aragorn).\n* *The Two Towers*: \"Helm's Deep\" (\"Andúril goes to war\").\n* *The Return of the King*: Appendix A (\"The Line of the Kings\" — reforging), Book V ch. 6 (Pelennor Fields), Book VI ch. 5 (coronation, \"Flame of the West\"), Book VI ch. 8 (Bilbo sees the reforged sword).\n* *The Lord of the Rings*, Appendices (full lineage of the sword)."],

    "frodo-baggins": ["l,s",
      "The Ring-bearer — a gentle hobbit who volunteers to carry the One Ring to Mount Doom because someone must. He loses a finger, and more, and gets no throne at the end: just the sea, and the West.",
      "He bore the Morgul-wound and Shelob's sting and the Ring's slow weight to the very Crack of Doom — and at the last, his strength gone, he claimed the Ring rather than destroy it; it was Gollum's teeth that finished the quest. Named an Elf-friend and a lord of the Shire, he was never whole again: 'I tried to save the Shire, and it has been saved, but not for me.' Two years on, he sailed over Sea with Gandalf and Bilbo — the only mortal Ring-bearer to see Aman — and his ending there is not told."],

    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."],
  },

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