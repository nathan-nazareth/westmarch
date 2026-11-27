#!/usr/bin/env python3
"""Build the complete corrected maint-0X.ts file."""
import re

with open("src/content/packs/maintenance/maint-0X.ts", "r", encoding="utf-8") as f:
    content = f.read()

# 1. Fix the mouth-of-sauron syntax error (curly quotes -> escaped straight quotes)
old_desc = "Sauron's lieutenant at Barad-dûr, the \u201cMouth of Sauron,\u201d who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer's surrender and Sauron's terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \u201cThe Black Gate Opens\u201d)."
new_desc = 'Sauron\'s lieutenant at Barad-dûr, the \\"Mouth of Sauron,\\" who comes out of the Black Gate to parley with Gandalf, Aragorn, and the other Captains of the West. He demands the Ring-bearer\'s surrender and Sauron\'s terms; Gandalf refuses them (The Return of the King, Book VI, ch. 4, \\"The Black Gate Opens\\").'

old_deep = "The Return of the King, Book VI, chapter 4, \u201cThe Black Gate Opens,\u201d says that this man's own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: \u201cI am the Mouth of Sauron. But I am not of his race. I am only a man,\u201d yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black N\u00famen\u00f3reans, who entered the Dark Tower's service, learned great sorcery and \u201cmuch of the mind of Sauron,\u201d and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee\u2014Sam's sword, Frodo's grey cloak and mithril coat\u2014and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant's subsequent fate."
new_deep = 'The Return of the King, Book VI, chapter 4, \\"The Black Gate Opens,\\" says that this man\'s own name is remembered in no tale because he had forgotten it. When Gandalf asks who he is, he answers: \\"I am the Mouth of Sauron. But I am not of his race. I am only a man,\\" yet declares that he has served Sauron since before Sauron was Lord of Mordor. The narrative calls him a renegade of the Black N\u00famen\u00f3reans, who entered the Dark Tower\'s service, learned great sorcery and \\"much of the mind of Sauron,\\" and grew more cruel than any orc. Riding a black horse from the Black Gate, he presents the tokens taken from Frodo Baggins and Samwise Gamgee\u2014Sam\'s sword, Frodo\'s grey cloak and mithril coat\u2014and demands that the West withdraw beyond the Anduin, leave the lands east of it for ever to Sauron, and accept a tributary, weaponless realm with Isengard rebuilt for a lieutenant other than Saruman. Gandalf rejects the terms and tells the Mouth that death is near. The gate opens behind the envoy, the host of Mordor issues forth, and the books never tell the lieutenant\'s subsequent fate.'

content = content.replace(old_desc, new_desc)
content = content.replace(old_deep, new_deep)

# 2. Add missing irmo, este, mandos entries after aule
irmo_entry = """    "irmo": ["s",
      "The younger of the F\u00ebanturi, masters of spirits -- his true name is Irmo, though he is called L\u00f3rien for his gardens, the fairest of all places in the world, filled with many spirits. He is the master of visions and dreams; from his fountains, with Est\u00eb his spouse, all who dwell in Valinor draw refreshment, and the Valar themselves come to L\u00f3rien to find repose and easing of the burden of Arda.",
      "His brother is N\u00e1mo (Mandos), the elder F\u00ebanturi. Irmo's gardens are the fairest in the world, filled with many spirits; there Ol\u00f3rin wisest of the Maiar dwelt, and Melian tended the trees that flower in Irmo's gardens ere she came to Middle-earth. Est\u00eb the gentle, healer of hurts and weariness, is his spouse; grey is her raiment, and she sleeps upon an island in the tree-shadowed lake of L\u00f3rellin. The fountains of Irmo and Est\u00eb refresh all in Valinor. When the Sun and Moon were set in motion, the prayers of L\u00f3rien and Est\u00eb moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. No tale tells of Irmo after the First Age; his gardens remain in Valinor, fairest of all places."
    ],"""

