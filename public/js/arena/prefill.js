// ── Featured matchup when arriving without ?a=&b= — the classic on the bridge.
import { store } from "./core.js";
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
    return;
  }
  const featA = store.bySlug.get("gandalf") ?? store.roster.characters[0];
  const featB = store.bySlug.get("durins-bane") ?? store.roster.characters[1];
  if (featA) pick("a", featA, { setInput: true, quiet: true });
  if (featB && featB.slug !== featA?.slug) pick("b", featB, { setInput: true, quiet: true });
}
