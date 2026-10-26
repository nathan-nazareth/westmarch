/* ── The Guide — Red Book edition ── */
"use strict";

const $ = (id) => document.getElementById(id);
const content = () => $("content");
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

// ── spoiler state (off by default, persisted) ──
let spoilersOn = localStorage.getItem("redbook-endings") === "on";
const spoilerToggle = () => $("spoiler-toggle");
function paintToggle() {
  spoilerToggle().classList.toggle("on", spoilersOn);
  spoilerToggle().querySelector(".spoiler-label").textContent = `Endings: ${spoilersOn ? "on" : "off"}`;
  document.querySelectorAll(".deep-body").forEach((el) => el.classList.toggle("open", spoilersOn));
}
spoilerToggle().addEventListener("click", () => {
  spoilersOn = !spoilersOn;
  localStorage.setItem("redbook-endings", spoilersOn ? "on" : "off");
  paintToggle();
});

const REL_GROUPS = [
  ["Parents & children", ["father", "mother", "child"]],
  ["Marriage", ["spouse"]],
  ["Brothers & sisters", ["sibling"]],
  ["Kin & ancestors", ["kin", "cousin", "uncle", "ancestor"]],
  ["Mentors & masters", ["mentor", "student", "master"]],
  ["Companions & allies", ["companion", "ally", "servant"]],
  ["Foes & fates", ["enemy", "slayer", "slain-by"]],
];
const relLabel = (r) => ({
  father: "father", mother: "mother", child: "child", spouse: "married", sibling: "sibling",
  cousin: "cousin", uncle: "uncle", ancestor: "descends from", kin: "kin", mentor: "taught by",
  student: "taught", master: "master of", servant: "served", companion: "companion", ally: "ally",
  enemy: "foe", slayer: "slew", "slain-by": "slain by",
}[r] || r);

