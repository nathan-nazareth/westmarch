// ── Shared live media-query readers for the arena's scroll hand-offs ─────────
// Every scrollIntoView / scrollTo call on the arena's hot paths used to pay
// a fresh matchMedia() probe (a new MediaQueryList object per call) for the
// same two queries: the reduced-motion preference and the 900px narrow split.
// Browsers build a MediaQueryList object per matchMedia() call and fire a
// resize-time check on first read, so a burst of picks paying that twice
// (plus a per-call read at every scroll target) was pure waste for a boolean
// that only changes when the user resizes past a breakpoint or flips their
// motion setting. One listener each keeps the value fresh, and the hot paths
// drop to plain reads. The returned strings are byte-identical to the inline
// ternaries they replace.

const mqlReduced = matchMedia("(prefers-reduced-motion: reduce)");
let isReducedNow = mqlReduced.matches;
mqlReduced.addEventListener("change", (e) => { isReducedNow = e.matches; });
export const isReduced = () => isReducedNow;
export const scrollBehavior = () => (isReducedNow ? "auto" : "smooth");

const mql900 = matchMedia("(max-width: 900px)");
let isNarrowNow = mql900.matches;
mql900.addEventListener("change", (e) => { isNarrowNow = e.matches; });
export const scrollBlock = () => (isNarrowNow ? "start" : "nearest");
