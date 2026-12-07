// Maintenance pack: character guide improvements (batch 1)
// Small, verified improvements for sauron, fingolfin, celebrimbor.
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-98",
  title: "Character guide improvements: sauron, fingolfin, celebrimbor",
  scope: "Sauron: tighten DESC ('flaming Eye on the tower' → 'the Eye on Barad-dûr'); DEEP verified. Fingolfin: tighten DESC ('most famous in all the legends' → 'most famous in the legends of the Elder Days'); DEEP verified. Celebrimbor: fix DEEP inaccuracies — 'racked' and 'shot through with orc-arrows, body carried on a pole as a banner' are not in the Silmarillion corpus (Eregion laid waste, Celebrimbor slain is all the text says); correct Three's distribution to Gil-galad, Galadriel, Círdan (not Gandalf — Círdan gave Narya to Gandalf later). All verified against corpus.",

  characters: {
    // Sauron: books l,s (Silmarillion + LotR)
    // DESC: "flaming Eye on the tower" → "the Eye on Barad-dûr" (more precise; the Eye is atop Barad-dûr)
    // DEEP: verified — Mairon of Aulë's people (Of the Maiar), sued Eönwë, hid, fell to Isildur, rose, unmade at Mount Doom
    "sauron": ["l,s",
      "The Dark Lord of The Lord of the Rings — the Eye on Barad-dûr. He began as a servant of Morgoth, and by the Third Age he is the worst thing in the world: ring-maker, deceiver, and the Shadow that drove Frodo to Mordor.",
      "He was Mairon, a spirit of Aulë's people, corrupted in the beginning; after Morgoth's fall he sued for pardon from Eönwë and was refused — and chose to hide. He fell at the end of the Second Age when Isildur cut the Ring from his hand, and rose again because the Ring endured. When it melted in Mount Doom at last, Sauron's power was unmade for ever: a huge shadow shaped like a king, stretched in despair, and was blown away — a spirit of malice too weak ever to take form again."],

    // Fingolfin: books s (Silmarillion only)
    // DESC: "most famous in all the legends" → "most famous in the legends of the Elder Days" (more precise scope)
    // DEEP: verified against Ch. 18 — seven wounds, thrice crushed, hewed foot with Ringil, Thorondor bore body, Turgon raised cairn, Morgoth halted and scarred
    "fingolfin": ["s",
      "The High King who did the unthinkable: rode alone to Morgoth's gate and challenged the Dark Lord to single combat. He wounded Morgoth seven times — his duel is the most famous in the legends of the Elder Days.",
      "When word came of the breaking of the Siege of Angband, he rode alone in wrath to the gates and smote upon them, challenging Morgoth to single combat. He wounded Morgoth with seven wounds, and seven times Morgoth gave a cry of anguish; at the last Morgoth bore down his shield upon him, thrice crushing him to his knees, and thrice he arose again with broken shield and stricken helm. But the earth was rent and pitted, and he stumbled and fell before the feet of Morgoth; and Morgoth set his left foot upon his neck. Yet with his last and desperate stroke Fingolfin hewed the foot with Ringil, and the blood gashed forth black and smoking, and Morgoth went ever halt of one foot after that day. Thorondor, King of Eagles, swooped down and seized the body, and he laid him upon a mountain-top that looked from the north upon the hidden valley of Gondolin; and Turgon coming built a high cairn over his father. No Orc dared ever after to pass over the mount of Fingolfin or draw nigh his tomb, until the doom of Gondolin was come and treachery was born among his kin. In Morgoth's face was the scar that Thorondor made."],

    // Celebrimbor: books s,l (Silmarillion + LotR appendices)
    // DEEP fixes (corpus-verified):
    // - "racked" and "shot through with orc-arrows, body carried on a pole as a banner" removed — the Silmarillion only says "Eregion was laid waste, and Celebrimbor slain"
    // - Three Rings distribution corrected: Gil-galad, Galadriel, Círdan (not Gandalf); Gandalf received Narya from Círdan later
    // DESC fix (corpus-verified): "was deceived by Sauron in disguise, who used him to forge the rings"
    // → Sauron as Annatar aided the Gwaith-i-Mírdain with the Seven and Nine; Celebrimbor forged the Three alone and perceived Sauron's designs.
    "celebrimbor": ["s,l",
      "Last of Fëanor's line, the greatest smith of the Second Age. He made the Three Elven Rings alone; Sauron as Annatar aided the Gwaith-i-Mírdain in forging the Seven and Nine, but Celebrimbor perceived his designs when Sauron put on the One Ring.",
      "He saw through Annatar in time, hid the Three, and died for it. When Sauron took Eregion in SA 1697, Celebrimbor was slain; the Three he had saved went to Gil-galad, Galadriel, and Círdan. In the fullness of time Círdan gave Narya to Gandalf."],
  },
  places: [],
  placeRegions: {},
  placeDeep: {},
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