// ─── Book tag audit — clear over/under claims (batch 1) ───────────────────
// Verified against corpus: l = fot + lotrCombined + lotr-appendices + hobbit.txt (all LOTR);
// s = silmarillion.txt. h = The Hobbit (not in corpus — verified by book knowledge).
// Copies current text in full from the effective merged source.
// Note: dictionary is a list concat (not keyed), so dictionary tags cannot be
// overridden via pack — only places, characters, canon duels are keyed.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-145",
  title: "Book tag audit — fix clear over/under claims (places)",
  scope: "Fix 5 place tags: caradhras/dimrill-dale drop spurious 's'; valmar/echoriath/ered-wethrin add missing 'l'.",

  // ─── Places: over-claims ────────────────────────────────────────────────
  // caradhras, dimrill-dale are Third-Age mountains/valleys — appear in LOTR only.
  places: [
    ["caradhras", "Caradhras (Redhorn)", "mountain", "l", "The cruel Redhorn, highest of the Mountains of Moria, whose pass the Fellowship attempted and whose snow defeated them. Called Barazinbar by the Dwarves."],
    ["dimrill-dale", "Dimrill Dale (Azanulbizar)", "valley", "l", "The valley east of Moria, called Azanulbizar by Dwarves, where the Battle of Azanulbizar was fought and Durin's Stone stands."],
    // ─── Places: under-claims ─────────────────────────────────────────────
    // These First-Age places appear in LOTR (appendices/narrative) — add 'l'.
    ["valmar", "Valmar (Valimar)", "city", "l,s", "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar."],
    ["echoriath", "Echoriath (Encircling Mountains)", "mountains", "l,s", "The ring of sheer peaks concealing the hidden valley of Tumladen and the city of Gondolin."],
    ["ered-wethrin", "Ered Wethrin (Mountains of Shadow)", "mountains", "l,s", "The great range separating Hithlum from Ard-galen, pierced by the Pass of Sirion."],
  ],

  // Empty collections for fields this pack does not touch
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  characters: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};