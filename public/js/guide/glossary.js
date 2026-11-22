// ── Glossary of Middle-earth ──────────────────────────────────────────────
// The whole of Middle-earth in one index: every person (with their other
// names), every place, every word the books invented, every article.
// Filter by kind, or type to narrow it — the same search the header box uses.
import { $, content, esc, setTitle, getJson, failed, errorPanel, saveHub, dictLocal, dictNorm, debounce } from "./core.js";

const GLOSS_KINDS = [
  { key: "all", label: "Everything", match: () => true },
  { key: "character", label: "People", match: (e) => e.kind === "character" },
  { key: "place", label: "Places", match: (e) => e.kind === "place" },
  { key: "word", label: "Words", match: (e) => e.kind === "word" },
  { key: "article", label: "Articles", match: (e) => e.kind === "article" },
];
const GLOSS_KIND_LABEL = { character: "person", place: "place", word: "word", article: "article" };
const glossNorm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function prepGloss(e) {
  const hay = glossNorm([e.name, e.sub || "", e.gloss || "", ...(e.aliases || [])].join(" "));
  const letter = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
  return { ...e, _haystack: hay, _letter: letter };
}

||||||| c6c48c4
// Debounce helper
function debounce(fn, ms) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

let glossaryCache = null;
let glossaryPrepared = null;
async function getGlossary() {
  if (glossaryCache) return glossaryCache;
  const d = await getJson("/api/guide/glossary");
  if (!d || failed(d) || !Array.isArray(d)) return null;
  glossaryCache = d;
  return glossaryCache;
}

// ============================================================================
// PERFORMANCE OPTIMIZATION: Cache normalized entries once at load time
// ============================================================================
let normalizedCache = null;

  let cachedAll = null;
  const getAll = () => {
    if (cachedAll) return cachedAll;
    const readerWords = dictLocal().map((w) => ({
      kind: "word", name: w.word, slug: "dictionary",
      href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
      sub: w.origin || "", aliases: [], gloss: w.gloss || "",
      text: glossNorm([w.word, w.origin || "", w.gloss || ""].join(" ")),
      books: "", mine: true,
    }));
    cachedAll = [...entries, ...readerWords]
      .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
    return cachedAll;
  };
||||||| c06022e
  // Words a reader added in this browser are part of their book too.
||||||| c80437b
export async function renderGlossary(presetQuery = "") {
  setTitle("Glossary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the glossary…</p>`;
  const entries = await getGlossary();
  if (!entries) return errorPanel("The glossary");
  saveHub("/guide/glossary", "Glossary of Middle-earth");

  // Pre-process entries: compute normalized search text and first letter once
  const normalizeEntry = (e) => ({
    ...e,
    _normName: glossNorm(e.name),
    _searchText: glossNorm([e.name, e.sub, e.gloss || "", ...(e.aliases || [])].join(" ")),
    _letter: (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase(),
  });

  // Words a reader added in this browser are part of their book too.
function getPreparedGlossary() {
  if (glossaryPrepared) return glossaryPrepared;
  const base = [...glossaryCache];
  const readerWords = dictLocal().map((w) => ({
    kind: "word", name: w.word, slug: "dictionary",
    href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
    sub: w.origin || "", aliases: [], gloss: w.gloss || "",
    books: "", mine: true,
  }));
  glossaryPrepared = [...base, ...readerWords].map(prepGloss)
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
  // Words a reader added in this browser are part of their book too.
||||||| 8f85c97
  // Words a reader added in this browser are part of their book too.
function buildNormalizedCache(entries) {
  // Build reader words entries
  const readerWords = dictLocal().map((w) => ({
    kind: "word", name: w.word, slug: "dictionary",
    href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
    sub: w.origin || "", aliases: [], gloss: w.gloss || "",
    _normName: glossNorm(w.word),
    _searchText: glossNorm([w.word, w.origin || "", w.gloss || ""].join(" ")),
    _letter: (glossNorm(w.word).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase(),
    books: "", mine: true,
  }));
  // Pre-compute normalized values for faster filtering
  const all = [...entries, ...readerWords]
    .map((e) => ({ ...e, _normText: glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" ")) }))
    .sort((a, b) => a._normText.localeCompare(b._normText, "en", { sensitivity: "base" }));
||||||| c80437b
  return glossaryPrepared;
}
||||||| 8f85c97
||||||| c06022e
  // Pre-compute normalized search text for every entry
  const all = [...entries, ...readerWords]
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
  
  // Combine and normalize all entries
  return [...entries, ...readerWords].map((e) => {
    const normName = glossNorm(e.name);
    const normFirst = normName.replace(/[^a-z0-9]/g, "")[0]?.toUpperCase() || "#";
    const normText = glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "));
    return {
      ...e,
      normName,
      normFirst,
      normText,
    };
  });
}
||||||| c80437b
  const all = [...entries, ...readerWords]
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
  const all = [...entries, ...readerWords];
  // Pre-compute normalized search fields and sort once
  for (const e of all) {
    e._normName = glossNorm(e.name);
    e._normSub = glossNorm(e.sub || "");
    e._normGloss = glossNorm(e.gloss || "");
    e._normAliases = glossNorm((e.aliases || []).join(" "));
    e._firstLetter = (e._normName.replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
  }
  all.sort((a, b) => a._normName.localeCompare(b._normName, "en", { sensitivity: "base" }));
||||||| c06022e
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));
    .map(e => ({
      ...e,
      normName: glossNorm(e.name),
      normText: e.text || glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "))
    }))
    .sort((a, b) => a.normName.localeCompare(b.normName, "en", { sensitivity: "base" }));
||||||| c6c48c4
  const all = [...entries, ...readerWords]
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));

