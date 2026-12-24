// ── Core helpers shared by every page of the Red Book ──────────────────────
// DOM lookups, HTML escaping, fetching that never lies, and the small
// building blocks (spoiler gate, relations, hub back-links) that more than
// one page needs.

export const $ = (id) => document.getElementById(id);
export const content = () => $("content");
// The escape table is hoisted to module scope: the inline arrow used to build
// a fresh object literal on every match of every esc() call — one allocation
// per special character on the guide's hot render path. A single module-scope
// map keeps every escape byte-identical while dropping that per-call allocation.
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escRepl = (m) => ESC_MAP[m];
export const esc = (s) => String(s).replace(/[&<>"']/g, escRepl);

export const setTitle = (t) => { document.title = t ? `${t} — The Red Book` : "Westmarch · The Red Book"; };

// The description a search engine reads for the page. Each page sets its
// own — and only ever the safe half of its summary, because the deep half
// stays behind the spoiler gate. Empty text puts the book's own words back.
const DEFAULT_DESC = "The Red Book of Westmarch — a plain, correct guide to the people and places of Middle-earth, from The Silmarillion to The Lord of the Rings.";

export const setDescription = (t) => {
  const tag = document.querySelector('meta[name="description"]');
  if (!tag) return;
  const text = String(t || "")
    .replace(/<\/(p|div|li|h[1-6]|tr)\s*>|<br\s*\/?>/gi, " ")  // block ends keep their space
    .replace(/<[^>]*>/g, "")                                       // inline tags go
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  tag.content = text ? (text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text) : DEFAULT_DESC;
};

// Fetch that never lies: network failure, an HTML error page from the edge,
// or a bad status all land here — with a distinguishable "failed" state so
// the reader gets a retry instead of a false "no such page".
export async function getJson(url, opts) {
  try {
    const r = await fetch(url, opts);
    if (r.status === 404) return { __notFound: true };
    if (!r.ok) return { __failed: true, status: r.status };
    const ct = r.headers.get("content-type") || "";
    if (!ct.includes("json")) return { __failed: true, status: r.status };
    return await r.json();
  } catch {
    return { __failed: true, status: 0 };
  }
}
export const failed = (d) => d && d.__failed;
export const notFound = (d) => d && d.__notFound;

export function errorPanel(what) {
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="load-error">
      <p><strong>${esc(what)} could not be loaded.</strong></p>
      <p class="quiet">The page lost its way between the shelves — usually a momentary thing.</p>
      <button class="retry-btn" data-retry>Try again</button>
    </div>`;
}

// ── Spoiler state (off by default, persisted) ──
// localStorage can refuse — a reader who blocks site data, or Safari in
// private mode with no room — and the guide must still open. The choice
// then lasts only as long as the page.
function readSpoilerChoice() {
  try { return localStorage.getItem("redbook-endings") === "on"; } catch { return false; }
}
function rememberSpoilerChoice(on) {
  try { localStorage.setItem("redbook-endings", on ? "on" : "off"); } catch { /* no room for it */ }
}
export let spoilersOn = readSpoilerChoice();
const spoilerToggle = () => $("spoiler-toggle");
export function paintToggle() {
  spoilerToggle().classList.toggle("on", spoilersOn);
  spoilerToggle().querySelector(".spoiler-label").textContent = `Spoilers: ${spoilersOn ? "on" : "off"}`;
  document.querySelectorAll(".deep-body").forEach((el) => el.classList.toggle("open", spoilersOn));
  document.querySelectorAll(".deep-gate").forEach(paintGate);
}
// One label for the gate, wherever the open state came from.
export function paintGate(gate) {
  const open = gate.nextElementSibling?.classList.contains("open") ?? false;
  gate.setAttribute("aria-expanded", String(open));
  gate.textContent = open ? "🕯️ Hide ending" : "🕯️ The ending is hidden — press to read it now";
}
spoilerToggle().addEventListener("click", () => {
  spoilersOn = !spoilersOn;
  rememberSpoilerChoice(spoilersOn);
  paintToggle();
});

// ── The spoiler gate: the rubric ──
export function deepBlock(deepHtml) {
  if (!deepHtml) return "";
  return `
    <button class="deep-gate" aria-expanded="${spoilersOn}">${spoilersOn ? "🕯️ Hide ending" : "🕯️ The ending is hidden — press to read it now"}</button>
    <div class="deep-body ${spoilersOn ? "open" : ""}">
      <div class="deep-inner"><h2>What came after</h2>${deepHtml}</div>
    </div>`;
}

export function paragraphs(html) {
  return html.split(/\n\n+/).map((p) => `<p>${p}</p>`).join("");
}

// ── Relations, grouped for the foot of a page ──
export const REL_GROUPS = [
  ["Parents", ["father", "mother", "parent"]],
  ["Spouse", ["spouse"]],
  ["Children", ["child"]],
  ["Siblings", ["sibling"]],
  ["Kin & ancestors", ["kin", "cousin", "uncle", "ancestor"]],
  ["Mentors & masters", ["mentor", "student", "master"]],
  ["Companions & allies", ["companion", "ally", "servant"]],
  ["Foes & fates", ["enemy", "slayer", "slain-by"]],
];
export const relLabel = (r) => ({
  father: "father", mother: "mother", parent: "parent", child: "child", spouse: "married", sibling: "sibling",
  cousin: "cousin", uncle: "uncle", ancestor: "descends from", kin: "kin", mentor: "taught by",
  student: "taught", master: "master of", servant: "served", companion: "companion", ally: "ally",
  enemy: "foe", slayer: "slew", "slain-by": "slain by",
}[r] || r);

// ── Hub tracking for contextual back-links ──
// Hub pages (contents, articles, dictionary) remember themselves so that
// character/place pages can offer "back to <that page>".
const HUB_KEY = "redbook-hub";
export function saveHub(pathname, title) {
  try { sessionStorage.setItem(HUB_KEY, JSON.stringify({ path: pathname, title: title })); } catch {}
}
export function getHub() {
  try { return JSON.parse(sessionStorage.getItem(HUB_KEY) || "null"); } catch { return null; }
}
export function clearHub() {
  try { sessionStorage.removeItem(HUB_KEY); } catch {}
}
export function hubBackLink() {
  const hub = getHub();
  if (!hub) return "";
  return `<a class="backlink hub-back" href="${hub.path}">← back to ${esc(hub.title)}</a>`;
}

// ── Reader-added words, kept in this browser ──
// The server keeps them in its dictionary where it is writable (local); on
// the read-only serverless build they live here instead.
export const DICT_LS_KEY = "redbook-dictionary-additions";
export const dictNorm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export const dictLocal = () => { try { return JSON.parse(localStorage.getItem(DICT_LS_KEY) || "[]"); } catch { return []; } };
// The guide's motion floor: the arena keeps the same promise in its own shared
// scroll-behavior module, while the guide pages used to probe matchMedia
// inline at each scroll hand-off - glossary, reading and timeline each wrote
// their own copy of the reduced-motion check. One helper in core says them
// all the same thing: smooth by default, an instant jump for the
// reduced-motion reader.
export const scrollBehavior = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

// UX: pressing Escape hides any revealed ending, so a reader who opened one
// by accident can dismiss it without hunting for the gate button. Two guards
// keep that promise from swallowing Escape presses that meant something
// else. A reader typing in the search box or the request form presses Escape
// to dismiss their own suggestions or field, and must not have a deep ending
// they were re-reading vanish under them. And on a page with no revealed
// ending there is nothing to dismiss, so the key must not quietly flip the
// stored spoiler choice that the next page will inherit - a reader who only
// closed a search dropdown would find every later ending hidden again.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !spoilersOn) return;
  const el = e.target;
  if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
  if (!document.querySelector(".deep-body.open")) return;
  spoilersOn = false;
  rememberSpoilerChoice(false);
  paintToggle();
});
