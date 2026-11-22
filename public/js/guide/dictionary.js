// ── Dictionary of Middle-earth ────────────────────────────────────────────
// Every word the books invented — searchable, and extendable: readers add
// their own words, which go to the server's database where it is writable
// (local) and into this browser's storage where it is not (the read-only
// serverless build).
import { $, content, esc, setTitle, getJson, errorPanel, saveHub, DICT_LS_KEY, dictNorm, dictLocal, debounce } from "./core.js";

let debounceTimer = null;
let lastQuery = "";
let cachedWords = null;
let sortedWords = null;

function getSortedWords() {
  if (!sortedWords) {
    sortedWords = [...cachedWords, ...dictLocal()].sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  }
  return sortedWords;
}

function invalidateSortedWords() {
  sortedWords = null;
}

async function fetchDictionary(query = "") {
  const url = query ? `/api/guide/dictionary?q=${encodeURIComponent(query)}` : "/api/guide/dictionary";
  const data = await getJson(url);
  if (!Array.isArray(data)) return null;
  return data;
}

// Debounce helper
function debounce(fn, ms) {
  let timer = 0;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

// Debounce helper: only call fn after waiting `delay` ms since last invocation.
function debounce(fn, delay) {
  let timer = null;
  return (...args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timer = null; fn(...args); }, delay);
  };
}

let cachedSorted = null;
let lastWordCount = 0;

// Get sorted dictionary entries, caching the result.
function getSortedEntries(bookWords) {
  const localWords = dictLocal();
  const wordCount = bookWords.length + localWords.length;

  // Only re-sort if the word count changed
  if (cachedSorted && wordCount === lastWordCount) {
    return cachedSorted;
  }

  const merged = localWords.length ? [...bookWords, ...localWords] : bookWords;
  cachedSorted = merged.sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  lastWordCount = wordCount;
  return cachedSorted;
}

// Invalidate cache when dictionary changes (new word added)
function invalidateDictCache() {
  cachedSorted = null;
  lastWordCount = 0;
}

export async function renderDictionary(presetQuery = "") {
  setTitle("Dictionary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the dictionary…</p>`;
  const data = await getJson("/api/guide/dictionary");
  if (!Array.isArray(data)) return errorPanel("The dictionary");
  const bookWords = data;
  let cachedSorted = null;
||||||| c6c48c4
  const data = await getJson("/api/guide/dictionary");
  if (!Array.isArray(data)) return errorPanel("The dictionary");
  const bookWords = data;
  const bookWords = await fetchDictionary();
  if (!bookWords) return errorPanel("The dictionary");
  cachedWords = bookWords;
  sortedWords = null; // Reset sorted cache

  const all = () => {
    if (!cachedSorted) cachedSorted = [...bookWords, ...dictLocal()]
      .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
    return cachedSorted;
  };
||||||| c06022e
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  // Pre-compute normalized values for faster filtering
  const localWords = dictLocal();
  const entries = [...bookWords, ...localWords]
    .map((d) => ({ ...d, _normWord: dictNorm(d.word), _normGloss: dictNorm(d.gloss || ""), _normOrigin: dictNorm(d.origin || "") }))
    .sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));
||||||| c80437b
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  function prep(d) {
    const nw = dictNorm(d.word || "");
    const ng = dictNorm(d.gloss || "");
    const no = dictNorm(d.origin || "");
    return {
      ...d,
      _normWord: nw,
      _haystack: `${nw} ${ng} ${no}`,
      _letter: nw.replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?",
    };
  }

  let sortedCache = null;
  function getSorted() {
    if (!sortedCache) {
      sortedCache = [...bookWords, ...dictLocal()]
        .map(prep)
        .sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));
    }
    return sortedCache;
  }
  function invalidateCache() { sortedCache = null; }
||||||| c80437b
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  // Pre-compute normalized words and sort once
  const buildAll = () => {
    const combined = [...bookWords, ...dictLocal()];
    for (const w of combined) {
      w._normWord = dictNorm(w.word);
      w._normGloss = dictNorm(w.gloss || "");
      w._normOrigin = dictNorm(w.origin || "");
      w._firstLetter = (w._normWord.replace(/[^a-z]/g, "")[0] || "?").toUpperCase();
    }
    combined.sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));
    return combined;
  };
  let allEntries = buildAll();
