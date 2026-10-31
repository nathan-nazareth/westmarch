// ── Featured matchup when arriving without ?a=&b= — the classic on the bridge.
import { store } from "./core.js";
import { pick } from "./picker.js";

export function prefill() {
  const params = new URLSearchParams(location.search);
  const pa = params.get("a"), pb = params.get("b");
  if (pa || pb) {
    if (pa && store.bySlug.has(pa)) pick("a", store.bySlug.get(pa), { setInput: true });
    if (pb && store.bySlug.has(pb)) pick("b", store.bySlug.get(pb), { setInput: true });
    return;
  }
  const featA = store.bySlug.get("gandalf") ?? store.roster.characters[0];
  const featB = store.bySlug.get("durins-bane") ?? store.roster.characters[1];
  if (featA) pick("a", featA, { setInput: true, quiet: true });
  if (featB && featB.slug !== featA?.slug) pick("b", featB, { setInput: true, quiet: true });
}
