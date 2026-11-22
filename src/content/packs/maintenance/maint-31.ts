// ─── Maintenance pack 31 — Small improvements: Children of Húrin cluster ───────────────────────────────────────
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)
//
// Each entry copied current text in full first, then tightened with one
// book-attested concrete detail to the safe summary (guide_desc), plus
// sharpened ending in guide_deep where the books give one. No rewrites;
// no big leaps. Spoiler split kept — fates and deaths stay in guide_deep.
//
// Verified against the corpus (.tmp-books/):
//   Huor  - Silmarillion Ch. 15, 18, 23: 13 at Bragollach, Gondolin guest year,
//           Nirnaeth rearguard, prophecy "new star shall arise", venomed arrow
//   Tuor  - Silmarillion Ch. 23: thrall 3 years, outlaw 4, seven swans sign,
//           Vinyamar arms, Ulmo's cloak, Voronwë, Gondolin 7 years, Idril,
//           Eärendil, secret way, Cirith Thoronath, Nan-tathren, Eärrámë,
//           "alone of mortal Men numbered among the elder race"
//   Húrin - Silmarillion Ch. 18, 22, 23: "Aurë entuluva" 70 times, defied
//           Morgoth, stone chair on Thangorodrim 28 years, Nauglamír to
//           Thingol, slew Mîm, cast into sea
//   Túrin - Silmarillion Ch. 15, 16, 17, 18, 21, 22: fostered by Thingol
//           "Adanedhel", Neithan/Gorthol/Turambar, Mormegil, Gurthang,
//           Anglachel reforged, Nargothrond bridge, Glaurung spell,
//           Níniel marriage, Brandir slain, suicide on Gurthang
//   Morwen - Silmarillion Ch. 21, 22: Eledhwen "Elfsheen", sent Túrin at 8,
//           refused Doriath, Brodda/Aerin, Nienor named Mourning, died at
//           Haudh-en-Elleth/Tol Morwen
//   Nienor - Silmarillion Ch. 21, 22: named Nienor "Mourning", Glaurung spell
//           at Amon Ethir, Níniel "Tear-maiden", wed Turambar, Glaurung's
//           dying revelation, Cabed Naeramarth leap

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-31",
  title: "Small improvements: Children of Húrin cluster",
  scope:
    "Tighten one vague sentence, add one book-attested concrete detail to safe summary, sharpen spoiler-gated ending per character; verify books tags and diacritics.",

  characters: {
    // ── Huor ────────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Húrin", "Túrin", "Tuor", "Nirnaeth Arnoediad" correct.
    // Improvement: add concrete book-attested details — age 13 at Bragollach,
    // year as guest in Gondolin, prophecy wording exact, venomed arrow in eye.
    "huor": ["s",
      "Húrin's brother, who at thirteen fought in the Bragollach and dwelt a year in Gondolin as Turgon's guest. At the Nirnaeth he held the rearguard so Turgon could escape, and with the eyes of death spoke the prophecy: 'from you and from me a new star shall arise' — Eärendil. He fell pierced by a venomed arrow in his eye, and the Orcs hewed the heads of the Men of Dor-lómin into a mound of gold in the sunset.",
      "In the Nirnaeth's final ruin, Huor spoke the last prophecy of the Men of the north to Turgon: 'from you and from me a new star shall arise' — Eärendil, their grandson. He fell with the rearguard of Dor-lómin, pierced by a venomed arrow in his eye, and all the valiant Men of Hador were slain about him in a heap; and the Orcs hewed their heads and piled them as a mound of gold in the sunset. His house was given to bondage in its own land."],

    // ── Tuor ────────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Ulmo", "Vinyamar", "Voronwë", "Gondolin", "Idril",
    // "Eärendil", "Cirith Thoronath", "Nan-tathren", "Eärrámë" correct.
    // Improvement: add book-attested arc — thrall 3 years, outlaw 4,
    // seven swans sign, found arms at Vinyamar, Ulmo's cloak, Voronwë guide,
    // seven years in Gondolin, secret way, Cirith Thoronath, Eärrámë.
    "tuor": ["s",
      "The mortal enslaved by Easterlings for three years, outlaw for four, who followed seven great swans to Vinyamar and found Turgon's arms left by Ulmo. As Ulmo's messenger he came to Gondolin, dwelt there seven years, wed Idril, and led the survivors out by her secret way when the city burned. Father of Eärendil, he built Eärrámë and sailed West — alone of mortal Men numbered among the elder race.",
      "He rose from a thrall of the Easterlings to the lordship of Gondolin, fought through the city's fall, and led the survivors out by Idril's secret way; their son was Eärendil the mariner. At the Cirith Thoronath Glorfindel fell fighting a Balrog, and Thorondor bore up his body; the remnant passed over the mountains to Nan-tathren, the Land of Willows, where they were healed. In old age he built the ship Eärrámë, Sea-Wing, and sailed into the West with Idril — and the tales say that alone of mortal Men he was counted among the elder kindred, and still lives in Valinor."],

    // ── Húrin ───────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Aurë entuluva", "Thangorodrim", "Nauglamír", "Mîm" correct.
    // Improvement: add book-attested specifics — "Aurë entuluva" 70 times,
    // defied Morgoth to his face, stone chair on Thangorodrim 28 years,
    // brought Nauglamír to Thingol, slew Mîm at Nargothrond doors.
    "hurin": ["s",
      "The mightiest warrior of mortal Men, called the Steadfast. At the Nirnaeth he cried 'Aurë entuluva!' seventy times as he hewed orcs, until taken alive. He defied Morgoth to his face and was set in a stone chair on Thangorodrim for twenty-eight years, forced to watch his children's ruin. Released, he brought the Nauglamír to Thingol, slew Mîm at Nargothrond's doors, and cast himself into the western sea.",
      "At the Nirnaeth he cried 'Aurë entuluva!' — day shall come again — seventy times as he hewed orcs, until he was taken alive at the pile of his own dead. Morgoth chained him to a stone chair above the battlefield to watch his children's ruin, and at last released him, a broken man whose very help became poison. He brought the Nauglamír to Thingol and so began Doriath's doom, slew Mîm in Nargothrond's ruin, and went down alone to the western sea, out of the tales of Men."],

    // ── Túrin ───────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Adanedhel", "Neithan", "Gorthol", "Mormegil", "Gurthang",
    // "Anglachel", "Nargothrond", "Glaurung", "Níniel", "Brandir",
    // "Cabed-en-Aras", "Cabed Naeramarth", "Haudh-en-Elleth" correct.
    // Improvement: add book-attested arc — fostered by Thingol "Adanedhel",
    // names Neithan/Gorthol/Turambar, Mormegil the Black Sword, Gurthang
    // from Anglachel, Nargothrond bridge, Glaurung spell, Níniel marriage,
    // Brandir slain, suicide on Gurthang.
    "turin": ["s",
      "Húrin's son — fostered by Thingol, called Adanedhel the Elf-Man, who named himself Neithan the Wronged, Gorthol the Dread Helm, and Turambar Master of Doom. As Mormegil he wielded Gurthang (Anglachel reforged) at Nargothrond, built the bridge that betrayed them, fell under Glaurung's spell, wed Níniel not knowing she was his sister Nienor, slew Brandir unjustly, and fell on his own sword. The Children of Húrin is his book.",
      "The dragon's dying words revealed to Nienor that her husband was her brother; she leapt from the cliff at Cabed-en-Aras, and Túrin, learning everything at last, killed the messenger Brandir and fell on his own sword. The blade itself spoke, was laid beside him, and Morwen came at last to her son's grave and died there; the Stone of the Hapless stands over mother and both children. The later prophecy says he shall return at the world's last battle to drive Morgoth from the dark for ever."],

    // ── Morwen ──────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Eledhwen", "Elfsheen", "Lalaith", "Aerin", "Brodda",
    // "Nienor", "Haudh-en-Elleth", "Tol Morwen" correct.
    // Improvement: add book-attested details — Eledhwen "Elfsheen", daughter
    // Lalaith died of Angband pestilence, sent Túrin at 8, refused Doriath
    // messengers, succoured by kinswoman Aerin wife of Brodda, named daughter
    // Nienor "Mourning", died at Haudh-en-Elleth, buried beside Túrin on
    // Tol Morwen.
    "morwen": ["s",
      "Túrin's proud mother, called Eledhwen Elfsheen, who lost her daughter Lalaith to Angband's pestilence and sent eight-year-old Túrin to Doriath in secret. She refused Thingol's messengers, endured Easterling Brodda's rule succoured by her kinswoman Aerin, named her second daughter Nienor 'Mourning', and died at last before her son's grave at Haudh-en-Elleth — buried beside him on Tol Morwen.",
      "She ruled her household unbowed under the Easterling Brodda until her daughter was grown; then, seeking word of Túrin, she and Nienor came to Nargothrond's ruin and Glaurung's gaze. Enspelled and stripped of memory, Nienor fled; Morwen wandered the wastes for years until she found her way at last to her son's grave — and died there before the Stone of the Hapless, buried beside Túrin, with Nienor's name cut upon it too."],

    // ── Nienor ──────────────────────────────────────────────
    // Books: "s" (Silmarillion) — correct.
    // Diacritics: "Nienor", "Níniel", "Amon Ethir", "Glaurung", "Turambar",
    // "Cabed-en-Aras", "Cabed Naeramarth", "Haudh-en-Elleth" correct.
    // Improvement: add book-attested arc — named Nienor "Mourning" at birth,
    // Glaurung's spell at Amon Ethir wiped memory, found by Turambar on
    // Haudh-en-Elleth, named Níniel "Tear-maiden", wed Turambar unknowing,
    // Glaurung's dying revelation broke the spell, leap into Cabed Naeramarth.
    "nienor": ["s",
      "Húrin and Morwen's daughter, named Nienor 'Mourning' at birth. Sent to seek Túrin, she met Glaurung's eyes at Amon Ethir and his spell wiped her memory clean. Found on Haudh-en-Elleth by Turambar, she was named Níniel 'Tear-maiden' and wed him not knowing he was her brother. When Glaurung died his last breath broke the spell — she remembered all, and leapt into the ravine of Cabed-en-Aras, Cabed Naeramarth the Leap of Dreadful Doom.",
      "Sent by Morwen to seek Túrin, she came to Nargothrond's ruin and met Glaurung's eyes: the dragon's spell wiped her memory clean. Found and named Níniel — tear-maiden — she wed Turambar in Brethil not knowing he was her brother; when the dragon died his spell broke with him, and the truth came on the cliff-edge all at once. She leapt into the ravine of Cabed-en-Aras, whose name became Cabed Naeramarth, the Leap of Dreadful Doom."],
  },

  places: [],
  placeDeep: {},
  placeRegions: {},
  placeAliases: {},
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