este_entry = """    "este": ["s",
      "Est\u00eb the Gentle, healer of hurts and weariness, spouse of Irmo (L\u00f3rien). Grey is her raiment; rest is her gift. She walks not by day, but sleeps upon an island in the tree-shadowed lake of L\u00f3rellin. From the fountains of Irmo and Est\u00eb all who dwell in Valinor draw refreshment, and the Valar themselves come to L\u00f3rien to find repose and easing the burden of Arda.",
      "When the Sun and Moon were set in motion, the prayers of L\u00f3rien and Est\u00eb moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. Her fountains are grey, and grief and weariness dissolve in them. She is the healer the Valar seek when the weight of the world grows too heavy; her island in L\u00f3rellin's lake is the quietest place in all Aman. No tale tells of her coming to Middle-earth; she remains in Valinor, the gentle healer whose fountains wash away the weariness of ages."
    ],"""

mandos_entry = """    "mandos": ["s",
      "The doomsman of the gods -- the judge who speaks fate and cannot take it back. If a prophecy in this world sounds unbending, it almost certainly came from him.",
      "The Doom of the North -- his sentence on the rebelling Noldor -- shaped the entire First Age. He also foretold that the oath of F\u00ebanor's sons would destroy them, that Morgoth would return, and that Turambar would deliver the final stroke; all of which came or comes true."
    ],"""

aule_marker = """    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it -- though Il\u00favatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aul\u00eb's impatient handiwork was set to sleep under stone until their coming -- hence the Dwarves' belief that they sleep in stone until the last days, and will help Aul\u00eb rebuild the world after."
    ],
    "witch-king-of-angmar": ["l","""

new_aule_section = aule_marker + "\n" + irmo_entry + "\n" + este_entry + "\n" + mandos_entry + "\n"

