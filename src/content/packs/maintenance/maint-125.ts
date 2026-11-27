// Maintenance pack: book-attribution corrections (batch 125)
// Fixes clear over-claims and under-claims found by corpus sweep.
// Rule: copy current text in full; only change the books tag.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-125",
  title: "Book-attribution corrections: batch 125",
  scope: "Fix over-claims (Gwaihir, Landroval tagged l,s but only in LOTR) and under-claims (dwarves Fili, Kili, Dori, Nori, Bifur, Bofur, Bombur, Dís tagged h only but in LOTR Appendices; Esgaroth tagged h only but in LOTR).",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // Eagles — over-claim: tagged l,s but Gwaihir and Landroval only appear in LOTR, not Silmarillion.
    // Thorondor is the Silmarillion eagle king; Gwaihir and Landroval are Third Age eagles.
    "gwaihir": ["l",
      "The Windlord — greatest eagle of the Third Age. He rescues Gandalf from Orthanc, carries him from the mountain, and at the very end plucks two exhausted hobbits off the slopes of Mount Doom.",
      "He bore Gandalf out of friendship and an old debt of healing — the wizard once mended him of a wound — and paid it past all expectation: the rescue from Orthanc, the ride from Zirakzigil's peak, and at the world's end the last flight into Mordor's ruin. For when the mountain burned and the field ran with lava, two small figures stood on it, waving — and the eagles came. So the tale of the Ring ends, lifted on wings."],
    "landroval": ["l",
      "Gwaihir's brother, broad-winged, who flies at the Black Gate when the eagles come at last.",
      "He was one of the three great eagles of the last war, and at the Morannon he and his folk fell on the Nazgûl's winged beasts from above, holding the sky until the world broke. He returned north with his kindred after, to the high eyries of the Misty Mountains."],

    // Dwarves of Thorin's company — under-claim: tagged h only but appear in LOTR Appendices (Appendix A, "Durin's Folk")
    "fili": ["h,l",
      "Fíli, Thorin's sister-son, golden-haired heir of the company. He died shielding Thorin's body at Ravenhill.",
      "He and Kíli were the youngest of the company, and the only ones not to see the Mountain's halls reclaimed in peace. Their deaths at the Battle of Five Armies are recorded in the Appendices: 'There fell also Fíli and Kíli, his sister-sons.'"],
    "kili": ["h,l",
      "Kíli, Fíli's younger brother, the youngest of the company. He fell beside his brother and his king at Ravenhill.",
      "The Appendices record his death with Fíli: 'There fell also Fíli and Kíli, his sister-sons.' No separate tale is told of him."],
    "dori": ["h,l",
      "The strongest carrier of the company — always the one hauling Bilbo through goblin tunnels, complaining all the way. Of the House of Durin, a more remote kinsman of Thorin.",
      "He grumbled and carried, carried and grumbled — up goblin ladders and out of pine forests — and lived through the Quest to grow old and honoured in Dale. The last the tale sees of Dori is wealth, weight, and a long beard."],
    "nori": ["h,l",
      "A Dwarf of the company with a scattered past and a flute. Of the House of Durin, a more remote kinsman of Thorin.",
      "A Dwarf of the company with a scattered past and a flute. The books never quite explain what he did before the Quest, only that he was glad enough to be in it when it began. He lived to old age in Erebor."],
    "bifur": ["h,l",
      "Bifur, cousin to Bofur and Bombur, of the House of Durin but not of Thorin's line. He whittled toy trolls and tooted a clarinet on the road.",
      "The Appendices list him among the companions. He survived the Quest and settled in Erebor, where he went on making toys for the children of the Mountain."],
    "bofur": ["h,l",
      "The cheerful yellow-hooded flute-player of the company — Bombur's brother, of the Dwarves of Moria but not of Durin's line.",
      "After the battle settled at Erebor rich as the rest. The tale lets him go gently: one of the few Dwarves of the company to reach an unhurried old age."],
    "bombur": ["h,l",
      "Bombur, the vast sleeper of the company — fell in the Enchanted Stream, slept for days, and grew vaster still. Brother of Bofur, cousin of Bifur.",
      "He lived to be the fattest Dwarf in Erebor, and his descendants were numerous. The Appendices name him among the companions who came to the Mountain."],

    // Dís — under-claim: tagged h only but appears in LOTR Appendices as "the only dwarf-woman named in these histories"
    "dis": ["h,l",
      "Dís, daughter of Thráin II, sister of Thorin Oakenshield, mother of Fíli and Kíli — the only Dwarf-woman named in the genealogies.",
      "The Appendices record her: 'Dís was the daughter of Thráin II. She is the only dwarf-woman named in these histories.' Her line carried the kingship through her sons, and through Dáin Ironfoot her brother's successor."],

    // Meneldor — already tagged l (correct), no change needed. Kept for completeness if text was copied.
  },

  // Places: full PlaceRow [slug, name, type, books, description].
  places: [
    // Esgaroth (Laketown) — under-claim: tagged h only but mentioned in LOTR (Council of Elrond, Glóin's speech)
    ["esgaroth", "Laketown (Esgaroth)", "city", "h,l",
      "The trading town on stilts in the Long Lake, last stop before the Mountain. Its people's Master cares mainly for the treasury, and the town burns when Smaug falls on it. Rebuilt after, its people became the Bardings, ruled by Bard's line."],
  ],

  // No dictionary changes this batch.
  // No canon duel changes (all h-sourced are correct).
  // No lore checks to weaken.
};