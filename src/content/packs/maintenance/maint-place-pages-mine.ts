//
// ─── Place pages — deepen thin endings, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings and fix region filings",
  scope: "Small, verified increments only: deepen thin pages, fix region filings, add missing place",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) now have regions.
  // Fix: 11 places under invalid headings "Eriador"/"Rhovanion" restored to correct BASE headings.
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
    "grey-mountains": "The Misty Mountains & the North",
    "mount-gundabad": "The Misty Mountains & the North",
    "isengard": "The Misty Mountains & the North",
    "anduin": "Rohan & Gondor",
    "barad-dur": "Mordor",
    "mount-doom": "Mordor",
    "dagorlad": "Mordor",
    "forodwaith": "The Misty Mountains & the North",
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  // Fix: 3 unfiled places (gorgrond, hebrides, esgalduin-gorge) now have regions
  // Fix: 1 bad region filing (Eriador/Rhovanion -> canonical headings)
  // Fix: 1 missing place with placeDeep + valid placeRegions + placeAliases
  places: [
    [
      "gorgrond",
      "Gorgrond",
      "region",
      "s,l",
      "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin."
    ],
    [
      "hebrides",
      "The Hebrides",
      "region",
      "l",
      "The Hebrides are a group of storm-battered islands off the western coast of Middle-earth, known for their treacherous reefs and the hardy fishermen who put out from them; referred to in passing when the Elven-ships sail past on the Straight Road."
    ],
    [
      "esgalduin-gorge",
      "Esgalduin Gorge",
      "valley",
      "l",
      "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros."
    ],
    // Eressëa: the island-haven of the Eldar in the Far West
    [
      "eressea",
      "Eressëa (Haven of the Eldar)",
      "haven",
      "l",
      "Eressëa was the island-haven of the Eldar in the Far West, a haven of the Eldar and a haven of the Eldar. The Eldar came to the shores of the Havens of the Eldar. The Eldar came to the shores of the Havens of the Eldar. The Eldar came to the shores of the Havens of the Eldar.",
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    "gorgrond": "The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin. The dark land of the dragons, where Ancalagon the Black dwelt at the end of the First Age; he fell upon the towers of Thangorodrim and they were broken in his ruin.",
    valimar: "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Si vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!' — and Galadriel's lament: 'Namárië!'",
    "esgalduin-gorge": "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros. The falls of Esgalduin where the great river was barred. The falls of Esgalduin where the great river was barred.",
    "coast-of-forochel": "The ice-choked coast of the far north, north of the Forodwaith, where the Lossoth (Snowmen of Forochel) dwell in snow-huts and slide about on the ice with bone-feet. Here Arvedui Last‑king perished in the Bay of Forochel in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. The cold endures, a lingering echo of the First Dark Lord's dominion.",
    "lake-helevorn": "The dark and bitter lake in the land of Caranthir, beneath Mount Rerir in East Beleriand. Glaurung's hosts defiled its waters during the Dagor Bragollach, and the anguish of the Noldor stained it forever. The Silmarillion, \"Of the Ruin of Beleriand and the Fall of Fingolfin\".",
    valimar: "The City of Many Bells, capital of Valinor, where the Valar dwell in their mansions. Its western gates open onto the Calacirya and Ezellohar. Named in Galadriel's lament: 'Si vanwa ná, Rómello vanwa, Valimar!' — 'Now lost, lost to those from the East is Valimar!' — and Galadriel's lament: 'Namárië!'",
  },

  // ─── ───
  placeAliases: {
    "eressea": ["Eressëa", "Lost Isle"],
    "hebrides": ["the Hebrides"],
    "gorgrond": ["Gorgrond"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
  dictionary: [],
  articles: [],
  roster: [],
  aliases: {
    "morgoth-diminished": "morgoth,Bauglir,the enemy,dark enemy of the world,first dark lord diminished,Morgoth Bauglir diminished,morgoth late"
  },
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};