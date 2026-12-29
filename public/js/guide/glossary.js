// ── Glossary of Middle-earth ──────────────────────────────────────────────
// The whole of Middle-earth in one index: every person (with their other
// names), every place, every word the books invented, every article.
// Filter by kind, or type to narrow it — the same search the header box uses.
import { $, content, esc, setTitle, setDescription, getJson, failed, errorPanel, saveHub, dictLocal, scrollBehavior } from "./core.js";

const GLOSS_KINDS = [
  { key: "all", label: "Everything", match: () => true },
  { key: "character", label: "People", match: (e) => e.kind === "character" },
  { key: "place", label: "Places", match: (e) => e.kind === "place" },
  { key: "word", label: "Words", match: (e) => e.kind === "word" },
  { key: "article", label: "Articles", match: (e) => e.kind === "article" },
];
const GLOSS_KIND_LABEL = { character: "person", place: "place", word: "word", article: "article" };
const glossNorm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

let glossaryCache = null;
let glossKeyHandler = null; // module-scoped so each render can remove the previous listener
async function getGlossary() {
  if (glossaryCache) return glossaryCache;
  const d = await getJson("/api/guide/glossary");
  if (!d || failed(d) || !Array.isArray(d)) return null;
  glossaryCache = d;
  return glossaryCache;
}

