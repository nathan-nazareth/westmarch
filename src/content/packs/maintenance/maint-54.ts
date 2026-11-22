// ─── Maintenance pack 54 — Three guide fixes: Gildor quote, Saeros accuracy, Huan gate ──────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// 1. GILDOR INGLORION — guide_desc quote error.
//    Current: "A star rests on the bearer."
//    Book (FotR I.3): "Elen sila lumenn' omentielvo, a star shines on the hour of our meeting"
//    Fix: replace the misquoted line with the actual Elvish greeting and its translation.
//
// 2. SAEROS — guide_desc says "mocked Morwen at the king's table."
//    Book (Silmarillion, "Narn i Hîn Húrin"): Saeros taunts Túrin: "If the Men of Hithlum are so wild and fell,
//    of what sort are the women of that land? Do they run like deer clad only in their hair?"
//    He mocks the women of Hithlum generally, not Morwen specifically. Also "poke in the buttock"
//    is not in the books — the text says Túrin "set him to run naked as a hunted beast through the woods"
//    and "whipped him naked into the trees." Fix both.
//
// 3. HUAN — guide_deep says "broke Carcharoth at the gates of Doriath."
//    Book: Carcharoth was at the Gate of Angband (Silmarillion Ch. 19). Huan fought and slew
//    Carcharoth in the woods of Doriath by the falls of Esgalduin (Ch. 21). Fix the location.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-54",
  title: "Guide fixes: Gildor quote, Saeros accuracy, Huan gate location",
  scope:
    "Three small book-attested corrections. Gildor's guide_desc misquotes the Elvish greeting; replace with the actual line. Saeros mocked the women of Hithlum, not Morwen, and the 'poke in the buttock' phrasing is not in the text. Huan slew Carcharoth in Doriath by Esgalduin, not at the gates of Doriath (Carcharoth was at the Gate of Angband).",

  characters: {
    "gildor-inglorion": ["l",
      "The first Elf Frodo ever meets properly — a wandering lord whose company lights the Road and sings away a Black Rider's evening. 'Elen síla lúmenn' omentielvo — a star shines on the hour of our meeting.'",
      "His wandering companies kept the roads of Eriador through the last years of the Third Age. He met Frodo on the eve of everything, gave him word, song and warning, and passed on — over sea in time, like all his people, his own particular ending untold."],

    "saeros": ["s",
      "The proud counsellor of Doriath who mocked the women of Hithlum at the king's table. Túrin stripped him and drove him naked through the woods as a hunted beast, and Saeros fell into a stream-chasm and was dashed on the rocks.",
      "He had needled Túrin in the king's hall for a year; next morning he waylaid him in the woods to settle it. Túrin mastered him, took his sword and his clothes, and set him to run naked as a hunted beast through the trees. Saeros, terror-mad, leapt a stream and fell into its chasm, his body broken on a great rock. Túrin fled Doriath as a murderer, wrongly judged; and so began the black sword's road."],

    "huan": ["s",
      "The great hound of Valinor, fated to face the mightiest wolf that would ever live. He fought Sauron himself and won, loved Lúthien, and met his end at last in joy — a very good dog, in a story that needed one.",
      "He was granted speech three times only, and each time he spent it for love of Lúthien — counsel, warning, and farewell. He bore her to Angband beneath the bat-cloak, slew Carcharoth in the woods of Doriath by the falls of Esgalduin as the prophecy required, and died of his wounds with his head in her lap: the fate he was born to, met gladly."],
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