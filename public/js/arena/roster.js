// ── Roster bootstrap: one request, then everything is local ───────────────
import { buildNameIndex, clean, normalize, store } from "./core.js";
import { setFooter, renderRanks, loadHistory, refreshFooter } from "./history.js";
import { prefill } from "./prefill.js";

const STORE_KEY = "westmarch:roster";
// The server stamps the roster with an ETag. Keeping it beside the cached
// payload lets the next visit ask for a revalidation instead of a download.
const ETAG_KEY = "westmarch:roster:etag";

export function applyRoster(data) {
  store.roster = data;
  if (data.weights) store.weights = data.weights;
  store.bySlug.clear();
  store.searchIndex = [];
  store.nameToSlug.clear();
  for (const c of data.characters) {
    store.bySlug.set(c.slug, c);
    const tokens = [normalize(c.name)];
    for (const a of (c.aliases || "").split(",")) {
      const t = normalize(a);
      if (t) tokens.push(t);
    }
    // Precompute the cleaned (punctuation-stripped) form of every token once,
    // so the search box's hot path never re-runs the clean() regex per token.
    // Also cache the regex-split words up front: scoreTokens uses the split
    // list for the whole-word check instead of compiling /[^a-z0-9]+/ per match.
    // One pass builds both derived lists: the old form walked tokens twice —
    // a map for the cleaned forms plus a second map for the split words — so
    // every roster bootstrap paid two iterations, two closure frames and two
    // fresh arrays per fighter. The fused loop writes the same values in the
    // same order, so every ctokens/cwords entry is byte-identical to the maps'
    // output and the search index the rest of the app reads is unchanged.
    const ctokens = [];
    const cwords = [];
    for (let i = 0; i < tokens.length; i++) {
      ctokens.push(clean(tokens[i]));
      cwords.push(tokens[i].split(/[^a-z0-9]+/));
    }
    store.searchIndex.push({ slug: c.slug, name: c.name, species: c.species, kind: c.kind, faction: c.faction, power: c.power, tokens, ctokens, cwords });
  }
  // A name and an alias both name a fighter, the same rule the API uses.
  for (const [key, slug] of buildNameIndex(data.characters)) store.nameToSlug.set(key, slug);
  setFooter();
  renderRanks();
  loadHistory();
  if (!store.booted) {
    store.booted = true;
    prefill();
  }
}

