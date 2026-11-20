// ── The router, the header search, and the app entry point ────────────────
// The guide is a single-page app: every /guide path renders into the same
// shell, and links inside the book are intercepted rather than reloaded.
import { $, esc, getJson, paintToggle } from "./core.js";
import { renderHome } from "./home.js";
import { renderCharacter, renderPlace, renderArticle } from "./pages.js";
import { renderGlossary } from "./glossary.js";
import { renderVerse } from "./verse.js";
import { renderDictionary } from "./dictionary.js";
import { renderRequest } from "./request.js";

// A shared duel link (?a=…&b=…) belongs to the arena, not the book. Older
// links point at the front door, so a guide that is handed one hands it on.
function redirectArenaParams() {
  const params = new URLSearchParams(location.search);
  const a = params.get("a"), b = params.get("b");
  if (!a && !b) return false;
  const q = new URLSearchParams();
  if (a) q.set("a", a);
  if (b) q.set("b", b);
  location.replace(`/arena?${q.toString()}`);
  return true;
}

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
});
window.addEventListener("popstate", route);

// The header search form must never submit — it searches as you type.
document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

// ── Header search ─────────────────────────────────────────────────────────
const input = $("search-input"), drop = $("search-drop");
const DEBOUNCE_MS = 250; // optimized: moderate delay balances responsiveness vs server load
let token = 0;
let highlight = -1;
let searchTimeout = null;
const opts = () => [...drop.querySelectorAll(".opt")];

function paintHighlight() {
  opts().forEach((el, i) => el.classList.toggle("active", i === highlight));
}

function pickOpt(el) {
  if (!el) return;
  el.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
}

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
  }
});

input.addEventListener("blur", () => setTimeout(() => closeDrop(), 150));

// "/" focuses the search from anywhere.
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  e.preventDefault();
  input.focus();
  input.select();
});

// ── Start ─────────────────────────────────────────────────────────────────
route();
paintToggle();