||||||| c06022e
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  // Pre-compute normalized fields for fast filtering
  const enhance = (d) => ({
    ...d,
    normWord: dictNorm(d.word),
    normGloss: dictNorm(d.gloss),
    normOrigin: dictNorm(d.origin || "")
  });
  const bookWordsEnhanced = bookWords.map(enhance);

  // Cache the sorted combined array; invalidate when local additions change
  let cachedSorted = null;
  let cachedLocalLength = -1;
  const all = () => {
    const local = dictLocal();
    if (local.length === cachedLocalLength && cachedSorted) return cachedSorted;
    const enhancedLocal = local.map(enhance);
    cachedSorted = [...bookWordsEnhanced, ...enhancedLocal]
      .sort((a, b) => a.normWord.localeCompare(b.normWord, "en", { sensitivity: "base" }));
    cachedLocalLength = local.length;
    return cachedSorted;
  };
||||||| c6c48c4
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  const all = getSortedWords;
||||||| c6c48c4
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
  // Pre-compute normalized values for book words to avoid repeated normalization
  const normalizeEntry = (d) => ({
    ...d,
    _normWord: dictNorm(d.word),
    _normGloss: dictNorm(d.gloss || ""),
    _normOrigin: dictNorm(d.origin || ""),
    _letter: (dictNorm(d.word).replace(/[^a-z]/g, "")[0] || "?").toUpperCase(),
  });

  // Build the combined sorted list once, then update incrementally
  let sortedEntries = [...bookWords.map(normalizeEntry), ...dictLocal().map(normalizeEntry)]
    .sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));

  function rebuildSorted() {
    sortedEntries = [...bookWords.map(normalizeEntry), ...dictLocal().map(normalizeEntry)]
      .sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));
  }

||||||| c6c48c4
  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));

  setTitle("Dictionary of Middle-earth");
  saveHub("/guide/dictionary", "Dictionary of Middle-earth");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <main class="article dict-page">
      <p class="kicker">the words the books invented</p>
      <h1>Dictionary of Middle-earth</h1>
      <p class="desc intro">Every name here is Tolkien's own coinage — things, peoples, languages, plants and sayings that exist in no other book. Persons and places have their own pages (find them all in the <a href="/guide/glossary">Glossary</a>); this is for the rest of the vocabulary. And like any good dictionary, it can grow: add a word of the books below.</p>
      <div class="dict-filter-wrap">
        <label for="dict-filter" class="visually-hidden">Search the dictionary</label>
        <input id="dict-filter" type="search" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" aria-label="Search the dictionary" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="search-with-clear">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="input-clear" type="button" aria-label="Clear search" title="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-search">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-search-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-search-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" type="button" class="dict-clear" aria-label="Clear search" title="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button type="button" class="clear-btn" id="dict-clear" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="searchbox">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" type="button" class="clear-btn" aria-label="Clear search" title="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="search-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button type="button" id="dict-clear" class="search-clear" aria-label="Clear search" title="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="field-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button type="button" class="field-clear" id="dict-clear" aria-label="Clear search" title="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="input-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="clear-search" title="Clear search" aria-label="Clear search">×</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="search-with-clear">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button type="button" class="search-clear" id="dict-clear" aria-label="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-search-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>×</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-search-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" title="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕ clear</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search">✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
