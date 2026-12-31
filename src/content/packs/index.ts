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
import { pack as m0X } from "./maintenance/maint-0X.js";
import { pack as m05 } from "./maintenance/maint-05.js";
import { pack as m06 } from "./maintenance/maint-06.js";
import { pack as m13 } from "./maintenance/maint-13.js";
import { pack as m14 } from "./maintenance/maint-14.js";
import { pack as m15 } from "./maintenance/maint-15.js";
import { pack as m17 } from "./maintenance/maint-17.js";
import { pack as m25 } from "./maintenance/maint-25.js";
import { pack as m30 } from "./maintenance/maint-30.js";
import { pack as m31 } from "./maintenance/maint-31.js";
import { pack as m32 } from "./maintenance/maint-32.js";
import { pack as m34 } from "./maintenance/maint-34.js";
import { pack as m35 } from "./maintenance/maint-35.js";
import { pack as m37 } from "./maintenance/maint-37.js";
import { pack as m38 } from "./maintenance/maint-38.js";
import { pack as m39 } from "./maintenance/maint-39.js";
import { pack as m47 } from "./maintenance/maint-47.js";
import { pack as m49 } from "./maintenance/maint-49.js";
import { pack as m50 } from "./maintenance/maint-50.js";
import { pack as m51 } from "./maintenance/maint-51.js";
import { pack as m52 } from "./maintenance/maint-52.js";
import { pack as m53 } from "./maintenance/maint-53.js";
import { pack as m55 } from "./maintenance/maint-55.js";
import { pack as m60 } from "./maintenance/maint-60.js";
import { pack as m61 } from "./maintenance/maint-61.js";
import { pack as m62 } from "./maintenance/maint-62.js";
import { pack as m63 } from "./maintenance/maint-63.js";
import { pack as m64 } from "./maintenance/maint-64.js";
import { pack as m66 } from "./maintenance/maint-66.js";
import { pack as m67 } from "./maintenance/maint-67.js";
import { pack as m68 } from "./maintenance/maint-68.js";
import { pack as mPlacePagesMine } from "./maintenance/maint-place-pages-mine.js";
import { pack as s29 } from "./session-29.js";
import { pack as s30 } from "./session-30.js";
import { pack as s32 } from "./session-32.js";
import { statsPack } from "./stats/index.js";
import { pack as m69 } from "./maintenance/maint-69.js";
import { pack as m70 } from "./maintenance/maint-70.js";
import { pack as m71 } from "./maintenance/maint-71.js";
import { pack as m72 } from "./maintenance/maint-72.js";
import { pack as m73 } from "./maintenance/maint-73.js";
import { pack as m74 } from "./maintenance/maint-74.js";
import { pack as m75 } from "./maintenance/maint-75.js";
import { pack as m78 } from "./maintenance/maint-78.js";
import { pack as m79 } from "./maintenance/maint-79.js";
import { pack as m80 } from "./maintenance/maint-80.js";
import { pack as m81 } from "./maintenance/maint-81.js";
import { pack as m83 } from "./maintenance/maint-83.js";
import { pack as m84 } from "./maintenance/maint-84.js";
import { pack as m85 } from "./maintenance/maint-85.js";
import { pack as m88 } from "./maintenance/maint-88.js";
import { pack as m89 } from "./maintenance/maint-89.js";
import { pack as m90 } from "./maintenance/maint-90.js";
import { pack as m92 } from "./maintenance/maint-92.js";
import { pack as m93 } from "./maintenance/maint-93.js";
import { pack as m94 } from "./maintenance/maint-94.js";
import { pack as m95 } from "./maintenance/maint-95.js";
import { pack as m96 } from "./maintenance/maint-96.js";
import { pack as m99 } from "./maintenance/maint-99.js";
import { pack as m100 } from "./maintenance/maint-100.js";
import { pack as m101 } from "./maintenance/maint-101.js";
import { pack as m103 } from "./maintenance/maint-103.js";
import { pack as m105 } from "./maintenance/maint-105.js";
import { pack as m106 } from "./maintenance/maint-106.js";
import { pack as m107 } from "./maintenance/maint-107.js";
import { pack as m109 } from "./maintenance/maint-109.js";
import { pack as m112 } from "./maintenance/maint-112.js";
import { pack as m113 } from "./maintenance/maint-113.js";
import { pack as m114 } from "./maintenance/maint-114.js";
import { pack as m116 } from "./maintenance/maint-116.js";
import { pack as m117 } from "./maintenance/maint-117.js";
import { pack as m118 } from "./maintenance/maint-118.js";
import { pack as mPlacePages3 } from "./maintenance/maint-place-pages-3.js";
import { pack as mPlacePages4 } from "./maintenance/maint-place-pages-4.js";
import { pack as mPlacePages5 } from "./maintenance/maint-place-pages-5.js";
import { pack as mPlacePages6 } from "./maintenance/maint-place-pages-6.js";
import { pack as mPlacePages7 } from "./maintenance/maint-place-pages-7.js";
import { pack as mPlacePages8 } from "./maintenance/maint-place-pages-8.js";
import { pack as mPlacePages11 } from "./maintenance/maint-place-pages-11.js";
import { pack as mPlacePages15 } from "./maintenance/maint-place-pages-15.js";
import { pack as mPlacePages17 } from "./maintenance/maint-place-pages-17.js";
import { pack as mPlacePages18 } from "./maintenance/maint-place-pages-18.js";
import { pack as mPlacePages19 } from "./maintenance/maint-place-pages-19.js";
import { pack as mPlacePagesImprovements } from "./maintenance/maint-place-pages-improvements.js";
import { pack as mPlacePages22 } from "./maintenance/maint-place-pages-22.js";
import { pack as m120 } from "./maintenance/maint-120.js";
import { pack as mPlacePagesForward2 } from "./maintenance/maint-place-pages-forward2.js";
import { pack as mPlacePagesForward3 } from "./maintenance/maint-place-pages-forward3.js";
import { pack as m122 } from "./maintenance/maint-122.js";
import { pack as mPlacePagesForward4 } from "./maintenance/maint-place-pages-forward4.js";
import { pack as mPlacePagesForward5 } from "./maintenance/maint-place-pages-forward5.js";
import { pack as mPlacePagesForward6 } from "./maintenance/maint-place-pages-forward6.js";
import { pack as m124 } from "./maintenance/maint-124.js";
import { pack as m125 } from "./maintenance/maint-125.js";
import { pack as m126 } from "./maintenance/maint-126.js";
import { pack as m127 } from "./maintenance/maint-127.js";
import { pack as mPlacePagesForward9 } from "./maintenance/maint-place-pages-forward9.js";
import { pack as mtolkien01 } from "./maintenance/maint-tolkien-01.js";
import { pack as mtolkien02 } from "./maintenance/maint-tolkien-02.js";
import { pack as mtolkien03 } from "./maintenance/maint-tolkien-03.js";
import { pack as mtolkien04 } from "./maintenance/maint-tolkien-04.js";
import { pack as mtolkien05 } from "./maintenance/maint-tolkien-05.js";
import { pack as mtolkien06 } from "./maintenance/maint-tolkien-06.js";
import { pack as mtolkien07 } from "./maintenance/maint-tolkien-07.js";
import { pack as mtolkien08 } from "./maintenance/maint-tolkien-08.js";
import { pack as mtolkien09 } from "./maintenance/maint-tolkien-09.js";
import { pack as mtolkien10 } from "./maintenance/maint-tolkien-10.js";
import { pack as mtolkien11 } from "./maintenance/maint-tolkien-11.js";
import { pack as mtolkien12 } from "./maintenance/maint-tolkien-12.js";
import { pack as mtolkien13 } from "./maintenance/maint-tolkien-13.js";
import { pack as auditPromoted, PROMOTED_SLUGS } from "./audit-promoted.js";
import { slugify } from "../../domain/species.js";
// The deep-read rewrites — one file per Red Book entity, generated by
// scripts/deep-read/gen-deep-index.ts from whatever is in ./deep/. Appended
// last so every rewrite overrides its earlier pack.
import { DEEP_PACKS } from "./deep/index.js";