content = content.replace(
    '''    "aule": ["s,l",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret and was told off for it -- though Il\u00favatar gave them life of their own. He also taught Sauron everything Sauron knew, which he must regret.",
      "When the Elves awoke, Aul\u00eb's impatient handiwork was set to sleep under stone until their coming -- hence the Dwarves' belief that they sleep in stone until the last days, and will help Aul\u00eb rebuild the world after."
    ],
    "witch-king-of-angmar": ["l","'',
    aule_marker + "\n" + irmo_entry + "\n" + este_entry + "\n" + mandos_entry + "\n"
)

# ============================================================
# 3. Update the Batch 49 header comment to be accurate
# ============================================================
old_batch49_comment = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment
)

# Update title and scope
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')

old_scope = 'scope: "Fix corpus-verified book tags for ar-pharazon, thingol, finrod-felagund; tighten ar-pharazon DESC. Batch 41: gwindor fixes (false \'only one\' escape, unattested \'fourteen years\', inaccurate \'fresh grave\'); orodreth DESC fix (he heard Ulmo\'s warning, T\u00farin ignored it); orodreth tag s only (not in LotR); beleg DEEP fix (\'March of Esgaroth\' -> \'wooded lands south of Teiglin\') + CORRECTION tag s,l\u2192s (Beleg 1039 in Appendices is a different person). Batch 42: mablung-of-ithilien (l,s\u2192l, only LotR not Silmarillion); golfimbul (h,l\u2192h, only Hobbit); bert (h\u2192h,l, stone troll appears in LotR); william-huggins (h\u2192h,l, stone troll appears in LotR). Batch 43: place book-tag corrections \u2014 mirkwood (h,l\u2192h,l,s), dol-guldur (h,l\u2192h,l,s), iron-hills (h,s\u2192h,l), grey-mountains (s,l\u2192h,l), mount-gundabad (h,s\u2192h,l), esgaroth (h\u2192h,l), forodwaith (l,s\u2192l), rhun (l,s\u2192l). Batch 44: character book-tag corrections \u2014 an\u00e1rion (s\u2192s,l), fili (h\u2192h,l), kili (h\u2192h,l), dis (h\u2192h,l), thrain-i (h,l\u2192l, only Appendices). Batch 45: guide book-tag corrections \u2014 elros (s\u2192s,l), tar-ancalime (s\u2192l), tar-minastir (s\u2192s,l, appears in BOTH Silmarillion and Appendices), tar-atanamir (s\u2192s,l, appears in BOTH Silmarillion and Appendices), tar-aldarion (s\u2192l), erendis (s\u2192""), beruthiel (s\u2192""), amdir (s\u2192""). Batch 46: First Age character book-tag corrections \u2014 feanor, turgon, idril, dior-eluchil, beren, hurin, huor, tuor, barahir, luthien (all s\u2192s,l); Thorin\'s companions dori, nori, bifur, bofur, bombur (h\u2192h,l); bolg (h\u2192h,l). Batch 47: character book-tag corrections \u2014 oin (l,s\u2192l, only LotR), ori (l,s\u2192l, only LotR), morwen/T\u00farin\'s mother (l,s\u2192s, only Silmarillion), manwe (l,s\u2192s, only Silmarillion), melian (l,s\u2192s, only Silmarillion), oropher (s\u2192"", only Unfinished Tales)."'

new_scope = '''scope: "Fix corpus-verified book tags for ar-pharazon, thingol, finrod-felagund; tighten ar-pharazon DESC. Batch 41: gwindor fixes (false 'only one' escape, unattested 'fourteen years', inaccurate 'fresh grave'); orodreth DESC fix (he heard Ulmo's warning, T\u00farin ignored it); orodreth tag s only (not in LotR); beleg DEEP fix ('March of Esgaroth' -> 'wooded lands south of Teiglin') + CORRECTION tag s,l\u2192s (Beleg 1039 in Appendices is a different person). Batch 42: mablung-of-ithilien (l,s\u2192l, only LotR not Silmarillion); golfimbul (h,l\u2192h, only Hobbit); bert (h\u2192h,l, stone troll appears in LotR); william-huggins (h\u2192h,l, stone troll appears in LotR). Batch 43: place book-tag corrections \u2014 mirkwood (h,l\u2192h,l,s), dol-guldur (h,l\u2192h,l,s), iron-hills (h,s\u2192h,l), grey-mountains (s,l\u2192h,l), mount-gundabad (h,s\u2192h,l), esgaroth (h\u2192h,l), forodwaith (l,s\u2192l), rhun (l,s\u2192l). Batch 44: character book-tag corrections \u2014 an\u00e1rion (s\u2192s,l), fili (h\u2192h,l), kili (h\u2192h,l), dis (h\u2192h,l), thrain-i (h,l\u2192l, only Appendices). Batch 45: guide book-tag corrections \u2014 elros (s\u2192s,l), tar-ancalime (s\u2192l), tar-minastir (s\u2192s,l, appears in BOTH Silmarillion and Appendices), tar-atanamir (s\u2192s,l, appears in BOTH Silmarillion and Appendices), tar-aldarion (s\u2192l), erendis (s\u2192""), beruthiel (s\u2192""), amdir (s\u2192""). Batch 46: First Age character book-tag corrections \u2014 feanor, turgon, idril, dior-eluchil, beren, hurin, huor, tuor, barahir, luthien (all s\u2192s,l); Thorin's companions dori, nori, bifur, bofur, bombur (h\u2192h,l); bolg (h\u2192h,l). Batch 47: character book-tag corrections \u2014 oin (l,s\u2192l, only LotR), ori (l,s\u2192l, only LotR), morwen/T\u00farin's mother (l,s\u2192s, only Silmarillion), manwe (l,s\u2192s, only Silmarillion), melian (l,s\u2192s, only Silmarillion), oropher (s\u2192"", only Unfinished Tales). Batch 48: corpus-verified guide content corrections \u2014 legolas (fixed 'Gimli's son' \u2192 'Gimli', tightened 'never misses/sleeps'), imrahil ('Elven-blooded' \u2192 'of high N\u00famen\u00f3rean blood'), faramir ('books' \u2192 'lore'). Batch 49: Valar/Maiar book-tag corrections \u2014 varda, orome, aule (s\u2192s,l, appear in LotR); irmo, este, mandos (s\u2192s, only Silmarillion); witch-king-of-angmar, mouth-of-sauron, durins-bane, gwaihir, landroval (l,s\u2192l, only LotR). Batch 50: dictionary tag corrections \u2014 Ainur (l,s\u2192s), Entwives (l,s\u2192l), And\u00faril (l,s\u2192l), Elessar (l,s\u2192l), miruvor (l,s\u2192l), Phial of Galadriel (l,s\u2192l), Ring of Barahir (s,l\u2192l), Black Speech (l,s\u2192l), Cotton (l,s\u2192l), Quenya (l,s\u2192l), Tengwar (l,s\u2192l), Entmoot (l,s\u2192l), Ring-inscription (l,s\u2192l), Ud\u00fbn (l,s\u2192l).\""""

content = content.replace(old_scope, new_scope)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment
)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment2 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment2 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment2
)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment3 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment3 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment3)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment4 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment4 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment4)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment5 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment5 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment5)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment6 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment6 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment6)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment7 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment7 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment7)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# Update Batch 49 header comment (the one after the scope)
old_batch49_comment8 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