||||||| f1929f6
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
      <div class="dict-filter-row">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" type="button" class="ghost-btn" title="Clear search" aria-label="Clear search">✕</button>
      </div>
      <p id="dict-count" class="quiet"></p>
      <div id="dict-list"></div>
      <details class="dict-add">
        <summary>Add a word of the books</summary>
        <form id="dict-form">
          <label for="dict-word" class="visually-hidden">The word</label>
          <input id="dict-word" name="word" type="text" placeholder="The word — e.g. smial" maxlength="60" required aria-label="The word" />
          <label for="dict-origin" class="visually-hidden">Its language</label>
          <input id="dict-origin" name="origin" type="text" placeholder="Its language, if known — e.g. Sindarin" maxlength="40" aria-label="Its language" />
          <label for="dict-gloss" class="visually-hidden">What it means</label>
          <textarea id="dict-gloss" name="gloss" rows="2" placeholder="What it means, as the book explains it…" maxlength="400" required aria-label="What it means"></textarea>
          <button type="submit" class="retry-btn">Ink it in</button>
          <p id="dict-add-note" class="quiet"></p>
        </form>
      </details>
    </main>`;

  const filterInput = $("dict-filter");
  const clearBtn = $("dict-clear");
  const listEl = $("dict-list");
  const countEl = $("dict-count");
  const clearBtn = $("dict-clear");
  const syncClearBtn = () => { clearBtn.hidden = !filterInput.value.trim(); };

  function syncClear() { clearBtn.hidden = !filterInput.value.trim(); }

  let paintScheduled = false;
  function schedulePaint() {
    if (paintScheduled) return;
    paintScheduled = true;
    requestAnimationFrame(() => {
      paintScheduled = false;
      paint();
    });
  }

  const clearBtn = $("dict-clear");
||||||| f1929f6
  function syncClearBtn() {
    const visible = filterInput.value.trim().length > 0;
    clearBtn.hidden = !visible;
  }

  clearBtn.hidden = !filterInput.value;
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    clearBtn.hidden = true;
    paint();
    filterInput.focus();
  });
||||||| f1929f6
  const clearBtn = $("dict-clear");

  function toggleClear() {
    clearBtn.classList.toggle("visible", filterInput.value.trim().length > 0);
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    toggleClear();
    paint();
    filterInput.focus();
  });
||||||| f1929f6
  const clearBtn = $("dict-clear");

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

  const clearBtn = $("dict-clear");
  function syncClearBtn() {
    clearBtn.hidden = !filterInput.value;
  }
||||||| f1929f6
  const clearBtn = $("dict-clear");

  function syncClearBtn() {
    clearBtn.hidden = !filterInput.value.trim();
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClearBtn();
  });
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });

||||||| 8f85c97
  // ============================================================================
  // PERFORMANCE OPTIMIZATION: Cache normalized entries to avoid re-normalizing
  // on every filter keystroke. Only invalidate when word data changes.
  // ============================================================================
  let dictNormalizedCache = null;
  let dictCacheDirty = true;

  function getNormalizedDict() {
    if (dictCacheDirty || !dictNormalizedCache) {
      dictNormalizedCache = all().map((d) => ({
        original: d,
        normWord: dictNorm(d.word),
        normGloss: dictNorm(d.gloss || ""),
        normOrigin: dictNorm(d.origin || ""),
        firstLetter: dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?",
      }));
      dictCacheDirty = false;
    }
    return dictNormalizedCache;
  }

  // Invalidate cache when dictionary is modified
  function invalidateDictCache() {
    dictCacheDirty = true;
    dictNormalizedCache = null;
  }

  function syncClearBtn() {
    const empty = !filterInput.value.trim();
    clearBtn.hidden = empty;
    clearBtn.setAttribute("aria-hidden", String(empty));
  }

  function paint() {
    const q = dictNorm(filterInput.value.trim());
    const shown = q
      ? entries.filter((d) => d._normWord.includes(q) || d._normGloss.includes(q) || d._normOrigin.includes(q))
      : entries;
||||||| c80437b
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    const allEntries = getSorted();
    const entries = q ? allEntries.filter((d) => d._haystack.includes(q)) : allEntries;
||||||| 8f85c97
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    const entries = getNormalizedDict().filter((d) => !q || d.normWord.includes(q) || d.normGloss.includes(q) || d.normOrigin.includes(q));
||||||| c80437b
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    const entries = allEntries.filter((d) => !q || d._normWord.includes(q) || d._normGloss.includes(q) || d._normOrigin.includes(q));
||||||| c06022e
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    const entries = all().filter((d) => !q || d.normWord.includes(q) || d.normGloss.includes(q) || d.normOrigin.includes(q));
||||||| c6c48c4
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    let entries;
    if (!q) {
      entries = sortedEntries;
    } else {
      // Filter using pre-computed normalized values
      entries = sortedEntries.filter((d) => d._normWord.includes(q) || d._normGloss.includes(q) || d._normOrigin.includes(q));
    }
||||||| c6c48c4
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    const entries = getSortedEntries(bookWords).filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    countEl.textContent = q
      ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for "${filterInput.value.trim()}"`
      : `${entries.length} words in the book`;
