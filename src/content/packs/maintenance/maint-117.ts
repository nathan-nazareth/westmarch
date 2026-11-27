// ─── Place pages: deepen Lindon, Ost-in-Edhil, Gladden Fields; add Pools of Ivrin ──────────────────────────────────────────
// Verified against the corpus (.tmp-books/). Small increments only; no rewrites.

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-117",
  title: "Place pages — deepen Lindon, Ost-in-Edhil, Gladden Fields; add Pools of Ivrin",
  scope:
    "Deepen three thin spoiler-gated endings with one book-attested detail each; add missing First Age place Pools of Ivrin (Eithel Ivrin) with deep ending, region, and aliases.",

  // ─── Spoiler-gated endings (placeDeep) ────────────────────────────────────────────────────────
  placeDeep: {
    // lindon: current deep is 102 chars. Add book-attested detail:
    //   - After the War of Wrath, Lindon remained as the last green shore of Beleriand; Gil-galad was its king.
    //   - Elendil was cast up by the waves in Lindon and befriended by Gil-galad (Silmarillion, "Of the Rings of Power").
    //   - Círdan the Shipwright remained at the Grey Havens, building ships for the Elves' departure.
    //   - The Three Rings: Vilya with Elrond in Rivendell, Nenya with Galadriel in Lórien, Narya given by Círdan to Gandalf.
    //   - At the end of the Third Age, the last ships sailed from Mithlond; Círdan abides there still.
    "lindon":
      "The last green shore endures; Gil-galad is gone, Círdan remains, and the Havens still send ships West. " +
      "After the War of Wrath Lindon was all that remained of Beleriand above the waves; Gil-galad son of Fingon ruled there, and Elendil was cast ashore in Lindon and befriended by him. " +
      "Círdan the Shipwright kept the Grey Havens, and to him was entrusted Narya, the Ring of Fire, which he gave to Gandalf. " +
      "When the Third Age ended the last of the Eldar departed from Mithlond, and Círdan abides there still, building ships for the final voyage.",

    // ost-in-edhil: current deep is 111 chars. Add book-attested detail:
    //   - Celebrimbor son of Curufin was the greatest craftsman of the Gwaith-i-Mírdain.
    //   - Sauron came as Annatar and guided the making of the Rings of Power.
    //   - The Three Rings (Narya, Nenya, Vilya) were made by Celebrimbor alone, untouched by Sauron.
    //   - Sauron forged the One Ring in secret; the Elves perceived him and hid the Three.
    //   - Sauron attacked Eregion, laid it waste, slew Celebrimbor, and the doors of Moria were shut.
    //   - Elrond founded Imladris (Rivendell) as a refuge after the fall of Eregion.
    "ost-in-edhil":
      "The city of the Jewel-smiths is ruin; Celebrimbor's forges are cold, and the holly-trees grow in the streets. " +
      "Here Celebrimbor son of Curufin led the Gwaith-i-Mírdain, and under Sauron's guise as Annatar they forged the Rings of Power. " +
      "The Three — Narya, Nenya, Vilya — were Celebrimbor's alone, untouched by the Enemy; but the One Ring was made in secret in Orodruin. " +
      "When the Elves perceived Sauron's treachery they hid the Three; he came in wrath, sacked Eregion, slew Celebrimbor, and shut the Doors of Durin. " +
      "Elrond fled north and founded Imladris as a refuge for the remnant.",

    // gladden-fields: current deep is 103 chars. Add book-attested detail:
    //   - Isildur was ambushed by Orcs near Loeg Ningloron (the Gladden Fields) while marching north from Gondor.
    //   - His three elder sons were slain; Isildur escaped by the Ring but it betrayed him in the River Anduin.
    //   - The Ring was lost in the Gladden Fields; Saruman later searched there but found nothing.
    //   - The White Council set a watch on the Gladden Fields; Sauron's servants also searched the region.
    "gladden-fields":
      "The Ring was lost and found here; the marshes are unchanged, the reeds whisper, and the water flows on. " +
      "Isildur, marching north from Gondor, was waylaid by Orcs at Loeg Ningloron; his three elder sons fell, and he escaped by the Ring. " +
      "But the Ring betrayed him in the Anduin — it slipped from his finger as he swam, and he was slain by Orc-arrows. " +
      "The Ring lay lost in the Gladden Fields for ages; Saruman searched there in vain, and the White Council kept watch, but the Enemy's servants also prowled the marshes.",

    // eithel-ivrin (Pools of Ivrin): new deep ending
    //   - The Mereth Aderthad (Feast of Reuniting) was held at the pools of Ivrin.
    //   - The River Narog rose from Ivrin's falls.
    //   - Gwindor healed Túrin's madness at Ivrin; Finduilas was named Faelivrin after the gleam on its pools.
    //   - Glaurung defiled Eithel Ivrin during his assault on Nargothrond.
    //   - Tuor and Voronwë saw the defilement; Túrin returned to find it a frozen mire.
    //   - The pools were guarded by Ulmo, Lord of Waters.
    "eithel-ivrin":
      "The Feast of Reuniting was held on Ivrin's green shores; the Narog rose from its crystal falls, guarded by Ulmo. " +
      "Here Gwindor healed Túrin's madness, and Finduilas was named Faelivrin for the sun's gleam on the pools. " +
      "Glaurung defiled the waters in his wrath, and Tuor and Voronwë looked on the poisoned mire with grief. " +
      "Túrin returned at winter's end to find Ivrin frozen and dead; he could drink there no more. " +
      "The pools were drowned with Beleriand; their waters run now only in the deep memory of the Noldor.",
  },

  // ─── Contents-page regions ─────────────────────────────────────────────────────────────────────
  // Add eithel-ivrin to "Beleriand — the Drowned West" (it lies in Dor-lómin, beneath Ered Wethrin)
  placeRegions: {
    "Beleriand — the Drowned West": ["eithel-ivrin"],
  },

  // ─── Search/auto-link aliases ──────────────────────────────────────────────────────────────────
  placeAliases: {
    "eithel-ivrin": ["Pools of Ivrin", "Eithel Ivrin", "Ivrin"],
  },

  // ─── New place: Pools of Ivrin (Eithel Ivrin) ──────────────────────────────────────────────────
  // Book-attested: Silmarillion, "Of the Return of the Noldor" (Mereth Aderthad), "Of Túrin Turámbar" (Gwindor heals Túrin, Glaurung defiles it), "Of Tuor and the Fall of Gondolin" (Tuor sees defilement)
  places: [
    [
      "eithel-ivrin",
      "Eithel Ivrin (Pools of Ivrin)",
      "pools",
      "s",
      "The clear pools beneath the Mountains of Shadow whence the River Narog rose, famed for the Mereth Aderthad — the Feast of Reuniting — where the Noldor and Sindar swore league. Ulmo guarded these waters; here Gwindor healed Túrin's madness, and Finduilas took her name Faelivrin from the sun's gleam on the pools. Glaurung defiled them in his passage to Nargothrond; Tuor and Voronwë witnessed the ruin, and Túrin found them a frozen mire at winter's end.",
    ],
  ],

  // ─── Empty collections for fields this pack does not touch ────────────────────────────────────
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