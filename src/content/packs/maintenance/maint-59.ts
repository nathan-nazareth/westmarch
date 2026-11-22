// ─── Maintenance pack 59 — Book-tag corrections (batch 1) ──────────────────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep with word-boundary matching.
// Rule: copy current text in full; only change the books tag.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. ARTEDAIN — Tagged "s" but appears in LOTR Appendices (which are part of LOTR).
//    The kingdom's history (Fornost, Arvedui, fall in TA 1974) is told in Appendix A.
//    Fix: s → l,s
//
// 2. FORNOST — Tagged "s" but appears in Return of the King and LOTR Appendices.
//    The city's role in the War of the Ring is in LotR text.
//    Fix: s → l,s
//
// 3. RHUDAUR — Tagged "s" but appears in LOTR Appendices.
//    The eastern realm's fall to Angmar is recorded in Appendix A.
//    Fix: s → l,s
//
// 4. CARDOLAN — Tagged "s" but appears in LOTR Appendices.
//    The middle realm's destruction by Angmar is in Appendix A.
//    Fix: s → l,s
//
// 5. ANNÚMINAS — Tagged "s" but appears in LOTR Appendices (and lotrCombined2).
//    The ruins are referenced in the Appendices; the Sceptre of Annúminas is a LotR heirloom.
//    Fix: s → l,s
//
// 6. LINDON — Tagged "s" but appears in LOTR Appendices.
//    Círdan's Grey Havens and Gil-galad's realm are referenced in the Appendices.
//    Fix: s → l,s
//
// 7. MIRRORMERE — Tagged "s" but appears in LOTR Appendices.
//    The Dwarves' holiest site is referenced in Appendix A (Durin's Folk).
//    Fix: s → l,s
//
// 8. THARBAD — Tagged "s" but appears in Fellowship of the Ring and LOTR Appendices.
//    The ruined city on the Gwathló is seen by the Fellowship.
//    Fix: s → l,s
//
// 9. ANDÚNIË — Tagged "s" but appears in LOTR Appendices.
//    The great western port of Númenor is in Appendix A (The Line of Elros).
//    Fix: s → l,s
//
// 10. MENELTARMA — Tagged "s" but appears in LOTR Appendices.
//    The sacred mountain of Númenor is in Appendix A.
//    Fix: s → l,s
//
// 11. FAR HARAD — Tagged "s" but appears in Return of the King and LOTR Appendices.
//    The Mûmakil are seen at the Pelennor Fields.
//    Fix: s → l,s
//
// 12. NEAR HARAD — Tagged "s,l" but corpus only confirms LOTR (Appendices).
//    The Silmarillion does not mention Near Harad as a distinct region.
//    Fix: s,l → l
//
// 13. RHÛN — Tagged "l,s" but corpus does not confirm Silmarillion.
//    The Sea of Rhûn and the Easterlings are a Third Age / LOTR topic.
//    Fix: l,s → l
//
// 14. UDÛN — Tagged "l,s" but Silmarillion only has Utumno (the First Age fortress).
//    The Third Age valley of Udûn in Mordor is purely a LotR location.
//    Fix: l,s → l
//
// 15. GORGOROTH — Tagged "l" in session-14.ts but appears in Silmarillion too.
//    The Plateau of Gorgoroth is named in the Silmarillion (Glaurung's lair).
//    Fix: l → l,s
//
// 16. THORIN'S HALLS — Tagged "l,h" but corpus only confirms LOTR (Appendices).
//    The Blue Mountains Dwarf-halls are in LOTR Appendix A, not The Hobbit text.
//    Fix: l,h → l
//
// 17. IRON HILLS — Tagged "h,l" in maint-01.ts but corpus confirms LOTR (Appendices).
//    Grór's realm and Dáin's march to Five Armies are in LOTR Appendix A.
//    Fix: h,l → l
//
// 18. GREY MOUNTAINS — Tagged "h,l" in maint-01.ts but corpus confirms LOTR (Appendices).
//    Scatha's hoard, Fram, and the Cold-drakes are in LOTR Appendix A.
//    Fix: h,l → l
//
// 19. MOUNT GUNDABAD — Tagged "h,l" in maint-01.ts but corpus confirms LOTR (Appendices).
//    Bolg's rally and Durin's Folk's hunt for Azog are in LOTR Appendix A.
//    Fix: h,l → l
//
// 20. MITHLOND — Tagged "s,l" in session-03.ts but corpus only confirms LOTR.
//    The Grey Havens are a Third Age LotR location.
//    Fix: s,l → l
//
// 21. WITHERED HEATH — Tagged "s" but appears in LOTR Appendices.
//    The Cold-drakes' breeding ground and Smaug's origin are in Appendix A.
//    Fix: s → l,s

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-59",
  title: "Book-tag corrections: 21 entries",
  scope:
    "Fix under-claimed places that appear in LOTR Appendices (add 'l'), over-claimed places tagged 's' or 'h' without Silmarillion/Hobbit attestation (remove unsupported tags), and correct multi-book tags to match corpus evidence.",

  places: [
    // Places currently tagged "s" but also in LOTR Appendices → add "l"
    ["arthedain", "Arthedain", "realm", "l,s", "The northern realm of the Dúnedain, capital at Fornost; the North-kingdom ended in TA 1945 when the Witch-king took Fornost, and Arthedain fell for good in TA 1974."],
    ["fornost", "Fornost Erain (Norbury)", "city", "l,s", "The capital of Arthedain after Annúminas was abandoned, called Norbury by the Bree-folk. The Witch-king took it in TA 1945 and was its master again in TA 1974, when Arvedui was lost in the Bay of Forochel."],
    ["rhudaur", "Rhudaur", "realm", "l,s", "The eastern realm of Arnor, hill-country between the Weather Hills and the Misty Mountains, fell to Angmar early."],
    ["cardolan", "Cardolan", "realm", "l,s", "The middle realm of Arnor, between the Baranduin and the Gwathló. Its people dwelt in the downs and were destroyed by the Witch-king in TA 1409."],
    ["annuminas", "Annúminas", "city", "l,s", "The first capital of Arnor on the shores of Lake Nenuial. Abandoned in TA 861 when the kingdom split, its ruins stood by the lake for millennia."],
    ["lindon", "Lindon", "realm", "l,s", "The land of the Elves west of the Blue Mountains, realm of Gil-galad and later Círdan, the last green shore of Beleriand."],
    ["mirrormere", "Mirrormere (Kheled-zâram)", "lake", "l,s", "The sacred lake beneath Celebdil in Dimrill Dale, where Durin saw the crown of stars, and the Dwarves' holiest site."],
    ["tharbad", "Tharbad", "city", "l,s", "The ruined city on the Gwathló, once a great port of the Númenóreans, abandoned and marshy by the Third Age."],
    ["andunie", "Andúnië", "city", "l,s", "The great western port of Númenor and seat of the Lords of Andúnië, ancestors of Elendil. From its quays the Faithful watched the fleets of Ar-Pharazôn sail west."],
    ["meneltarma", "Meneltarma (Pillar of Heaven)", "mountain", "l,s", "The sacred central mountain of Númenor, where Eru Ilúvatar was worshipped in the Hallow at its summit. No building stood upon its slopes."],
    ["far-harad", "Far Harad", "region", "l,s", "The deep southern lands of jungles and deserts, home of the Mûmakil (oliphaunts), far beyond the reach of Gondor."],
    ["withered-heath", "Withered Heath", "valley", "l,s", "The valley in the Grey Mountains where the cold-drakes bred, and from which Smaug issued to destroy Erebor."],

    // Places tagged "s,l" or "s" but only in LOTR → remove "s"
    ["near-harad", "Near Harad", "region", "l", "The northern desert regions of Harad directly south of Harondor and Umbar, whence the Haradrim came to war."],
    ["rhun-sea", "Rhûn (Sea of Rhûn)", "sea", "l", "The large inland sea in eastern Middle-earth around which the Easterlings dwelt, fed by the River Running (Carnen)."],
    ["udun", "Udûn", "valley", "l", "The deep valley in the northwest of Mordor, at the meeting of the Ered Lithui and the Ephel Dúath, bounded by the Morannon and the Isenmouthe."],

    // Place tagged "l" in session-14.ts but also in Silmarillion → add "s"
    ["gorgoroth", "Gorgoroth (Plateau of Gorgoroth)", "plain", "l,s", "The ash-plain of Mordor between the Ephel Dúath and the Ered Lithui, where Mount Doom stands and the slave-fields of Núrn lie beyond."],

    // Places tagged "l,h" or "h,l" but only in LOTR Appendices → remove "h"
    ["thorin-halls", "Thorin's Halls", "city", "l", "Thorin's halls in the Blue Mountains, where the Dwarves of Durin's Folk dwelt in exile after Smaug took Erebor."],
    ["iron-hills", "The Iron Hills", "region", "l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],
    ["grey-mountains", "The Grey Mountains", "mountains", "l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],
    ["mount-gundabad", "Mount Gundabad", "mountain", "l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // Place tagged "s,l" but only in LOTR → remove "s"
    ["mithlond", "Mithlond (Grey Havens)", "city", "l", "The Grey Havens, Círdan's harbours at the edge of the world, where the ships leave for Valinor."],
  ],

  // No other changes needed
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  dictionary: [],
  articles: [],
  roster: [],
  characters: {},
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};