||||||| c06022e
      ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for “${filterInput.value.trim()}”`
||||||| 8f85c97
      ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for “${filterInput.value.trim()}”`
      ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for "${filterInput.value.trim()}"`
      : `${entries.length} words in the book`;
      ? `${shown.length} word${shown.length === 1 ? "" : "s"} found for "${filterInput.value.trim()}"`
      : `${shown.length} words in the book`;
    let letter = null, html = "";
    for (const d of shown) {
      const L = d._normWord.replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
||||||| c80437b
    for (const d of entries) {
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
    for (const d of entries) {
      const L = d._letter;
||||||| 8f85c97
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      const L = d.firstLetter;
||||||| c80437b
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      const L = d._firstLetter;
||||||| c06022e
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      const L = d.normWord.replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      if (L !== letter) { letter = L; html += `<h3 class="dict-letter">${L}</h3>`; }
      const badges = (d.original.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.original.origin ? `<span class="dict-origin">${esc(d.original.origin)}</span>` : "";
      const mine = d.original.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.original.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(d.original.gloss)}</div></div>`;
||||||| c6c48c4
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      if (L !== letter) { letter = L; html += `<h3 class="dict-letter">${L}</h3>`; }
||||||| e2331f5
      if (L !== letter) { letter = L; html += `<h3 class="dict-letter">${L}</h3>`; }
      if (L !== letter) { letter = L; html += `<h2 class="dict-letter">${L}</h2>`; }
      const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.origin ? `<span class="dict-origin">${esc(d.origin)}</span>` : "";
      const mine = d.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(d.gloss)}</div></div>`;
      if (d._letter !== letter) { letter = d._letter; html += `<h3 class="dict-letter">${letter}</h3>`; }
      const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.origin ? `<span class="dict-origin">${esc(d.origin)}</span>` : "";
      const mine = d.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(d.gloss)}</div></div>`;
    }
    listEl.innerHTML = html || `<p class="quiet">No such word yet — you could add it below.</p>`;
    syncClearBtn();
||||||| f1929f6
    clearBtn.hidden = !filterInput.value.trim();
||||||| f1929f6
    if (clearBtn) clearBtn.hidden = !filterInput.value.trim();
||||||| f1929f6
    toggleClear();
||||||| f1929f6
    clearBtn.hidden = !filterInput.value.trim();
  }
  
  // Debounce the filter input to avoid re-rendering on every keystroke
  let filterTimer = 0;
  filterInput.addEventListener("input", () => {
    clearTimeout(filterTimer);
    filterTimer = setTimeout(() => { paint(); syncClear(); }, 120);
  });
||||||| c06022e
  filterInput.addEventListener("input", () => { paint(); syncClear(); });

  // Debounce input for performance
  let paintTimeout = 0;
  filterInput.addEventListener("input", () => {
    clearTimeout(paintTimeout);
    paintTimeout = setTimeout(() => { paint(); syncClear(); }, 150);
  });
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  filterInput.addEventListener("input", () => { schedulePaint(); syncClear(); });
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
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  filterInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    syncClear();
    debounceTimer = setTimeout(async () => {
      const query = filterInput.value.trim();
      if (query === lastQuery) return;
      lastQuery = query;
      
      if (query) {
        // Server-side filtering
        const data = await fetchDictionary(query);
        if (!data) return;
        cachedWords = data;
        invalidateSortedWords();
      } else {
        // Empty query - reload full dictionary
        const data = await fetchDictionary();
        if (!data) return;
        cachedWords = data;
        invalidateSortedWords();
      }
      paint();
    }, 150);
  });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    lastQuery = "";
    syncClear();
    filterInput.focus();
    // Reload full dictionary
    fetchDictionary().then(data => {
      if (data) { cachedWords = data; paint(); }
    });
  });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", paint);
  clearBtn.addEventListener("click", () => { filterInput.value = ""; filterInput.focus(); paint(); });