export const PACKS: Pack[] = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27, s28, m01, m05, m06, m13, m14, m15, m17, m25, m30, m31, m32, m34, m35, m37, m38, m39, m47, m49, m50, m51, m52, m53, m55, m60, m61, m62, m63, m64, m66, m67, m68, m69, m70, m71, m72, m73, m74, m75, m78, m79, m80, m81, m83, m84, m85, m88, m89, m90, m92, m93, m94, m95, m96, m99, m100, m101, m103, m105, m106, m107, m109, m112, m113, m114, m116, m117, m118, m120, mPlacePages3, mPlacePages4, mPlacePages5, mPlacePages6, mPlacePages7, mPlacePages8, mPlacePages11, mPlacePages15, mPlacePages17, mPlacePages18, mPlacePages19, mPlacePagesImprovements, mPlacePages22, mPlacePagesForward2, mPlacePagesForward3, mPlacePagesForward4, mPlacePagesForward5, mPlacePagesForward6, m122, m124, m125, m126, m127, mPlacePagesForward9, mPlacePagesMine, m0X, s29, s30, s32, statsPack, mtolkien01, mtolkien02, mtolkien03, mtolkien04, mtolkien05, mtolkien06, mtolkien07, mtolkien08, mtolkien09, mtolkien10, mtolkien11, mtolkien12, mtolkien13, auditPromoted, ...DEEP_PACKS];

const list = <T>(pick: (p: Pack) => T[] | undefined): T[] =>
  PACKS.flatMap((p) => pick(p) ?? []);

const keyed = <K extends string, V>(pick: (p: Pack) => Record<K, V> | undefined): Record<K, V> =>
  Object.assign({} as Record<K, V>, ...PACKS.map((p) => pick(p) ?? {}));

export const PACK_ROSTER = list((p) => p.roster);
export const PACK_PLACES = list((p) => p.places);
// Contents-page regions are a LIST of places under a heading, so two packs
// that file places under the same heading must ADD to that heading, not
// replace it. The keyed merge used elsewhere would let the later pack's
// list win outright and silently drop every place the earlier pack had
// filed there — "Mordor" was claimed by two packs, and only the last
// pack's list survived. Regions therefore merge as a union.
export const PACK_PLACE_REGIONS: Record<string, string[]> = (() => {
  const out: Record<string, string[]> = {};
  for (const p of PACKS) {
    for (const [region, slugs] of Object.entries(p.placeRegions ?? {})) {
      out[region] = [...new Set([...(out[region] ?? []), ...slugs])];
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
// Folk whose slug is promoted to the arena roster (audit-promoted) own a
// fighter row now, so their folk row must not stand: the seed fails fast on
// a slug that is both folk and fighter. The guide text they carried moved
// into the promoting pack's `characters`, so nothing is lost.
const promotedSlugs = new Set(PROMOTED_SLUGS);
export const PACK_FOLK = list((p) => p.folk).filter((f) => !promotedSlugs.has(slugify(f[0])));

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
    aliases: Object.keys(p.aliases ?? {}).length,
    females: p.females?.length ?? 0,
  },
}));