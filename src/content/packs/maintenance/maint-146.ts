// ─── Character guide tightening — Valar/Maiar & Doriath courtier (batch 1) ──
// Verified against silmarillion.txt corpus.
// Copies current text in full from the effective merged source, then improves.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-146",
  title: "Guide tightening — Ilmarë, Estë, Saeros, Salmar",
  scope: "Fix Saeros feast inaccuracies; correct Salmar book tag; tighten Ilmarë/Estë wording.",

  // ─── Characters: Ilmarë ─────────────────────────────────────────────────
  // Current books tag "s" is correct. Quote is accurate. Tighten one vague phrase.
  characters: {
    ilmare: [
      "s",
      "The handmaid of Varda — the Lady of the Stars, whom the Elves hold in reverence and love above all the Great Ones. The Silmarillion names her 'Chief among the Maiar of Valinor whose names are remembered in the histories of the Elder Days', in the same breath with Eönwë the herald of Manwë. The Maiar are of the same order as the Valar but of less degree, and their being began before the World; few bear a name in the tongues of the Children of Ilúvatar, and though it is otherwise in Aman, in Middle-earth they have seldom been seen in form visible to Elves and Men.",
      "Behind the lamp there is only silence. She is named once in The Silmarillion, in 'Of the Maiar', and no tale tells of her after that — no deed of hers, no word of hers, no road. The same chapter records what became of her kindred: many of the Maiar were drawn to Melkor's splendour, and others he corrupted afterwards with lies and treacherous gifts, and Sauron was one of the Maiar of Aulë. But no handmaid is named among the Dark Lord's servants, and the books leave open whether she ever came to Middle-earth in a form Men or Elves could see. The histories of the Elder Days kept her name, and left the rest unsaid."
    ],

    // ─── Characters: Estë ──────────────────────────────────────────────────
    // Current books tag "s" is correct. Text is accurate. Add Míriel detail to deep.
    este: [
      "s",
      "Estë the Gentle, healer of hurts and weariness, spouse of Irmo (Lórien). Grey is her raiment; rest is her gift. She walks not by day, but sleeps upon an island in the tree-shadowed lake of Lórellin. From the fountains of Irmo and Estë all who dwell in Valinor draw refreshment, and the Valar themselves come to Lórien to find repose and easing of the burden of Arda.",
      "When the Sun and Moon were set in motion, the prayers of Lórien and Estë moved Varda to allow shadow and half-light, for sleep and rest had been banished from the Earth. Her fountains are grey, and grief and weariness dissolve in them. The maidens of Estë tended the body of Míriel in Lórien after her spirit departed to Mandos, and it remained unwithered. She is the healer the Valar seek when the weight of the world grows too heavy; her island in Lórellin's lake is the quietest place in all Aman. No tale tells of her coming to Middle-earth; she remains in Valinor, the gentle healer whose fountains wash away the weariness of ages."
    ],

    // ─── Characters: Saeros ────────────────────────────────────────────────
    // Current books tag "s" is correct. FIX: Saeros did not mock Morwen at the feast (she was in Dor-lómin);
    // he taunted Túrin about Hithlum's women. Thingol did not rebuke him at the feast; he pardoned Túrin later.
    // Saeros waylaid Túrin next day; Túrin overcame him, set him to run naked; Saeros fell into a stream-chasm
    // and his body was broken on a rock — not "drew sword," "took clothes," "beat with hide strap," "fell from a high place."
    saeros: [
      "s",
      "Saeros was a proud and overbearing courtier of [[thingol]] in Doriath, of the Nandor and high in the King's counsels. He begrudged Túrin the honour of Thingol's fostering and taunted him at the king's table, mocking the women of Hithlum. His taunt and his attempt to waylay Túrin in the woods the next day drove Túrin from Doriath.",
      "At the feast in Menegroth Saeros said: 'If the Men of Hithlum are so wild and fell, of what sort are the women of that land? Do they run like deer clad only in their hair?' Túrin threw a drinking-vessel and hurt him grievously. On the morrow Saeros waylaid Túrin as he left for the marches; Túrin overcame him and set him to run naked as a hunted beast through the woods. Saeros fled in terror, fell into the chasm of a stream, and his body was broken on a great rock in the water. Mablung found them and bade Túrin return for judgement; Thingol pardoned Túrin, holding him wronged, but Túrin, deeming himself outlaw, fled Doriath. The Elves blamed Túrin for Saeros's death. **Book source:** *The Silmarillion*, 'Of Túrin Turámbar'; expanded in *The Children of Húrin*."
    ],

    // ─── Characters: Salmar ────────────────────────────────────────────────
    // Current books tag "s" is correct. FIX: The Ulumúri and Salmar's role are described in "Of the Valar"
    // (the Ulmo section), not "Of the Maiar". The short "Of the Maiar" chapter names Ilmarë and Eönwë only.
    // Update citation in guide_desc; deep text already references both chapters.
    salmar: [
      "s",
      "Salmar is the Maia who serves [[ulmo]] as his herald and maker of the Ulumúri, the great sea-horns whose music awakens a lasting longing in every heart that hears it. Their voice is as deep as the ocean; through Salmar the Teleri learned much of Ulmo, and so their own music holds both sadness and enchantment. (*The Silmarillion*, 'Of the Valar'.)",
      "The published books give Salmar no later history and no death. They say only that when Ulmo dwelt in the Outer Ocean from the beginning of Arda, Salmar came with him and made the Ulumúri; that Ulmo sometimes entered far inland firths and sounded them, so that those who heard remembered the music in their hearts forever; and that Salmar went with Ulmo into the waters of the world and remains there. (*The Silmarillion*, 'Of the Valar' and 'Of the Beginning of Days'.)"
    ],
  },

  // Empty collections for fields this pack does not touch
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