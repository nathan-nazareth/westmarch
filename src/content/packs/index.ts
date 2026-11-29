// ─── Night-shift packs — the merge point ──────────────────────────────────
// Ten sessions fill in one file each (session-01.ts … session-10.ts); this
// module merges them into the collections the rest of the app reads. Because
// every session owns a private file, ten parallel agents never collide.
//
// The merge is deliberately shallow and additive: later packs override
// earlier ones for keyed collections, so a session may deepen an existing
// character (characters) as well as add new ones.
import type { Pack } from "./types.js";

import { pack as s01 } from "./session-01.js";
import { pack as s02 } from "./session-02.js";
import { pack as s03 } from "./session-03.js";
import { pack as s04 } from "./session-04.js";
import { pack as s05 } from "./session-05.js";
import { pack as s06 } from "./session-06.js";
import { pack as s07 } from "./session-07.js";
import { pack as s08 } from "./session-08.js";
import { pack as s09 } from "./session-09.js";
import { pack as s10 } from "./session-10.js";
import { pack as s11 } from "./session-11.js";
import { pack as s12 } from "./session-12.js";
import { pack as s13 } from "./session-13.js";
import { pack as s14 } from "./session-14.js";
import { pack as s15 } from "./session-15.js";
import { pack as s16 } from "./session-16.js";
import { pack as s18 } from "./session-18.js";
import { pack as s19 } from "./session-19.js";
import { pack as s20 } from "./session-20.js";
import { pack as s21 } from "./session-21.js";
import { pack as s22 } from "./session-22.js";
import { pack as s23 } from "./session-23.js";
import { pack as s24 } from "./session-24.js";
import { pack as s25 } from "./session-25.js";
import { pack as s26 } from "./session-26.js";
import { pack as s27 } from "./session-27.js";
import { pack as s28 } from "./session-28.js";
import { pack as m01 } from "./maintenance/maint-01.js";
import { pack as m02 } from "./maintenance/maint-02.js";
import { pack as m03 } from "./maintenance/maint-03.js";
import { pack as m04 } from "./maintenance/maint-04.js";
import { pack as m05 } from "./maintenance/maint-05.js";
import { pack as m06 } from "./maintenance/maint-06.js";
import { pack as m07 } from "./maintenance/maint-07.js";
import { pack as m08 } from "./maintenance/maint-08.js";
import { pack as m09 } from "./maintenance/maint-09.js";
import { pack as m10 } from "./maintenance/maint-10.js";
import { pack as m11 } from "./maintenance/maint-11.js";
import { pack as m12 } from "./maintenance/maint-12.js";
import { pack as m13 } from "./maintenance/maint-13.js";
import { pack as m14 } from "./maintenance/maint-14.js";
import { pack as m15 } from "./maintenance/maint-15.js";
import { pack as m16 } from "./maintenance/maint-16.js";
import { pack as m17 } from "./maintenance/maint-17.js";
import { pack as m18 } from "./maintenance/maint-18.js";
import { pack as m24 } from "./maintenance/maint-24.js";
import { pack as m25 } from "./maintenance/maint-25.js";
import { pack as m26 } from "./maintenance/maint-26.js";
import { pack as m27 } from "./maintenance/maint-27.js";
import { pack as m28 } from "./maintenance/maint-28.js";
import { pack as m29 } from "./maintenance/maint-29.js";
import { pack as m30 } from "./maintenance/maint-30.js";
import { pack as m31 } from "./maintenance/maint-31.js";
import { pack as m32 } from "./maintenance/maint-32.js";
import { pack as m33 } from "./maintenance/maint-33.js";
import { pack as m34 } from "./maintenance/maint-34.js";
import { pack as m35 } from "./maintenance/maint-35.js";
import { pack as m36 } from "./maintenance/maint-36.js";
import { pack as m37 } from "./maintenance/maint-37.js";
import { pack as m38 } from "./maintenance/maint-38.js";
import { pack as m39 } from "./maintenance/maint-39.js";
import { pack as m40 } from "./maintenance/maint-40.js";
import { pack as m41 } from "./maintenance/maint-41.js";
import { pack as m42 } from "./maintenance/maint-42.js";
import { pack as m43 } from "./maintenance/maint-43.js";
import { pack as m45 } from "./maintenance/maint-45.js";
import { pack as m46 } from "./maintenance/maint-46.js";
import { pack as m47 } from "./maintenance/maint-47.js";
import { pack as m48 } from "./maintenance/maint-48.js";
import { pack as m49 } from "./maintenance/maint-49.js";
import { pack as m50 } from "./maintenance/maint-50.js";
import { pack as m51 } from "./maintenance/maint-51.js";
import { pack as m52 } from "./maintenance/maint-52.js";
import { pack as m53 } from "./maintenance/maint-53.js";
import { pack as m54 } from "./maintenance/maint-54.js";
import { pack as m55 } from "./maintenance/maint-55.js";
import { pack as m56 } from "./maintenance/maint-56.js";
import { pack as m57 } from "./maintenance/maint-57.js";
import { pack as m58 } from "./maintenance/maint-58.js";
import { pack as m59 } from "./maintenance/maint-59.js";
import { pack as m60 } from "./maintenance/maint-60.js";
import { pack as m61 } from "./maintenance/maint-61.js";
import { pack as m62 } from "./maintenance/maint-62.js";
import { pack as m63 } from "./maintenance/maint-63.js";
import { pack as m64 } from "./maintenance/maint-64.js";
import { pack as m65 } from "./maintenance/maint-65.js";
import { pack as m66 } from "./maintenance/maint-66.js";
import { pack as m67 } from "./maintenance/maint-67.js";
import { pack as m68 } from "./maintenance/maint-68.js";
import { pack as m69 } from "./maintenance/maint-69.js";
import { pack as m70 } from "./maintenance/maint-70.js";
import { pack as m71 } from "./maintenance/maint-71.js";
import { pack as m72 } from "./maintenance/maint-72.js";
import { pack as m73 } from "./maintenance/maint-73.js";
import { pack as m74 } from "./maintenance/maint-74.js";
import { pack as m75 } from "./maintenance/maint-75.js";
import { pack as m76 } from "./maintenance/maint-76.js";
import { pack as m77 } from "./maintenance/maint-77.js";
import { pack as m78 } from "./maintenance/maint-78.js";
import { pack as m79 } from "./maintenance/maint-79.js";
import { pack as m80 } from "./maintenance/maint-80.js";
import { pack as m81 } from "./maintenance/maint-81.js";
import { pack as m83 } from "./maintenance/maint-83.js";
import { pack as m84 } from "./maintenance/maint-84.js";
import { pack as m85 } from "./maintenance/maint-85.js";
import { pack as m86 } from "./maintenance/maint-86.js";
import { pack as m87 } from "./maintenance/maint-87.js";
import { pack as m88 } from "./maintenance/maint-88.js";
import { pack as m89 } from "./maintenance/maint-89.js";
import { pack as m90 } from "./maintenance/maint-90.js";
import { pack as m91 } from "./maintenance/maint-91.js";
import { pack as m92 } from "./maintenance/maint-92.js";
import { pack as m93 } from "./maintenance/maint-93.js";
import { pack as m94 } from "./maintenance/maint-94.js";
import { pack as m95 } from "./maintenance/maint-95.js";
import { pack as m96 } from "./maintenance/maint-96.js";
import { pack as m99 } from "./maintenance/maint-99.js";
import { pack as m100 } from "./maintenance/maint-100.js";
import { pack as m101 } from "./maintenance/maint-101.js";
import { pack as m102 } from "./maintenance/maint-102.js";
import { pack as m103 } from "./maintenance/maint-103.js";
import { pack as m104 } from "./maintenance/maint-104.js";
import { pack as m105 } from "./maintenance/maint-105.js";
import { pack as m106 } from "./maintenance/maint-106.js";
import { pack as m107 } from "./maintenance/maint-107.js";
import { pack as m108 } from "./maintenance/maint-108.js";
import { pack as m109 } from "./maintenance/maint-109.js";
import { pack as m110 } from "./maintenance/maint-110.js";
import { pack as m111 } from "./maintenance/maint-111.js";
import { pack as m112 } from "./maintenance/maint-112.js";
import { pack as m113 } from "./maintenance/maint-113.js";
import { pack as m114 } from "./maintenance/maint-114.js";
import { pack as m115 } from "./maintenance/maint-115.js";
import { pack as m116 } from "./maintenance/maint-116.js";
import { pack as m117 } from "./maintenance/maint-117.js";
import { pack as m118 } from "./maintenance/maint-118.js";
import { pack as m119 } from "./maintenance/maint-119.js";
import { pack as m120 } from "./maintenance/maint-120.js";
import { pack as m121 } from "./maintenance/maint-121.js";
import { pack as m122 } from "./maintenance/maint-122.js";
import { pack as m123 } from "./maintenance/maint-123.js";
import { pack as m124 } from "./maintenance/maint-124.js";
import { pack as m125 } from "./maintenance/maint-125.js";
import { pack as m126 } from "./maintenance/maint-126.js";
import { pack as m127 } from "./maintenance/maint-127.js";
import { pack as m128 } from "./maintenance/maint-128.js";
import { pack as m129 } from "./maintenance/maint-129.js";
import { pack as m130 } from "./maintenance/maint-130.js";
import { pack as m131 } from "./maintenance/maint-131.js";
import { pack as m132 } from "./maintenance/maint-132.js";
import { pack as m133 } from "./maintenance/maint-133.js";
import { pack as m134 } from "./maintenance/maint-134.js";
import { pack as m135 } from "./maintenance/maint-135.js";
import { pack as m136 } from "./maintenance/maint-136.js";
import { pack as m137 } from "./maintenance/maint-137.js";
import { pack as m138 } from "./maintenance/maint-138.js";
import { pack as m139 } from "./maintenance/maint-139.js";
import { pack as m140 } from "./maintenance/maint-140.js";
import { pack as m141 } from "./maintenance/maint-141.js";
import { pack as m142 } from "./maintenance/maint-142.js";
import { pack as m143 } from "./maintenance/maint-143.js";
import { pack as m144 } from "./maintenance/maint-144.js";
import { pack as m145 } from "./maintenance/maint-145.js";
import { pack as m148 } from "./maintenance/maint-148.js";
import { pack as m149 } from "./maintenance/maint-149.js";
import { pack as m151 } from "./maintenance/maint-151.js";
import { pack as m152 } from "./maintenance/maint-152.js";
import { pack as m153 } from "./maintenance/maint-153.js";
import { pack as m154 } from "./maintenance/maint-154.js";
import { pack as m155 } from "./maintenance/maint-155.js";
import { pack as m156 } from "./maintenance/maint-156.js";
import { pack as m159 } from "./maintenance/maint-159.js";
import { pack as m160 } from "./maintenance/maint-160.js";
import { pack as m161 } from "./maintenance/maint-161.js";
import { pack as m162 } from "./maintenance/maint-162.js";
import { pack as m163 } from "./maintenance/maint-163.js";
import { pack as m164 } from "./maintenance/maint-164.js";
import { pack as m165 } from "./maintenance/maint-165.js";
import { pack as m167 } from "./maintenance/maint-167.js";
import { pack as m168 } from "./maintenance/maint-168.js";
import { pack as m169 } from "./maintenance/maint-169.js";
import { pack as m170 } from "./maintenance/maint-170.js";
import { pack as m171 } from "./maintenance/maint-171.js";
import { pack as m172 } from "./maintenance/maint-172.js";
import { pack as m174 } from "./maintenance/maint-174.ts";
import { pack as m178 } from "./maintenance/maint-178.ts";
import { pack as m0X } from "./maintenance/maint-0X.ts";
import { pack as m146 } from "./maintenance/maint-146.js";
import { pack as m147 } from "./maintenance/maint-147.js";
import { pack as m150 } from "./maintenance/maint-150.js";
import { pack as m157 } from "./maintenance/maint-157.js";
import { pack as m166 } from "./maintenance/maint-166.js";
import { pack as mPlacePages10 } from "./maintenance/maint-place-pages-10.js";
import { pack as mPlacePages11 } from "./maintenance/maint-place-pages-11.js";
import { pack as mPlacePages12 } from "./maintenance/maint-place-pages-12.js";
import { pack as mPlacePages14 } from "./maintenance/maint-place-pages-14.js";
import { pack as mPlacePages15 } from "./maintenance/maint-place-pages-15.js";
import { pack as mPlacePages17 } from "./maintenance/maint-place-pages-17.js";
import { pack as mPlacePages18 } from "./maintenance/maint-place-pages-18.js";
import { pack as mPlacePages19 } from "./maintenance/maint-place-pages-19.js";
import { pack as mPlacePages20 } from "./maintenance/maint-place-pages-20.js";
import { pack as mPlacePages21 } from "./maintenance/maint-place-pages-21.js";
import { pack as mPlacePages22 } from "./maintenance/maint-place-pages-22.js";
import { pack as mPlacePages23 } from "./maintenance/maint-place-pages-23.js";
import { pack as mPlacePages25 } from "./maintenance/maint-place-pages-25.js";
import { pack as mPlacePages26 } from "./maintenance/maint-place-pages-26.js";
import { pack as mPlacePages27 } from "./maintenance/maint-place-pages-27.js";
import { pack as mPlacePages3 } from "./maintenance/maint-place-pages-3.js";
import { pack as mPlacePages4 } from "./maintenance/maint-place-pages-4.js";
import { pack as mPlacePages5 } from "./maintenance/maint-place-pages-5.js";
import { pack as mPlacePages6 } from "./maintenance/maint-place-pages-6.js";
import { pack as mPlacePages7 } from "./maintenance/maint-place-pages-7.js";
import { pack as mPlacePages8 } from "./maintenance/maint-place-pages-8.js";
import { pack as mPlacePages9 } from "./maintenance/maint-place-pages-9.js";
import { pack as mPlacePagesFix } from "./maintenance/maint-place-pages-fix.js";
import { pack as mPlacePagesForward } from "./maintenance/maint-place-pages-forward.js";
import { pack as mPlacePagesForward10 } from "./maintenance/maint-place-pages-forward10.js";
import { pack as mPlacePagesForward11 } from "./maintenance/maint-place-pages-forward11.js";
import { pack as mPlacePagesForward12 } from "./maintenance/maint-place-pages-forward12.js";
import { pack as mPlacePagesForward13 } from "./maintenance/maint-place-pages-forward13.js";
import { pack as mPlacePagesForward14 } from "./maintenance/maint-place-pages-forward14.js";
import { pack as mPlacePagesForward15 } from "./maintenance/maint-place-pages-forward15.js";
import { pack as mPlacePagesForward16 } from "./maintenance/maint-place-pages-forward16.js";
import { pack as mPlacePagesForward17 } from "./maintenance/maint-place-pages-forward17.js";
import { pack as mPlacePagesForward18 } from "./maintenance/maint-place-pages-forward18.js";
import { pack as mPlacePagesForward19 } from "./maintenance/maint-place-pages-forward19.js";
import { pack as mPlacePagesForward2 } from "./maintenance/maint-place-pages-forward2.js";
import { pack as mPlacePagesForward20 } from "./maintenance/maint-place-pages-forward20.js";
import { pack as mPlacePagesForward3 } from "./maintenance/maint-place-pages-forward3.js";
import { pack as mPlacePagesForward4 } from "./maintenance/maint-place-pages-forward4.js";
import { pack as mPlacePagesForward5 } from "./maintenance/maint-place-pages-forward5.js";
import { pack as mPlacePagesForward6 } from "./maintenance/maint-place-pages-forward6.js";
import { pack as mPlacePagesForward7 } from "./maintenance/maint-place-pages-forward7.js";
import { pack as mPlacePagesForward9 } from "./maintenance/maint-place-pages-forward9.js";
import { pack as mPlacePagesImprovements } from "./maintenance/maint-place-pages-improvements.js";
import { pack as mPlacePagesImprovements2 } from "./maintenance/maint-place-pages-improvements2.js";
import { pack as mPlacePagesMine } from "./maintenance/maint-place-pages-mine.js";
import { pack as mPlacePagesNathan } from "./maintenance/maint-place-pages-nathan.js";


