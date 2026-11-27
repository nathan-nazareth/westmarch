// ─── Place pages: fix cape-of-forochel region; deepen Estolad & Andustar; add Brithiach ─────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-place-pages-25",
  title: "Place pages — fix Cape of Forochel region; deepen Estolad & Andustar; add Brithiach (Ford of Brithiach)",
  scope:
    "Move cape-of-forochel from Harad to The Misty Mountains & the North (corrected region); deepen two thin endings with book-attested details (Silmarillion); add the missing Brithiach (Ford of Brithiach) with deep ending, region, and aliases.",

  // ─── Places: new Brithiach ────────────────────────────────────────────────────────────
  places: [
    [
      "brithiach",
      "Brithiach (Ford of Brithiach)",
      "ford",
      "s",
      "The Ford of Brithiach on the River Sirion, where the road from Hithlum crossed into Beleriand. Aredhel turned south here toward the sons of Fëanor; Húrin and Huor were saved by Ulmo's mist at this crossing when pursued by Orcs; Beleg crossed it in his pursuit of Túrin; and Húrin crossed it again in his final wanderings seeking Gondolin.",
    ],
  ],

  // ─── Spoiler-gated endings (placeDeep) ───────────────────────────────────────────────────
  placeDeep: {
    // estolad: current deep is 176 chars. Add book-attested detail:
    // The Haladin came to Estolad and dwelt there for a time before moving to Brethil (Silmarillion, "Of the Coming of Men").
    "estolad":
      "The plain is green again; the Edain's fires are cold, and the sheep graze undisturbed. " +
      "In the ruin of Beleriand the remaining Edain were overwhelmed or fled back into the East. " +
      "The People of Haleth dwelt here a season before passing over Celon and Aros to Brethil. " +
      "*The Silmarillion*, \"Of the Coming of Men into the West\".",

    // andustar: current deep is 140 chars. Add book-attested detail:
    // The Faithful (Elendil's kin) dwelt in Andustar and their ships sailed to Middle-earth (Silmarillion, "Akallabêth").
    "andustar":
      "The land was drowned in the Downfall; the havens of Andúnië and Eldalondë are fathoms deep, " +
      "and the woods of Andustar sleep under the waves. " +
      "The Faithful dwelt here, and from its ports their ships sailed to Middle-earth until the Downfall. " +
      "*The Silmarillion*, \"Akallabêth\".",

    // brithiach: new deep ending for the missing place Brithiach
    "brithiach":
      "The Ford of Brithiach lies drowned with Beleriand; its stones are fathoms deep. " +
      "Here Ulmo's mist hid Húrin and Huor from Orcs; Beleg crossed pursuing Túrin; " +
      "and Húrin crossed it a last time seeking Gondolin, to find the way shut forever. " +
      "*The Silmarillion*, \"Of the Coming of Men into the West\"; \"Of Túrin Turámbar\"; \"Of the Ruin of Doriath\".",
  },

  // ─── Contents-page regions ───────────────────────────────────────────────────────────────
  placeRegions: {
    "Beleriand — the Drowned West": ["brithiach"],
    "The Misty Mountains & the North": ["cape-of-forochel"],
  },

  // ─── Search/auto-link aliases ─────────────────────────────────────────────────────────────
  placeAliases: {
    "brithiach": ["Ford of Brithiach", "the Brithiach"],
    "cape-of-forochel": ["Forochel Cape"],
  },

  // ─── Empty collections for fields this pack does not touch ──────────────────────────────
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