||||||| f1929f6
  clearBtn.addEventListener("click", () => { filterInput.value = ""; filterInput.focus(); paint(); });
  filterInput.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !filterInput.value.trim()) return;
    filterInput.value = "";
    paint();
  });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  function updateClearBtn() {
    clearBtn.hidden = !filterInput.value.trim();
  }
  filterInput.addEventListener("input", () => { paint(); updateClearBtn(); });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    updateClearBtn();
    filterInput.focus();
    paint();
  });
  updateClearBtn();
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  const clearBtn = $("dict-clear");
  function syncClearBtn() { clearBtn.hidden = !filterInput.value.trim(); }
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });
  clearBtn.addEventListener("click", () => { filterInput.value = ""; filterInput.focus(); paint(); syncClearBtn(); });
  filterInput.addEventListener("focus", syncClearBtn);
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClearBtn();
  });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { clearBtn.hidden = !filterInput.value; paint(); });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  const clearBtn = $("dict-clear");
  function toggleClear() { clearBtn.hidden = !filterInput.value.trim(); }
  filterInput.addEventListener("input", () => { paint(); toggleClear(); });
  clearBtn.addEventListener("click", () => { filterInput.value = ""; toggleClear(); filterInput.focus(); paint(); });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { paint(); if (clearBtn) clearBtn.hidden = !filterInput.value.trim(); });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    if (clearBtn) clearBtn.hidden = true;
    paint();
    filterInput.focus();
  });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { $("dict-clear").hidden = !filterInput.value.trim(); paint(); });

  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    clearBtn.hidden = true;
    paint();
    filterInput.focus();
  });
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });

  // Debounced paint for input
  const debouncedPaint = debounce(() => { paint(); syncClear(); }, 80);
  filterInput.addEventListener("input", debouncedPaint);
||||||| c6c48c4
  filterInput.addEventListener("input", () => { paint(); syncClear(); });

  // Debounce paint to ~150ms - prevents jank on fast typing
  const debouncedPaint = debounce(() => { paint(); syncClear(); }, 150);
  filterInput.addEventListener("input", debouncedPaint);
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    paint();
    syncClearBtn();
    filterInput.focus();
  });
  syncClearBtn();
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  const clearBtn = $("dict-clear");
  function syncClearBtn() {
    const visible = filterInput.value.trim().length > 0;
    clearBtn.hidden = !visible;
  }
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClearBtn();
  });
  syncClearBtn();
||||||| f1929f6
  filterInput.addEventListener("input", paint);
||||||| f1929f6
  filterInput.addEventListener("input", paint);

  function updateClearBtn() {
    clearBtn.hidden = !filterInput.value.trim();
  }

  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    updateClearBtn();
    filterInput.focus();
    paint();
  });

  filterInput.addEventListener("input", () => {
    paint();
    updateClearBtn();
  });

  // The clear button appears when there is text to wipe.
  const clearBtn = $("dict-clear");
  function updateClearBtn() {
    clearBtn.hidden = !filterInput.value.trim();
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    paint();
    updateClearBtn();
    filterInput.focus();
  });
  filterInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && filterInput.value.trim()) {
      filterInput.value = "";
      paint();
      updateClearBtn();
    }
  });
  updateClearBtn();