// Fetch that never lies: network failure, an HTML error page from the edge,
// or a bad status all land here — with a distinguishable "failed" state so
// the reader gets a retry instead of a false "no such page".
async function getJson(url) {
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
const failed = (d) => d && d.__failed;
const notFound = (d) => d && d.__notFound;

function errorPanel(what) {
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="load-error">
      <p><strong>${esc(what)} could not be loaded.</strong></p>
      <p class="quiet">The page lost its way between the shelves — usually a momentary thing.</p>
      <button class="retry-btn" onclick="route()">Try again</button>
    </div>`;
}
const setTitle = (t) => { document.title = t ? `${t} — The Red Book` : "Westmarch · The Red Book"; };

// deep section — the rubric
function deepBlock(deepHtml) {
  if (!deepHtml) return "";
  return `
    <button class="deep-gate" aria-expanded="false" onclick="var b=this.nextElementSibling; b.classList.toggle('open'); this.setAttribute('aria-expanded', b.classList.contains('open'))">🕯️ The ending is hidden — tap to read it now</button>
    <div class="deep-body ${spoilersOn ? "open" : ""}">
      <div class="deep-inner"><h4>What came after</h4>${deepHtml}</div>
    </div>`;
}
function paragraphs(html) {
  return html.split(/\n\n+/).map((p) => `<p>${p}</p>`).join("");
}

// ── Contents page (home) ──
// One fetch of /api/guide/index builds the whole book's table of contents:
// every person grouped by kind, every place grouped by region.
const SPECIES_CATS = [
  ["Powers, Maiar & spirits", ["Vala", "Maia", "Spirit"]],
  ["Elves & the Half-elven", ["Elf", "Halfelf", "HalfMaia"]],
  ["Men", ["Man", "Dunedan", "Numenorean", "Druedain"]],
  ["Hobbits", ["Hobbit"]],
  ["Dwarves", ["Dwarf", "Pettydwarf"]],
  ["Orcs & goblins", ["Orc", "Uruk"]],
  ["Trolls", ["Troll", "Olog"]],
  ["Dragons", ["Dragon"]],
  ["Ents", ["Ent", "Huorn"]],
  ["Wraiths & the undead", ["Nazgul", "Undead"]],
  ["Beasts & wild things", ["Spider", "Wolf", "Warg", "Hound", "Eagle", "Creature", "Raven", "Mearas", "Pony", "Fellbeast", "Skinchanger"]],
];
const normWord = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z]/g, "");
const catOf = (species) => {
  const n = normWord(species || "");
  for (const [cat, list] of SPECIES_CATS) if (list.includes(n)) return cat;
  return "Beasts & wild things";
};
let indexCache = null;
async function getIndex() {
  if (indexCache) return indexCache;
  const d = await getJson("/api/guide/index");
  if (!d || failed(d)) return null;
  indexCache = d;
  return d;
}

function tocRow(href, name, sub) {
  return `<a class="toc-row" href="${href}"><span class="toc-name">${esc(name)}</span><span class="leader"></span><span class="toc-sub">${esc(sub || "")}</span></a>`;
}

async function renderHome() {
  setTitle(null);
  content().innerHTML = `<p class="center quiet">Opening the book…</p>`;
  const idx = await getIndex();
  if (!idx) return errorPanel("The contents");
  setTitle(null);

  const peopleGroups = new Map();
  for (const c of idx.characters) {
    const cat = catOf(c.species);
    if (!peopleGroups.has(cat)) peopleGroups.set(cat, []);
    peopleGroups.get(cat).push(c);
  }
  const placeGroups = new Map();
  for (const p of idx.places) {
    const reg = p.region || "Other lands";
    if (!placeGroups.has(reg)) placeGroups.set(reg, []);
    placeGroups.get(reg).push(p);
  }

  const featured = [
    tocRow("/guide/article/start-here", "Where to begin reading", "two minutes"),
    tocRow("/guide/article/the-three-ages", "The Three Ages of the world", "one page"),
    tocRow("/guide/article/how-to-say-the-names", "How to say the names", "one minute"),
    tocRow("/guide/article/the-rings-of-power", "The Rings of Power, briefly", "one page"),
    tocRow("/guide/character/bilbo-baggins", "Bilbo Baggins", "where it starts"),
    tocRow("/guide/character/luthien", "Lúthien Tinúviel", "the greatest tale"),
    tocRow("/guide/place/gondolin", "Gondolin", "the hidden city"),
  ].join("");

  const peopleHtml = [...peopleGroups.entries()].map(([cat, list]) => `
    <section class="toc-group">
      <h3>${esc(cat)} <span class="count">${list.length}</span></h3>
      <div class="toc-links">${list.map((c) => `<a href="/guide/character/${esc(c.slug)}">${esc(c.name)}</a>`).join("")}</div>
    </section>`).join("");

  const placesHtml = [...placeGroups.entries()].map(([reg, list]) => `
    <section class="toc-group">
      <h3>${esc(reg)} <span class="count">${list.length}</span></h3>
      <div class="toc-links">${list.map((p) => `<a href="/guide/place/${esc(p.slug)}">${esc(p.name)}</a>`).join("")}</div>
    </section>`).join("");

  content().innerHTML = `
    <div class="toc">
      <h1>The Red Book of Westmarch</h1>
      <p class="subtitle">Being a guide to the persons, peoples and places of Middle-earth — written plainly, and correct.</p>
      ${featured}
      <div class="home-try">
        <h2>…or search for anyone, from Gandalf to Golfimbul —</h2>
        <p>
          <a href="/guide/character/turin">Túrin</a> ·
          <a href="/guide/character/eowyn">Éowyn</a> ·
          <a href="/guide/character/galadriel">Galadriel</a> ·
          <a href="/guide/character/gollum">Gollum</a> ·
          <a href="/guide/place/moria-gate">the West-gate of Moria</a> ·
          <a href="/guide/place/minas-tirith">Minas Tirith</a> ·
          <a href="/guide/place/lothlorien">Lothlórien</a>
        </p>
        <p><button id="random-btn" class="retry-btn random-btn">📖 Open the book at random</button></p>
        <p class="quiet" style="font-size:.88rem">Endings and fates sit behind the lamp above — off until you light it, so nothing is spoiled before its page.</p>
      </div>
      <section class="toc-group">
        <h3>Articles &amp; aids <span class="count">${idx.articles.length}</span></h3>
        <div class="toc-links">${idx.articles.map((a) => `<a href="/guide/article/${esc(a.slug)}">${esc(a.title)}</a>`).join("")}</div>
      </section>
      <div class="index-head"><h2>The whole book, page by page</h2></div>
      ${peopleHtml}
      <div class="index-head"><h2>The lands &amp; the places</h2></div>
      ${placesHtml}
    </div>`;

  $("random-btn").addEventListener("click", async () => {
    const d = await getIndex();
    if (!d) return;
    const pool = [
      ...d.characters.map((c) => `/guide/character/${c.slug}`),
      ...d.places.map((p) => `/guide/place/${p.slug}`),
      ...d.articles.map((a) => `/guide/article/${a.slug}`),
    ];
    const href = pool[Math.floor(Math.random() * pool.length)];
    history.pushState(null, "", href);
    route();
    window.scrollTo(0, 0);
  });
}

// ── Character ──
async function renderCharacter(slug) {
  const d = await getJson(`/api/guide/character/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) { content().innerHTML = `<p class="quiet">No such character. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
  const disp = (a) => /\p{Lu}/u.test(a);
  const akas = (d.aliases || []).filter(disp).slice(0, 6);
  const akasLine = akas.length ? `<p class="akas">also called <span>${akas.map(esc).join(" · ")}</span></p>` : "";
  const grouped = REL_GROUPS.map(([title, kinds]) => {
    const rows = (d.relations || []).filter((r) => kinds.includes(r.relation));
    if (!rows.length) return "";
    return `<h3>${title}</h3>` + rows.map((r) =>
      `<div class="rel-row"><span class="rel">${relLabel(r.relation)}</span>` +
      `<span><a href="/guide/character/${r.other}">${esc(r.name)}</a>${r.note ? ` <span class="note">— ${esc(r.note)}</span>` : ""}</span></div>`
    ).join("");
  }).join("");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="profile">
      <div class="plate">
        <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" loading="lazy" />
        <div class="caption">${esc(d.species)}</div>
      </div>
      <div>
        <h1>${esc(d.name)}</h1>
        ${d.home
          ? `<p class="meta">of <a href="/guide/place/${d.home.slug}">${esc(d.home.name)}</a></p>`
          : `<p class="meta">${esc(d.faction)}</p>`}
        <div class="badges">${badges}</div>
        <div class="desc">${paragraphs(d.desc_html || "")}</div>
        ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
        <a class="arena-cta" href="/?a=${d.slug}">⚔️ settle who would win, in the arena</a>
        ${akasLine}
        ${grouped ? `<div class="rels">${grouped}</div>` : ""}
      </div>
    </div>`;
}

// ── Place ──
async function renderPlace(slug) {
  const d = await getJson(`/api/guide/place/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) { content().innerHTML = `<p class="quiet">No such place. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="place-page article">
      <p class="kicker">${esc(d.region || "")}</p>
      <h1>${esc(d.name)}</h1>
      <p class="meta">${esc(d.type || "")}</p>
      <div class="badges">${(d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("")}</div>
      <div class="desc">${paragraphs(d.desc_html || "")}</div>
      ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
      ${(d.notables && d.notables.length)
        ? `<div class="notables"><h3>In the arena</h3><p class="chips">${d.notables.map((n) => `<a href="/guide/character/${n.slug}">${esc(n.name)} <span class="pw">⚡${n.power}</span></a>`).join("")}</p></div>`
        : ""}
    </div>`;
}

// ── Article ──
async function renderArticle(slug) {
  const d = await getJson(`/api/guide/article/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.title) { content().innerHTML = `<p class="quiet">No such article. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.title);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article">
      <p class="kicker">${esc(d.kicker || "")}</p>
      <h1>${esc(d.title)}</h1>
      <div class="body">${d.html}</div>
    </div>`;
}

// ── Router ──
function route() {
  const p = location.pathname;
  if (p === "/guide" || p === "/guide/") return renderHome();
  const m = p.match(/^\/guide\/(character|place|article)\/([a-z0-9-]+)\/?$/);
  if (!m) return renderHome();
  if (m[1] === "character") return renderCharacter(m[2]);
  if (m[1] === "place") return renderPlace(m[2]);
  return renderArticle(m[2]);
}
window.route = route; // the retry button uses it
route();
paintToggle();

document.body.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  if (!href || !href.startsWith("/guide")) return;
  e.preventDefault();
  history.pushState(null, "", href);
  route();
  window.scrollTo(0, 0); // a fresh page opens at its top, not mid-scroll
});
window.addEventListener("popstate", route);

// ── Search ──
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
  highlight = -1;
  if (!q) { closeDrop(); return; }
  setTimeout(async () => {
    if (token !== t) return;
    const res = await getJson(`/api/guide/search?q=${encodeURIComponent(q)}`);
    if (token !== t || !Array.isArray(res)) return;
    closeDrop();
    if (!res.length) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = `<span class="sub">no such name in the book</span>`;
      drop.appendChild(div);
      return;
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${({ character: "person", place: "place", article: "article" })[r.kind] || "page"}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        closeDrop();
        const href = `/guide/${r.kind}/${r.slug}`;
        history.pushState(null, "", href);
        route();
        window.scrollTo(0, 0);
      });
      drop.appendChild(div);
    }
  }, 160);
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
