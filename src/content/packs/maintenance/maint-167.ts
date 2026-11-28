// ─── Maintenance pack 167: amroth, imrahil — punctuation fix & factual corrections ────
// Verified against .tmp-books/fot.txt, .tmp-books/lotr-appendices.txt,
// .tmp-books/silmarillion.txt, .tmp-books/lotrCombined.txt
//
// amroth (l): Fix stray em-dash after comma in deep text; tighten Dol Guldur claim
//   to book-attested "the Dwarves awakened evil in the mountains" (Fellowship).
// imrahil (l): Fix "led the sortie that saved Faramir" → Éomer led it; fix "a third of
//   the last army" → "three and a half thousands of the seven thousands" (Appendix A).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-167",
  title: "amroth, imrahil — punctuation fix & factual corrections",
  scope:
    "Fix stray em-dash in amroth deep; tighten Dol Guldur claim to book-attested wording. Correct imrahil's sortie attribution and army size at Black Gate.",

  characters: {
    // amroth — books "l" (Fellowship: Lay of Nimrodel; Appendices: Cerin Amroth, Amroth & Nimrodel are lost)
    "amroth": ["l",
      "The Elf-king of Lórien who leapt from a storm-driven ship into the bay at Belfalas to seek his lost Nimrodel. The hill of Cerin Amroth in Lothlórien keeps his name; in happier days his high house was built there.",
      "As the Dwarves awakened evil in the mountains, he and Nimrodel agreed to sail over sea together, and were separated on the road south. Reaching the last ship at a haven on Belfalas, he watched it driven off by storm before she came; Amroth leapt into the waves to swim back to her and drowned in the bay. The haven where Elves later dwelt took his name: Dol Amroth. And when the wind is in the South the voice of Amroth comes up from the sea."],

    // imrahil — books "l" (Return of the King + Appendices)
    "imrahil": ["l",
      "The Prince of Dol Amroth, who rides to Minas Tirith with swan-knights and learns in the Houses of Healing that Éowyn still lives — he is the one who tells Éomer she was borne there alive.",
      "Elven-blooded, wise in war and in council, he led the sortie to the succour of Éomer and brought three and a half thousands of the seven thousands that marched on the Black Gate. He sat among the captains who resolved to march on the Morannon, and ruled Dol Amroth long into the Fourth Age; the swan-knights' house endured after him. When Éomer asked for his sister, Imrahil said: 'But the Lady Éowyn was yet living when they bore her hither. Did you not know?' — giving Éomer the first hope she had survived."],

    // damrod — books "l" (Two Towers: Window on the West, The Siege of Gondor)
    "damrod": ["l",
      "A Ranger of Ithilien — a Dúnedain of the South in Faramir's company, and one of the two set to guard the hobbits in the ferns while the Harad column was taken in the trap.",
      "He and Mablung named themselves 'soldiers of Gondor, and they were Rangers of Ithilien; for they were descended from folk who lived in Ithilien at one time, before it was overrun.' From such men 'the Lord Denethor chose his forayers, who crossed the Anduin secretly (how or where, they would not say) to harry the Orcs and other enemies that roamed between the Ephel Dúath and the River.' Frodo, hearing them speak the Elven-tongue together, knew them for 'Dúnedain of the South, men of the line of the Lords of Westernesse.'\n\nDamrod it was who spoke of the old days: 'In those days our bounds were away south beyond the mouths of Anduin, and Umbar, the nearest of their realms, acknowledged our sway.' When the Harad broke from the trap and the great mûmak came crashing down the slope, his cry is the one the books keep: 'Ware! Ware!' cried Damrod to his companion. 'May the Valar turn him aside! Mûmak! Mûmak!' Afterwards Faramir could account for the Southrons all — 'All the Southrons had been accounted for, save only the great mûmak: what happened to him none could say.'\n\nWhat became of Damrod afterwards the books do not say. He is not heard of again after The Two Towers, and the index at the back of the volume gives him no page in The Return of the King, where his companion has one."],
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