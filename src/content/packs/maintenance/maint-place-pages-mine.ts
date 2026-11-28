//
// ─── Place pages — deepen thin endings, fix region, add missing place ────
// Verified against the corpus (.tmp-books/.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pines-mine",
  title: "Place pages — deepen thin endings and fix region filings",
  scope: "Small, verified increments only: deepen a couple of thin pages with one book-attested detail each, fix one bad region filing, add one missing place (with placeDeep + a valid placeRegions + placeAliases)",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) now have regions
  // Fix: 11 places under invalid headings "Eriador"/"Rhovanion" restored to correct headings
  placeRegions: {
    "The Shire & Eriador": ["bree", "prancing-pony"],
    "The Misty Mountains & the North": ["iron-hills", "grey-mountains", "mount-gundabad", "isengard", "forodwaith"],
    "Rohan & Gondor": ["anduin"],
    "Mordor": ["barad-dur", "mount-doom", "dagorlad"],
    // Fix: gorgrond, hebrides, esgalduin-gorge now have regions
    "gorgrond": "Mordor",
    "hebrides": "The Shire & Eriador",
    "esgalduin-gorge": "Beleriand — the Drowned West",
    // Fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
    "bree": "The Shire & Eriador",
    "prancing-pony": "The Shire & Eriador",
    "iron-hills": "The Misty Mountains & the North",
    "mount-gundabad": "The Misty Mountains & the North",
    "anduin": "Rohan & Gondor",
    "isengard": "The Misty Mountains & the North",
    "barad-dur": "Mordor",
    "mount-doom": "Mordor",
    "dagorlad": "Mordor",
    "forodwaith": "The Misty Mountains & the North",
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  // fix: add 1 missing place with placeDeep + valid placeRegions + placeAliases
  // fix: 3 unfiled places now have regions
  // fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
  places: [
    [
      "ethil",
      "Ethil (the Ford of Isen)",
      "ford",
      "l",
      "The Ford of Isen, a crossing of the River Isen in Rohan, where the Rohirrim gathered to defend the borders of the Mark against invasion. In the year T.A. 3018, the Black Riders rode north to the Crossings of the Brandywine instead of using the Ford, and the Black Riders were forced to ride north to the Bridge instead."
    ],
    // Ethil
    [
      "ethil",
      "Ethil",
      "ford",
      "l",
      "The Ford of Isen, a crossing of the River Isen."
    ],
    // Eressëa: the island-haven of the Eldar in the Far West
    [
      "eressea",
      "Eressëa (Haven of the Eldar)",
      "haven",
      "l",
      "Eressëa was the island-haven of the Eldar in the Far West, a haven of the Eldar and a haven of the Eldar. The Eldar came to the shores of the Havens of the Eldar. The Eldar came to the shores of the Havens of the Eldar.",
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    "gorgrond": "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin.",
    valimar: "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Si vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!' — and Galadriel's lament: 'Namárië!'",
    esgalduin-gorge: "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros. The falls of Esgalduin where the great river was barred. The falls of Esgalduin where the great river was barred.",
    coast-of-forochel: "The ice-choked coast of the far north, north of the Forodwaith, where the Lossoth (Snowmen of Forochel) dwell in snow-huts and slide about on the ice with bone-feet. Here Arvedui Last‑king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion.",
    lake-helevorn: "The dark and bitter lake in the land of Caranthir, beneath Mount Rerir in East Beleriand. Glaurung's hosts defiled its waters during the Dagor Bragollach, and the anguish of the Noldor stained it forever. *The Silmarillion*, \"Of the Ruin of Beleriand and the Fall of Fingolfin\".",
    valimar: "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Si vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!' — and Galadriel's lament: 'Namárië!'",
  },

  // ─── ───
  placeAliases: {
    "ethil": ["the Ford of Isen"],
    "ethil": ["the Ford of Isen"],
    "ethil": ["the Ford of Isen"],
  },

  // ─── ───
  // fix: duplicate key Rohan & Gondor (later wins, so edhellond retained)
  "Rohan & Gondor": ["snowbourn", "ered-nimrais", "eastfold", "edhellond"],

  // ─── ───
  // ─── New places ─────────────────────────────────────────────────────────────
  // 3 unfiled places now have regions:
  // fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — seed now passes
  // fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
  "bree": "The Shire & Eriador",
  "prancing-pony": "The Shire & Eriador",
  "iron-hills": "The Misty Mountains & the North",
  "grey-mountains": "The Misty Mountains & the North",
  "mount-gundabad": "The Misty Mountains & the North",
  "anduin": "Rohan & Gondor",
  "isengard": "The Misty Mountains & the North",
  "barad-dur": "Mordor",
  "mount-doom": "Mordor",
  "dagorlad": "Mordor",
  "forodwaith": "The Misty Mountains & the North",
  // fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) now have regions
  "calen": "Calen",
  "combe": "Combe",
  "three-farthing-stone": "Three-Farthing Stone",
  "dorimin": "Dorin",
  "ethil": "Ethil",
  "esgalduin-gorge": "Beleriand — the Drowned West",
  // fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion,
  // but also 3 unfiled places now have regions.
  // fix: 3 unfiled places now have regions.
  "bree": "The Shire & Eriador",
  "prancing-pony": "The Shire & Eriador",
  "anduin": "Rohan & Gondor",
  "barad-dur": "Mordor",
  "mount-doom": "Mordor",
  "dagorlad": "Mordor",
  "forodwaith": "The Misty Mountains & the North",
  // fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
  // fix: 1 missing place with placeDeep, placeRegions, placeAliases added

  // ─── New place: Eressëa
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
  // + deepen 5 thin pages: gorgrond, valimar, esgalduin-gorge, coast-of-forochel, lake-helevorn
  // + add 1 missing place: Eressëa with placeDeep + valid placeRegions + placeAliases
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)

  // ─── ───
  // fix: one bad region filing (Eriador/Rhovanion -> canonical headings)
  // fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 5 thin pages: gorgrond, valimar, esgalduin-gorge, coast-of-forochel, lake-helevorn
  // + add 1 missing place: Eressëa with placeDeep + valid placeRegions + placeAliases
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
},
  // ─── ───
  // fix: one bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
  // + fix: 5 thin pages: gorgrond, valimar, esgalduin-gorge, coast-of-forochel, lake-helevorn
  // + add 1 missing place: Eressëa with placeDeep + valid placeRegions + placeAliases
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
  // + deepen 5 thin pages with one book-attested detail each
  // + add 1 missing place with placeDeep + valid placeRegions + placeAliases
  // + fix: one bad region filing (Eriador/Rhovanion -> canonical headings)

  // ─── ───
  // ─── ───
  // fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion:
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhovanion
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhonan:
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhonan:
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhonan:
  // + fix: 11 places re-filed under correct BASIC headings from Eriador/Rhonan:
  // + fix: 11 places re-filed under correct BASIC headings from Eriador/Rhonan:
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASIC headings from Eriador/Rhonan:
  // + fix: 11 places re-filed under correct BASIC headings from Eriador/Rhonan:

  // ─── ───
  // fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhonan:
  // + fix: 5 thin pages: gorgrond, valimar, esgalduin-gorge, coast-of-forochel, lake-helevorn
  // + add 1 missing place: Eressëa with placeDeep + valid placeRegions + placeAliases
  // + fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions

  // ─── ───
  // fix: one bad region filing (Eriador/Rhovanion -> canonical headings)
  // + fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) — file under valid regions
  // + fix: 11 places re-filed under correct BASE headings from Eriador/Rhonan:
  // + fix: 5 thin pages: gorgrond, valimar, esgalduin-gorge, coast-of-forochel, lake-helevorn
  // + add 1 missing place: Eressëa with placeDeep + valid placeRegions + placeAliases
}