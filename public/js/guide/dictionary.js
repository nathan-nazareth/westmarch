// ── Dictionary of Middle-earth ────────────────────────────────────────────
// Every word the books invented — searchable, and extendable: readers add
// their own words, which go to the server's database where it is writable
// (local) and into this browser's storage where it is not (the read-only
// serverless build).
//
// The words live on the server and the search runs there too: the glosses run
// to three quarters of a megabyte, so the list carries an excerpt per word
// and the whole entry comes when the reader opens one.
import { $, content, esc, setTitle, setDescription, getJson, errorPanel, failed, saveHub, DICT_LS_KEY, dictNorm, dictLocal } from "./core.js";

export async function renderDictionary(presetQuery = "") {
  setTitle("Dictionary of Middle-earth");
  setDescription("The reader's dictionary — words the books gave a name to, with their meanings, as the readers add them.");
  saveHub("/guide/dictionary", "Dictionary of Middle-earth");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article dict-page">
      <p class="kicker">the words the books invented</p>
      <h1>Dictionary of Middle-earth</h1>
      <p class="desc intro">Every name here is Tolkien's own coinage — things, peoples, languages, plants and sayings that exist in no other book. Persons and places have their own pages (find them all in the <a href="/guide/glossary">Glossary</a>); this is for the rest of the vocabulary. And like any good dictionary, it can grow: add a word of the books below.</p>
      <div class="dict-filter-wrap">
        <input id="dict-filter" type="text" enterkeyhint="search" title="Press Esc to clear the search; Esc on an empty box leaves the box" aria-keyshortcuts="Escape" aria-label="Search the dictionary" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <button id="dict-clear" class="dict-clear" type="button" aria-label="Clear search" title="Clear search (Esc)" hidden>✕</button>
      </div>
      <p id="dict-count" class="quiet" role="status" aria-live="polite"></p>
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

  // The book's words, from the server. With a query it sends the words that
  // match, each with the stretch of its definition that carries the match;
  // without one, every word with an excerpt of its definition.
  async function fetchWords(q, opts) {
    const url = q ? `/api/guide/dictionary?q=${encodeURIComponent(q)}` : "/api/guide/dictionary";
    const d = await getJson(url, opts);
    return Array.isArray(d) ? d : null;
  }

  // The reader's own words live in this browser — the server never sees them.
  const localMatches = (q) => dictLocal().filter((d) => !q
    || dictNorm(d.word).includes(q)
    || dictNorm(d.gloss || "").includes(q)
    || dictNorm(d.origin || "").includes(q));

  // Every word the book holds, for the "is it already there?" question.
  let browse = [];

  function render(entries, q) {
    countEl.textContent = q
      ? (entries.length
        ? `${entries.length} word${entries.length === 1 ? "" : "s"} found for “${filterInput.value.trim()}”`
        : `No word matches “${filterInput.value.trim()}” yet`)
      : `${entries.length} words in the book`;
    let letter = null, html = "";
    for (const d of entries) {
      const L = dictNorm(d.word).replace(/[^a-z]/g, "")[0]?.toUpperCase() || "?";
      if (L !== letter) { letter = L; html += `<h2 class="dict-letter">${L}</h2>`; }
      const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
      const origin = d.origin ? `<span class="dict-origin">${esc(d.origin)}</span>` : "";
      const mine = d.source === "reader" ? `<span class="dict-mine">reader's addition</span>` : "";
      // A word in the list carries only the head of its definition; the rest
      // is one click away, so the page does not carry three quarters of a
      // megabyte of text it may never show.
      const text = d.gloss ?? d.excerpt ?? "";
      const more = d.gloss ? "" : ` <button class="dict-more" type="button" data-word="${esc(d.word)}">read the rest</button>`;
      html += `<div class="dict-entry"><div class="dict-word">${esc(d.word)} ${origin} ${mine} ${badges}</div><div class="dict-gloss">${esc(text)}${more}</div></div>`;
    }
    listEl.innerHTML = html || `<p class="quiet">No such word yet — <button class="dict-add-link" type="button">add it yourself</button> below.</p>`;
  }

  async function load() {
    const raw = filterInput.value.trim();
    const q = dictNorm(raw);
    const book = await fetchWords(raw);
    if (!book) return errorPanel("The dictionary");
    // The server puts the word that matched by name first; the reader's own
    // words follow, in alphabetical order among themselves.
    const mine = localMatches(q)
      .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));
    const entries = [...book, ...mine];
    render(entries, q);
    // Keep the address shareable: the search a reader made is a link.
    const url = new URL(location.href);
    if (raw) url.searchParams.set("q", raw); else url.searchParams.delete("q");
    history.replaceState(null, "", url.pathname + url.search);
  }

  let timer = null;
  function paint() {
    clearTimeout(timer);
    timer = setTimeout(() => { load(); }, 150);
  }
  filterInput.addEventListener("input", () => { paint(); syncClear(); });
  // Keyboard: Enter flushes the pending debounced search at once; Escape
  // clears the box, the same as the ✕ button, for readers who keep their
  // hands on the keys.
  filterInput.addEventListener("keydown", (e) => {
    // ArrowDown / ArrowUp hand the keyboard straight into the results. After
    // typing a word the reader wants the entry itself, and the way there by
    // Tab runs past the clear button first. The pending debounce is flushed
    // before the hand-off, so the list the reader lands in is the one their
    // query actually yields rather than the stale one from 150 ms ago.
    // ArrowDown opens at the first door — a "read the rest" button, or the
    // empty state's add-it-yourself link when the word is a miss — and
    // ArrowUp at the last: the same two-door shape the glossary's filter
    // gives its list.
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      clearTimeout(timer);
      const key = e.key;
      load().then(() => {
        const doors = [...listEl.querySelectorAll(".dict-more, .dict-add-link")];
        if (!doors.length) return;
        const target = key === "ArrowDown" ? doors[0] : doors[doors.length - 1];
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "nearest" });
      }).catch(() => { /* a failed search already reports itself; no hand-off to make */ });
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      clearTimeout(timer);
      load();
    } else if (e.key === "Escape" && !e.isComposing) {
      // An Escape that cancels an IME composition belongs to the composition,
      // not the query: clearing here would drop what the reader was typing.
      // An empty box has nothing to clear: hand focus back to the page so a
      // keyboard reader is never trapped in the filter (same quick-exit as
      // the home contents filter and the glossary box).
      if (!filterInput.value) { filterInput.blur(); return; }
      // Drop any pending debounced search first, as the ✕ button does, so a
      // stale query cannot repaint over the freshly cleared box.
      clearTimeout(timer);
      filterInput.value = "";
      syncClear();
      paint();
    }
  });
  clearBtn.addEventListener("click", () => {
    // Drop any still-pending debounced filter so it cannot fire a stale query
    // after the reader has already cleared the box (same fix as the glossary).
    clearTimeout(timer);
    filterInput.value = "";
    paint();
    syncClear();
    filterInput.focus();
  });

  // Keyboard inside the results list: complete the loop that ArrowDown/ArrowUp
  // on the filter input opens — step between "read the rest" / empty-state
  // "add it yourself" doors, and return focus to the search box on Escape or
  // when stepping past the first entry.
  listEl.addEventListener("keydown", (e) => {
    const target = e.target instanceof Element ? e.target.closest(".dict-more, .dict-add-link") : null;
    if (!target) return;
    if (e.key === "Escape") {
      e.preventDefault();
      filterInput.focus();
      return;
    }
    // Home / End jump straight to the first or last door in a single press: a
    // broad query can leave dozens of "read the rest" buttons on the list, and
    // walking them one ArrowDown at a time is the slow way to the far end.
    // Ctrl/Cmd/Alt combos stay with the browser (Ctrl+Home still scrolls the
    // page to the top), so only the bare keys walk the doors.
    if (e.key === "Home" || e.key === "End") {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const ends = [...listEl.querySelectorAll(".dict-more, .dict-add-link")];
      const edge = e.key === "Home" ? ends[0] : ends[ends.length - 1];
      if (!edge) return;
      e.preventDefault();
      edge.focus({ preventScroll: true });
      edge.scrollIntoView({ block: "nearest" });
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const doors = [...listEl.querySelectorAll(".dict-more, .dict-add-link")];
    const idx = doors.indexOf(target);
    if (idx === -1) return;
    e.preventDefault();
    const nextIdx = e.key === "ArrowDown" ? idx + 1 : idx - 1;
    if (nextIdx < 0) {
      filterInput.focus();
      return;
    }
    const next = doors[nextIdx];
    if (!next) return;
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest" });
  });

  // Open a word: the server hands over the whole definition.
  listEl.addEventListener("click", async (e) => {
    // Empty-state door: one click opens the add form and hands the keys to the
    // word input, so a reader who searched and missed is one keystroke from
    // inking the word instead of scrolling down to the collapsed form.
    const addLink = e.target instanceof Element ? e.target.closest(".dict-add-link") : null;
    if (addLink) {
      const form = document.querySelector(".dict-add");
      if (form) form.open = true;
      const wordInput = document.querySelector('.dict-add input[name="word"]');
      if (wordInput) {
        const missed = filterInput.value.trim();
        if (!wordInput.value.trim() && missed) wordInput.value = missed.slice(0, 60);
        wordInput.focus();
      }
      return;
    }
    const btn = e.target instanceof Element ? e.target.closest(".dict-more") : null;
    if (!btn) return;
    const word = btn.getAttribute("data-word") || "";
    btn.disabled = true;
    const d = await getJson(`/api/guide/dictionary/${encodeURIComponent(word)}`);
    const box = btn.closest(".dict-gloss");
    if (d && d.gloss && box) box.innerHTML = esc(d.gloss);
    else if (failed(d)) {
      // A dropped request or an offline moment used to swallow the button —
      // and with it the only door to the rest of the definition — until a
      // full reload. Re-arm it instead: the reader sees the click is still
      // worth making, and finishing the read costs one more click, nothing
      // else. A genuine "no more to read" answer (not a failure) still takes
      // the button away.
      btn.disabled = false;
      btn.textContent = "read the rest — try again";
    } else btn.remove();
  });

  $("dict-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const note = $("dict-add-note");
    const word = f.word.value.trim(), gloss = f.gloss.value.trim(), origin = f.origin.value.trim();
    if (!word || !gloss) return;
    if ([...browse, ...dictLocal()].some((d) => dictNorm(d.word) === dictNorm(word))) {
      note.textContent = `“${word}” is already in the dictionary.`;
      return;
    }
    note.textContent = "Writing…";
    let inked = false, locked = false, message = "";
    try {
      const r = await fetch("/api/guide/dictionary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ word, gloss, origin }),
      });
      const body = await r.json().catch(() => null);
      if (r.ok && body && body.word) inked = true;
      else if (r.status === 405) locked = true; // the library is read-only
      else message = body?.error || "The ink would not take.";
    } catch {
      locked = true; // the server could not be reached at all
    }
    if (inked) {
      note.textContent = `“${word}” is inked into the book's dictionary.`;
      f.reset();
    } else if (locked) {
      // The library is read-only (serverless build) — keep it in this browser.
      const local = dictLocal();
      local.push({ word, gloss, origin, books: [], source: "reader" });
      // The browser may refuse to keep it — private mode, or site data
      // blocked. The word is still worth writing down for this visit.
      try { localStorage.setItem(DICT_LS_KEY, JSON.stringify(local)); } catch { /* no room for it */ }
      note.textContent = `The library is locked tonight — “${word}” is kept in this browser's copy of the book.`;
      f.reset();
    } else {
      // The server refused: say what it said. A duplicate word is not a
      // locked library.
      note.textContent = message;
      return;
    }
    // The list may sit in the browser's cache for a couple of minutes; the
    // word just written must show up now, not after the cache turns over.
    // The refresh can only fail when the server is unreachable — which is
    // precisely the state that just routed the word into this browser — so
    // a failure keeps the cached list rather than throwing an uncaught
    // error out of the form's flow.
    try { browse = (await fetchWords("", { cache: "no-store" })) || browse; } catch { /* the server is gone; the cached list will do */ }
    await load();
    syncClear();
  });

  browse = (await fetchWords("")) || [];
  if (!browse.length) return errorPanel("The dictionary");
  await load();
  syncClear();
  if (presetQuery) filterInput.focus();
}