// The merged pack array — order matters: later packs override earlier ones
export const PACKS: Pack[] = [
  s01,
  s02,
  s03,
  s04,
  s05,
  s06,
  s07,
  s08,
  s09,
  s10,
  s11,
  s12,
  s13,
  s14,
  s15,
  s16,
  s18,
  s19,
  s20,
  s21,
  s22,
  s23,
  s24,
  s25,
  s26,
  s27,
  s28,
  m01,
  m02,
  m03,
  m04,
  m05,
  m06,
  m07,
  m08,
  m09,
  m10,
  m11,
  m12,
  m13,
  m14,
  m15,
  m16,
  m17,
  m18,
  m24,
  m25,
  m26,
  m27,
  m28,
  m29,
  m30,
  m31,
  m32,
  m33,
  m34,
  m35,
  m36,
  m37,
  m38,
  m39,
  m40,
  m41,
  m42,
  m43,
  m45,
  m46,
  m47,
  m48,
  m49,
  m50,
  m51,
  m52,
  m53,
  m54,
  m55,
  m56,
  m57,
  m58,
  m59,
  m60,
  m61,
  m62,
  m63,
  m64,
  m65,
  m66,
  m67,
  m68,
  m69,
  m70,
  m71,
  m72,
  m73,
  m74,
  m75,
  m76,
  m77,
  m78,
  m79,
  m80,
  m81,
  m83,
  m84,
  m85,
  m86,
  m87,
  m88,
  m89,
  m90,
  m91,
  m92,
  m93,
  m94,
  m95,
  m96,
  m99,
  m100,
  m101,
  m102,
  m103,
  m104,
  m105,
  m106,
  m107,
  m108,
  m109,
  m110,
  m111,
  m112,
  m113,
  m114,
  m115,
  m116,
  m117,
  m118,
  m119,
  m120,
  m121,
  m122,
  m123,
  m124,
  m125,
  m126,
  m127,
  m128,
  m129,
  m130,
  m131,
  m132,
  m133,
  m134,
  m135,
  m136,
  m137,
  m138,
  m139,
  m140,
  m141,
  m142,
  m143,
  m144,
  m145,
  m148,
  m149,
  m151,
  m152,
  m153,
  m154,
  m155,
  m156,
  m159,
  m160,
  m161,
  m162,
  m163,
  m164,
  m165,
  m167,
  m168,
  m169,
  m170,
  m171,
  m172,
  m174,
  m0X,
  m146,
  m147,
  m150,
  m157,
  m166,
  mPlacePages10,
  mPlacePages11,
  mPlacePages12,
  mPlacePages14,
  mPlacePages15,
  mPlacePages17,
  mPlacePages18,
  mPlacePages19,
  mPlacePages20,
  mPlacePages21,
  mPlacePages22,
  mPlacePages23,
  mPlacePages25,
  mPlacePages26,
  mPlacePages27,
  mPlacePages3,
  mPlacePages4,
  mPlacePages5,
  mPlacePages6,
  mPlacePages7,
  mPlacePages8,
  mPlacePages9,
  mPlacePagesFix,
  mPlacePagesForward,
  mPlacePagesForward10,
  mPlacePagesForward11,
  mPlacePagesForward12,
  mPlacePagesForward13,
  mPlacePagesForward14,
  mPlacePagesForward15,
  mPlacePagesForward16,
  mPlacePagesForward17,
  mPlacePagesForward18,
  mPlacePagesForward19,
  mPlacePagesForward2,
  mPlacePagesForward20,
  mPlacePagesForward3,
  mPlacePagesForward4,
  mPlacePagesForward5,
  mPlacePagesForward6,
  mPlacePagesForward7,
  mPlacePagesForward9,
  mPlacePagesImprovements,
  mPlacePagesImprovements2,
  mPlacePagesMine,
  mPlacePagesNathan,
];

