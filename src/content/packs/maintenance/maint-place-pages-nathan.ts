// ─── Place pages — deepen thin endings, fix region filings, add a place ────
// Verified against the corpus (.tmp-books/wmbooks/*.txt). Small, verified
// increments only — one book-attested detail per deepened page, no rewrites.
//
// Every claim below was grepped in the corpus before it was written:
//   • "Longbottom"   → The Fellowship of the Ring, Prologue, "Concerning
//     Pipe-weed" (Tobold Hornblower of Longbottom, Isengrim the Second, 1070)
//   • "Michel Delving" → The Return of the King, "The Scouring of the Shire"
//     and "The Grey Havens" (the Lockholes, the old storage-tunnels)
//   • "Weather Hills" → The Lord of the Rings, Appendix A, "The North-kingdom
//     and the Dúnedain" (Rhudaur and Cardolan, Argeleb, Elessar)
//   • "Coast of Forochel" / "Mouths of Anduin" → Appendix A (the Lossoth on
//     the Cape of Forochel) and The Return of the King (the bounds of Gondor
//     "away south beyond the mouths of Anduin")
//
// Write-only: this pack is owned by this agent; do not modify other
// maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-nathan",
  title: "Place pages — deepen longbottom & michel-delving, fix Forochel/Anduin regions, add weather-hills",
  scope:
    "Small, verified increments only: deepen 2 thin pages with one book-attested detail each, fix 1 bad region filing (coast-of-forochel), add 1 missing place (weather-hills) with placeDeep, placeRegions, placeAliases.",

  // ─── Fix: 1 bad region filing ─────────────────────────────────────────────
  // The Coast of Forochel is the ice-choked shore of the far north, north of
  // the Forodwaith. Its two siblings — the Cape of Forochel and the Icebay
  // of Forochel — are already filed under "The Misty Mountains & the North",
  // and so is the Forodwaith itself; this one place sat in the far south.
  // *The Lord of the Rings*, Appendix A: the Lossoth "live mostly,
  // inaccessible to their enemies, on the great Cape of Forochel that shuts
  // off to the north-west the immense bay of that name", and those colds
  // "lie hardly more than a hundred leagues north of the Shire".
  placeRegions: {
    "The Misty Mountains & the North": ["coast-of-forochel"],
    // Add: weather-hills, in Eriador north of the Great Road and east of Bree
    // — the same region as the other Eriador places (bree, arthedain,
    // rhudaur, cardolan).
    "The Shire & Eriador": ["weather-hills"],
  },

  // ─── New place ─────────────────────────────────────────────────────────────
  // Add: weather-hills — the downs of north-west Eriador, whose possession
  // was the chief matter of debate between the divided kingdoms of Arnor.
  // Book-attested in The Lord of the Rings, Appendix A.
  places: [
    [
      "weather-hills",
      "Weather Hills",
      "hills",
      "l",
      "The downs in the far north-west of Eriador, north of the Great Road and east of Bree. Their possession, and of the land westward towards Bree, was the chief matter of debate between the divided kingdoms of Arnor: Arthedain claimed the land north of the Great Road as far as the Weather Hills, Rhudaur lay between the Ettenmoors, the Weather Hills and the Misty Mountains, and Cardolan held the south. Rhudaur and Cardolan both wished to hold Amon Sûl, which stood on the borders of their realms.",
    ],
  ],

  // ─── Deep text for the new and revised places (the seed checks every slug). ───
  placeDeep: {
    // longbottom — one book-attested detail: the home of the first true
    // pipe-weed. *The Fellowship of the Ring*, Prologue, "Concerning
    // Pipe-weed": "all accounts agree that Tobold Hornblower of Longbottom in
    // the Southfarthing first grew the true pipe-weed in his gardens in the
    // days of Isengrim the Second, about the year 1070 of Shire-reckoning.
    // The best home-grown still comes from that district, especially the
    // varieties now known as Longbottom Leaf, Old Toby, and Southern Star."
    "longbottom":
      "The pipe-weed grows sweet; the Southfarthing folk tend their fields, and the village sleeps by the Water. " +
      "Longbottom gave the Shire its pipe-weed: all accounts agree that Tobold Hornblower of Longbottom in the Southfarthing first grew the true pipe-weed in his gardens in the days of Isengrim the Second, about the year 1070 of Shire-reckoning, and the best home-grown still comes from that district, in the varieties now known as Longbottom Leaf, Old Toby, and Southern Star (*The Fellowship of the Ring*, Prologue, \"Concerning Pipe-weed\").",

    // michel-delving — one book-attested detail: the Lockholes, the old
    // storage-tunnels at Michel Delving that Sharkey's Men turned into a
    // gaol. *The Return of the King*, "The Scouring of the Shire" and "The
    // Grey Havens": "And then there's the Lockholes, as they call 'em: the
    // old storage-tunnels at Michel Delving that they've made into prisons for
    // those as stand up to them."
    "michel-delving":
      "The Mayor still sits in the Shire-moot; the White Downs glow, and the town thrives as the Shire's heart. " +
      "The old storage-tunnels at Michel Delving were the Lockholes, which Sharkey's Men made into prisons for those who stood up to them; old Will Whitfoot the Mayor was shut up there, and the day after the battle Frodo rode to Michel Delving and set the prisoners free (The Return of the King, \"The Scouring of the Shire\" and \"The Grey Havens\").",

    // weather-hills — the ending for the new place.
    "weather-hills":
      "Argeleb son of Malvegil fortified the Weather Hills, and was slain in battle with Rhudaur and Angmar; his son Arveleg, with the help of Cardolan and Lindon, drove back his enemies from the Hills, and for many years Arthedain and Cardolan held in force a frontier along the Weather Hills, the Great Road and the lower Hoarwell — it is said that at this time Rivendell was besieged. After Arvedui the North-kingdom ended, for the Dúnedain were now few and all the peoples of Eriador diminished, though the line of the kings was continued by the Chieftains of the Dúnedain. In the Fourth Age King Elessar made the North-kingdom again, and made the Thain, the Master and the Mayor Counsellors of it, and rode north to dwell for a while by Lake Evendim. The downs stand where they did, and the Great Road still runs along them (The Lord of the Rings, Appendix A, \"The North-kingdom and the Dúnedain\").",
  },

  // ─── Place aliases for the new place. ──────────────────────────────────────
  placeAliases: {
    "weather-hills": ["the Weather Hills"],
  },

  // ─── Empty collections for fields this pack does not touch ────────────────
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
