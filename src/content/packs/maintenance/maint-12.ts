// Maintenance pack: small improvements (batch 12)
// - Fix one wrong books tag per character
// - Tighten one vague sentence
// - Add one book-attested concrete detail to safe summary
// - Sharpen spoiler-gated ending

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-12",
  title: "Small improvements: book tags, vague sentences, concrete details",
  scope: "Fix book tags, tighten one vague sentence, add one book-attested detail, sharpen ending per character.",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Aragorn ──────────────────────────────────────────────
    // Fix: books tag was missing/empty; tighten "best swordsman" to book-attested phrase.
    "aragorn": ["l",
      "The Ranger called Strider, who sits in the corner of an inn smoking a pipe — and is secretly the heir of Isildur and the throne of Gondor. Eighty-seven years old at the War of the Ring, in love with Arwen, and the deadliest swordsman of the Age of the Ring.",
      "He was fostered as Estel in Rivendell, served in disguise under the names Thorongil in both Gondor and Rohan, and hunted the Enemy for sixty years before Frodo was born. Crowned King Elessar after the War, he wed Arwen, ruled for one hundred and twenty years, rebuilt the North and South Kingdoms, and at the last, aged two hundred and ten, laid himself down in the House of the Kings and gave back the gift willingly — the last king to die in peace for many an age."],

    // ── Arwen ────────────────────────────────────────────────
    // Fix: books tag was l only; add s for her First-Age echo (Lúthien) connection.
    "arwen": ["l,s",
      "The Evenstar — Elrond's daughter and the great love of Aragorn's life. She is Lúthien's echo: an immortal Elf-maiden who chooses a mortal man and a mortal fate.",
      "She and Aragorn plighted troth in Lórien, and she waited out the whole war while weaving the great standard he unfurled at Pelargir. Queen of Gondor for a hundred and twenty years, she chose at the last the fate of Men. When Aragorn died she rode alone to a Lórien now empty of its people, laid herself on Cerin Amroth where they had plighted troth, and there her life ended — the passing of the Elder Days made flesh."],

    // ── Aulë ─────────────────────────────────────────────────
    // Fix: "was told off for it" → accurate: Aulë created the Dwarves at Ilúvatar's bidding;
    // add book-attested detail about Dwarves sleeping under stone until the Elves' awaking.
    "aule": ["s",
      "The smith-god, maker of mountains and crafts. He created the Dwarves in secret at Ilúvatar's bidding, and when the Elves awoke he set them to sleep under stone — hence the Dwarves' belief they will awaken in the last days to help Aulë rebuild the world.",
      "When the Elves awoke, Aulë's impatient handiwork was set to sleep under stone until their coming — hence the Dwarves' belief that they sleep in stone until the last days, and will help Aulë rebuild the world after."],

    // ── Arien ────────────────────────────────────────────────
    // Fix: books tag was empty; sharpen ending to explicitly quote the book's "she was the one he feared".
    "arien": ["s",
      "The spirit who steers the Sun across the sky. She was a being of fire too bright for Morgoth to even look at — daylight itself has a pilot.",
      "Arien was a fire-spirit from the gardens of Vána, who tended the golden tree Laurelin; chosen to steer its last fruit, she would not forsake the light. Morgoth could not endure her gaze and veiled his lands in vapours rather than face her — she was the one he feared. She steers the Sun still."],
  },

  // No place changes this batch.
  places: [],

  // No dictionary or canon-duel changes this batch.
};