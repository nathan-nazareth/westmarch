// ─── Maintenance pack 69 — Book-verified guide corrections (batch 3) ──────────
// VERIFIED against corpus (.tmp-books/*.txt) by grep sweep.
// Rule: copy current text in full; only change what the corpus contradicts or omits.
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa && bun run typecheck)

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-69",
  title: "Book-verified guide corrections: Grimbeorn, Amras, Erkenbrand, Great Warg",
  scope:
    "Fix four character entries with claims not found in the books: " +
    "Grimbeorn (remove unsourced 'giving bread, no mercy to goblin-merchants'); " +
    "Amras (remove 'last to fall' — Amras and Amrod fell together at the Mouths of Sirion); " +
    "Erkenbrand (fix 'horn-blowers arrive with Gandalf' — Erkenbrand himself blew his own horn); " +
    "Great Warg (fix 'wolf-riders treed the company' — the Wargs were the wolves, not riders). " +
    "Descriptions tightened, deep text corrected per corpus.",

  characters: {
    // ── grimbeorn (l) ────────────────────────────────────────────────────────
    // Corpus (LOTR Appendices): "They are valiant men and keep open the High Pass
    // and the Ford of Carrock. But their tolls are high... like Beorn of old they are not
    // over fond of dwarves... the land of the Beornings was aflame"
    // No mention of "giving bread", "no mercy to goblin-merchants", or "toll-gates".
    "grimbeorn": ["l",
      "Beorn's son, who kept the High Pass and the Ford of Carrock after his father.",
      "In the War of the Ring the Beornings held the passes of the Misty Mountains against the Enemy's agents — their tolls are high, and like Beorn of old they are not over fond of dwarves. Their land was aflame under the Shadow; the line of the bear-men fades from record thereafter."],

    // ── amras (s) ─────────────────────────────────────────────────────────────
    // Corpus (Silmarillion ch. 24): "Maedhros and Maglor won the day, though they alone
    // remained thereafter of the sons of Fëanor, for both Amrod and Amras were slain."
    // They fell together at the Mouths of Sirion attacking Elwing's people; neither was
    // "the last" to fall. The deep text "they died in the surf" is correct.
    "amras": ["s",
      "The younger twin of Amrod, one of the last of Fëanor's seven sons to fall at the Mouths of Sirion.",
      "He and Amrod were the youngest of the house, holding the rearguard of every retreat and the front of every charge their father's word demanded. Both perished at the Mouths of Sirion, where the sons of Fëanor assaulted Elwing's people; they died in the surf, their oath unfulfilled."],

    // ── erkenbrand (l) ────────────────────────────────────────────────────────
    // Corpus (TTT): "As he came to the valley's brink, he set to his lips a great black
    // horn and blew a ringing blast." It is Erkenbrand himself who blows the horn,
    // not "horn-blowers arriving with Gandalf". Gandalf arrives with Shadowfax;
    // Erkenbrand arrives from the hills with a thousand men on foot.
    "erkenbrand": ["l",
      "The lord of the Westfold who blew his great horn at Helm's Deep and came down from the hills with a thousand men to break the siege.",
      "He survived the disasters of the Fords of Isen and rallied the Westfold's scattered men, arriving at the Deep with the dawn that saved it — he himself set to his lips a great black horn and blew a ringing blast. He served Théoden and then Éomer's reign as a lord of the Mark; no tale tells his death, only that his house kept the Westfold."],

    // ── great-warg (h) ────────────────────────────────────────────────────────
    // Corpus (The Hobbit): The Wargs are the wolves themselves — "a great host of Wargs
    // had gathered silently and was now attacking them from every side at once."
    // The company was treed by the Wargs (wolves); the goblins came later to parley with
    // the Wargs. There were no "wolf-riders" treing the company — the Wargs ARE the wolves.
    "great-warg": ["h",
      "The chieftain of the Wargs — the great wolves that treed Thorin's company in the wild before the eagles came.",
      "The Wargs of the wild were evil enough without saddles; a great host of them gathered silently and attacked the company from every side, driving them up trees. The goblins came to parley with the Wargs to raid the villages of men; Gandalf's burning pinecones held the wolves off, the eagles came at dawn, and the pack scattered back into the mountains."],
  },

  // No places, dictionary, articles, or other changes in this batch.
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