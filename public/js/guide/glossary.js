// ── Glossary of Middle-earth ──────────────────────────────────────────────
// The whole of Middle-earth in one index: every person (with their other
// names), every place, every word the books invented, every article.
// Filter by kind, or type to narrow it — the same search the header box uses.
import { $, content, esc, setTitle, getJson, failed, errorPanel, saveHub, dictLocal, dictNorm } from "./core.js";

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
async function getGlossary() {
  if (glossaryCache) return glossaryCache;
  const d = await getJson("/api/guide/glossary");
  if (!d || failed(d) || !Array.isArray(d)) return null;
  glossaryCache = d;
  return glossaryCache;
}

export async function renderGlossary(presetQuery = "") {
  setTitle("Glossary of Middle-earth");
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
          <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
          <button type="button" class="clear-search" id="gloss-clear" aria-label="Clear search" title="Clear search">✕</button>
        </div>
        <div class="gloss-kinds" role="group" aria-label="Filter by kind">
          ${GLOSS_KINDS.map((k, i) => `<button type="button" class="gloss-kind${i === 0 ? " on" : ""}" data-kind="${k.key}">${k.label} <span class="n">${counts[k.key]}</span></button>`).join("")}
        </div>
      </div>
      <p id="gloss-count" class="quiet"></p>
      <nav id="gloss-letters" class="gloss-letters" aria-label="Jump to letter"></nav>
      <div id="gloss-list" role="listbox" aria-label="Glossary entries"></div>

      <p class="quiet gloss-foot">The words live in the <a href="/guide/dictionary">Dictionary of Middle-earth</a>, where readers may add more.</p>
    </div>`;

  const filterInput = $("gloss-filter");
  const listEl = $("gloss-list");
  const countEl = $("gloss-count");
  const lettersEl = $("gloss-letters");
  const clearBtn = $("gloss-clear");
  const box = $("gloss-searchbox");
  let kind = "all";
  let highlightIdx = -1;
  let entriesRef = [];

  function syncClear() {
    box.classList.toggle("has-text", !!filterInput.value);
  }
  clearBtn.addEventListener("click", () => {
    filterInput.value = "";
    filterInput.focus();
    paint();
    syncClear();
  });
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
    const shown = current();
    entriesRef = shown;
    const q = filterInput.value.trim();
    countEl.textContent = q
      ? `${shown.length} entr${shown.length === 1 ? "y" : "ies"} for “${q}”`
      : `${shown.length} entries in the glossary`;

    // Letter rail — only letters that actually have entries.
    const letters = [...new Set(shown.map((e) => (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase()))].sort();
    lettersEl.innerHTML = letters.map((L) => `<a href="#gloss-${L}">${esc(L)}</a>`).join("");

    let letter = null, html = "";
    for (let i = 0; i < shown.length; i++) {
      const e = shown[i];
      const L = (glossNorm(e.name).replace(/[^a-z0-9]/g, "")[0] || "#").toUpperCase();
      if (L !== letter) {
        letter = L;
        html += `<h3 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h3>`;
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
    highlightIdx = -1;
  }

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

  for (const btn of document.querySelectorAll(".gloss-kind")) {
    btn.addEventListener("click", () => {
      kind = btn.dataset.kind;
      for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b === btn);
      paint();
    });
  }

  paint();
  syncClear();
  if (presetQuery) filterInput.focus();
}