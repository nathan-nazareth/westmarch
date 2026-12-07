// ─── Maintenance: place pages forward 10 ──────────────────────────────────
// Fix helcar region, add Calenardhon, deepen Nargothrond & Hithlum endings.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-forward10",
  title: "Place pages — fix helcar region; add Calenardhon; deepen Nargothrond & Hithlum",
  scope: "Move helcar to Beleriand region; add Calenardhon (old Rohan) with region/deep/aliases; deepen Nargothrond and Hithlum spoiler-gated endings with book-attested details.",

  placeRegions: {
    "Beleriand — the Drowned West": ["helcar"],
    "Rohan & Gondor": ["calenardhon"],
  },

  places: [
    ["calenardhon", "Calenardhon (Rohan)", "region", "l", "The green province of Gondor between the White Mountains and the Anduin, sparsely peopled after the Great Plague. Cirion granted it to Eorl and the Rohirrim after their victory at the Field of Celebrant, and it became the Kingdom of Rohan."],
  ],

  placeDeep: {
    helcar: "The inland sea is changed; the fall of Illuin made it, the Elves awoke on its shore at Cuiviénen, and its waters are altered by the Changing of the World. The Lamps of the Valar were set upon it before their fall; when Illuin fell, its crash formed this vast sea. *The Silmarillion*, \"Of the Coming of the Elves.\"",

    nargothrond: "Glaurung burned it, Mîm haunted it, Húrin slew Mîm in it, and the sea took it. The treasure Húrin carried thence bore a dwarf's dying curse into Doriath and broke that realm too. Túrin's pride kept the great bridge standing, which let Glaurung cross the Narog and sack the halls; Finduilas was pinned to a tree with a spear by the Orcs at the Crossings of Teiglin. *The Silmarillion*, \"Of Túrin Turambar.\"",

    hithlum: "Given by Morgoth to the traitor Easterlings after the Nirnaeth; its enslaved people dwindled, and at the drowning it went under entire. Húrin's homeland is open ocean now. Hador fell defending Fingolfin's rearguard at Eithel Sirion, and Galdor his son took the lordship of Dor-lómin. *The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin.\"",

    calenardhon: "Cirion granted it to Eorl after the Field of Celebrant in TA 2510, and the Rohirrim made it their kingdom, renaming it Rohan. The green fields between Isen and Anduin, once Gondor's sparsely peopled northern province, became the Riddermark — the land of the Horse-lords — and the Oath of Eorl bound it to Gondor forever. *The Return of the King*, Appendix B, \"The Third Age.\"",
  },

  placeAliases: {
    calenardhon: ["the Riddermark", "the Mark", "the Green Province"],
    helcar: ["Inland Sea of Helcar", "Sea of Helcar"],
  },
};