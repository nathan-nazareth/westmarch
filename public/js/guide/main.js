/* ── Westmarch · the Red Book ──
   Boots from a single /api/roster payload (sessionStorage-cached), so search,
   picks, the tale of the tape and stats render instantly, client-side.

   Split into modules by concern:
     core.js     — shared helpers and the mutable store
     search.js   — fuzzy scoring (mirrors src/domain/matcher.ts)
     roster.js   — bootstrap from /api/roster
     prefill.js  — the featured matchup
     picker.js   — search boxes, dropdowns, the duel cards
     tape.js     — the tale of the tape and the Resolve button
     fight.js    — resolving a duel and the verdict
     history.js  — matchup history, footer, leaderboard
     main.js     — wiring and start-up
*/
import { $, hooks, state, store } from "./core.js";
import { clearResult, resolveMatchup } from "./fight.js";
import { pick, wireSearchBoxes } from "./picker.js";
import { boot } from "./roster.js";
import { updateCenter } from "./tape.js";

/* ── Tools ── */
$("fight-btn").addEventListener("click", resolveMatchup);
$("new-btn").addEventListener("click", reset);
$("random-btn").addEventListener("click", () => {
  if (!store.roster || store.roster.characters.length < 2) return;
  clearResult();
  let i = Math.floor(Math.random() * store.roster.characters.length);
  let j = Math.floor(Math.random() * (store.roster.characters.length - 1));
  if (j >= i) j++;
  pick("a", store.roster.characters[i], { setInput: true, quiet: true });
  pick("b", store.roster.characters[j], { setInput: true, quiet: true });
||||||| 883dc17
/** Go to a path inside the book, without a page load. */
function navigate(href) {
  history.pushState(null, "", href);
  route();
  window.scrollTo(0, 0); // a fresh page opens at its top, not mid-scroll
}

// Guide pages for fighters that were later split into two forms. The old
// links are still in the wild, so they resolve to the nearer of the two.
const LEGACY_CHARACTER_SLUGS = {
  morgoth: "morgoth-diminished",
  ungoliant: "ungoliant-hungry",
};

function route() {
  if (redirectArenaParams()) return;
  const p = location.pathname;
  if (p === "/guide" || p === "/guide/") return renderHome(navigate);
  if (p === "/guide/glossary" || p === "/guide/glossary/")
    return renderGlossary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/verse" || p === "/guide/verse/") return renderVerse();
  if (p === "/guide/dictionary" || p === "/guide/dictionary/")
    return renderDictionary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/request" || p === "/guide/request/")
    return renderRequest(new URLSearchParams(location.search).get("q") || "");
  const m = p.match(/^\/guide\/(character|place|article)\/([a-z0-9-]+)\/?$/);
  if (!m) return renderHome(navigate);
  if (m[1] === "character") {
    const moved = LEGACY_CHARACTER_SLUGS[m[2]];
    if (moved) return navigate(`/guide/character/${moved}`);
    return renderCharacter(m[2]);
  }
  if (m[1] === "place") return renderPlace(m[2]);
  return renderArticle(m[2]);
}
window.route = route; // the retry button uses it

// Links inside the book are handled in place, not by reloading the page.
document.body.addEventListener("click", (e) => {
  // The retry button on a failed page.
  if (e.target.closest("[data-retry]")) { route(); return; }
  // The spoiler gate: one click, one ending.
  const gate = e.target.closest(".deep-gate");
  if (gate) {
    const body = gate.nextElementSibling;
    if (body) {
      const open = body.classList.toggle("open");
      gate.setAttribute("aria-expanded", String(open));
      gate.textContent = open ? "🕯️ Hide ending" : "🕯️ The ending is hidden — tap to read it now";
    }
    return;
  }
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  if (!href || !href.startsWith("/guide")) return;
  e.preventDefault();
  navigate(href);
/** Go to a path inside the book, without a page load. */
function navigate(href) {
  history.pushState(null, "", href);
  route();
  window.scrollTo(0, 0); // a fresh page opens at its top, not mid-scroll
}

// Guide pages for fighters that were later split into two forms. The old
// links are still in the wild, so they resolve to the nearer of the two.
const LEGACY_CHARACTER_SLUGS = {
  morgoth: "morgoth-diminished",
  ungoliant: "ungoliant-hungry",
};

function route() {
  if (redirectArenaParams()) return;
  const p = location.pathname;
  if (p === "/guide" || p === "/guide/") return renderHome(navigate);
  if (p === "/guide/glossary" || p === "/guide/glossary/")
    return renderGlossary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/verse" || p === "/guide/verse/") return renderVerse();
  if (p === "/guide/dictionary" || p === "/guide/dictionary/")
    return renderDictionary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/request" || p === "/guide/request/")
    return renderRequest(new URLSearchParams(location.search).get("q") || "");
  const m = p.match(/^\/guide\/(character|place|article)\/([a-z0-9-]+)\/?$/);
  if (!m) return renderHome(navigate);
  if (m[1] === "character") {
    const moved = LEGACY_CHARACTER_SLUGS[m[2]];
    if (moved) return navigate(`/guide/character/${moved}`);
    return renderCharacter(m[2]);
  }
  if (m[1] === "place") return renderPlace(m[2]);
  return renderArticle(m[2]);
}
window.route = route; // the retry button uses it

// Links inside the book are handled in place, not by reloading the page.
document.body.addEventListener("click", (e) => {
  // The retry button on a failed page.
  if (e.target.closest("[data-retry]")) { route(); return; }
  // The spoiler gate: one click, one ending.
  const gate = e.target.closest(".deep-gate");
  if (gate) {
    const body = gate.nextElementSibling;
    if (body) {
      const open = body.classList.toggle("open");
      gate.setAttribute("aria-expanded", String(open));
      gate.textContent = open ? "🕯️ Hide ending" : "🕯️ The ending is hidden — tap to read it now";
      gate.setAttribute("aria-label", open ? "Hide ending" : "The ending is hidden — tap to read it now");
    }
    return;
  }
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  if (!href || !href.startsWith("/guide")) return;
  e.preventDefault();
  navigate(href);
});

// The header search form must never submit — it searches as you type.
document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

// ── Header search ─────────────────────────────────────────────────────────
const input = $("search-input"), drop = $("search-drop");
const clearBtn = $("search-clear");
function toggleHeaderClear() { clearBtn.hidden = !input.value.trim(); }
toggleHeaderClear();
clearBtn.addEventListener("click", () => { input.value = ""; toggleHeaderClear(); closeDrop(); input.focus(); });
||||||| 883dc17
const DEBOUNCE_MS = 250; // optimized: moderate delay balances responsiveness vs server load
let token = 0;
let highlight = -1;
let searchTimeout = null;
const opts = () => [...drop.querySelectorAll(".opt")];

function paintHighlight() {
  opts().forEach((el, i) => el.classList.toggle("active", i === highlight));
  // A keyboard user arrowing through a long match list must see the row they
  // are on — the dropdown is short and the active option can sit below the
  // fold without this. (The arena's picker does the same in setActive.)
  const list = opts();
  const el = list[highlight];
  if (el) el.scrollIntoView({ block: "nearest" });
}

function pickOpt(el) {
  if (!el) return;
  el.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
}
function closeDrop() { drop.innerHTML = ""; drop.setAttribute("aria-hidden", "true"); highlight = -1; }

// Initialize ARIA attributes for accessible autocomplete
drop.setAttribute("aria-hidden", "true");
drop.setAttribute("role", "listbox");
input.setAttribute("aria-autocomplete", "list");
input.setAttribute("aria-controls", "search-drop");
||||||| 883dc17
function closeDrop() { drop.innerHTML = ""; highlight = -1; }

function closeDrop() {
  drop.innerHTML = "";
  highlight = -1;
}

// Optimized: render results using DocumentFragment for batch DOM updates
function renderSearchResults(results, query) {
  closeDrop();
  
  if (!results.length) {
    const div = document.createElement("div");
    div.className = "opt none";
    div.innerHTML = `<span class="sub">no such name in the book</span>`;
    drop.appendChild(div);
    return;
  }

  // Use DocumentFragment for batch DOM updates - reduces reflows
  const frag = document.createDocumentFragment();
  
  // Pre-compute kind label function outside the loop
  const kindLabelMap = { character: "person", place: "place", article: "article", dictionary: "word" };
  
  for (const r of results) {
    const div = document.createElement("div");
    div.className = "opt";
    const kindLabel = kindLabelMap[r.kind] || "page";
    const nameEsc = esc(r.name);
    const subEsc = esc(r.sub || "");
    div.innerHTML = `<span>${nameEsc} <span class="sub">${subEsc}</span></span><span class="kind">${kindLabel}</span>`;
    
    const kind = r.kind;
    const slug = r.slug;
    div.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      const href = kind === "dictionary"
        ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
        : `/guide/${kind}/${slug}`;
      navigate(href);
    });
    frag.appendChild(div);
  }
  
  // Add "see all in glossary" link
  const all = document.createElement("div");
  all.className = "opt request";
  all.innerHTML = `<span class="sub">See all ${results.length + 1}+ matches in the glossary</span><span class="kind">📖</span>`;
  all.addEventListener("mousedown", (e) => {
    e.preventDefault();
    input.value = "";
    closeDrop();
    navigate(`/guide/glossary?q=${encodeURIComponent(query)}`);
  });
  frag.appendChild(all);
  
  // Add "can't find it" request link at bottom
  const req = document.createElement("div");
  req.className = "opt request";
  req.innerHTML = `<span class="sub">Can't find what you want? Give feedback</span><span class="kind">✉️</span>`;
  req.addEventListener("mousedown", (e) => {
    e.preventDefault();
    input.value = "";
    closeDrop();
    navigate(`/guide/request?q=${encodeURIComponent(query)}&type=other`);
  });
  frag.appendChild(req);
  
  // Single DOM append instead of many
  drop.appendChild(frag);
}

input.addEventListener("input", () => {
  const q = input.value.trim();
  highlight = -1;
  if (!q) { closeDrop(); return; }
  
  // Debounce: cancel previous pending search
  if (searchTimeout) clearTimeout(searchTimeout);
  
  const t = ++token;
  searchTimeout = setTimeout(async () => {
    searchTimeout = null;
    if (token !== t) return;
    const res = await getJson(`/api/guide/search?q=${encodeURIComponent(q)}`);
    if (token !== t || !Array.isArray(res)) return;
    closeDrop();
    drop.setAttribute("aria-hidden", "false");
    if (!res.length) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = `<span class="sub">no such name in the book</span>`;
      drop.appendChild(div);
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      div.setAttribute("role", "option");
      div.setAttribute("tabindex", "-1");
      const kindLabel = ({ character: "person", place: "place", article: "article", dictionary: "word" })[r.kind] || "page";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${kindLabel}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        closeDrop();
        const href = r.kind === "dictionary"
          ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
          : `/guide/${r.kind}/${r.slug}`;
        navigate(href);
      });
      drop.appendChild(div);
    }
    // …then the full index, for anything the short list missed.
    const all = document.createElement("div");
    all.className = "opt request";
    all.innerHTML = `<span class="sub">See all ${res.length + 1}+ matches in the glossary</span><span class="kind">📖</span>`;
    all.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      navigate(`/guide/glossary?q=${encodeURIComponent(q)}`);
    });
    drop.appendChild(all);
    // …and always, at the bottom of the list, the open door:
    const req = document.createElement("div");
    req.className = "opt request";
    req.innerHTML = `<span class="sub">Can't find what you want? Give feedback</span><span class="kind">✉️</span>`;
    req.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      navigate(`/guide/request?q=${encodeURIComponent(q)}&type=other`);
    });
    drop.appendChild(req);
  }, 160);
