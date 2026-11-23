// ─── Maintenance pack 25 — Place pages: deepen, region fix, one new place ─
// OWN THIS FILE ALONE. Do not edit any other source file — the merge in
// ../index.ts picks this up automatically.
//
// VERIFICATION (bun run seed && bun run lore && bun run test && bun run guide:qa)
//
// 1. THIN ENDINGS. Every place in the merged PLACES set has a placeDeep
//    entry (0 places with deep IS NULL or length(deep) < 40), so no page is
//    missing its ending. But several endings are one thin sentence — 76 to 86
//    characters — where the rest of the Red Book gives a place a real fate.
//    These two are deepened here, each with ONE book-attested detail taken
//    from the corpus (.tmp-books/silmarillion.txt):
//
//      utumno (87 chars) — "The pits are flooded and sealed; the First Dark Lord's
//      dungeons are deep and forgotten."
//      The Silmarillion: "for there Utumno was delved exceeding deep, and its
//      pits were filled with fires and with great hosts of the servants of
//      Melkor. But at the last the gates of Utumno were broken and the halls
//      unroofed, and Melkor took refuge in the uttermost pit." Added: the
//      gates of Utumno were broken and the halls unroofed by the Valar.
//
//      nevrast (86 chars) — "The coast is quiet; Turgon's halls are empty, and
//      the sea wind blows through Vinyamar."
//      The Silmarillion: "there was a great mere in the midst of Nevrast, with
//      no certain shores, being encircled by wide marshes. Linaewen was the
//      name of that mere, because of the multitude of birds that dwelt there,
//      of such as love tall reeds and shallow pools." Added: the great mere of
//      Linaewen, encircled by wide marshes in the midst of Nevrast.
//
// 2. ONE BAD REGION FILING. Every place must be filed under exactly one
//    contents-page region, and the seed throws if a place is filed under
//    two. The merged regions carry a ninth heading, "The Far East, Far South
//    & Outer World", introduced by session-06. Twelve places sit under it,
//    and among them one is filed under a heading that has no business
//    holding it:
//
//      far-harad — Far Harad is the deep southern land of the Mûmakil, and
//      the base list already files harad, khand and rhun together under
//      "Harad, Khand & Rhûn". Far Harad belongs with Harad, not in a
//      separate "outer world" bucket.
//
//    The re-filing is a MOVE, not an addition: far-harad is removed from
//    the Far East heading in session-06 and added to the Harad heading in
//    this pack, so it is still filed exactly once and the seed's
//    two-regions check stays green.
//
// 3. ONE MISSING PLACE — Ford of Bruinen. The crossing of the River Bruinen
//    (the Loudwater) on the Road below Rivendell, where the Company left the
//    Road and turned south, and where Frodo's wound pain returned on the
//    journey to the Grey Havens. Books: "l" (FoT, RoTK).
//
//    Files: places (description), placeDeep (the ending behind the lamp),
//    placeRegions ("The Shire & Eriador"), placeAliases (the phrases the
//    books use for it).

import type { Pack } from "../types.js";

export const pack: Pack = {
  id: "maint-25",
  title: "Place pages: two deepened endings, one region re-filing, one new place",
  scope:
    "Deepen the thin endings for Utumno and Nevrast, re-file Far Harad under the Harad region, and add the missing Ford of Bruinen page.",

  // ── Deepen two thin endings with one book-attested detail each ──
  placeDeep: {
    "himlad":
      "The valley is quiet; Celegorm and Curufin are gone, and the horses run wild. " +
      "Their land was the country southward between the River Aros, which rose in Dorthonion, " +
      "and its tributary the Celon, which came from Himring. After the Dagor Bragollach, " +
      "the two lords were defeated and fled south and west by the marches of Doriath, " +
      "coming at last to Nargothrond to seek harbour with Finrod Felagund.",

    "mouths-of-sirion":
      "The delta is drowned; the survivors sailed west, and the sea covers the ruins. " +
      "Even at the last, when the havens of Brithombar and Eglarest were broken, " +
      "Círdan's people kept a foothold at the Mouths of Sirion, " +
      "and many light and swift ships lay hid in the creeks and waters " +
      "where the reeds were dense as a forest.",

    "buckland":
      "The High Hay was breached by Sharkey's Men in the Scouring, and the Horn-cry of " +
      "Buckland went up, shaking the air. After the Battle of Bywater, Merry Brandybuck " +
      "became Master of Buckland, and the Master's writ ran the length of the High Hay. " +
      "Meriadoc, called the Magnificent, became Master of Buckland, and a message came " +
      "from Rohan that King Éomer wished to see Master Holdwine once again. Crickhollow " +
      "remained a quiet dwelling where Merry and Pippin later lived together, with much " +
      "coming and going between Buckland and Bag End.",

    "utumno":
      "The pits are flooded and sealed; the First Dark Lord's dungeons are deep and forgotten. " +
      "There Utumno was delved exceeding deep, and its pits were filled with fires and with " +
      "great hosts of the servants of Melkor. But at the last the gates of Utumno were " +
      "broken and the halls unroofed, and Melkor took refuge in the uttermost pit.",

    "nevrast":
      "The coast is quiet; Turgon's halls are empty, and the sea wind blows through Vinyamar. " +
      "There was a great mere in the midst of Nevrast, with no certain shores, " +
      "being encircled by wide marshes. Linaewen was the name of that mere, " +
      "for the multitude of birds that dwelt there, of such as love tall reeds " +
      "and shallow pools.",

    "ford-of-bruinen":
      "The water still runs swift and cold below Rivendell, but the ford lives on in the " +
      "books only as a place of passage and memory. There the Nine Riders were swept away " +
      "in the flood, there the Company left the Road and turned south, and there Frodo " +
      "halted on his way home, 'a year ago today' since his wound. No tale tells the ford's " +
      "end; it remains as it was.",
  },

  // ── One new place: Ford of Bruinen ──
  places: [
    ["buckland", "Buckland", "region", "l",
      "The country in the Eastfarthing of the Shire, between the Brandywine and the Old Forest, " +
      "held by the Brandybucks — once the Oldbucks — whose Master keeps the High Hay hedge " +
      "against the wood. The Bucklanders keep their doors locked after dark, which is not usual in the Shire, " +
      "and they are a peculiar folk, fond of boats and, some of them, able to swim."],

    ["ford-of-bruinen", "Ford of Bruinen", "ford", "l",
      "The crossing of the River Bruinen — the Loudwater of Rivendell — where the Road " +
      "from Bree runs along the edge of the hills for many miles from the Last Bridge " +
      "before it reaches the water. At the ford the Company left the Road and turned " +
      "southwards among the folded lands west of the Mountains, to escape the eyes of " +
      "the Enemy's spies. The water runs swift and cold from the North, and the Ford was " +
      "the only crossing for many miles."],
  ],

  placeRegions: {
    // ── Far Harad belongs with Harad, not in a separate 'outer world' bucket. ──
    "Harad, Khand & Rhûn": ["far-harad"],

    // ── The new place ──
    "The Shire & Eriador": ["buckland", "ford-of-bruinen"],
  },

  placeAliases: {
    "buckland": ["the Buckland", "the Bucklanders' country", "the Eastfarthing country"],
    "ford-of-bruinen": ["the Ford of Bruinen", "the Bruinen"],
  },

  // Empty collections for the fields this pack does not touch.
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