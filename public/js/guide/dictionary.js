// ── Dictionary of Middle-earth ────────────────────────────────────────────
// Every word the books invented — searchable, and extendable: readers add
// their own words, which go to the server's database where it is writable
// (local) and into this browser's storage where it is not (the read-only
// serverless build).
import { $, content, esc, setTitle, getJson, errorPanel, saveHub, DICT_LS_KEY, dictNorm, dictLocal } from "./core.js";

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

export async function renderDictionary(presetQuery = "") {
  setTitle("Dictionary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the dictionary…</p>`;
  const bookWords = await fetchDictionary();
  if (!bookWords) return errorPanel("The dictionary");
  cachedWords = bookWords;
  sortedWords = null; // Reset sorted cache

  const all = getSortedWords;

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
    const entries = all().filter((d) => !q || dictNorm(d.word).includes(q) || dictNorm(d.gloss).includes(q) || dictNorm(d.origin).includes(q));
    countEl.textContent = q
      ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for “${filterInput.value.trim()}”`
      : `${entries.length} words in the book`;
    let letter = null, html = "";
    for (const d of entries) {
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      if (L !== letter) { letter = L; html += `<h3 class="dict-letter">${L}</h3>`; }
      const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.origin ? `<span class="dict-origin">${esc(d.origin)}</span>` : "";
      const mine = d.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(d.gloss)}</div></div>`;
    }
    listEl.innerHTML = html || `<p class="quiet">No such word yet — you could add it below.</p>`;
  }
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

  $("dict-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const note = $("dict-add-note");
    const word = f.word.value.trim(), gloss = f.gloss.value.trim(), origin = f.origin.value.trim();
    if (!word || !gloss) return;
    if (all().some((d) => dictNorm(d.word) === dictNorm(word))) {
      note.textContent = `“${word}” is already in the dictionary.`;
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
        cachedWords.push(body);
        invalidateSortedWords();
        note.textContent = `"${word}" is inked into the book's dictionary.`;
        f.reset();
      } else {
        throw new Error(body?.error || "could not write");
      }
    } catch {
      // The library is read-only (serverless build) — keep it in this browser.
      const local = dictLocal();
      local.push({ word, gloss, origin, books: [], source: "reader" });
      localStorage.setItem(DICT_LS_KEY, JSON.stringify(local));
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
      f.reset();
    }
    paint();
    syncClear();
  });

  paint();
  syncClear();
  if (presetQuery) filterInput.focus();
}