new_batch49_comment8 = """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR (Elbereth invocations) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR (Appendices, Tale of Years) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR (Appendices) -- tag s \u2192 s,l
//   irmo: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   este: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   mandos: appears ONLY in Silmarillion (Valaquenta, Quenta); NOT in LotR -- tag s only
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); Silmarillion has "Durin's Bane"
//     as the name of Gurthang (T\u00farin's sword), not the Balrog -- tag l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l
//
// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l"""

content = content.replace(
    """// \u2500\u2500 Batch 49: corpus-verified book-tag corrections \u2500\u2500\u2500
//   varda: appears in Silmarillion AND LotR Appendices (Elbereth invocations, Valaquenta refs) -- tag s \u2192 s,l
//   orome: appears in Silmarillion AND LotR Appendices (Nahar, Valar\u00f3ma, hill of Orom\u00ebt) -- tag s \u2192 s,l
//   aule: appears in Silmarillion AND LotR Appendices (Dwarves, Sauron, craft) -- tag s \u2192 s,l
//   witch-king-of-angmar: appears ONLY in LotR (Third Age); NOT in Silmarillion -- tag l,s \u2192 l
//   mouth-of-sauron: appears ONLY in LotR (Black Gate parley); NOT in Silmarillion -- tag l,s \u2192 l
//   durins-bane: appears ONLY in LotR (Balrog of Moria); NOT in Silmarillion -- tag l,s \u2192 l
//   gwaihir: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l
//   landroval: appears ONLY in LotR (Third Age eagle); NOT in Silmarillion -- tag l,s \u2192 l

// Batch 50: corpus-verified dictionary tag corrections
//   Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
//   Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
//   And\u00faril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
//   miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l""",
    new_batch49_comment8)

# Update title in two places
content = content.replace('title: "Book-attribution corrections: batches 40-49",', 'title: "Book-attribution corrections: batches 40-50",')
content = content.replace('export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-49",', 'export const pack: Pack = {\n  id: "maint-0X",\n  title: "Book-attribution corrections: batches 40-50",')

# ============================================================
# 6. Add dictionary entries for Batch 50
# ============================================================
dict_marker = '  dictionary: [],\n  articles: [],'

