// ─── Maintenance pack: guide entry improvements (batch 171) ─────────────────────
// Small, verified increments only — tighten one vague sentence, fix one wrong tag,
// add one book-attested concrete detail to the safe summary, sharpen the spoiler-gated ending.
// Write-only: this pack is owned by this agent; do not modify other maintenance packs.
import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-171",
  title: "Guide entry improvements: batch 171 — small verified increments",
  scope: "Small, real gains only: tighten vague sentences, fix book tags, add book-attested details, sharpen spoiler-gated endings",

  // Characters: keyed by slug; later packs override. Copy full [books, desc, deep].
  characters: {
    // ── Bilbo Baggins: fix overclaim in deep — Frodo also sailed West before Sam ──────
    "bilbo-baggins": ["h,l",
      "The original hobbit: a respectable gentlehobbit who is talked into burglary by thirteen Dwarves and a wizard, riddles a dragon, and comes home with a magic ring he thinks is just a trinket. Sixty years later that ring nearly ends the world.",
      "He gave up the Ring at Bag End on Gandalf's word — the first bearer ever to surrender it alive — and spent his last years in Rivendell writing memoirs and translating elvish lore. On 29 September 3019 he sailed over Sea with Frodo and the Ringbearers, aged one hundred and thirty-one: the oldest hobbit who ever lived, and with Frodo the only hobbits to touch the Undying Lands before Sam."],

    // ── Celeborn: firm up speculative lineage — Unfinished Tales names him prince of Doriath ──────
    "celeborn": ["l,s",
      "Galadriel's husband and co-ruler of Lothlórien — the calm silver lord beside the blazing star. Lord of the Galadhrim.",
      "A prince of the Sindar of Doriath, kinsman of Thingol, he outlasted the First Age in the refuges of the coast and rose with Galadriel to rule Lothlórien. When she sailed he could not go with her: he stayed behind, lord of an emptying wood, and only after years followed her down to the Havens and over sea. Even among the Wise, some partings are slower than others."],

    // ── Dwalin: add book-attested age detail from Appendix A ──────
    "dwalin": ["h,l",
      "Thorin's gruff, tattooed fighter — first Dwarf to arrive at Bag End, and one of the very few to survive both the Quest of Erebor and old age.",
      "He fought at Five Armies and lived rich at Erebor; when Balin's colony went silent, Dwalin was too old to search and too stubborn to mourn unheard. He died in the year 91 of the Fourth Age, aged three hundred and forty — the oldest Dwarf whose death is recorded in the genealogies of Durin's Folk, and one of the very few to die of age rather than war or the dark."],
  },
};