// ─── Maintenance pack 31 — Book-tag corrections: 5 over-claims, 4 under-claims ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// CORPUS VERIFICATION: The .tmp-books corpus contains FOT, TTT, ROTK, Appendices (→ "l") and Silmarillion (→ "s").
// The Hobbit text is NOT in the corpus, so "h" tags cannot be verified against the corpus.
//
// OVER-CLAIMS (tagged "s" but NOT in Silmarillion corpus):
// 1. esgaroth — tagged "h" only; appears in FOT + Appendices (LotR). Should be "h,l".
// 2. iron-hills — tagged "h,s"; appears in Appendices (LotR), NOT in Silmarillion. Should be "h,l".
// 3. grey-mountains — tagged "s,l"; appears in Appendices (LotR), NOT in Silmarillion. Should be "h,l".
// 4. mount-gundabad — tagged "h,s"; appears in Appendices (LotR), NOT in Silmarillion. Should be "h,l".
// 5. forodwaith — tagged "l,s"; appears in Appendices (LotR), NOT in Silmarillion. Should be "l".
//
// UNDER-CLAIMS (missing "s" for places appearing in Silmarillion corpus):
// 6. mirkwood — tagged "h,l"; appears in Silmarillion as "Greenwood the Great" / "Mirkwood". Should be "h,l,s".
// 7. dol-guldur — tagged "h,l"; appears in Silmarillion. Should be "h,l,s".
// 8. lothlorien — tagged "h,l"; appears in Silmarillion as "Lórien"/"Lothlórien". Should be "h,l,s".
// 9. minas-tirith — tagged "l"; appears in Silmarillion as "Minas Anor". Should be "l,s".

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-31",
  title: "Book-tag corrections: 5 over-claims, 4 under-claims",
  scope: "Fix book tags for 9 places per corpus verification",

  places: [
    // ── esgaroth: "h" → "h,l" (appears in FOT + Appendices) ──
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l", "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it."],

    // ── iron-hills: "h,s" → "h,l" (appears in Appendices, NOT Silmarillion) ──
    ["iron-hills", "The Iron Hills", "region", "h,l", "Grór's Dwarf-realm in the east, whence Dáin Ironfoot marched to the Battle of Five Armies with mattocks and mail."],

    // ── grey-mountains: "s,l" → "h,l" (appears in Appendices, NOT Silmarillion) ──
    ["grey-mountains", "The Grey Mountains", "mountains", "h,l", "Ered Mithrin — the cold northern range where Scatha the Worm had her hoard, and Dwarves stopped mining because of dragons."],

    // ── mount-gundabad: "h,s" → "h,l" (appears in Appendices, NOT Silmarillion) ──
    ["mount-gundabad", "Mount Gundabad", "mountain", "h,l", "The northern capital of the orcs, where Bolg rallied his host for the Battle of Five Armies. Durin's Folk gathered their strength here to hunt Azog from the mountain's halls, and the Dwarves pursued him across the grey wastes of the North. After the Battle of Five Armies, Gundabad remained under Orc rule until the War of the Ring, when its garrison fled north to join the Easterling hosts."],

    // ── forodwaith: "l,s" → "l" (appears in Appendices, NOT Silmarillion) ──
    ["forodwaith", "Forodwaith", "region", "l", "The icy waste of the far north, remnant of Morgoth's old cold — the realm of the Forodwaith, Men of far-off days who awoke in the North and fell early under the Shadow. Their remnant, the Lossoth or Snowmen of Forochel, dwell on the great Cape of Forochel that shuts the immense bay, living in snow-huts and sliding carts on the ice. Here Arvedui Last-king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire."],

    // ── mirkwood: "h,l" → "h,l,s" (appears in Silmarillion as Greenwood/Mirkwood) ──
    ["mirkwood", "Mirkwood", "forest", "h,l,s", "The great forest of The Hobbit — dark, spider-hung, and rotten at its heart with Dol Guldur's shadow. Thranduil's Elves hold its north; Bilbo got lost in its middle."],

    // ── dol-guldur: "h,l" → "h,l,s" (appears in Silmarillion) ──
    ["dol-guldur", "Dol Guldur", "fortress", "h,l,s", "The hill of sorcery in southern Mirkwood where Sauron hid for centuries, calling himself the Necromancer, before revealing himself and returning to Mordor."],

    // ── lothlorien: "h,l" → "h,l,s" (appears in Silmarillion as Lórien/Lothlórien) ──
    ["lothlorien", "Lothlórien", "realm", "h,l,s", "The golden wood of Galadriel and Celeborn, where time runs slow and the trees hold memory like light. The Fellowship rests here between Moria and the river, and leaves changed."],

    // ── minas-tirith: "l" → "l,s" (appears in Silmarillion as Minas Anor) ──
    ["minas-tirith", "Minas Tirith", "city", "l,s", "The White City — seven circles carved into a mountain-wall, the Tower of Guard, with the Hall of the Kings and a dead tree in its courtyard. The siege it survives is the centre of The Return of the King."],
  ],

  // Empty collections for fields this pack does not touch.
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
  characters: {},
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