// ─── Maintenance pack 170: book-tag corrections (corpus-verified) ─────────────────────
// Verified against .tmp-books/fot.txt (Fellowship), .tmp-books/lotrCombined.txt (TT+RK),
// .tmp-books/lotr-appendices.txt (Appendices), .tmp-books/silmarillion.txt
//
// FIXES based on corpus grep with word boundaries:
//
// Character over-claims (remove 's' where NOT in Silmarillion):
//   oropher: tagged 's' — 0 hits in Silmarillion, 0 in LOTR appendices/corpus.
//   Oropher appears only in Unfinished Tales / History of Middle-earth, not in the
//   published Silmarillion or LOTR. Tag corrected to ''.
//
// Character under-claims (add 'l' where IN LOTR appendices/corpus):
//   finrod-felagund: tagged 's' — Finrod appears in Silmarillion (24 hits) AND
//   LOTR appendices (5 hits), FoTR (1), LotR Combined (1). Tag corrected to 'l,s'.
//   manwe: tagged 's' — Manwë appears in Silmarillion (57) AND LOTR appendices (2).
//   Tag corrected to 'l,s'.
//   aule: tagged 's' — Aulë appears in Silmarillion (27) AND LOTR appendices (3).
//   Tag corrected to 'l,s'.
//   morgoth-diminished: tagged 's' — Morgoth appears in Silmarillion (105) AND
//   LOTR appendices (26), FoTR (3), LotR Combined (1). Tag corrected to 'l,s'.
//
// Place under-claims (add 'l' where IN LOTR appendices/corpus):
//   helcaraxe: tagged 's' — Helcaraxë appears in Silmarillion AND LOTR appendices.
//   Tag corrected to 'l,s'.
//   brethil: tagged 's' — Brethil appears in Silmarillion AND LOTR appendices.
//   Tag corrected to 'l,s'.
//   nogrod: tagged 's' — Nogrod appears in Silmarillion AND LOTR appendices.
//   Tag corrected to 'l,s'.
//   belegost: tagged 's' — Belegost appears in Silmarillion AND LOTR appendices.
//   Tag corrected to 'l,s'.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-170",
  title: "Book-tag corrections: characters and places (corpus-verified)",
  scope:
    "Fix clear over-claims of 's' (oropher) and under-claims of 'l' for 4 characters (finrod, manwe, aule, morgoth-diminished) and 4 places (helcaraxe, brethil, nogrod, belegost) verified against corpus.",

  // ── Characters: copy full [books, desc, deep] from guide, change only books tag ──
  characters: {
    // oropher — over-claim: 's' → '' (not in Silmarillion or LOTR corpus)
    "oropher": ["",
      "Father of Thranduil, king of the Woodland Realm in the Third Age. He led his people in the Last Alliance and fell at the Battle of Dagorlad. (*The Lord of the Rings*, Appendix B, 'The Tale of Years'.)",
      "Oropher was a Sindarin lord who went east after the War of Wrath and established the Woodland Realm in Greenwood the Great. In the Last Alliance he disregarded Gil-galad's counsel and charged prematurely; he and two-thirds of his army were slain on the slopes of Mount Doom. His son Thranduil inherited the crown and the bitterness of that loss. (*The Lord of the Rings*, Appendix B; *Unfinished Tales*, 'The History of Galadriel and Celeborn'.)"],

    // finrod-felagund — under-claim: 's' → 'l,s'
    "finrod-felagund": ["l,s",
      "Finrod the faithful, called Felagund, Lord of Caves — the Elf-king of Nargothrond, and the first of the Eldar to come among Men. They named him Nóm, that is Wisdom, and his folk the Nómin, the Wise; he dwelt with them and taught them, and they loved him and took him for their lord, and were ever after loyal to the house of Finarfin. He gave Barahir his ring in token of an oath of abiding friendship and aid in every need; and when Beren came for the impossible bride-price he kept that oath, though it cost him the love of his own people.",
      "He gave the crown of Nargothrond to his brother Orodreth to govern in his stead, and marched with Beren and his ten companions. Sauron was ware of them in the pass, and there befell the contest of Sauron and Felagund in songs of power, as the Lay of Leithian tells it, and Finrod fell before the throne. Sauron cast them into a deep pit in Tol-in-Gaurhoth: a werewolf devoured one of the companions, and none betrayed their lord. But when the wolf came for Beren, Felagund put forth all his power and burst his bonds, and he wrestled with the werewolf and slew it with his hands and teeth; yet he himself was wounded to the death. 'I go now to my long rest in the timeless halls beyond the seas and the Mountains of Aman,' he said, and he died then in the dark, in Tol-in-Gaurhoth, whose great tower he himself had built. They buried the body of Felagund upon the hill-top of his own isle, and it was clean again; and 'the green grave of Finrod Finarfin's son, fairest of all the princes of the Elves, remained inviolate, until the land was changed and broken, and foundered under destroying seas.' But Finrod walks with Finarfin his father beneath the trees in Eldamar."],

    // manwe — under-claim: 's' → 'l,s'
    "manwe": ["l,s",
      "Manwë (Súlimo in Quenya) is King of Arda and lord of the winds, airs, and birds. With [[varda]] he dwells in Ilmarin on Taniquetil, the highest mountain in Middle-earth, and the birds that fly in the light serve him and bring news from afar. In “Ainulindalë” he alone understands Ilúvatar's words and continues the Music's theme when the other Ainur falter. “Of the Valar” presents him as devoted to peace rather than his own glory, and as the chief defence against his brother [[melkor-prime]]. (*The Silmarillion*, “Ainulindalë” and “Of the Valar.”)",
      "The books leave Manwë's personal end untold. *The Silmarillion* says that he will not descend from Taniquetil until the Dagor Dagorath, when Melkor returns. Tolkien's Letter 131 (to Milton Waldman, 9 September 1957) gives the wider ending of his mythology as “the final breaking and remaking of the World,” the recovery of the Silmarilli, and the revival of the “light before the Sun”; it does not say what becomes of Manwë. The fuller “Second Prophecy of Mandos” survives in earlier drafts, not in the published *Silmarillion*, so it cannot supply a settled account of his final acts. (*The Silmarillion*, “Akallabêth” and its notes; Letter 131.)"],

    // aule — under-claim: 's' → 'l,s'
    "aule": ["l,s",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it — though Ilúvatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone until their coming — hence the Dwarves' belief that they sleep in stone until the last days, and will help Aulë rebuild the world after."],

    // morgoth-diminished — under-claim: 's' → 'l,s'
    "morgoth-diminished": ["l,s",
      "The Dark Lord after ages of pouring his native power into the corruption of Arda. Bound to a single physical form, his strength faded until even the greatest Elves and Men could wound him.",
      "By the time of the First Age's end, Morgoth was a shadow of his former self. Fingolfin rode to Angband alone and wounded him seven times before Grond the Hammer fell. The host of Valinor broke his fortress, and he was cast through the Door of Night. In the final battle he will return, but even then he will not be the Prime Melkor."],
  },

  // ── Places: copy full [slug, name, type, books, description], change only books tag ──
  places: [
    // helcaraxe — under-claim: 's' → 'l,s'
    ["helcaraxe", "Helcaraxë", "region", "l,s", "The Grinding Ice — the deadly strait between Valinor and Middle-earth, which Fingolfin's people crossed on foot when the ships were gone. Many did not make it."],

    // brethil — under-claim: 's' → 'l,s'
    ["brethil", "Brethil", "forest", "l,s", "The birch-forest of the House of Haleth, where Brandir the Lame healed, and where the Children of Húrin ended at the ravine of Cabed-en-Aras."],

    // nogrod — under-claim: 's' → 'l,s'
    ["nogrod", "Nogrod", "city", "l,s", "One of the two great Dwarf-cities of the Blue Mountains — home of Telchar the smith, and of the Dwarves who broke Doriath."],

    // belegost — under-claim: 's' → 'l,s'
    ["belegost", "Belegost", "city", "l,s", "One of the two great Dwarf-cities of the Blue Mountains — Azaghâl's people, who marched with the Elves and wounded the dragon Glaurung to death."],
  ],

  // Place deep endings (unchanged, but required by seed for every place we list)
  placeDeep: {
    "helcaraxe": "When the world was bent and Númenor drowned, the straight road and the grinding ice both passed out of mortal reach. No ship crosses it now; only in the oldest maps does the strait remain.",
    "brethil": "The birch-wood of the House of Haleth held the ending of the Children of Húrin — the ravine of Cabed-en-Aras renamed Cabed Naeramarth, the Leap of Dreadful Doom — and then drowned with all the west. The People of Haleth guarded the Crossings of Teiglin against all enemies of the Eldar, allowing no Orcs to enter their woods, by grace of Finrod Felagund who obtained this free dwelling for Haleth from Thingol (*The Silmarillion*, \"Of the Coming of Men into the West\").",
    "nogrod": "Its smiths broke Doriath and were drowned for it; the city stands ruined and nameless under the western slopes, its forges cold six thousand years. Telchar the smith, greatest of Nogrod, forged Anguirel and Angrist there; the Nauglamír, Necklace of the Dwarves, was made by Nogrod's craftsmen for Finrod Felagund. When Thingol demanded they set a Silmaril in it, the Dwarves of Nogrod slew him in Menegroth and took the necklace; Beren pursued them at Sarn Athrad, slew the Lord of Nogrod, and recovered the Nauglamír. *The Silmarillion*, \"Of the Ruin of Doriath.\"",
    "belegost": "Azaghâl's people abandoned it after the drowning of their trade-roads and moved east to Erebor and the Misty Mountains; the halls stand empty yet, it is said, behind falls of stone.",
  },

  // Place regions (existing — these four are already in Beleriand region)
  placeRegions: {
    "Beleriand — the Drowned West": ["helcaraxe", "brethil", "nogrod", "belegost"],
  },

  // Place aliases (none needed for these)
  placeAliases: {},
};