export async function boot() {
  // The cached roster used to live in sessionStorage alone, so a reader who
  // closed the tab - or whose browser discarded the session - and reopened
  // the arena with no signal got a dead page: two empty search boxes and no
  // ranks. Read the cache from whichever store still has one, session first
  // so an open tab keeps the exact copy it already revalidated, and fall back
  // to the localStorage mirror boot() writes below. A store the browser
  // refuses outright (blocked site data) is simply skipped, never thrown.
  const areas = [];
  try { areas.push(sessionStorage); } catch { /* site data blocked */ }
  try { areas.push(localStorage); } catch { /* site data blocked */ }
  let cached = null;
  let etag = null;
  for (const area of areas) {
    let c = null;
    try { c = JSON.parse(area.getItem(STORE_KEY) || "null"); } catch {}
    if (!c || !Array.isArray(c.characters) || !c.characters.length) continue;
    cached = c;
    // Take the ETag from the store the payload came from, so the pair that
    // gets revalidated always describes the roster we are holding.
    try { etag = area.getItem(ETAG_KEY); } catch {}
    break;
  }
  if (cached && Array.isArray(cached.characters) && cached.characters.length) applyRoster(cached);

  // A cold visit — no cache in either store — used to open on two empty search
  // boxes and an empty rank table with no signal at all: for the whole length
  // of the fetch the page looked exactly like the dead end the failure paths
  // below work so hard to explain. Say that the arena is still fetching its
  // company, in the same live status slots those failures use, so a screen
  // reader announces it and a mouse reader sees why the fields are empty. The
  // nodes are kept by reference and taken back out once the fetch settles, so
  // nothing else that writes into the slot (prefill's arrival lines, the
  // notices below) is clobbered on the way out.
  const loadingNodes = [];
  if (!store.roster) {
    for (const side of ["a", "b"]) {
      const st = document.getElementById(`search-status-${side}`);
      if (!st) continue;
      if (!st.hasAttribute("role")) st.setAttribute("role", "status");
      if (!st.hasAttribute("aria-live")) st.setAttribute("aria-live", "polite");
      const node = document.createTextNode("Loading the roster…");
      loadingNodes.push(node);
      st.append(node);
    }
  }

  // The stale-roster notice both degraded paths below share: say in the live
  // status slots prefill writes into that this is a cached run, so a screen
  // reader hears it and a mouse reader sees why the data may be stale,
  // together with the one thing that fixes it (a reload). Append, not
  // overwrite — a cached arrival already ran prefill and may have left its
  // own lines (the stand-in notice, the named-duel confirmation) in the
  // slots, and clobbering them would lose those affordances.
  const noteCachedRoster = (why = "The live roster could not be reached") => {
    for (const side of ["a", "b"]) {
      const st = document.getElementById(`search-status-${side}`);
      if (!st) continue;
      if (!st.hasAttribute("role")) st.setAttribute("role", "status");
      if (!st.hasAttribute("aria-live")) st.setAttribute("aria-live", "polite");
      const msg =
        `${why} — you are viewing the cached roster, which may be out of date. Reload the page to try again.`;
      // Append as a text node, not a textContent read/write: a stand-in
      // arrival on this cached roster can leave prefill's clickable
      // "closest match" doors in the same slot, and a text write would
      // flatten those anchors to inert text — the same clobbering prefill
      // guards against when it appends its miss line to a slot that
      // already carries suggestion links.
      st.append(document.createTextNode(st.textContent ? ` ${msg}` : msg));
    }
  };

  // A hanging connection (a captive portal, a half-open mobile link, a proxy
  // that accepts the request and never answers) never rejects, so without a
  // deadline a cold reader sat on "Loading the roster…" indefinitely — no
  // failure line, no "Reload now" door, and no cached-roster notice for a
  // reader who had one. Bound the fetch so the degraded paths below always
  // arrive; a browser with no AbortController simply keeps the old behaviour.
  const ROSTER_TIMEOUT_MS = 15000;
  const ctl = typeof AbortController === "function" ? new AbortController() : null;
  const deadline = ctl ? setTimeout(() => ctl.abort(), ROSTER_TIMEOUT_MS) : null;
  try {
    // The roster payload is ~100 kB of JSON for the whole company. The server
    // already stamps it with an ETag and answers If-None-Match with 304, so
    // ask for a revalidation instead of a fresh download: an unchanged roster
    // then costs no body, no JSON parse and no re-render of the tables.
    const res = await fetch("/api/roster", {
      headers: etag ? { "if-none-match": etag } : {},
      ...(ctl ? { signal: ctl.signal } : {}),
    });
    const serverEtag = res.headers.get("etag");
    // 304 means our copy is current; a matching ETag on a cached response
    // means the same thing (the browser merged the revalidation itself).
    const unchanged = res.status === 304 || (!!etag && !!serverEtag && serverEtag === etag);
    if (!unchanged && res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.characters) && data.characters.length) {
        if (!cached || cached.v !== data.v) { // the roster really moved
          applyRoster(data);
          // Mirror the fresh payload into localStorage as well, so the next
          // visit that finds no signal still has a roster to run on. The ETag
          // is mirrored only once the payload it describes is safely stored:
          // a newer ETag beside an older payload would make a stale roster
          // answer 304 and look current, so that half-written pair is never
          // written. A missed mirror costs one full fetch next time, nothing
          // more.
          const body = JSON.stringify(data);
          try { sessionStorage.setItem(STORE_KEY, body); } catch {}
          let mirrored = false;
          try { localStorage.setItem(STORE_KEY, body); mirrored = true; } catch {}
          if (mirrored && serverEtag) { try { localStorage.setItem(ETAG_KEY, serverEtag); } catch {} }
        }
      }
    }
    if (serverEtag && serverEtag !== etag) {
      try { sessionStorage.setItem(ETAG_KEY, serverEtag); } catch {}
    }
    // An error status (a 502 from a proxy, a 500, a 404) is the same degraded
    // state a thrown fetch is, but it never enters the catch below — the fetch
    // resolved. Without this branch a reader with a usable cached roster ran
    // on possibly stale data with no signal at all, the very silence the
    // catch block was written to end. Say it in the same slots, with the same
    // reload advice (the post-boot loop below appends its "Reload now" door to
    // any slot carrying that advice, so the notice arrives actionable too).
    // A 304 also reads as !res.ok, but there `unchanged` is true — the cached
    // copy was just confirmed current — so the `!unchanged` guard keeps the
    // notice from firing on a healthy revalidation.
    if (!unchanged && !res.ok && cached && Array.isArray(cached.characters) && cached.characters.length) {
      console.warn("Westmarch arena: roster fetch answered with an error status — running on the cached roster.");
      noteCachedRoster("The roster service could not be reached");
    }
  } catch {
    // Offline (or the live endpoint is down): the cached roster (if any) still
    // runs the arena. Make the degraded state diagnosable instead of silent —
    // a reader with a live connection who never got a roster has an arena
    // with empty search boxes and no ranks, and the only signal today was a
    // blank page. Distinguish "we are running on cache" from "there is no
    // roster at all" so the former is a no-op and the latter reads clearly.
    const cachedUsable = !!(cached && Array.isArray(cached.characters) && cached.characters.length);
    if (cachedUsable) {
      console.warn("Westmarch arena: live roster fetch failed — running on the cached roster.");
      noteCachedRoster();
    } else {
      console.warn("Westmarch arena: live roster fetch failed and no cached roster is available — the arena is running with no data.");
    }
  } finally {
    // A settled fetch must not be aborted after the fact: once the response
    // (or the failure) has landed, the deadline has nothing left to guard.
    if (deadline) clearTimeout(deadline);
  }
  // A reader with no roster at all used to get the only signal there is: empty
  // search boxes and no ranks, with the reason buried in the console — and not
  // only when the network threw. A server that answered with an error status,
  // or shipped a body carrying no characters, walked the very same silent dead
  // end. So decide it once, after the fetch settles: say it where they are
  // already looking — the status slot under each search box, the same live
  // region prefill writes its arrival lines into — so a screen reader announces
  // it and a mouse reader sees why the field is empty, together with the one
  // thing that fixes it. A slot that does not exist is left alone, and a roster
  // that did arrive (fresh or cached) leaves every status line untouched.
  const liveCount = store.roster && Array.isArray(store.roster.characters) ? store.roster.characters.length : 0;
  if (!liveCount) {
    for (const side of ["a", "b"]) {
      const st = document.getElementById(`search-status-${side}`);
      if (!st) continue;
      if (!st.hasAttribute("role")) st.setAttribute("role", "status");
      if (!st.hasAttribute("aria-live")) st.setAttribute("aria-live", "polite");
      st.textContent =
        "The roster could not be loaded, so there is nobody to pit against anyone yet. Reload the page to try again — if it keeps failing, the roster is temporarily unavailable.";
    }
  }
  // Both failure lines above close with the same advice — "Reload the page to
  // try again" — but advice is not a door: a reader on a phone, or one whose
  // hands are parked in a search box, has to leave the arena and go hunting
  // for the browser's own reload control. Make the advice actionable by
  // appending a real "Reload now" link to each status slot that carries it.
  // The link is a genuine anchor whose href re-opens this very duel URL, so
  // it still works with JS off; one delegated document listener (no inline
  // handler, so the strict CSP holds) turns a plain click into a true reload,
  // so the fresh boot re-asks the server instead of reusing a navigation the
  // browser may have cached. A modified click (Ctrl/Cmd/Shift/Alt) or a
  // non-primary button is the reader asking for a new tab, and falls through
  // to the href door untouched.
  for (const side of ["a", "b"]) {
    const st = document.getElementById(`search-status-${side}`);
    if (!st || !/Reload the page to try again/.test(st.textContent || "")) continue;
    if (st.querySelector("a.status-reload")) continue; // already offered on this slot
    st.append(" ");
    const door = document.createElement("a");
    door.className = "status-reload";
    // Keep the fragment: a reader who followed an in-page anchor (a rank row,
    // the tape, a fighter card) and then hits the no-JS href door would
    // otherwise be dropped back at the top of the page, while the scripted
    // reload right below it keeps their place. Two doors to the same reload
    // should land the reader in the same spot.
    door.href = `${location.pathname}${location.search}${location.hash}`;
    door.textContent = "Reload now";
    st.append(door);
    // Wire once per document, not once per boot(): a second boot must not
    // stack a second listener on the same door. The marker rides on <html>
    // because this loop owns no module-level state of its own.
    if (document.documentElement.hasAttribute("data-reload-wired")) continue;
    document.documentElement.setAttribute("data-reload-wired", "1");
    document.addEventListener("click", (e) => {
      const t = e.target && e.target.closest ? e.target.closest("a.status-reload") : null;
      if (!t) return;
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      location.reload();
    });
  }
  // The cold-visit loading line has done its job by now — the roster arrived,
  // or a failure notice has taken its place — so take those exact nodes back
  // out rather than clearing the slot, which would flatten anything prefill or
  // the notices above appended while the fetch was still in flight.
  for (const node of loadingNodes) node.remove();
  refreshFooter(); // the fight count is no longer part of the roster payload
}
