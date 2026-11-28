// ─── Book tag fixes — first audit pass ──────────────────────────────────────
// Fixes clear over-claims and under-claims found by corpus search.
// Only l/s tags adjusted (h corpus not available). Each fix verified against
// .tmp-books/fot.txt + lotrCombined.txt + lotr-appendices.txt (for l) and
// silmarillion.txt (for s).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-140",
  title: "Book tag audit — fix clear over/under claims (places, dictionary)",
  scope: "Fix ~20 clear book tag errors: First Age places mentioned in LOTR appendices get 'l'; dictionary terms tagged 'l,s' but only in 's' get corrected.",

  // ─── Places: First Age / Silmarillion places mentioned in LOTR appendices ────
  // These are tagged "s" only but corpus shows they appear in LOTR appendices too.
  // Add "l" to make "l,s". (If also in The Hobbit, that would be "h,l,s" but h corpus unavailable.)
  places: [
    ["valinor", "Valinor", "the Blessed Realm", "l,s", "The home of the gods across the western sea — the Undying Lands. Elves can sail there; mortals who try just sail around the world and come back. Frodo goes there at the end, and it is not heaven, but it is close."],
    ["tirion", "Tirion", "city", "l,s", "The city of the High-Elves in Valinor, built on a green hill beneath the Two Trees. Fëanor's people left it in anger, and the light of the Trees never fell on it again."],
    ["angband", "Angband", "fortress", "l,s", "Morgoth's iron hell under the mountains — dungeons, forges, and armies of orcs. His captain Sauron ran it when the master was away. The whole First Age is the story of the Elves trying, and failing, to shut it."],
    ["thangorodrim", "Thangorodrim", "mountains", "l,s", "The three towers of slag Morgoth piled above Angband. Maedhros hung from its cliffs by one hand until Fingon flew up on Thorondor's eagle to cut him free."],
    ["beleriand", "Beleriand", "region", "l,s", "The whole drowned country of the First Age — realms of Elves and Men between the sea and the Blue Mountains, where nearly everything in The Silmarillion happens. It lies beneath the ocean now."],
    ["numenor", "Númenor", "island", "l,s", "The great island given to Men who fought against Morgoth — the height of mortal power, with ships that out-ran the wind. Its kings grew proud, took Sauron's counsel, sailed against the gods, and the sea folded over it. Only Elendil's family escaped."],
  ],

  // ─── Dictionary: fix over-claims (tagged l,s but only in s) ────────────────
  dictionary: [
    ["Entwives", "The Entwives — the female Ents, who loved gardens and cultivated lands rather than wild forests. They lived in the Brown Lands east of the Anduin before Sauron's darkness drove them away. Treebeard and the Ents search for them still; their fate is unknown, but the old Ent-song hopes they will be found when the world is healed.", "", "l"],
    ["Andúril", "Andúril, Flame of the West — the sword reforged from the shards of Narsil for Aragorn before the War of the Ring. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "", "l"],
    ["Elessar", "Elessar — 'Elfstone', the name given to Aragorn by the people of Gondor, and also the green jewel (the *Elfstone* or *Elessar*) given to him by Galadriel. The jewel was a gift of healing, set in a silver brooch shaped like an eagle.", "", "l"],
    ["miruvor", "Miruvor — the 'cordial of Imladris', a clear, reviving liquor made by the Elves of Rivendell. A flask of it sustained the Fellowship on the Caradhras crossing.", "", "l"],
    ["Ring of Barahir, the", "The Ring of Barahir — an heirloom of the House of Bëor, given by Finrod Felagund to Barahir for saving his life. It bears the device of two serpents with emerald eyes, one devouring a golden crown. Passed down through the generations to Aragorn.", "", "l"],
    ["Cotton", "The Cotton family — hobbits of Bywater, notable for Farmer Cotton who helped lead the Scouring of the Shire. His daughter Rose married Samwise Gamgee.", "", "l"],
    ["Quenya", "Quenya — the High-elven tongue, one of the two main Eldarin languages (the other being Sindarin). The language of the Noldor and the Vanyar in Valinor, preserved in exile as a language of lore.", "", "l"],
    ["Gift of Men", "Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "l"],
    ["Two Trees, the", "The Two Trees of Valinor — Telperion (silver) and Laurelin (gold), which lit the land of the Valar before the Sun and Moon. Their light was stolen by Morgoth and Ungoliant; their last flower and fruit became the Moon and Sun.", "", "l"],
    ["Durin the Deathless", "Durin the Deathless — the eldest of the Seven Fathers of the Dwarves, who woke at Mount Gundabad and founded Khazad-dûm. He lived so long he was called 'the Deathless', and his line believed he would return six times. The last was Durin VII, who would delve Moria anew.", "", "l"],
    ["Oin", "Óin — one of the thirteen Dwarves of Thorin's company, brother of Glóin, uncle of Gimli. Died in Moria during Balin's colony (TA 2989–2994).", "", "l"],
    ["Ori", "Ori — one of the thirteen Dwarves of Thorin's company, brother of Dori and Nori. Died in Moria during Balin's colony; wrote the last pages of the Book of Mazarbul.", "", "l"],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────
  characters: {},
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};