export async function renderGlossary(presetQuery = "") {
  setTitle("Glossary of Middle-earth");
  setDescription("Every word the books gave a name to — who said it, what it meant, and where it is written.");
  content().innerHTML = `<p class="center quiet">Opening the glossary…</p>`;
  const entries = await getGlossary();
  if (!entries) return errorPanel("The glossary");
  saveHub("/guide/glossary", "Glossary of Middle-earth");

  // Words a reader added in this browser are part of their book too.
  const readerWords = dictLocal().map((w) => ({
    kind: "word", name: w.word, slug: "dictionary",
    href: `/guide/dictionary?q=${encodeURIComponent(w.word)}`,
    sub: w.origin || "", aliases: [], gloss: w.gloss || "",
    text: glossNorm([w.word, w.origin || "", w.gloss || ""].join(" ")),
    books: "", mine: true,
  }));
  const all = [...entries, ...readerWords]
    .sort((a, b) => glossNorm(a.name).localeCompare(glossNorm(b.name), "en", { sensitivity: "base" }));

  const counts = { all: all.length, character: 0, place: 0, word: 0, article: 0 };
  for (const e of all) counts[e.kind]++;

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article gloss-page">
      <p class="kicker">every name, every place, every word</p>
      <h1>Glossary of Middle-earth</h1>
      <p class="desc intro">The whole of the book in one index — the people and their other names, the lands and their older names, the words the books invented, and the articles. Filter by kind, or type to narrow it down.</p>

      <div class="gloss-controls">
        <div class="searchbox" id="gloss-searchbox">
          <input id="gloss-filter" type="search" enterkeyhint="search" title="Press Esc to clear the filter; Esc on an empty box leaves the box; 0-4 jump to a kind" aria-keyshortcuts="Escape" aria-label="Filter the glossary" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="clear-search" id="gloss-clear" aria-label="Clear search" title="Clear search (Esc)">✕</button>
        </div>
        <div class="gloss-kinds" role="group" aria-label="Filter by kind">
          <span class="gloss-kinds-hint quiet-small">keys 0–4</span>
          ${GLOSS_KINDS.map((k, i) => `<button type="button" class="gloss-kind${i === 0 ? " on" : ""}" data-kind="${k.key}">${k.label} <span class="n">${counts[k.key]}</span></button>`).join("")}
        </div>
      </div>
      <p id="gloss-count" class="quiet" role="status" aria-live="polite"></p>
      <nav id="gloss-letters" class="gloss-letters" aria-label="Jump to letter"></nav>
      <div id="gloss-list"></div>

      <p class="quiet gloss-foot">The words live in the <a href="/guide/dictionary">Dictionary of Middle-earth</a>, where readers may add more.</p>
    </div>`;

  const filterInput = $("gloss-filter");
  const listEl = $("gloss-list");
  const countEl = $("gloss-count");
  // The count line is a live region: while the reader narrows the index by
  // typing or picking a kind, the number of matching entries changes under
  // them, but nothing announced it — a screen-reader reader keeping their
  // hands in the filter box had no way to learn how big the list now is
  // short of leaving the box and walking into the list. Polite announcing
  // never interrupts the keystroke that caused it, and the 150 ms debounce
  // already coalesces one announcement per settled query instead of one per
  // character. The element exists from the first paint, so only the later
  // updates announce — exactly the changes the reader cannot see coming.
  countEl.setAttribute("aria-live", "polite");
  const lettersEl = $("gloss-letters");
  const clearBtn = $("gloss-clear");
  const box = $("gloss-searchbox");
  let kind = "all";
  let debounceTimer;

  function syncClear() {
    box.classList.toggle("has-text", !!filterInput.value);
    // The clear ✕ only earns its place once there is text to clear:
    // hide it over an empty field so it never dangles where nothing to clear is.
    clearBtn.toggleAttribute("hidden", !filterInput.value);
  }
  clearBtn.addEventListener("click", () => {
    // Drop any still-pending debounced filter so it can't repaint a stale query
    // after the reader has already cleared the box.
    clearTimeout(debounceTimer);
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClear();
  });
  // Scrolling the reshuffled list into view when the reader picks a kind —
  // a deliberate button tap snaps them to the top of the new list. Honors
  // reduced motion the same way the letter-rail jumps do.
  function scrollToList() {
    listEl.scrollIntoView({ block: "start", behavior: scrollBehavior() });
  }
  filterInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      paint();
      syncClear();
      // No snap while typing: the reader's hands are in the filter box, and a
      // forced scroll on every debounced keystroke would yank that box out of
      // view. The results sit right under the controls, so the reader scrolls
      // to them at their own pace instead of being dragged on each character.
    }, 150);
  });
  // Escape clears the filter and restores the whole book — the same reset as
  // the ✕ button, reachable without leaving the keyboard while the reader
  // is narrowing the index down.
  // Enter applies the pending debounced filter at once, as the dictionary
  // search does, so keyboard readers never wait out the debounce.
  // Escape in the filter box clears the query and brings the whole
  // glossary back in one press: a reader who narrowed the book with a
  // long typed name should not have to backspace it out letter by
  // letter to see the full list again. Clearing through a dispatched
  // "input" event reuses the filter's own listener, so the restore runs
  // exactly the path typing takes — no second render path to keep in
  // step. An empty box keeps Escape's native behaviour, and an IME
  // still cancelling its own candidate bar (isComposing) is never
  // mistaken for a clear.
  filterInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      clearTimeout(debounceTimer);
      paint();
      syncClear();
      return;
    }
    // ArrowDown hands the keyboard straight into the results: after typing a
    // query the reader wants the first entry, and the way there by Tab runs
    // through the kind buttons and the whole letter rail first. The pending
    // debounce is flushed first, so the list the reader lands in is the one
    // their query actually yields rather than the stale one from 150 ms ago.
    // ArrowUp lands on the last entry instead — the same two-door shape the
    // arena's results lists give, so a reader who wants to walk the list in
    // reverse (or is parked at the top and wants the end) has a key for it.
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      clearTimeout(debounceTimer);
      paint();
      syncClear();
      const links = listEl.querySelectorAll("a.gloss-name, a[data-gloss-suggest], a[href]");
      // An empty result list has nothing to hand focus to: leave the arrow keys
      // to the caret instead of swallowing them into a dead press.
      if (!links.length) return;
      e.preventDefault();
      links[e.key === "ArrowUp" ? links.length - 1 : 0].focus();
      return;
    }
    // An IME still cancelling its own candidate bar must not be read as a clear
    // or "leave the filter": neither wipe nor blur should interrupt composing.
    if (e.key !== "Escape" || e.isComposing) return;
    e.preventDefault();
    // With nothing typed, Escape hands focus back to the page (as the home
    // contents filter does) so a keyboard reader is never trapped in the box.
    if (!filterInput.value) { filterInput.blur(); return; }
    // Clear immediately instead of going through the 150 ms debounced input
    // event, matching the ✕ button so Escape restores the full list at once.
    clearTimeout(debounceTimer);
    filterInput.value = "";
    paint();
    syncClear();
  });

  function current() {
    const q = glossNorm(filterInput.value.trim());
    const kf = GLOSS_KINDS.find((k) => k.key === kind).match;
    // Every typed word must appear somewhere in the entry — in any order, and
    // across the name, the other names, the sub-line and the gloss: "grey
    // gandalf" finds "Gandalf the Grey" exactly as "gandalf grey" does. The
    // old single-substring test read a two-word query as one literal phrase,
    // so the most natural thing a reader types (a name plus a word that is in
    // it, in either order) fell straight to the empty state. The words are
    // split once here rather than per entry, so a long glossary still costs
    // one pass per keystroke.
    const words = q ? q.split(/\s+/).filter(Boolean) : [];
    return all.filter((e) => {
      if (!kf(e)) return false;
      if (!words.length) return true;
      const hay = glossNorm([e.name, e.sub, e.gloss, ...(e.aliases || [])].join(" "));
      return words.every((w) => hay.includes(w));
    });
  }

  function paint() {
    const shown = current();
    // Keep the address bar in step with the box: a refresh, a share, or a
    // Back/forward must land on the filter the reader is actually looking at,
    // not the ?q= the page was opened with. replaceState, not pushState — the
    // book's own Back button must not walk through the filter's states.
    {
      const q = filterInput.value.trim();
      const target = `/guide/glossary${q ? `?q=${encodeURIComponent(q)}` : ""}`;
      if (location.pathname + location.search !== target) history.replaceState(null, "", target);
    }
    const q = filterInput.value.trim();
    countEl.textContent = q
      ? `${shown.length} entr${shown.length === 1 ? "y" : "ies"} for “${q}”`
      : `${shown.length} entries in the glossary`;

    // Letter rail — only letters that actually have entries.
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    lettersEl.innerHTML = letters.map((L) => `<a href="#gloss-${L}">${esc(L)}</a>`).join("");

    let letter = null, html = "";
    for (const e of shown) {
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      if (L !== letter) {
        letter = L;
        html += `<h2 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h2>`;
      }
      const aliases = (e.aliases || []).filter((a) => a.length > 1).slice(0, 5);
      const akas = aliases.length ? `<span class="gloss-aka">also ${aliases.map(esc).join(" · ")}</span>` : "";
      html += `<div class="gloss-entry">` +
        `<a class="gloss-name" href="${esc(e.href)}">${esc(e.name)}</a>` +
        `<span class="gloss-kind-tag">${GLOSS_KIND_LABEL[e.kind]}</span>` +
        (e.sub ? `<span class="gloss-sub">${esc(e.sub)}</span>` : "") +
        (akas ? akas : "") +
        (e.gloss ? `<span class="gloss-def">${esc(e.gloss)}</span>` : "") +
        `</div>`;
    }
    // The ask link carries the word the reader actually searched for, so the
    // feedback form opens pre-filled instead of making them retype it.
    const askHref = q ? `/guide/request?q=${encodeURIComponent(q)}` : "/guide/request";
    if (html) { listEl.innerHTML = html; }
    else {
      // "Did you mean?" — when the filter yields nothing, offer up to 3 close
      // names as one-click .sug doors (the same pattern the arena's prefill
      // miss line uses for bad slugs): clicking one re-sets the filter to that
      // name instead of forcing the reader to retype. The delegated handler
      // below wires .sug[data-gloss-suggest] on listEl; without JS the native
      // ?q= navigation still covers the door.
      let emptyHtml = `<p class="quiet">Nothing under that name. <a href="${askHref}" title="Send a request to the book-keepers to add this term">Ask the book-keepers for it.</a></p>`;
      const qN = glossNorm(q);
      if (q && qN) {
        const close = all
          .map((e) => ({ e, n: glossNorm(e.name) }))
          .filter(({ n }) => n.startsWith(qN.slice(0, 3)) || qN.startsWith(n.slice(0, 3)) || n.includes(qN.slice(0, 4)))
          .slice(0, 3)
          .map(({ e }) => `<a class="sug" data-gloss-suggest="${esc(e.name)}" href="/guide/glossary?q=${encodeURIComponent(e.name)}">${esc(e.name)}</a>`);
        if (close.length)
          emptyHtml = `<p class="quiet">Nothing under that name. Did you mean ${close.join(" · ")}? <a href="${askHref}">Ask the book-keepers for it.</a></p>`;
      }
      listEl.innerHTML = emptyHtml;
    }
  }

  for (const btn of document.querySelectorAll(".gloss-kind")) {
    btn.addEventListener("click", () => {
      kind = btn.dataset.kind;
      for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b === btn);
      paint();
      scrollToList(); // a kind switch reshuffles the list — reset the reader to its top
    });
  }

  // Keyboard shortcuts: 0–4 select a kind (0 = Everything, the reset) so
  // readers who want quick access don't have to hunt for the buttons.
  // A named handler kept on a module-scoped variable so each re-render can
  // remove the previous listener first — otherwise the listener stacks up on
  // every visit to the glossary and preventDefault fires N times on every key.
  const glossKindKeys = new Map([ ["0", "all"], ["1", "character"], ["2", "place"], ["3", "word"], ["4", "article"] ]);
  const kindShortcutHandler = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    const mapped = glossKindKeys.get(e.key);
    if (!mapped) return;
    e.preventDefault();
    kind = mapped;
    for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b.dataset.kind === mapped);
    // A keyboard reader who picked the kind by number is stranded on whatever
    // control held focus before the keys; hand the keys to the newly active
    // kind button — the same hand-off the letter-rail jumps give the letter
    // heading — so the next Tab continues from the control that now owns the
    // state. preventScroll + nearest keeps the settled viewport in step with
    // the motion-aware scrollToList below.
    const active = document.querySelector(`.gloss-kind[data-kind="${mapped}"]`);
    if (active) {
      active.focus({ preventScroll: true });
      active.scrollIntoView({ block: "nearest" });
    }
    paint();
    scrollToList();
  };
  if (glossKeyHandler) document.removeEventListener("keydown", glossKeyHandler);
  glossKeyHandler = kindShortcutHandler;
  document.addEventListener("keydown", glossKeyHandler);

  // The letter rail jumps inside the book's own page: intercept the click and
  // scroll to the heading instead of letting the browser take the hash — a
  // hash entry would leave the Back button walking through the book's states,
  // and the address bar keeps saying what the reader actually is on.
  lettersEl.addEventListener("click", (e) => {
    const a = e.target instanceof Element ? e.target.closest("a[href^='#gloss-']") : null;
    if (!a) return;
    const heading = document.getElementById(a.getAttribute("href").slice(1));
    if (!heading) return; // a letter with no visible entries stays a dead link
    e.preventDefault();
    heading.setAttribute("tabindex", "-1");
    heading.scrollIntoView({ block: "start", behavior: scrollBehavior() });
    heading.focus({ preventScroll: true }); // keyboard and screen-reader readers land on the letter itself
  });

  // "Did you mean?" suggestion doors: a delegated click on listEl catches
  // .sug[data-gloss-suggest] links (rendered in the empty state above) and
  // re-sets the filter to the suggested name in place — no page reload, the
  // reader stays in the glossary. The href is the no-JS fallback.
  // A keyboard reader who Tabbed onto a suggestion link otherwise has no door
  // that stays in the glossary: Enter or Space on the anchor would follow the
  // ?q= href and repaint the whole page, dropping the reader out of the box.
  // Route Enter/Space on the focused link through the same delegated click the
  // mouse path uses (a synthetic click — no handler duplication), so a tabbed
  // suggestion picks in place exactly like a tap does.
  // Arrow keys walk the results from inside the list. The filter box's
  // ArrowDown/ArrowUp already hand the keyboard to the first/last entry, but
  // once inside the results the only way forward was Tab — one stop per entry,
  // with Shift+Tab the only door back out. ArrowDown/ArrowUp now move entry to
  // entry the way any filtered list does, and ArrowUp from the top entry hands
  // the keys back to the filter box so a keyboard reader can refine the query
  // without hunting for the control that owns it. Focus (not scrollIntoView)
  // does the scrolling, so the walked-to entry is always the one on screen.
  listEl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const links = [...listEl.querySelectorAll("a[href]")];
    if (!links.length) return;
    e.preventDefault(); // the arrows scroll the page by default; here they walk
    const i = links.indexOf(document.activeElement);
    // Home and End leap to the first and last entry. A single letter of the
    // glossary can run to hundreds of entries, and ArrowDown deliberately
    // stops at the last one, so a keyboard reader after the far end (or back
    // at the top again) had no key for it short of tabbing the whole way
    // round. Home/End are the keys a list already teaches, and they are taken
    // only while focus sits inside the results — the page's own Home/End
    // scrolling, and the filter box's text-editing Home/End, are untouched.
    if (e.key === "Home") { links[0].focus(); return; }
    if (e.key === "End") { links[links.length - 1].focus(); return; }
    if (e.key === "ArrowUp") {
      if (i <= 0) { filterInput.focus(); return; }
      links[i - 1].focus();
      return;
    }
    // ArrowDown stops at the last entry: wrapping round to the top would skip
    // the reading order the list is sorted in.
    if (i === -1 || i === links.length - 1) return;
    links[i + 1].focus();
  });

  listEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const sug = e.target instanceof Element ? e.target.closest("a[data-gloss-suggest]") : null;
    if (!sug) return;
    e.preventDefault();
    sug.click();
  });
  listEl.addEventListener("click", (e) => {
    const sug = e.target instanceof Element ? e.target.closest("a[data-gloss-suggest]") : null;
    if (!sug) return;
    e.preventDefault();
    filterInput.value = sug.dataset.glossSuggest;
    // The "did you mean?" doors are searched across the whole book, not just
    // the visible kind — so a suggestion can name an entry the active kind
    // filter would hide. Reset to Everything on the click: otherwise the
    // reader lands back on the same empty list with their new filter and the
    // door looks broken.
    kind = "all";
    for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b.dataset.kind === "all");
    paint();
    syncClear();
    filterInput.focus();
  });

  paint();
  syncClear();
  if (presetQuery) filterInput.focus();
}
