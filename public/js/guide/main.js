// ── The router, the header search, and the app entry point ────────────────
// The guide is a single-page app: every /guide path renders into the same
// shell, and links inside the book are intercepted rather than reloaded.
// 
// ✅ Fix: arena URL params (?a=...&b=...) are redirected to the arena immediately,
//       so that visiting ?a=vana&b=sauron from the address bar lands on the arena.

const arenaURLParamsRedirect = () => {
  const params = new URLSearchParams(location.search);
  if (params.get("a") || params.get("b")) {
    location.replace("/arena?" + params.toString());
    return true;
  }
  return false;
};

// ✅ End fix

import { $, esc, getJson, paintToggle } from "./core.js";
import { renderHome } from "./home.js";
import { renderCharacter, renderPlace, renderArticle } from "./pages.js";
import { renderGlossary } from "./glossary.js";
import { renderVerse } from "./verse.js";
import { renderDictionary } from "./dictionary.js";
import { renderRequest } from "./request.js";

/** Go to a path inside the book, without a page load. */
function navigate(href) {
  history.pushState(null, "", href);
  route();
  window.scrollTo(0, 0); // a fresh page opens at its top, not mid-scroll
}

function route() {
  // ✅ Redirect arena URL params to the arena before rendering the guide home
  if (arenaURLParamsRedirect()) return;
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
  if (m[1] === "character") return renderCharacter(m[2]);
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

// The header search form must never submit — it searches as you type.
document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

// ── Header search ─────────────────────────────────────────────────────────
const input = $("search-input"), drop = $("search-drop");
let token = 0;
let highlight = -1;
const opts = () => [...drop.querySelectorAll(".opt")];
function paintHighlight() {
  opts().forEach((el, i) => el.classList.toggle("active", i === highlight));
}
function pickOpt(el) {
  if (!el) return;
  el.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
}
function closeDrop() { drop.innerHTML = ""; highlight = -1; }

input.addEventListener("input", () => {
  const q = input.value.trim();
  const t = ++token;
