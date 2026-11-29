// ── Featured matchup when arriving without ?a=&b= — the classic on the bridge.
import { state, store } from "./core.js";
import { pick } from "./picker.js";

export function prefill() {
  const params = new URLSearchParams(location.search);
  const pa = params.get("a"), pb = params.get("b");
  const featA = store.bySlug.get("gandalf") ?? store.roster.characters[0];
  const featB = store.bySlug.get("durins-bane") ?? store.roster.characters[1];
  const a = pa && store.bySlug.get(pa);
  const b = pb && store.bySlug.get(pb);
  if (a || b) {
    if (a) pick("a", a, { setInput: true });
    if (b) pick("b", b, { setInput: true });
    // One side arrived with an unknown or missing slug: quietly backfill
    // it with a featured warrior instead of leaving the duel dead.
    if (!a && featA) pick("a", featA, { setInput: true, quiet: true });
    if (!b && featB && featB.slug !== a?.slug) pick("b", featB, { setInput: true, quiet: true });
    // A shared link can carry the same slug on both sides — quietly swap
    // side B for a featured warrior so no one ends up in a mirror duel.
    if (state.b?.slug && state.b.slug === state.a?.slug && featB && featB.slug !== state.a?.slug) {
      pick("b", featB, { setInput: true, quiet: true });
    }
  } else {
    if (featA) pick("a", featA, { setInput: true, quiet: true });
    if (featB && featB.slug !== featA?.slug) pick("b", featB, { setInput: true, quiet: true });
  }
  // Reflect the resolved pair in the URL so a refresh or shared link keeps the same matchup.
  if (state.a?.slug || state.b?.slug) {
    const sp = new URLSearchParams();
    if (state.a?.slug) sp.set("a", state.a.slug);
    if (state.b?.slug) sp.set("b", state.b.slug);
    history.replaceState(null, "", `${location.pathname}?${sp}`);
  }
}