||||||| f1929f6
  filterInput.addEventListener("input", paint);
  filterInput.addEventListener("input", () => { paint(); syncClearBtn(); });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClearBtn();
  });

  $("dict-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const note = $("dict-add-note");
    const word = f.word.value.trim(), gloss = f.gloss.value.trim(), origin = f.origin.value.trim();
    if (!word || !gloss) return;
    const normWord = dictNorm(word);
    if (entries.some((d) => d._normWord === normWord)) {
      note.textContent = `"${word}" is already in the dictionary.`;
||||||| c80437b
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
||||||| c80437b
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
    if (allEntries.some((d) => d._normWord === dictNorm(word))) {
||||||| c6c48c4
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
    const normWord = dictNorm(word);
    if (sortedEntries.some((d) => d._normWord === normWord)) {
      note.textContent = `“${word}” is already in the dictionary.`;
    if (getSorted().some((d) => d._normWord === dictNorm(word))) {
      note.textContent = `“${word}” is already in the dictionary.`;
||||||| 8f85c97
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
||||||| c06022e
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
    const normWord = dictNorm(word);
    if (all().some((d) => d.normWord === normWord)) {
      note.textContent = `“${word}” is already in the dictionary.`;
    if (getNormalizedDict().some((d) => d.normWord === dictNorm(word))) {
      note.textContent = `"${word}" is already in the dictionary.`;
      f.reset();
||||||| c6c48c4
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
      note.textContent = `“${word}” is already in the dictionary.`;
    if (getSortedEntries(bookWords).some((d) => dictNorm(d.word) === dictNorm(word))) {
      note.textContent = `"${word}" is already in the dictionary.`;
      return;
    }
    note.textContent = "Writing…";
    try {
      const r = await fetch("/api/guide/dictionary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ word, gloss, origin }),
      });
      const body = await r.json().catch(() => null);
      if (r.ok && body && body.word) {
        bookWords.push(body);
        entries.push({ ...body, _normWord: dictNorm(body.word), _normGloss: dictNorm(body.gloss || ""), _normOrigin: dictNorm(body.origin || "") });
        entries.sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));
        note.textContent = `"${word}" is inked into the book's dictionary.`;
||||||| c80437b
||||||| c80437b
        // Rebuild sorted entries with new word
        allEntries = buildAll();
        note.textContent = `“${word}” is inked into the book's dictionary.`;
        invalidateCache();
        note.textContent = `“${word}” is inked into the book's dictionary.`;
||||||| 8f85c97
        note.textContent = `“${word}” is inked into the book's dictionary.`;
        note.textContent = `"${word}" is inked into the book's dictionary.`;
||||||| c6c48c4
        bookWords.push(body);
        note.textContent = `“${word}” is inked into the book's dictionary.`;
        cachedWords.push(body);
        invalidateSortedWords();
        note.textContent = `"${word}" is inked into the book's dictionary.`;
||||||| c6c48c4
        note.textContent = `“${word}” is inked into the book's dictionary.`;
        invalidateDictCache();
        note.textContent = `"${word}" is inked into the book's dictionary.`;
        f.reset();
        invalidateDictCache();
      } else {
        throw new Error(body?.error || "could not write");
      }
    } catch {
      // The library is read-only (serverless build) — keep it in this browser.
      const local = dictLocal();
      local.push({ word, gloss, origin, books: [], source: "reader" });
      localStorage.setItem(DICT_LS_KEY, JSON.stringify(local));
      note.textContent = `The library is locked tonight — "${word}" is kept in this browser's copy of the book.`;
||||||| c80437b
||||||| c80437b
      // Rebuild sorted entries with new local word
      allEntries = buildAll();
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
      invalidateCache();
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
||||||| 8f85c97
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
      note.textContent = `The library is locked tonight — "${word}" is kept in this browser's copy of the book.`;
||||||| c6c48c4
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
      invalidateDictCache();
      note.textContent = `The library is locked tonight — "${word}" is kept in this browser's copy of the book.`;
      f.reset();
      invalidateDictCache();
    }
    rebuildSorted();
    paint();
||||||| c80437b
    toggleClear();
    syncClear();
||||||| 8f85c97
    toggleClear();
    syncClear();
||||||| c80437b
    toggleClear();
    syncClear();
||||||| c6c48c4
    toggleClear();
    syncClear();
||||||| c6c48c4
    toggleClear();
    syncClear();
||||||| c6c48c4
    toggleClear();
    syncClear();
  });

  syncClearBtn();
  paint();
  syncClear();
||||||| f1929f6
  syncClearBtn();
||||||| f1929f6
  syncClearBtn();
||||||| f1929f6
  syncClearBtn();
||||||| f1929f6
  syncClearButton();
||||||| f1929f6
  $("dict-clear").hidden = !filterInput.value.trim();
  $("dict-clear").addEventListener("click", () => {
    filterInput.value = "";
    $("dict-clear").hidden = true;
    filterInput.focus();
    paint();
  });
||||||| f1929f6
  updateClearBtn();
||||||| f1929f6
  syncClearBtn();
  if (presetQuery) filterInput.focus();
}