||||||| 883dc17
    closeDrop();
    if (!res.length) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = `<span class="sub">no such name in the book</span>`;
      drop.appendChild(div);
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      const kindLabel = ({ character: "person", place: "place", article: "article", dictionary: "word" })[r.kind] || "page";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${kindLabel}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        closeDrop();
        const href = r.kind === "dictionary"
          ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
          : `/guide/${r.kind}/${r.slug}`;
        navigate(href);
      });
      drop.appendChild(div);
    }
    // …then the full index, for anything the short list missed.
    const all = document.createElement("div");
    all.className = "opt request";
    all.innerHTML = `<span class="sub">See all ${res.length + 1}+ matches in the glossary</span><span class="kind">📖</span>`;
    all.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      navigate(`/guide/glossary?q=${encodeURIComponent(q)}`);
    });
    drop.appendChild(all);
    // …and always, at the bottom of the list, the open door:
    const req = document.createElement("div");
    req.className = "opt request";
    req.innerHTML = `<span class="sub">Can't find what you want? Give feedback</span><span class="kind">✉️</span>`;
    req.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      navigate(`/guide/request?q=${encodeURIComponent(q)}&type=other`);
    });
    drop.appendChild(req);
  }, 160);
    renderSearchResults(res, q);
  }, DEBOUNCE_MS);
});

