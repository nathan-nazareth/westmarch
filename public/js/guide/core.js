// ── Core helpers shared by every page of the Red Book ──────────────────────
// DOM lookups, HTML escaping, fetching that never lies, and the small
// building blocks (spoiler gate, relations, hub back-links) that more than
// one page needs.

export const $ = (id) => document.getElementById(id);
export const content = () => $("content");
export const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

export const setTitle = (t) => { document.title = t ? `${t} — The Red Book` : "Westmarch · The Red Book"; };

// Fetch that never lies: network failure, an HTML error page from the edge,
// or a bad status all land here — with a distinguishable "failed" state so
// the reader gets a retry instead of a false "no such page".
export async function getJson(url) {
  try {
    const r = await fetch(url);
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
export let spoilersOn = localStorage.getItem("redbook-endings") === "on";
const spoilerToggle = () => $("spoiler-toggle");
export function paintToggle() {
  spoilerToggle().classList.toggle("on", spoilersOn);
  spoilerToggle().querySelector(".spoiler-label").textContent = `Endings: ${spoilersOn ? "on" : "off"}`;
  document.querySelectorAll(".deep-body").forEach((el) => el.classList.toggle("open", spoilersOn));
}
spoilerToggle().addEventListener("click", () => {
  spoilersOn = !spoilersOn;
  localStorage.setItem("redbook-endings", spoilersOn ? "on" : "off");
  paintToggle();
});

// ── The spoiler gate: the rubric ──
export function deepBlock(deepHtml) {
  if (!deepHtml) return "";
  return `
    <button class="deep-gate" aria-expanded="false" aria-label="The ending is hidden — tap to read it now">🕯️ The ending is hidden — tap to read it now</button>
    <div class="deep-body ${spoilersOn ? "open" : ""}">
      <div class="deep-inner"><h4>What came after</h4>${deepHtml}</div>
    </div>`;
}

export function paragraphs(html) {
  return html.split(/\n\n+/).map((p) => `<p>${p}</p>`).join("");
}

// ── Relations, grouped for the foot of a page ──
export const REL_GROUPS = [
  ["Parents & children", ["father", "mother", "child"]],
  ["Marriage", ["spouse"]],
  ["Brothers & sisters", ["sibling"]],
  ["Kin & ancestors", ["kin", "cousin", "uncle", "ancestor"]],
  ["Mentors & masters", ["mentor", "student", "master"]],
  ["Companions & allies", ["companion", "ally", "servant"]],
  ["Foes & fates", ["enemy", "slayer", "slain-by"]],
];
export const relLabel = (r) => ({
  father: "father", mother: "mother", child: "child", spouse: "married", sibling: "sibling",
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

// ── Breadcrumb navigation ──
// Returns a breadcrumb trail for a given page type and slug.
// This provides contextual navigation from Contents → Category → Page.
export function breadcrumb(type, slug, name) {
  if (!type || !name) return "";
  const typeLabels = {
    character: "Persons",
    place: "Lands & Places",
    article: "Articles & Aids",
  };
  const categoryHref = "/guide";
  return `<div class="breadcrumb"><a href="/guide">Contents</a> · <a href="${categoryHref}">${typeLabels[type] || "Pages"}</a> · <span class="current">${esc(name)}</span></div>`;
}

||||||| 923b40a
// ── Breadcrumb trail ──
// A page deep in the book (a character, a place, an article) shows where
// the reader came from: Contents › [the hub they browsed from] › this page.
// The hub is whatever the reader last lingered on — the contents, the
// glossary, the dictionary — so "back" always means *their* way back.
export function breadcrumb(currentTitle) {
  const hub = getHub();
  const items = [];
  items.push(`<a href="/guide" class="bc-home" title="The contents">📖 Contents</a>`);
  if (hub && hub.path !== "/guide" && hub.path !== "/guide/") {
    items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
    items.push(`<a href="${hub.path}" class="bc-hub" title="Back to ${esc(hub.title)}">${esc(hub.title)}</a>`);
  }
  items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
  items.push(`<span class="bc-current" aria-current="page">${esc(currentTitle)}</span>`);
  return `<nav class="breadcrumb" aria-label="You are here">${items.join("")}</nav>`;
}

||||||| c80437b
// ── Breadcrumb navigation ──
// Returns a breadcrumb trail for a given page type and slug.
// This provides contextual navigation from Contents → Category → Page.
export function breadcrumb(type, slug, name) {
  if (!type || !name) return "";
  const typeLabels = {
    character: "Persons",
    place: "Lands & Places",
    article: "Articles & Aids",
  };
  const categoryHref = "/guide";
  return `<div class="breadcrumb"><a href="/guide">Contents</a> · <a href="${categoryHref}">${typeLabels[type] || "Pages"}</a> · <span class="current">${esc(name)}</span></div>`;
}

||||||| c06022e
// ── Breadcrumb trail ──
// A page deep in the book (a character, a place, an article) shows where
// the reader came from: Contents › [the hub they browsed from] › this page.
// The hub is whatever the reader last lingered on — the contents, the
// glossary, the dictionary — so "back" always means *their* way back.
export function breadcrumb(currentTitle) {
  const hub = getHub();
  const items = [];
  items.push(`<a href="/guide" class="bc-home" title="The contents">📖 Contents</a>`);
  if (hub && hub.path !== "/guide" && hub.path !== "/guide/") {
    items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
    items.push(`<a href="${hub.path}" class="bc-hub" title="Back to ${esc(hub.title)}">${esc(hub.title)}</a>`);
  }
  items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
  items.push(`<span class="bc-current" aria-current="page">${esc(currentTitle)}</span>`);
  return `<nav class="breadcrumb" aria-label="You are here">${items.join("")}</nav>`;
}

||||||| c80437b
// ── Breadcrumb trail ──
// A reader always knows where they are in the book: Red Book › Contents ›
// wherever they came from › the page they are on. The middle segment is the
// hub (the page they browsed from); without one it collapses to Contents.
export function breadcrumb(current) {
  const hub = getHub();
  const segs = [{ label: "Red Book", href: "/" }];
  if (hub && hub.path !== "/guide") segs.push({ label: hub.title, href: hub.path });
  else segs.push({ label: "Contents", href: "/guide" });
  segs.push({ label: current, href: null });
  return `<nav class="breadcrumb" aria-label="You are here">${segs.map((s, i) =>
    s.href
      ? `<a href="${s.href}">${esc(s.label)}</a>`
      : `<span class="crumb-current">${esc(s.label)}</span>`
  ).join(` <span class="crumb-sep">›</span>`)}</nav>`;
}

||||||| c06022e
// ── Breadcrumb trail ──
// A page deep in the book (a character, a place, an article) shows where
// the reader came from: Contents › [the hub they browsed from] › this page.
// The hub is whatever the reader last lingered on — the contents, the
// glossary, the dictionary — so "back" always means *their* way back.
export function breadcrumb(currentTitle) {
  const hub = getHub();
  const items = [];
  items.push(`<a href="/guide" class="bc-home" title="The contents">📖 Contents</a>`);
  if (hub && hub.path !== "/guide" && hub.path !== "/guide/") {
    items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
    items.push(`<a href="${hub.path}" class="bc-hub" title="Back to ${esc(hub.title)}">${esc(hub.title)}</a>`);
  }
  items.push(`<span class="bc-sep" aria-hidden="true">›</span>`);
  items.push(`<span class="bc-current" aria-current="page">${esc(currentTitle)}</span>`);
  return `<nav class="breadcrumb" aria-label="You are here">${items.join("")}</nav>`;
}

||||||| 883dc17
// ── Breadcrumb navigation ──
// Returns a breadcrumb trail for a given page type and slug.
// This provides contextual navigation from Contents → Category → Page.
export function breadcrumb(type, slug, name) {
  if (!type || !name) return "";
  const typeLabels = {
    character: "Persons",
    place: "Lands & Places",
    article: "Articles & Aids",
  };
  const categoryHref = "/guide";
  return `<div class="breadcrumb"><a href="/guide">Contents</a> · <a href="${categoryHref}">${typeLabels[type] || "Pages"}</a> · <span class="current">${esc(name)}</span></div>`;
}

// ── Reader-added words, kept in this browser ──
// The server keeps them in its dictionary where it is writable (local); on
// the read-only serverless build they live here instead.
export const DICT_LS_KEY = "redbook-dictionary-additions";
export const dictNorm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export const dictLocal = () => { try { return JSON.parse(localStorage.getItem(DICT_LS_KEY) || "[]"); } catch { return []; } };
||||||| 883dc17
export const dictLocal = () => { try { return JSON.parse(localStorage.getItem(DICT_LS_KEY) || "[]"); } catch { return []; } };
export const dictLocal = () => { try { return JSON.parse(localStorage.getItem(DICT_LS_KEY) || "[]"); } catch { return []; } };

// ── Debounce ──────────────────────────────────────────────────────────────
// A shared helper so every "type to filter" surface settles down between
// keystrokes instead of rebuilding its list on every input event. The
// dictionary and glossary hold hundreds of entries; without this, every
// letter repaints the whole page.
let _debTimer = null;
export function debounce(fn, ms = 120) {
  return (...args) => {
    clearTimeout(_debTimer);
    _debTimer = setTimeout(() => fn(...args), ms);
  };
}
