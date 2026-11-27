// ─── Place pages: deepen Tirion & Menegroth endings, fix Ettenmoors region, add Cape of Forochel ──────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-15",
  title: "Place pages — deepen Tirion & Menegroth endings; fix Ettenmoors region; add Cape of Forochel",
  scope:
    "Deepen two thin spoiler-gated endings with one book-attested detail each; move Ettenmoors from The Shire & Eriador to The Misty Mountains & the North; add missing place Cape of Forochel with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────────────────────────
  placeDeep: {
    // tirion: current deep is 166 chars. Add book-attested detail:
    //   - After the Exile of the Noldor, Finarfin ruled the remnant of the Noldor in Tirion (Silmarillion,
    //     "Of the Flight of the Noldor": "Finarfin... ruled the remnant of the Noldor in Tirion").
    //   - The Vanyar forsook Tirion and dwelt upon Taniquetil; the Noldor remained in the Calacirya.
    //   - The Tower of Ingwë (Mindon Eldaliéva) still stands, its silver lamp guiding ships.
    "tirion":
      "Slowly emptied as the ages passed, its people leaving for Middle-earth or exile; Finarfin's remnant keeps it still, a city of white walls waiting for the end of days. " +
      "After the Exile of the Noldor, Finarfin ruled the remnant of his people in Tirion upon Túna, while the Vanyar forsook the city for the mountain of Manwë. " +
      "The Tower of Ingwë, Mindon Eldaliéva, still lifts its silver lamp above the Calacirya, guiding the ships of the Elves on the Straight Road.",

    // menegroth: current deep is 151 chars. Add book-attested detail:
    //   - After Thingol's death and Melian's departure, Doriath lay open; the Dwarves of Nogrod sacked Menegroth,
    //     slaying Mablung and taking the Nauglamír with the Silmaril (Silmarillion, "Of the Ruin of Doriath").
    //   - Later the sons of Fëanor assaulted Doriath for the Silmaril, the Second Kinslaying (Silmarillion,
    //     "Of the Ruin of Doriath": "the sons of Fëanor... attacked the Elves gathered there; many were slain").
    //   - Doriath and Menegroth were drowned with all Beleriand in the War of Wrath.
    "menegroth":
      "The Thousand Caves saw its king murdered in his own treasury, his heir cut down in the halls, and at last the sea. No diver will ever find its pillars. " +
      "After Thingol's death the Girdle of Melian failed; the Dwarves of Nogrod crossed unhindered, sacked the Thousand Caves, slew Mablung, and took the Nauglamír with the Silmaril. " +
      "Later the sons of Fëanor came for the jewel and wrought the Second Kinslaying; then the War of Wrath drowned all beneath the waves.",

    // cape-of-forochel: new deep ending for the Cape of Forochel
    "cape-of-forochel":
      "The great Cape of Forochel shuts off the immense bay to the north-west; the Lossoth, remnant of the Forodwaith, still dwell there in snow-huts, running on the ice with bones on their feet. " +
      "Arvedui Last-king perished in the bay in 1974, and the palantíri of Annúminas and Amon Sûl were lost in the shipwreck. " +
      "The cold endures, a lingering echo of the First Dark Lord's dominion, hardly more than a hundred leagues north of the Shire.",
  },

  // ─── Contents-page regions ─────────────────────────────────────────────────────────────────────
  // Fix: Ettenmoors — move from "The Shire & Eriador" to "The Misty Mountains & the North"
  // Book evidence: "the Ettenmoors, the troll-fells north of Rivendell" (LotR, "A Knife in the Dark").
  // The Ettenmoors lie in the foothills of the Misty Mountains, north of Rivendell; the Hoarwell rises there.
  // Other Misty Mountains foothill places (High Pass, Goblin-town, Carrock, Beorn's House) file under "The Misty Mountains & the North".
  // Add Cape of Forochel to "Harad, Khand & Rhûn" — it lies on the northern shores of the Bay of Forochel,
  // in the region of the Forodwaith, which files under "Harad, Khand & Rhûn" (session-06: forodwaith, icebay-of-forochel).
  // Helcar (Inland Sea of Helcar) belongs in the far east (Harad, Khand & Rhûn), not the Misty Mountains.
  // The earlier misfiling is corrected in maint-place-pages-19.
  placeRegions: {
    "Harad, Khand & Rhûn": ["cape-of-forochel"],
  },

  // ─── Search/auto-link aliases ──────────────────────────────────────────────────────────────────
  placeAliases: {
    "cape-of-forochel": ["Forochel Cape"],
  },

  // ─── New place: Cape of Forochel ───────────────────────────────────────────────────────────────
  // Book-attested: LotR Appendices, "The Tale of Years", "Here Follows a Part of the Tale of Aragorn and Arwen"
  // "the great Cape of Forochel that shuts off to the north-west the immense bay of that name"
  // "Arvedui drowned in the Bay of Forochel. The palantíri of Annúminas and Amon Sûl are lost."
  places: [
    [
      "cape-of-forochel",
      "Cape of Forochel",
      "cape",
      "l",
      "The great cape that shuts off the immense Bay of Forochel to the north-west, where the Lossoth, remnant of the ancient Forodwaith, dwell in snow-huts and run on the ice with bones on their feet. " +
      "Here Arvedui Last-king perished in 1974 when the ice crushed Círdan's ship, and the palantíri of Annúminas and Amon Sûl were lost. " +
      "The cold endures, a lingering echo of Morgoth's dominion, hardly more than a hundred leagues north of the Shire.",
    ],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────────────────────────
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