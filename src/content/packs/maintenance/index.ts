// ─── Maintenance packs — the scheduled T3 Code passes ──────────────────────
// Three packs, three files, three agents. Each scheduled maintenance pass
// (docs/maintenance/) owns exactly one of these files, so the passes can run
// at the same time in the same repository without ever colliding.
//
// The maintenance packs are merged LAST, so their keyed entries (characters,
// places, canon duel notes) override the shipped ones. That is deliberate —
// maintenance is the newest word — but it means a maintenance entry replaces
// the shipped entry whole. Always copy the current text before you edit it.
//
// Three packs, three files, three agents. Each scheduled maintenance pass
// (docs/maintenance/) owns exactly one of these files, so the passes can run
// at the same time in the same repository without ever colliding.
//
// The maintenance packs are merged LAST, so their keyed entries (characters,
// places, canon duel notes) override the shipped ones. That is deliberate —
// maintenance is the newest word — but it means a maintenance entry replaces
// the shipped entry whole. Always copy the current text before you edit it.
import type { Pack } from "../types.js";

import { pack as m0X } from "./maint-0X.js";
import { pack as m01 } from "./maint-01.js";
import { pack as m03 } from "./maint-03.js";
import { pack as m04 } from "./maint-04.js";
import { pack as m07 } from "./maint-07.js";
import { pack as m24 } from "./maint-24.js";
import { pack as m100 } from "./maint-100.js";
import { pack as m25 } from "./maint-25.js";
import { pack as m26 } from "./maint-26.js";
import { pack as m30 } from "./maint-30.js";
import { pack as m31 } from "./maint-31.js";
import { pack as m36 } from "./maint-36.js";
import { pack as m37 } from "./maint-37.js";
import { pack as m39 } from "./maint-39.js";
import { pack as m38 } from "./maint-38.js";
import { pack as m47 } from "./maint-47.js";
import { pack as m48 } from "./maint-48.js";
import { pack as m49 } from "./maint-49.js";
import { pack as m50 } from "./maint-50.js";
import { pack as m52 } from "./maint-52.js";
import { pack as m55 } from "./maint-55.js";
import { pack as m56 } from "./maint-56.js";
import { pack as m57 } from "./maint-57.js";
import { pack as m60 } from "./maint-60.js";
import { pack as m61 } from "./maint-61.js";
import { pack as m62 } from "./maint-62.js";
import { pack as m63 } from "./maint-63.js";
import { pack as m64 } from "./maint-64.js";
import { pack as m65 } from "./maint-65.js";
import { pack as m67 } from "./maint-67.js";
import { pack as m68 } from "./maint-68.js";
import { pack as m69 } from "./maint-69.js";
import { pack as m70 } from "./maint-70.js";
import { pack as m73 } from "./maint-73.js";
import { pack as m79 } from "./maint-79.js";
import { pack as m80 } from "./maint-80.js";
import { pack as m81 } from "./maint-81.js";
import { pack as m83 } from "./maint-83.js";
import { pack as m84 } from "./maint-84.js";
import { pack as m86 } from "./maint-86.js";
import { pack as m87 } from "./maint-87.js";
import { pack as m89 } from "./maint-89.js";
import { pack as m90 } from "./maint-90.js";
import { pack as m92 } from "./maint-92.js";
import { pack as m96 } from "./maint-96.js";
import { pack as m99 } from "./maint-99.js";
import { pack as m105 } from "./maint-105.js";
import { pack as m107 } from "./maint-107.js";
import { pack as m108 } from "./maint-108.js";
import { pack as m112 } from "./maint-112.js";
import { pack as m113 } from "./maint-113.js";
import { pack as m114 } from "./maint-114.js";
import { pack as m116 } from "./maint-116.js";
import { pack as m117 } from "./maint-117.js";
import { pack as m120 } from "./maint-120.js";
import { pack as m121 } from "./maint-121.js";
import { pack as m127 } from "./maint-127.js";
import { pack as m130 } from "./maint-130.js";
import { pack as m131 } from "./maint-131.js";
import { pack as m133 } from "./maint-133.js";
import { pack as m136 } from "./maint-136.js";
import { pack as m137 } from "./maint-137.js";
import { pack as m139 } from "./maint-139.js";
import { pack as m140 } from "./maint-140.js";
import { pack as m142 } from "./maint-142.js";
import { pack as m143 } from "./maint-143.js";
import { pack as m146 } from "./maint-146.js";
import { pack as m148 } from "./maint-148.js";
import { pack as m149 } from "./maint-149.js";
import { pack as m150 } from "./maint-150.js";
import { pack as m152 } from "./maint-152.js";
import { pack as m154 } from "./maint-154.js";
import { pack as m155 } from "./maint-155.js";
import { pack as m162 } from "./maint-162.js";
import { pack as m160 } from "./maint-160.js";
import { pack as m161 } from "./maint-161.js";
import { pack as m163 } from "./maint-163.js";
import { pack as m164 } from "./maint-164.js";
import { pack as m167 } from "./maint-167.js";
import { pack as m169 } from "./maint-169.js";
import { pack as m170 } from "./maint-170.js";
import { pack as m171 } from "./maint-171.js";
import { pack as m172 } from "./maint-172.js";
import { pack as m178 } from "./maintenance/maint-178.js";
import { pack as mPlacePagesForward3 } from "./maint-place-pages-forward3.js";
import { pack as mPlacePagesForward4 } from "./maint-place-pages-forward4.js";
import { pack as mPlacePagesForward7 } from "./maint-place-pages-forward7.js";
import { pack as mPlacePagesForward15 } from "./maint-place-pages-forward15.js";
import { pack as mPlacePagesForward19 } from "./maint-place-pages-forward19.js";
import { pack as mPlacePagesMine } from "./maint-place-pages-mine.js";

export const MAINT_PACKS: Pack[] = [m0X, m01, m03, m04, m07, m24, m25, m26, m30, m31, m36, m37, m39, m38, m47, m48, m49, m50, m52, m55, m56, m57, m60, m61, m62, m63, m64, m65, m67, m68, m69, m70, m73, m79, m80, m81, m83, m84, m86, m87, m89, m90, m92, m96, m99, m100, m105, m107, m108, m112, m113, m114, m116, m117, m120, m121, m127, m130, m131, m133, m136, m137, m139, m140, m142, m143, m146, m148, m149, m150, m152, m154, m160, m161, m162, m163, m164, m167, m169, m170, m171, m172, m178, mPlacePagesForward3, mPlacePagesForward4, mPlacePagesForward7, mPlacePagesForward15, mPlacePagesForward19, mPlacePagesMine, ];