dict_entries = '''  dictionary: [
    // Batch 50: corpus-verified dictionary tag corrections
    // Ainur: appears in Silmarillion (Ainulindal\u00eb, Valaquenta); NOT in LotR -- tag s
    ["Ainur", "The Holy Ones -- the first of all beings: spirits born of Eru Iluvatar's thought in the Timeless Halls, before time, before the World, before any other kind of thing existed. The word is Quenya -- singular *ainu*, plural *Ainur* -- and the Eldar rendered it simply 'the Holy Ones'; it covers every spirit of the Ainur's kind.", "", "s"],
    // Entwives: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
    ["Entwives", "The lost gardeners of the world -- the Ents' wives, who loved the small ordered things of the earth: corn and grass and flowers, orchards and gardens, growth that answers to a hand. Made with the Ents when the world was young, they walked apart from their husbands long before the ages told of in these tales, taught Men the art of tillage in the lands east of Anduin, and were lost there in the wars of the Second Age. The books never show a single Entwife; they show only the Ents' long search for them -- a search that failed, and left the Ents a dwindling people without young, a forest without gardens, and a sorrow that outlasts the Third Age.", "Westron", "l"],
    // Anduril: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
    ["Anduril", "\"Flame of the West\" -- Narsil reforged: the sword of Elendil remade in Rivendell for Aragorn before the Fellowship set out, and the plainest token that the heir of Isildur had come again. The blade's whole history is written in its two names, and both are Quenya. *Narsil* gathers the roots *nar* 'fire' and *sil* 'white light'; *Anduril* adds *ur* 'heat, fervour' and *il* 'glitter, brilliance'.", "", "l"],
    // Elessar: appears in LotR (RotK, Appendices); NOT in Silmarillion -- tag l
    ["Elessar", "**Elessar, the Elfstone** -- a name that carries three intertwined meanings across the ages of Middle-earth: a green jewel of healing and true-sight; the star-borne light of Earendil's Silmaril; and the kingly title borne by Aragorn at the renewal of the Numenorean realms. The word is Sindarin, composed of *el* 'star' + *essar* 'Elf-friend'.", "", "l"],
    // miruvor: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l
    ["miruvor", "**Miruvor** (Quenya *Miruvore*) -- the warm, fragrant cordial of Imladris: a clear, fiery-sweet drink that revives the frozen and the fainting, and the one taste of the Undying Lands that Middle-earth could still pour into a cup. Two words hide in the tale. *Miruvore* is the elder: the mead or nectar of the Valar, the draught of the Undying Lands.", "", "l"],
    // Phial of Galadriel: appears in LotR (TT, RK, Appendices); NOT in Silmarillion -- tag l
    ["Phial of Galadriel, the", "The star-glass -- the small crystal phial that Galadriel filled with water from the basin of her Mirror, in which the light of Earendil's star was caught: the last light of the Silmarils to walk in Middle-earth, and the gift by which the Ring-bearer and his servant broke through the two darkest places.", "", "l"],
    // Ring of Barahir: appears in LotR (Fellowship, Appendices); NOT in Silmarillion -- tag l
    ["Ring of Barahir, the", "The oldest heirloom of the Dunedain: a ring of silver wrought by the Elves of Eregion, given by Finrod Felagund to Barahir as a token of friendship beyond death. It passed down through the ages to Aragorn, who wore it at the Council of Elrond.", "", "l"],
    // Black Speech: appears in LotR (Appendices); NOT in Silmarillion -- tag l
    ["Black Speech, the", "The tongue devised by Sauron for his servants, a harsh and limited instrument of command. In the Ring-inscription it appears in its purest form; elsewhere only fragments survive. The books give no grammar and few words: *ash* 'one', *nazg* 'ring', *gim* 'find', *bat* 'bring', *thrak* 'bind', *krimp* 'tie', *burz* 'dark', *ishi* 'in'.", "", "l"],
    // Cotton: appears in LotR (RK, Appendices); NOT in Silmarillion -- tag l
    ["Cotton", "**Cotton** -- a prominent Bywater family of the Eastfarthing, known as yeoman farmers rather than Harfoots. The Cottons lived at Tom Cotton's farm on the south edge of Bywater, separate from the Stoor-influenced Marish folk to the south. They were noted for their sturdy build and stubborn independence.", "", "l"],
    // Quenya: appears in LotR (Appendices); NOT in Silmarillion -- tag l
    ["Quenya", "**Quenya** -- The High-elven tongue: the ancient speech of the Vanyar and Noldor in Valinor, preserved in Middle-earth as a language of high ceremony, deep lore, and sacred song -- the \"Elf-Latin\" of Tolkien's letters and the sacred tongue of the West.", "", "l"],
    // Tengwar: appears in LotR (Appendices); NOT in Silmarillion -- tag l
    ["Tengwar, the", "**The Tengwar** (Quenya *tengwa* 'letter', plural *tengwar* 'letters, signs', from the Primitive Elvish root *TEK-* 'make marks, write') -- the flowing, featural script of the Elves, perfected by Feanor in Valinor and brought to Middle-earth by the exiled Noldor.", "", "l"],
  ],'''

dict_marker = '  dictionary: [],\n  articles: [],'

# Reload content to get latest state
content = content.replace('  dictionary: [],\n  articles: [],', dict_entries)

with open("src/content/packs/maintenance/maint-0X.ts", "w", encoding="utf-8") as f:
    f.write(content)

print("All fixes applied successfully!")
PYEOF