input.addEventListener("keydown", (e) => {
  const list = opts();
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (!list.length) return;
    e.preventDefault();
    highlight = e.key === "ArrowDown"
      ? (highlight + 1) % list.length
      : (highlight - 1 + list.length) % list.length;
    paintHighlight();
  } else if (e.key === "Enter") {
    e.preventDefault();
    pickOpt(list[highlight] || list[0]);
  } else if (e.key === "Escape") {
    input.value = "";
    closeDrop();
    input.blur();
||||||| f1929f6
// The header search form must never submit — it searches as you type.
document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

// ── Header search ─────────────────────────────────────────────────────────
const input = $("search-input"), drop = $("search-drop");
||||||| fe9b581
const input = $("search-input"), drop = $("search-drop");
const input = $("search-input"), searchDrop = $("search-drop");
let token = 0;
let highlight = -1;
const opts = () => [...searchDrop.querySelectorAll(".opt")];
function paintHighlight() {
  opts().forEach((el, i) => el.classList.toggle("active", i === highlight));
}
function pickOpt(el) {
  if (!el) return;
  el.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
}
function closeSearchDrop() { searchDrop.innerHTML = ""; highlight = -1; }

input.addEventListener("input", () => {
  toggleHeaderClear();
  const q = input.value.trim();
  const t = ++token;
  highlight = -1;
  if (!q) { closeSearchDrop(); return; }
  setTimeout(async () => {
    if (token !== t) return;
    const res = await getJson(`/api/guide/search?q=${encodeURIComponent(q)}`);
    if (token !== t || !Array.isArray(res)) return;
    closeSearchDrop();
    if (!res.length) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = `<span class="sub">no such name in the book</span>`;
      searchDrop.appendChild(div);
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      const kindLabel = ({ character: "person", place: "place", article: "article", dictionary: "word" })[r.kind] || "page";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${kindLabel}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        closeSearchDrop();
        const href = r.kind === "dictionary"
          ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
          : `/guide/${r.kind}/${r.slug}`;
        navigate(href);
      });
      searchDrop.appendChild(div);
    }
    // …then the full index, for anything the short list missed.
    const all = document.createElement("div");
    all.className = "opt request";
    all.innerHTML = `<span class="sub">See all ${res.length + 1}+ matches in the glossary</span><span class="kind">📖</span>`;
    all.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeSearchDrop();
      navigate(`/guide/glossary?q=${encodeURIComponent(q)}`);
    });
    searchDrop.appendChild(all);
    // …and always, at the bottom of the list, the open door:
    const req = document.createElement("div");
    req.className = "opt request";
    req.innerHTML = `<span class="sub">Can't find what you want? Give feedback</span><span class="kind">✉️</span>`;
    req.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeSearchDrop();
      navigate(`/guide/request?q=${encodeURIComponent(q)}&type=other`);
    });
    searchDrop.appendChild(req);
  }, 160);
});
input.addEventListener("keydown", (e) => {
  const list = opts();
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (!list.length) return;
    e.preventDefault();
    highlight = e.key === "ArrowDown"
      ? (highlight + 1) % list.length
      : (highlight - 1 + list.length) % list.length;
    paintHighlight();
  } else if (e.key === "Enter") {
    e.preventDefault();
    pickOpt(list[highlight] || list[0]);
  } else if (e.key === "Escape") {
    input.value = "";
    closeSearchDrop();
    input.blur();
function reset() {
  clearResult();
  for (const side of ["a", "b"]) {
    $(`input-${side}`).value = "";
    state[side] = null;
    $(`card-${side}`).hidden = true;
    $(`hint-${side}`).hidden = false;
  }
  updateCenter();
  history.replaceState(null, "", "/arena");
  document.title = "Westmarch · The Arena";
  $("input-a").focus();
}

// Initialize ARIA attributes for accessible autocomplete
const drop = document.getElementById("search-drop");
drop.setAttribute("aria-hidden", "true");
input.setAttribute("aria-autocomplete", "list");
input.setAttribute("aria-controls", "search-drop");
drop.setAttribute("role", "listbox");

||||||| c6c48c4
const clearBtn = $("search-clear");
function syncClear() { clearBtn.hidden = !input.value.trim(); }
clearBtn.addEventListener("click", () => {
  input.value = "";
  closeDrop();
  syncClear();
  input.focus();
});
input.addEventListener("input", syncClear);

// The clear-search button: a real button so it is reachable from keyboard and
// screen readers — type a word, hit Tab, hit Enter to clear.
const clearBtn = $("search-clear");
function syncSearchClear() { clearBtn.hidden = !input.value.trim(); }
clearBtn.addEventListener("click", () => {
  input.value = "";
  closeDrop();
  syncSearchClear();
  input.focus();
});
input.addEventListener("input", syncSearchClear);
||||||| fe9b581
||||||| 883dc17

input.addEventListener("blur", () => setTimeout(() => closeDrop(), 150));
input.addEventListener("blur", () => setTimeout(() => closeSearchDrop(), 150));

// "/" focuses the search from anywhere.
||||||| f1929f6
// "/" focuses the search from anywhere.
/* ── "/" focuses the first search from anywhere (parity with the guide) ── */
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  e.preventDefault();
  $("input-a").focus();
  $("input-a").select();
});

/* ── Start ── */
// A history row reloads its matchup onto the board. Wired here to keep the
// module graph free of import cycles.
hooks.loadMatchup = (wa, lb) => {
  clearResult();
  pick("a", store.bySlug.get(wa), { setInput: true, quiet: true });
  pick("b", store.bySlug.get(lb), { setInput: true, quiet: true });
};

wireSearchBoxes();
boot();

/* ── Handle famous duel links ────────────────────────────────────── */
document.addEventListener("click", (e) => {
  const link = e.target.closest("a.famous-link");
  if (!link) return;
  
  e.preventDefault();
  const params = new URLSearchParams(link.href.split("?")[1]);
  const pa = params.get("a");
  const pb = params.get("b");
  
  if (pa && store.bySlug.has(pa)) {
    pick("a", store.bySlug.get(pa), { setInput: true, quiet: true });
  }
  if (pb && store.bySlug.has(pb)) {
    pick("b", store.bySlug.get(pb), { setInput: true, quiet: true });
  }
  updateCenter();
  $("input-a").focus();
});
||||||| fe9b581
// ── Start ─────────────────────────────────────────────────────────────────
route();
paintToggle();
// ── Start ─────────────────────────────────────────────────────────────────
route();
paintToggle();