// ─── Maintenance pack 83 — deepen Falas & Caradhras; add the Last Bridge ──
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// Small, verified increments, each checked against the corpus (.tmp-books/):
//
//   1. DEEPEN falas (thin, 91 chars) — add the book-attested detail that
//      Finrod raised the tower of Barad Nimras on the cape west of
//      Eglarest to watch the western sea, and that it was cast down with the
//      Havens' ruin — needlessly, it proved, for Morgoth never essayed to
//      build ships or make war by sea (Silmarillion, "Of the Noldor in
//      Beleriand").
//   2. DEEPEN caradhras (thin, 96 chars) — add the book-attested detail that
//      its Dwarvish name is Barazinbar and that the Dimrill Stair is the long
//      stair down into the deep vale of Azanulbizar (The Fellowship of the
//      Ring, "A Journey in the Dark").
//   3. ADD MISSING PLACE — last-bridge: the bridge of the Great East Road
//      over the Bruinen north of Rivendell, where the Road crosses from the
//      Ettenmoors into the valley. The Black Riders came upon it at evening
//      and drove off the guard of Rangers; the Fellowship found it held
//      against them (Fellowship, "A Knife in the Dark"; Appendices B, "The
//      Great East Road"). Region: The Shire & Eriador.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-83",
  title: "Deepen Falas and Caradhras; add the Last Bridge",
  scope:
    "Deepen two thin place endings with one book-attested detail each, and add the missing place the Last Bridge with a full ending, region and aliases.",

  // ── One missing place: the Last Bridge ──
  places: [
    [
      "last-bridge",
      "The Last Bridge",
      "bridge",
      "l",
      "The bridge of the Great East Road over the Bruinen north of Rivendell, where the Road crosses from the Ettenmoors into the valley. The Black Riders came upon it at evening and drove off the guard of Rangers; the Fellowship found it held against them, and it is the last bridge before the Ford of Bruinen.",
    ],
  ],

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    // falas: the ending behind the lamp — the drowned coast, the ruined
    // havens, and the tower of Barad Nimras that fell with them.
    "falas":
      "The coast is drowned; the havens are reefs, and the gulls nest on the " +
      "stones of Brithombar. Finrod raised the tower of Barad Nimras on the " +
      "cape west of Eglarest to watch the western sea — needlessly, it proved, " +
      "for at no time ever did Morgoth essay to build ships or to make war by " +
      "sea, and water all his servants shunned. The tower was cast down with " +
      "the Havens' ruin, and the mariners of the Falas were slain or enslaved; " +
      "some escaped by sea with Círdan and Ereinion Gil-galad, and the " +
      "survivors founded Lindon. Where the Falas stood there is now the sea.",

    // caradhras: the ending behind the lamp — the cruel peak, its Dwarvish
    // name, and the Dimrill Stair that is its only way through.
    "caradhras":
      "The Redhorn still defeats travellers; the pass is buried in snow, and " +
      "the Dwarves' road is lost. Its Dwarvish name is Barazinbar, and the " +
      "Dimrill Stair — the long stair down into the deep vale of Azanulbizar — " +
      "is the only way through its mass, though no one now uses it. The " +
      "pass was tried and failed by the Fellowship in TA 3019, and the " +
      "mountain keeps its snows.",

    // last-bridge: the ending behind the lamp — the Black Riders, the guard
    // of Rangers driven off, the bridge that stood.
    "last-bridge":
      "The bridge endures. The Black Riders crossed it at evening and drove " +
      "off the guard of Rangers that held it; the Fellowship came upon it " +
      "afterwards and found it held against them — 'we do not find the Last " +
      "Bridge held against us,' said Frodo, and it was not. The bridge " +
      "stood, and the road beyond it ran on to the Ford of Bruinen. It is " +
      "the last bridge of the Great East Road before the valley, and the " +
      "River Bruinen runs over it still.",
  },

  placeRegions: {
    "The Shire & Eriador": ["last-bridge"],
  },

  placeAliases: {
    "last-bridge": ["the Last Bridge", "the bridge of the Great East Road"],
  },

  // Empty collections for fields this pack does not touch.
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