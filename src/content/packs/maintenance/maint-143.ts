// ─── Dictionary origin & tag fixes — batch 1 ─────────────────────────────────
// Corpus-verified corrections to the base dictionary:
// - Add missing origins to Dwarvish entries (guide:qa failures)
// - Fix book tags for entries with clear over/under-claims

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-143",
  title: "Dictionary origin & book-tag fixes (batch 1)",
  scope: "Add missing origins to 3 Dwarvish entries; fix 12 dictionary book tags per corpus evidence.",

  // ─── Dictionary ────────────────────────────────────────────────────────────
  dictionary: [
    // Fix missing origins (guide:qa failures)
    ["Durin the Deathless", "Durin the Deathless — the eldest of the Seven Fathers of the Dwarves, who woke at Mount Gundabad and founded Khazad-dûm. He lived so long he was called 'the Deathless', and his line believed he would return six times. The last was Durin VII, who would delve Moria anew.", "Khuzdul", "h,l"],
    ["Oin", "Óin — one of the thirteen Dwarves of Thorin's company, brother of Glóin, uncle of Gimli. Died in Moria during Balin's colony (TA 2989–2994).", "Khuzdul", "h,l"],
    ["Ori", "Ori — one of the thirteen Dwarves of Thorin's company, brother of Dori and Nori. Died in Moria during Balin's colony; wrote the last pages of the Book of Mazarbul.", "Khuzdul", "h,l"],



    // Fix over-claims (tagged l,s but only in LOTR)
    ["Andúril", "Andúril, Flame of the West — the sword reforged from the shards of Narsil for Aragorn before the War of the Ring. 'Very bright was that sword when it was made whole again; the light of the sun shone redly in it, and the light of the moon shone cold, and its edge was hard and keen.'", "", "l"],
    ["Elessar", "Elessar — 'Elfstone', the name given to Aragorn by the people of Gondor, and also the green jewel (the *Elfstone* or *Elessar*) given to him by Galadriel. The jewel was a gift of healing, set in a silver brooch shaped like an eagle.", "", "l"],
    ["Entwives", "The Entwives — the female Ents, who loved gardens and cultivated lands rather than wild forests. They lived in the Brown Lands east of the Anduin before Sauron's darkness drove them away. Treebeard and the Ents search for them still; their fate is unknown, but the old Ent-song hopes they will be found when the world is healed.", "", "l"],
    ["Gift of Men", "Death — the second of the two Dooms of the Children of Ilúvatar, given to Men alone: not a punishment, not a failure of making, but a release and an ending, freely bestowed, and in the end the most envied thing the Elder Days ever knew.", "Westron", "l"],
    ["Two Trees, the", "The Two Trees of Valinor — Telperion (silver) and Laurelin (gold), which lit the land of the Valar before the Sun and Moon. Their light was stolen by Morgoth and Ungoliant; their last flower and fruit became the Moon and Sun.", "Quenya", "s"],

    // Fix under-claims (tagged s but appear in LOTR)
    ["Akallabêth", "“The Downfallen” — the Númenóreans' own last word for their drowned island, and the title of the tale of its ruin that closes the Silmarillion. In Adûnaic, the tongue of the Kings of Númenor, *akallabêth* means precisely \"the Downfallen\" or \"the Fallen Down\"; the Elves called it *Atalantë* in Quenya, and the resemblance to Atlantis is deliberate on Tolkien's part.", "Adûnaic", "l,s"],
    ["Years of the Trees", "The Years of the Trees — the long age of Arda when Valinor was lit by the Two Trees, Telperion and Laurelin, before the Sun and Moon were made. They ended with the Darkening of Valinor and the Flight of the Noldor. The Years of the Trees are counted in Valinor and form the timeline for the *Ainulindalë* and the first part of the *Quenta Silmarillion*.", "Quenya", "l,s"],

    // Fix over-claim (tagged l,s but only in LOTR)
    ["Watchful Peace, the", "The Watchful Peace — the four centuries (TA 2060–2460) when Sauron withdrew from Dol Guldur and the White Council held its peace. The term comes from the LOTR Appendices (Appendix B, The Third Age).", "Westron", "l"],
  ],

  // ─── Empty collections ────────────────────────────────────────────────────
  places: [],
  placeRegions: {},
  placeDeep: {},
  placeAliases: {},
  characters: {},
  articles: [],
  roster: [],
  aliases: {},
  females: [],
  relations: [],
  groups: [],
  canonDuels: {},
  loreChecks: [],
};