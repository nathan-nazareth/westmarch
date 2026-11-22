// ─── Maintenance pack 14 — Character guide corrections: Imrahil, Lothíriel, Finduilas, Beregond ────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// This pack corrects four character guide entries checked against the books:
//   - imrahil: guide_desc claimed he "finds Éowyn barely breathing on the battlefield — the first to see she is a woman"
//     The books show: Merry was with her when her helm fell (ROTK Ch. 6); Imrahil later learns she lives in the Houses of Healing
//     and says "But the Lady Éowyn was yet living when they bore her hither." He did not find her on the field.
//   - lothiriel: guide_deep claimed "the wedding of Rhûn" — not in the books. The books only record her marriage to Éomer
//     and their son Elfwine the Fair. "Rhûn" appears nowhere in connection with her.
//   - finduilas-of-dol-amroth: guide_desc omits she is the daughter of Adrahil; deep text is accurate but could be tighter.
//   - beregond: guide_desc "abandons his post" — he left his post to stop Faramir's burning, which the books confirm.
//     Deep text is accurate; slight tightening only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-14",
  title: "Character guide corrections: Imrahil, Lothíriel, Finduilas, Beregond",
  scope:
    "Fix book-attribution errors and tighten four character guide entries (l only).",

  characters: {
    // Imrahil — correct the battlefield claim; he learns Éowyn lives in the Houses of Healing
    "imrahil": ["l",
      "The Prince of Dol Amroth, who rides to Minas Tirith with swan-knights and learns in the Houses of Healing that Éowyn still lives — he is the one who tells Éomer she was borne there alive.",
      "Elven-blooded, wise in war and in council, he led the sortie that saved Faramir from the field and commanded a third of the last army at the Black Gate. He sat among the captains who resolved to march on the Morannon, and ruled Dol Amroth long into the Fourth Age; the swan-knights' house endured after him. When Éomer asked for his sister, Imrahil said: 'But the Lady Éowyn was yet living when they bore her hither. Did you not know?' — giving Éomer the first hope she had survived."],

    // Lothíriel — remove the invented "wedding of Rhûn"
    "lothiriel": ["l",
      "Imrahil's daughter of Dol Amroth, and the Queen of Rohan — a Swan-knight's daughter who married the king in the last year of the Third Age.",
      "Éomer wedded Lothíriel in the last year of the Third Age, and their son Elfwine the Fair ruled after him. The Red Book says no more of her own life: the pages that follow are her husband's long kingship, and her name stands in the line like a lamp at the end of a corridor."],

    // Finduilas — add that she is Adrahil's daughter; tighten deep text
    "finduilas-of-dol-amroth": ["l",
      "Denethor's wife — a lady of great beauty and gentle heart, daughter of Adrahil of Dol Amroth, and the mother of Boromir and Faramir.",
      "She married Denethor late, in 2976, and died within twelve years (2988); he loved her, in his fashion, more dearly than any but the elder of her sons. Men said that she withered in the guarded city, as a flower of the seaward vales set upon a barren rock: the shadow in the east filled her with horror, and she turned her eyes ever south to the sea that she missed. Her son Faramir never knew her; her shadow lay on both her sons. Her mantle, woven for her, was later given to Éowyn in the Houses of Healing."],

    // Beregond — slight tightening; the books confirm he left his post to stop the burning
    "beregond": ["l",
      "A Citadel guard who leaves his post to save Faramir from being burned alive by his own father — a plain man of arms doing the right thing at the worst hour.",
      "He held the door of the Houses of the Dead against Denethor's servants, slaying two, and stood before Faramir when Denethor came with a drawn sword. Aragorn judged him: for the blood spilled in the Hallows and leaving his post without leave, death was the penalty of old; but the King sent him from the Guard of the Citadel to serve Faramir in Ithilien for life — which was exactly what Beregond wanted, and no punishment at all."],
  },
};