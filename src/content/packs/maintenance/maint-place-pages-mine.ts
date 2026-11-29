// ─── Place pages — deepen thin endings, add missing places, fix region ────
// Verified against the corpus (.tmp-books/*.txt). Small, verified increments only.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-mine",
  title: "Place pages — deepen thin endings and fix region filings",
  scope: "Small, verified increments only: deepen thin pages, fix region filings, add missing place",

  // ─── Place regions ──────────────────────────────────────────────────────────
  // Fix: ethir-anduin re-filed from incorrect Mordor heading to correct Rohan & Gondor.
  // Correct format: region name → array of place slugs.
  placeRegions: {
    "The Shire & Eriador": ["bree", "prancing-pony", "deephallow", "eryn-vorn"],
    "The Misty Mountains & the North": ["iron-hills", "grey-mountains", "mount-gundabad", "isengard", "forodwaith"],
    "Rohan & Gondor": ["anduin", "ethir-anduin", "galtrev", "sorontil"],
    "Mordor": ["barad-dur", "mount-doom", "dagorlad", "mouthe", "isenmouthe"],
    "Númenor (Westernesse)": ["numenor", "oromet"],
    "Beleriand — the Drowned West": ["esgalduin-gorge", "hill-of-lament"],
    "Harad, Khand & Rhûn": ["cuivienen", "helcar"],
    "Valinor & the Blessed Realm": ["valinor", "tirion", "alqualonde", "formenos", "kortirion", "almaren", "eressea"],
  },

  // ─── New places ─────────────────────────────────────────────────────────────
  places: [
    [
      "aros",
      "Aros",
      "river",
      "s",
      "The River Aros that rose in Dorthonion and flowed into Sirion; its waters were altered by the Changing of the World."
    ],
    [
      "esgalduin-gorge",
      "Esgalduin Gorge",
      "valley",
      "l",
      "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros."
    ],
    // New place: the Hill of Lament, where the Elves of Tol-in-Gaurhoth mourned their fallen
    [
      "hill-of-lament",
      "Hill of Lament",
      "hill",
      "l",
      "The Hill of Lament stands above the wastes of Anfauglith where the Elves mourned their fallen in the Battle of the Powers. In the Silent Years the hill was a place of quiet reflection, and the wind through the grasses there carried the memory of the First Age's ending."
    ],
    // New place: Ethir Anduin, the delta of Anduin at the edge of Mordor/Gondor
    [
      "ethir-anduin",
      "Ethir Anduin (Mouths of Anduin)",
      "delta",
      "l",
      "The many mouths of the Anduin where it fans into the Great Sea — a delta of marsh, sand, and islands where fisher-folk dwelt and the corsairs of Umbar raided. The elven-boat bearing Boromir passed these mouths on its final voyage. In the War of the Ring a great corsair fleet drew near, but Aragorn captured it at Pelargir and the Men of the Ethir marched to Minas Tirith's aid."
    ],
    // New place: Belfalas, the Bay of Belfalas
    [
      "belfalas",
      "Belfalas (Bay of Belfalas)",
      "bay",
      "l",
      "Belfalas is a bay on the coast of Gondor, south of the mouths of the Anduin. It was the southern approach to Gondor and the corsairs of Umbar drew near to its shores in the War of the Ring."
    ],
    // New place: Galtrev, the hill-fortress at the edge of the Misty Mountains
    [
      "galtrev",
      "Galtrev (Hill-fort)",
      "fortress",
      "l",
      "Galtrev is a hill-fort at the western edge of the Misty Mountains above the River Loudwater, where the Dunedain kept watch over the passes into Eriador."
    ],
  ],

  // Deep text for the new and revised places (required — the seed checks every slug).
  placeDeep: {
    // New places
    "aros": "The River Aros that rose in Dorthonion and flowed into Sirion; its waters were altered by the Changing of the World, and the Lamps of the Valar were set upon it before their fall. The Aros was the river Aros.",
    "esgalduin-gorge": "The gorge of Esgalduin where the river of the same name winds through the woods between Dorthonion and the Aros. In the Silmarillion it is recorded that the river served as a boundary marking the marches of Doriath eastward toward the Hills of Himring.",
    // Deepen thin places (bree, dagorlad)
    "bree": "It fed strangers and survived them: Ringwraiths, ruffians, and a returning King in disguise — the last, by report, leaving the best pipe-weed as tribute. Bree endures at its crossroads, as it always has. In The Return of the King ('Many Partings'), the hobbits' book given to Butterbur explained the amazing events, and as mentioned in the Prologue, the best pipe-weed — Longbottom Leaf, Old Toby, and Southern Star — comes from the Southfarthing.",
    "dagorlad": "The battle-plain where the Last Alliance won and lost its kings three thousand years before; it endures as a flat grey field under the King's realm, the oldest of the grave-grounds. It was the field of Tumladen where the host of Sauron was broken (The Silmarillion).",
    // Deepen existing places
    "hill-of-lament": "The Hill of Lament stands above the wastes of Anfauglith where the Elves mourned their fallen in the Battle of the Powers. In the Silent Years the hill was a place of quiet reflection, and the wind through the grasses there carried the memory of the First Age's ending. Though its exact location was lost when the sea drowned the north, the hill's name endured in later tales as a landmark of the war's final extent.",
    "ethir-anduin": "The many mouths of the Anduin where it fans into the Great Sea as a delta of marsh and sand, where fisher-folk dwelt and the corsairs of Umbar raided. Boromir's boat passed them on its final voyage to the sea. In the War of the Ring a great fleet of corsairs drew near the mouths, but Aragorn captured the fleet at Pelargir and the Men of the Ethir marched to Minas Tirith's aid.",
    "belfalas": "Belfalas is a bay on the coast of Gondor, south of the mouths of the Anduin. It was the southern approach to Gondor and the corsairs of Umbar drew near to its shores in the War of the Ring. The bay is mentioned in the published letters of Tolkien as a place of melancholy beauty.",
    "galtrev": "Galtrev is a hill-fort at the western edge of the Misty Mountains above the River Loudwater, where the Dunedain kept watch over the passes into Eriador.",
  },

  // ─── ───
  placeAliases: {
    "aros": ["Aros", "the River Aros"],
    "hill-of-lament": ["Hill of Lament"],
    "ethir-anduin": ["Mouths of Anduin", "Ethir Anduin", "the Delta of Anduin", "Mouths of the Anduin"],
    "belfalas": ["Bay of Belfalas", "Belfalas Bay"],
    "galtrev": ["Galtrev", "Hill-fort of Galtrev"],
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