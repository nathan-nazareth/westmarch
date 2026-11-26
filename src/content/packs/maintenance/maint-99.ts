// Maintenance pack: place pages — deepen thin endings, add missing Two Lamps
// Small verified increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-99",
  title: "Place pages: deepen thin endings, add Illuin and Ormal",
  scope: "Deepen four thin place-deep entries with book-attested detail; add the Two Lamps (Illuin, Ormal) with placeDeep, placeRegions, placeAliases.",

  places: [
    // The Two Lamps of the Valar (Silmarillion)
    ["illuin", "Illuin", "lamp", "s", "The northern lamp of the Valar, set upon a high pillar in the north of Middle-earth to light the Spring of Arda; Melkor cast it down and broke it, and its fall made the Inland Sea of Helcar."],
    ["ormal", "Ormal", "lamp", "s", "The southern lamp of the Valar, set upon a high pillar in the south of Middle-earth; Melkor cast it down with its fellow, and the overthrow of the pillars marred the shape of Arda."],
  ],

  placeDeep: {
    // Deepen thin endings with book-attested detail

    // nindamos: session-02 added this Númenórean fishing town; deepen with detail from the
    // geography of Hyarrostar — the Siril river's mouth, the southern marshes.
    "nindamos": "The fishing town is a reef; the nets rot in the deep, and the Siril's mouth is a salt marsh. Where the Siril met the sea the marshes of Hyarrostar spread wide, and Nindamos was their last haven before the open water.",

    // oatbarton: session-03 added this Southfarthing village on the road to the Brandywine Bridge.
    // Deepen with book-attested detail: Tobold Hornblower first grew pipe-weed at Longbottom nearby,
    // and the Southfarthing's pipe-weed was famous across the Shire.
    "oatbarton": "The road to the Bridge runs past; the Southfarthing hobbits wave, and the Brandywine flows on. Nearby Longbottom was where Tobold Hornblower first grew the true pipe-weed in the Southfarthing, and the leaf from these parts was accounted the best in the Shire.",

    // framsburg: session-04 added this Éothéod settlement. Deepen with book-attested detail from
    // the LOTR Appendices: Fram son of Frumgar slew Scatha the Worm, and the Éothéod dwelt here
    // before the Ride of Eorl.
    "framsburg": "The Éothéod rode away; the settlement is ruin, the Anduin flows past, and the Grey Mountains watch. Here Fram son of Frumgar slew Scatha the Worm and won his hoard; the teeth of Scatha were made into a necklace, an heirloom of the house of Eorl.",

    // goblin-town: session-04 added this goblin-city under the High Pass. Deepen with book-attested
    // detail from The Hobbit: the Great Goblin ruled here until Gandalf slew him, and the
    // goblins' tunnels were the setting of Bilbo's riddle-game with Gollum nearby.
    "goblin-town": "The Great Goblin is dead; the goblins scattered, the caves are empty, and the High Pass is safer. In the tunnels beneath the High Pass the Great Goblin held his court until Gandalf struck him down; nearby, lost in the dark, Bilbo found the Ring and won his life in riddles.",

    // The Two Lamps: endings from the Silmarillion
    "illuin": "When Melkor returned he assailed the lights of Illuin and Ormal, and cast down their pillars and broke their lamps. The overthrow of the mighty pillars broke lands and raised seas in tumult; where Illuin stood, the Inland Sea of Helcar was made, and Cuiviénen lay as a bay upon its shore, where the Elves first awoke.",
    "ormal": "When Melkor returned he assailed the lights of Illuin and Ormal, and cast down their pillars and broke their lamps. The overthrow of the mighty pillars broke lands and raised seas in tumult; the shape of Arda and the symmetry of its waters and lands was marred, so that the first designs of the Valar were never after restored.",
  },

  placeRegions: {
    "Valinor & the Blessed Realm": ["illuin", "ormal"],
  },

  placeAliases: {
    "illuin": ["the Northern Lamp", "Lamp of the North"],
    "ormal": ["the Southern Lamp", "Lamp of the South"],
    "nindamos": [],
    "oatbarton": [],
    "framsburg": ["Fram's burg"],
    "goblin-town": ["the goblin-city", "Great Goblin's halls"],
  },
};