export async function renderGlossary(presetQuery = "") {
  setTitle("Glossary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the glossary…</p>`;
  const entries = await getGlossary();
  if (!entries) return errorPanel("The glossary");

  // Build normalized cache once
  normalizedCache = buildNormalizedCache(entries);

  // Words a reader added in this browser are part of their book too.
  const all = normalizedCache
    .sort((a, b) => a.normName.localeCompare(b.normName, "en", { sensitivity: "base" }));

function invalidateGlossary() {
  glossaryCache = null;
  glossaryPrepared = null;
}

export async function renderGlossary(presetQuery = "") {
  setTitle("Glossary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the glossary…</p>`;
  await getGlossary();
  if (!glossaryCache) return errorPanel("The glossary");
  saveHub("/guide/glossary", "Glossary of Middle-earth");

  const all = getPreparedGlossary();

  const counts = { all: getAll().length, character: 0, place: 0, word: 0, article: 0 };
  for (const e of getAll()) counts[e.kind]++;
||||||| c6c48c4
  const counts = { all: all.length, character: 0, place: 0, word: 0, article: 0 };
  for (const e of all) counts[e.kind]++;
  // Build sorted array once
  let sortedEntries = [...entries.map(normalizeEntry), ...readerWords]
    .sort((a, b) => a._normName.localeCompare(b._normName, "en", { sensitivity: "base" }));

  // Track counts per kind for tab labels
  const counts = { all: sortedEntries.length, character: 0, place: 0, word: 0, article: 0 };
  for (const e of sortedEntries) counts[e.kind]++;

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <main class="article gloss-page">
      <p class="kicker">every name, every place, every word</p>
      <h1>Glossary of Middle-earth</h1>
      <p class="desc intro">The whole of the book in one index — the people and their other names, the lands and their older names, the words the books invented, and the articles. Filter by kind, or type to narrow it down.</p>

      <div class="gloss-controls">
        <div class="searchbox" id="gloss-searchbox">
          <label for="gloss-filter" class="visually-hidden">Filter glossary</label>
          <input id="gloss-filter" type="search" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" aria-label="Filter glossary" />
          <button type="button" class="clear-search" id="gloss-clear" aria-label="Clear search" title="Clear search">✕</button>
||||||| c6c48c4
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="clear-search" id="gloss-clear" aria-label="Clear search" title="Clear search">✕</button>
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="clear-search" id="gloss-clear" aria-label="Clear search" title="Clear search" hidden>✕</button>
        </div>
||||||| f1929f6
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="search-with-clear">
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button id="gloss-clear" class="input-clear" type="button" aria-label="Clear search" title="Clear search" hidden>✕</button>
        </div>
||||||| f1929f6
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="searchbox">
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button id="gloss-clear" type="button" class="clear-btn" aria-label="Clear search" title="Clear search">✕</button>
        </div>
||||||| f1929f6
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="field-wrap">
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="field-clear" id="gloss-clear" aria-label="Clear search" title="Clear search">✕</button>
        </div>
||||||| f1929f6
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="input-wrap">
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button id="gloss-clear" class="clear-search" title="Clear search" aria-label="Clear search">×</button>
        </div>
||||||| f1929f6
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="search-with-clear">
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="search-clear" id="gloss-clear" aria-label="Clear filter">✕</button>
        </div>
        <div class="gloss-kinds" role="group" aria-label="Filter by kind">
          ${GLOSS_KINDS.map((k, i) => `<button type="button" class="gloss-kind${i === 0 ? " on" : ""}" data-kind="${k.key}">${k.label} <span class="n">${counts[k.key]}</span></button>`).join("")}
        </div>
      </div>
      <p id="gloss-count" class="quiet"></p>
      <nav id="gloss-letters" class="gloss-letters" aria-label="Jump to letter"></nav>
      <div id="gloss-list" role="listbox" aria-label="Glossary entries"></div>

      <p class="quiet gloss-foot">The words live in the <a href="/guide/dictionary">Dictionary of Middle-earth</a>, where readers may add more.</p>
    </main>`;

  const filterInput = $("gloss-filter");
  const clearBtn = $("gloss-clear");
  const listEl = $("gloss-list");
  const countEl = $("gloss-count");
  const lettersEl = $("gloss-letters");
  const clearBtn = $("gloss-clear");
  const box = $("gloss-searchbox");
||||||| f1929f6
  const clearBtn = $("gloss-clear");
||||||| f1929f6
  const clearBtn = $("gloss-clear");
  let kind = "all";
  let paintScheduled = false;
||||||| f1929f6
  const syncClearBtn = () => { clearBtn.hidden = !filterInput.value.trim(); };
||||||| c6c48c4
  let highlightIdx = -1;
  let entriesRef = [];

  function syncClear() {
    clearBtn.hidden = !filterInput.value.trim();
    box.classList.toggle("has-text", !!filterInput.value);
    clearBtn.hidden = !filterInput.value.trim();
||||||| 883dc17
    box.classList.toggle("has-text", !!filterInput.value);
    const empty = !filterInput.value.trim();
    clearBtn.hidden = empty;
    box.classList.toggle("has-text", !empty);
  }

  function schedulePaint() {
    if (paintScheduled) return;
    paintScheduled = true;
    requestAnimationFrame(() => {
      paintScheduled = false;
      paint();
    });
  }

  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClear();
  });
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  filterInput.addEventListener("input", () => { schedulePaint(); syncClear(); });
||||||| 883dc17
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  const debouncedPaint = debounce(paint, 120);
  filterInput.addEventListener("input", () => { debouncedPaint(); syncClear(); });
||||||| c80437b
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  // Debounced input handler for better performance
  let paintScheduled = false;
  filterInput.addEventListener("input", () => {
    if (!paintScheduled) {
      paintScheduled = true;
      requestAnimationFrame(() => {
        paint();
        syncClear();
        paintScheduled = false;
      });
    }
  });

  // Debounce input for performance
  let paintTimeout = 0;
  filterInput.addEventListener("input", () => {
    clearTimeout(paintTimeout);
    paintTimeout = setTimeout(() => { paint(); syncClear(); }, 150);
  });

  function current(q) {
||||||| f1929f6
  function current() {
    const q = glossNorm(filterInput.value.trim());
  function toggleClear() {
    clearBtn.classList.toggle("visible", filterInput.value.trim().length > 0);
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    toggleClear();
    paint();
    filterInput.focus();
  });

  function syncClearButton() {
    clearBtn.hidden = !filterInput.value;
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    syncClearButton();
    filterInput.focus();
    paint();
  });
  filterInput.addEventListener("input", () => { syncClearButton(); paint(); });
||||||| 8f85c97
  filterInput.addEventListener("input", () => { paint(); syncClear(); });

  // Debounce input for better performance
  let paintTimer = null;
  function schedulePaint() {
    if (paintTimer) clearTimeout(paintTimer);
    paintTimer = setTimeout(() => {
      paint();
      syncClear();
    }, 120);
  }

  filterInput.addEventListener("input", () => { schedulePaint(); });

  function currentCached() {
    const q = glossNorm(filterInput.value.trim());
    const kf = GLOSS_KINDS.find((k) => k.key === kind).match;
    return getAll().filter((e) => {
      if (!kf(e)) return false;
      if (!q) return true;
      return e.normText.includes(q);
||||||| c80437b
      const hay = glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "));
      return hay.includes(q);
      // Use pre-computed normalized fields for fast filtering
      return e._normName.includes(q) || e._normSub.includes(q) || e._normGloss.includes(q) || e._normAliases.includes(q);
||||||| c06022e
      const hay = glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "));
      return hay.includes(q);
      return e.normText.includes(q);
    });
||||||| c06022e
    return all.filter((e) => {
||||||| c80437b
    return all.filter((e) => {
    return getPreparedGlossary().filter((e) => {
      if (!kf(e)) return false;
      if (!q) return true;
      return e._haystack.includes(q);
    });
    return q
      ? all.filter((e) => kf(e) && e._normText.includes(q))
      : all.filter(kf);
  }
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });

  function current() {
    const q = glossNorm(filterInput.value.trim());
    const kf = GLOSS_KINDS.find((k) => k.key === kind).match;
    return all.filter((e) => {
      if (!kf(e)) return false;
      if (!q) return true;
      const hay = glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "));
      return hay.includes(q);
    });
  }

  function paint() {
    const shown = current(glossNorm(filterInput.value.trim()));
||||||| c6c48c4
    const shown = current();
    const shown = current();
    entriesRef = shown;
||||||| 8f85c97
    const shown = current();
    const shown = currentCached();
    const q = filterInput.value.trim();
||||||| c6c48c4
    const shown = current();
    const q = filterInput.value.trim();
    const q = glossNorm(filterInput.value.trim());
    const kf = GLOSS_KINDS.find((k) => k.key === kind).match;
    
    let shown;
    if (!q) {
      shown = sortedEntries.filter(kf);
    } else {
      // Filter using pre-computed normalized search text
      shown = sortedEntries.filter((e) => kf(e) && e._searchText.includes(q));
    }
    
    countEl.textContent = q
      ? `${shown.length} entr${shown.length === 1 ? "y" : "ies"} for "${q}"`
||||||| c6c48c4
      ? `${shown.length} entr${shown.length === 1 ? "y" : "ies"} for “${q}”`
      ? `${shown.length} entr${shown.length === 1 ? "y" : "ies"} for “${filterInput.value.trim()}”`
      : `${shown.length} entries in the glossary`;

    // Letter rail — only letters that actually have entries.
    const letters = [...new Set(shown.map((e) => e._letter))].sort();
||||||| 8f85c97
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    const letters = [...new Set(shown.map((e) => e.normFirst).sort())];
||||||| c80437b
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    const letters = [...new Set(shown.map((e) => e._firstLetter))].sort();
||||||| c06022e
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    const letters = [...new Set(shown.map((e) => (e.normName.replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
||||||| c6c48c4
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    const letters = [...new Set(shown.map((e) => e._letter))].sort();
    lettersEl.innerHTML = letters.map((L) => `<a href="#gloss-${L}">${esc(L)}</a>`).join("");

    let letter = null, html = "";
    for (const e of shown) {
      const L = e._letter;
||||||| c6c48c4
    for (const e of shown) {
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
    for (let i = 0; i < shown.length; i++) {
      const e = shown[i];
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
||||||| 8f85c97
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      const L = e.normFirst;
||||||| c80437b
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      const L = e._firstLetter;
||||||| c06022e
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      const L = (e.normName.replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      if (L !== letter) {
        letter = L;
||||||| c6c48c4
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      if (L !== letter) {
        letter = L;
      if (e._letter !== letter) {
        letter = e._letter;
        html += `<h3 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h3>`;
||||||| e2331f5
        html += `<h3 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h3>`;
        html += `<h2 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h2>`;
      }
      const aliases = (e.aliases || []).filter((a) => a.length > 1).slice(0, 5);
      const akas = aliases.length ? `<span class="gloss-aka">also ${aliases.map(esc).join(" · ")}</span>` : "";
      html += `<div class="gloss-entry" role="option" id="gloss-opt-${i}" tabindex="-1">` +
        `<a class="gloss-name" href="${esc(e.href)}">${esc(e.name)}</a>` +
        `<span class="gloss-kind-tag">${GLOSS_KIND_LABEL[e.kind]}</span>` +
        (e.sub ? `<span class="gloss-sub">${esc(e.sub)}</span>` : "") +
        (akas ? akas : "") +
        (e.gloss ? `<span class="gloss-def">${esc(e.gloss)}</span>` : "") +
        `</div>`;
    }
    listEl.innerHTML = html || `<p class="quiet">Nothing under that name. <a href="/guide/request">Ask the book-keepers for it.</a></p>`;
    syncClearBtn();
||||||| f1929f6
    toggleClear();
||||||| c6c48c4
    highlightIdx = -1;
  }

||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", paint);
  clearBtn.addEventListener("click", () => { filterInput.value = ""; filterInput.focus(); paint(); });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  const clearBtn = $("gloss-clear");
  function toggleClear() { clearBtn.hidden = !filterInput.value.trim(); }
  filterInput.addEventListener("input", () => { paint(); toggleClear(); });
  clearBtn.addEventListener("click", () => { filterInput.value = ""; toggleClear(); filterInput.focus(); paint(); });

||||||| c6c48c4
  function setHighlight(idx) {
    const opts = listEl.querySelectorAll(".gloss-entry");
    if (!opts.length) return;
    opts.forEach((el, i) => el.classList.toggle("active", i === idx));
    if (idx >= 0 && idx < opts.length) {
      opts[idx].scrollIntoView({ block: "nearest" });
      filterInput.setAttribute("aria-activedescendant", `gloss-opt-${idx}`);
    } else {
      filterInput.removeAttribute("aria-activedescendant");
    }
  }

  filterInput.addEventListener("keydown", (e) => {
    const opts = listEl.querySelectorAll(".gloss-entry");
    if (!opts.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      highlightIdx = (highlightIdx + 1) % opts.length;
      setHighlight(highlightIdx);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      highlightIdx = (highlightIdx - 1 + opts.length) % opts.length;
      setHighlight(highlightIdx);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const active = listEl.querySelector(".gloss-entry.active");
      if (active) {
        const link = active.querySelector(".gloss-name");
        if (link) link.click();
      }
    } else if (e.key === "Escape") {
      filterInput.value = "";
      filterInput.blur();
      paint();
      syncClear();
    }
  });

  // Click on an entry navigates (delegated)
  listEl.addEventListener("click", (e) => {
    const entry = e.target.closest(".gloss-entry");
    if (!entry) return;
    const link = entry.querySelector(".gloss-name");
    if (link) link.click();
  });

||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { $("gloss-clear").hidden = !filterInput.value.trim(); paint(); });
||||||| c6c48c4
  // Debounced paint for input
  const debouncedPaint = debounce(() => { paint(); syncClear(); }, 80);
  filterInput.addEventListener("input", debouncedPaint);

  for (const btn of document.querySelectorAll(".gloss-kind")) {
    btn.addEventListener("click", () => {
      kind = btn.dataset.kind;
      for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b === btn);
      paint();
    });
  }

  paint();
  syncClear();
||||||| f1929f6
  syncClearBtn();
||||||| f1929f6
  syncClearButton();
||||||| f1929f6
  $("gloss-clear").hidden = !filterInput.value.trim();
  $("gloss-clear").addEventListener("click", () => {
    filterInput.value = "";
    $("gloss-clear").hidden = true;
    filterInput.focus();
    paint();
  });
  if (presetQuery) filterInput.focus();
}