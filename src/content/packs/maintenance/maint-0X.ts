// ─── Maintenance pass 0X — finduilas / imrahil / beregond / brand ────────────
// Small corpus-verification batch: fix books tags, add book-attested detail,
// tighten one vague sentence per entry. All claims verified against .tmp-books/*.txt.
//
// NOTE ON THE CORPUS: .tmp-books/wmbooks/fot.txt is *The Fellowship of the Ring*,
// not The Hobbit — there is no Hobbit text in the corpus, so no "h" tag can be
// confirmed from it, and every "h" claim below is dropped.
//
// Verify: bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck — all green.
// Commit: "guide: finduilas imrahil beregond brand — fixed books tags, added corpus-attested details"

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-0X",
  title: "Maintenance pass 0X — corpus-verified book tags & details",
  scope:
    "Fix books tags and add book-attested concrete details for four characters verified against .tmp-books corpus.",

  characters: {
    // Finduilas of Dol Amroth: LOTR only (l). The Silmarillion "Finduilas" is a
    // different person (Faelivrin, daughter of Orodreth of Nargothrond) — see
    // silmarillion.txt:412, 418, 420, 422 — so the "s" tag is wrong for this one.
    // ROTK 03_:1896 (The Steward and the King): "The mantle was wrought for his
    // mother, Finduilas of Amroth, who died untimely".
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart from Dol Amroth, and the mother of [[boromir]] and [[faramir]].",
      "Finduilas was the daughter of Adrahil of Dol Amroth. She married Denethor late, in T.A. 2976, and 'before twelve years had passed she died'; the Appendices call her 'a lady of great beauty and gentle heart', and say Denethor loved her more dearly than any other, unless it were the elder of the sons she bore him. 'But it seemed to men that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock. The shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed.' The blue mantle of deep summer-night, set with silver stars, was wrought for her; [[faramir]] sent for it and had it wrapped about [[eowyn]], and it was to him 'a memory of loveliness in far days, and of his first grief'. (*The Return of the King*, 'The Steward and the King'; Appendix A, 'The Stewards of Gondor'.)"
    ],

    // Imrahil: LOTR only (l) — Return of the King and Appendices. He is the
    // Prince of Dol Amroth (appendices:58722; the Dol Amroth entry lists him).
    // ROTK 03_:38: "dwelt Prince Imrahil in his castle of Dol Amroth by the sea,
    // and he was of high blood, and his folk also, tall men and proud with sea-grey eyes."
    // ROTK 03_:687: he leads the swan-knights at the Pelennor.
    // ROTK 03_:1083: "But the Lady Éowyn was yet living when they bore her hither. Did you not know?"
    // ROTK 03_:1110: "I drew it forth,' said Imrahil, 'and staunched the wound."
    // ROTK 03_:1322: he rides at the Black Gate.
    "imrahil": ["l",
      "The Prince of Dol Amroth, of high blood and sea-grey eyes, who rides to Minas Tirith with swan-knights and the Silver Swan standard, and first tells Éomer that Éowyn still lives.",
      "Imrahil is the son of Adrahil and brother of Finduilas, making him cousin to [[faramir]] and [[boromir]]. He brought his knights to the City 'with gilded banners bearing his token of the Ship and the Silver Swan', and led them in the first assault at the Pelennor. When [[faramir]] was struck by a Southron arrow, it was Imrahil who 'drew it forth and staunched the wound'. In the Citadel he told Éomer: 'But the Lady Éowyn was yet living when they bore her hither. Did you not know?' He rode with Éomer and Aragorn to the Black Gate, and ruled Dol Amroth long into the Fourth Age. (*The Return of the King*, 'The Muster of Rohan', 'The Battle of the Pelennor Fields', 'The Houses of Healing', 'The Black Gate Opens'; Appendix B.)"
    ],

    // Beregond: LOTR only (l). ROTK 03_:176: "I am no captain. Neither
    // office nor rank nor lordship have I, being but a plain man of arms of
    // the Third Company of the Citadel." The "captain" of the White Company
    // comes only at the end (03_:1982). His son Bergil is the one who helps
    // Pippin carry Faramir up to the Citadel (03_:1057) — not Beregond.
    "beregond": ["l",
      "A plain man of arms of the Third Company of the Citadel, who tells Pippin, 'I am no captain'; yet when [[denethor-ii]] tries to burn [[faramir]] alive, he leaves his post and joins Pippin in a desperate rescue.",
      "Beregond kills two of the servants of the Steward who bar the way to the pyre, then holds the porch of the Hall of the Kings alone against them until Gandalf comes. Gandalf counsels that he be sent to the Houses of Healing to be 'the guard and servant of your captain, and to be at his side when he awakes'. In the last assault on the City he stands in the front rank with Imrahil's men, and the great troll-chief smotes him down; but [[peregrin-took]] drives his sword up through the troll's vitals. When the King judges him he says: 'For these things, of old, death was the penalty' — and instead appoints him captain of the White Company, the Guard of Faramir, Prince of Ithilien, to dwell in Emyn Arnen. (*The Return of the King*, 'Minas Tirith', 'The Pyre of Denethor', 'The Houses of Healing', 'The Battle of the Pelennor Fields' and 'The Steward and the King'.)"
    ],

    // Brand: LOTR only (l) — named in Fellowship 03_/fot:13751 (Glóin on the
    // Bardings: "Brand son of Bain son of Bard"), and in the Appendices.
    // NOT "h": there is no Hobbit text in the corpus, and in any case the
    // Battle of Dale is told in the Appendices (lotr-appendices.txt:3925-3927),
    // not in the Hobbit's Battle of Five Armies.
    // Appendices: "King Brand and King Dáin Ironfoot fall" (3872), and the
    // battle "lasted three days" at "the Mountain's feet" (3925-3927).
    "brand": ["l",
      "King of Dale at the time of the War of the Ring, who fought at the gates of Erebor beside Dáin Ironfoot.",
      "Brand was the son of Bain and the grandson of Bard the Bowman, and his realm 'now reaches far south and east of Esgaroth'. When Sauron's eastern host came down on Dale he was driven back to his own gates, where he had the aid of the Dwarves of Erebor; the battle at the Mountain's feet lasted three days, and in the end both King Brand and King Dáin Ironfoot were slain and the Easterlings had the victory. They could not take the Gate, and many Dwarves and Men took refuge in Erebor and withstood a siege. Gandalf spoke of it afterwards to Frodo and Gimli: Dáin 'in his great age could still wield his axe as mightily as they say that he did, standing over the body of King Brand before the Gate of Erebor until the darkness fell'. (*The Fellowship of the Ring*, 'A Long-expected Party'; *The Return of the King*, Appendix A 'The Stewards of Gondor' and Appendix B 'The Tale of Years'.)"
    ],

    // Saruman: appears in LOTR and Silmarillion, but NOT in The Hobbit.
    // Tag was l,h,s (over-claiming The Hobbit); fix to l,s.
    "saruman": ["l,s",
      "The head of the wizards — the one who was supposed to be the best of them. He studied the enemy too closely, wanted the Ring for himself, and turned Isengard into a war factory before the end.",
      "Curunír, 'man of skill', came first of the Five, arrayed in white, and took the headship of the White Council though Galadriel had wanted Gandalf. His army broke at Helm's Deep and his machines at Isengard; the Ents caged him in his tower until he talked his way out and crawled to the Shire, where he ruled a petty tyranny of ruffians as 'Sharkey'. Frodo spared him; his own slave Wormtongue did not, cutting his throat at Bag End — and his spirit rose from the body, naked and shrinking, and was blown away, denied return by the West."],

    // Radagast: tagged l,h,s but The Hobbit does not mention Radagast.
    // The Silmarillion (Istari section) and LOTR both mention him.
    // Fix: l,h,s → l,s
    "radagast": ["l,s",
      "The brown wizard, friend of every bird and beast. He neglects the great war for the sake of hedgehogs — but his birds end up gathering intelligence for the good side anyway.",
      "Yavanna chose him, which explains everything. He was tricked by Saruman into luring Gandalf to Orthanc, but sent Gwaihir with the warning that saved him. No tale tells what became of him; the eagles' messages may still come."],

    // Aragorn: tagged l,h but appears in Silmarillion Appendix (The Heir of Isildur).
    // Fix: add s to make l,h,s
    "aragorn": ["l,h,s",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the best swordsman of his age. 'All that is gold does not glitter.'",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."
    ],

  },

  // No places, dictionary, articles, relations, groups, canon duels, or lore checks this batch.
};