const list = <T>(pick: (p: Pack) => T[] | undefined): T[] =>
  PACKS.flatMap((p) => pick(p) ?? []);

const keyed = <K extends string, V>(pick: (p: Pack) => Record<K, V> | undefined): Record<K, V> =>
  Object.assign({} as Record<K, V>, ...PACKS.map((p) => pick(p) ?? {}));

export const PACK_ROSTER = list((p) => p.roster);
export const PACK_PLACES = list((p) => p.places);
// Contents-page regions: each place belongs to exactly one region.
// Packs assign slug -> region; later packs override earlier ones.
// This avoids the duplicate-region bug where a place filed by two packs
// under different headings would appear twice and fail the seed.
export const PACK_PLACE_REGIONS: Record<string, string> = (() => {
  const out: Record<string, string> = {};
  for (const p of PACKS) {
    for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
      for (const slug of slugs) out[slug] = region;
    }
  }
  return out;
})();
export const PACK_PLACE_DEEP = keyed((p) => p.placeDeep);
export const PACK_PLACE_ALIASES = keyed((p) => p.placeAliases);
export const PACK_CHARACTERS = keyed((p) => p.characters);
export const PACK_DICTIONARY = list((p) => p.dictionary);
export const PACK_ARTICLES = list((p) => p.articles);
export const PACK_ALIASES = keyed((p) => p.aliases);
export const PACK_FEMALES = list((p) => p.females);
export const PACK_RELATIONS = list((p) => p.relations);
export const PACK_GROUPS = list((p) => p.groups);
export const PACK_CANON_DUELS = keyed((p) => p.canonDuels);
export const PACK_LORE_CHECKS = list((p) => p.loreChecks);

/** How much each pack has actually contributed — for the night-shift board. */
export const PACK_SIZES = PACKS.map((p) => ({
  id: p.id,
  title: p.title,
  scope: p.scope,
  counts: {
    places: p.places?.length ?? 0,
    characters: Object.keys(p.characters ?? {}).length,
    dictionary: p.dictionary?.length ?? 0,
    articles: p.articles?.length ?? 0,
    roster: p.roster?.length ?? 0,
    relations: p.relations?.length ?? 0,
    groups: p.groups?.length ?? 0,
    canonDuels: Object.keys(p.canonDuels ?? {}).length,
    loreChecks: p.loreChecks?.length ?? 0,
    aliases: Object.keys(p.aliases ?? {}).length,
    females: p.females?.length ?? 0,
  },
}));
