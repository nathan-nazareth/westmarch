// ── Roster bootstrap: one request, then everything is local ───────────────
import { normalize, store } from "./core.js";
import { setFooter, renderRanks, loadHistory, refreshFooter } from "./history.js";
import { prefill } from "./prefill.js";

const STORE_KEY = "westmarch:roster";

function buildTokens(name, aliases) {
  const tokens = [normalize(name)];
  if (aliases) {
    for (const a of aliases.split(",")) {
      const t = normalize(a);
      if (t) tokens.push(t);
    }
  }
  return tokens;
}

export function applyRoster(data) {
  store.roster = data;
  if (data.weights) store.weights = data.weights;
  store.bySlug.clear();
  store.nameToSlug.clear();

  // Pre-size the search index array
  const chars = data.characters;
  store.searchIndex = new Array(chars.length);

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    store.bySlug.set(c.slug, c);
    store.nameToSlug.set(normalize(c.name), c.slug);
    const tokens = buildTokens(c.name, c.aliases);
    store.searchIndex[i] = { slug: c.slug, name: c.name, species: c.species, kind: c.kind, faction: c.faction, power: c.power, tokens };
  }
  setFooter();
  renderRanks();
  loadHistory();
  if (!store.booted) {
    store.booted = true;
    prefill();
  }
}

export async function boot() {
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null"); } catch {}
  if (cached && Array.isArray(cached.characters) && cached.characters.length) applyRoster(cached);

  try {
    const res = await fetch("/api/roster");
    const data = res.ok ? await res.json() : null;
    if (!data || !Array.isArray(data.characters) || !data.characters.length) return;
    if (!cached || cached.v !== data.v) { // unchanged since the cached copy
      applyRoster(data);
      try { sessionStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
    }
  } catch { /* offline: the cached roster (if any) still runs the arena */ }
  refreshFooter(); // the fight count is no longer part of the roster payload
}