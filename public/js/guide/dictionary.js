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
  const bookWords = await fetchDictionary();
  if (!bookWords) return errorPanel("The dictionary");
  cachedWords = bookWords;
  sortedWords = null; // Reset sorted cache

  // Pre-compute normalized values for faster filtering
  const localWords = dictLocal();
  const entries = [...bookWords, ...localWords]
    .map((d) => ({ ...d, _normWord: dictNorm(d.word), _normGloss: dictNorm(d.gloss || ""), _normOrigin: dictNorm(d.origin || "") }))
    .sort((a, b) => a._normWord.localeCompare(b._normWord, "en", { sensitivity: "base" }));

  setTitle("Dictionary of Middle-earth");
  saveHub("/guide/dictionary", "Dictionary of Middle-earth");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article dict-page">
      <p class="kicker">the words the books invented</p>
      <h1>Dictionary of Middle-earth</h1>
      <p class="desc intro">Every name here is Tolkien's own coinage — things, peoples, languages, plants and sayings that exist in no other book. Persons and places have their own pages (find them all in the <a href="/guide/glossary">Glossary</a>); this is for the rest of the vocabulary. And like any good dictionary, it can grow: add a word of the books below.</p>
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" hidden>✕</button>
      </div>
      <p id="dict-count" class="quiet"></p>
      <div id="dict-list"></div>
      <details class="dict-add">
        <summary>Add a word of the books</summary>
        <form id="dict-form">
          <input name="word" type="text" placeholder="The word — e.g. smial" maxlength="60" required />
          <input name="origin" type="text" placeholder="Its language, if known — e.g. Sindarin" maxlength="40" />
          <textarea name="gloss" rows="2" placeholder="What it means, as the book explains it…" maxlength="400" required></textarea>
          <button type="submit" class="retry-btn">Ink it in</button>
          <p id="dict-add-note" class="quiet"></p>
        </form>
      </details>
    </div>`;

  const filterInput = $("dict-filter");
  const clearBtn = $("dict-clear");
  const listEl = $("dict-list");
  const countEl = $("dict-count");

  function syncClear() { clearBtn.hidden = !filterInput.value.trim(); }

  function paint() {
    const q = dictNorm(filterInput.value.trim());
    const shown = q
      ? entries.filter((d) => d._normWord.includes(q) || d._normGloss.includes(q) || d._normOrigin.includes(q))
      : entries;
    countEl.textContent = q
      ? `${shown.length} word${shown.length === 1 ? "" : "s"} found for "${filterInput.value.trim()}"`
      : `${shown.length} words in the book`;
    let letter = null, html = "";
    for (const d of shown) {
      const L = d._normWord.replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      if (L !== letter) { letter = L; html += `<h3 class="dict-letter">${L}</h3>`; }
      const badges = (d.original.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.original.origin ? `<span class="dict-origin">${esc(d.original.origin)}</span>` : "";
      const mine = d.original.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.original.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(d.original.gloss)}</div></div>`;
    }
    listEl.innerHTML = html || `<p class="quiet">No such word yet — you could add it below.</p>`;
  }

  // Debounce input for performance
  let paintTimeout = 0;
  filterInput.addEventListener("input", () => {
    clearTimeout(paintTimeout);
    paintTimeout = setTimeout(() => { paint(); syncClear(); }, 150);
  });
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    paint();
    syncClear();
    filterInput.focus();
    // Reload full dictionary
    fetchDictionary().then(data => {
      if (data) { cachedWords = data; paint(); }
    });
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
      f.reset();
      invalidateDictCache();
    }
    rebuildSorted();
    paint();
  });

  paint();
  syncClear();
  if (presetQuery) filterInput.focus();
}
