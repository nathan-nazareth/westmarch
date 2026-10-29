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
    <button class="deep-gate" aria-expanded="false" onclick="var b=this.nextElementSibling; var open=b.classList.toggle('open'); this.setAttribute('aria-expanded', open); this.innerHTML=open?'🕯️ Hide ending':'🕯️ The ending is hidden — tap to read it now'">🕯️ The ending is hidden — tap to read it now</button>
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
  ["Men & Women", ["Man", "Woman", "Dunedan", "Numenorean", "Druedain"]],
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
  saveHub("/guide", "Contents");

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

  const livingBanner = `
    <div class="living-banner">
      <a class="living-card" href="/guide/verse">
        <div class="living-icon">🔮</div>
        <div class="living-body">
          <div class="living-badge-row">
            <span class="living-tag">🔮 Riddles Game</span>
            <span class="living-tag live">📜 Living Chronicles</span>
          </div>
          <span class="living-title">Riddles in the Dark &amp; The Living Chronicles</span>
          <p class="living-desc">Play Bilbo &amp; Gollum's riddle game, read hourly war chronicles, and explore living histories.</p>
        </div>
        <span class="living-arrow">→</span>
      </a>
    </div>`;

  const featured = [
    tocRow("/guide/article/start-here", "Where to begin reading", "two minutes"),
    tocRow("/guide/article/the-three-ages", "The Three Ages of the world", "one page"),
    tocRow("/guide/article/how-to-say-the-names", "How to say the names", "one minute"),
    tocRow("/guide/glossary", "Glossary of Middle-earth", "every name, place and word"),
    tocRow("/guide/dictionary", "Dictionary of Middle-earth", `every word Tolkien made`),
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
      ${livingBanner}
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
    ${hubBackLink()}
    <div class="profile">
      <div class="plate">
        <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" loading="lazy" />
        <div class="caption">${esc(d.kind ?? d.species)}</div>
      </div>
      <div>
        <h1>${esc(d.name)}</h1>
        ${d.home
          ? `<p class="meta">of <a href="/guide/place/${d.home.slug}">${esc(d.home.name)}</a></p>`
          : `<p class="meta">${esc(d.faction)}</p>`}
        <div class="badges">${badges}</div>
        <div class="desc">${paragraphs(d.desc_html || "")}</div>
        ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
        <a class="arena-cta" href="/arena?a=${d.slug}">⚔️ settle who would win, in the arena</a>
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
    ${hubBackLink()}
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
  saveHub(`/guide/article/${slug}`, d.title);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article">
      <p class="kicker">${esc(d.kicker || "")}</p>
      <h1>${esc(d.title)}</h1>
      <div class="body">${d.html}</div>
    </div>`;
}

// ── Glossary ──
// The whole of Middle-earth in one index: every person (with their other
// names), every place, every word the books invented, every article.
// Filter by kind, or type to narrow it — the same search the header box uses.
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

async function renderGlossary(presetQuery = "") {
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
        <input id="gloss-filter" type="text" placeholder="Filter — try lembas, Moria, Nazgûl…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
        <div class="gloss-kinds" role="group" aria-label="Filter by kind">
          ${GLOSS_KINDS.map((k, i) => `<button type="button" class="gloss-kind${i === 0 ? " on" : ""}" data-kind="${k.key}">${k.label} <span class="n">${counts[k.key]}</span></button>`).join("")}
        </div>
      </div>
      <p id="gloss-count" class="quiet"></p>
      <nav id="gloss-letters" class="gloss-letters" aria-label="Jump to letter"></nav>
      <div id="gloss-list"></div>

      <p class="quiet gloss-foot">The words live in the <a href="/guide/dictionary">Dictionary of Middle-earth</a>, where readers may add more.</p>
    </div>`;

  const filterInput = $("gloss-filter");
  const listEl = $("gloss-list");
  const countEl = $("gloss-count");
  const lettersEl = $("gloss-letters");
  let kind = "all";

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
        html += `<h3 class="gloss-letter" id="gloss-${esc(L)}">${esc(L)}</h3>`;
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
    listEl.innerHTML = html || `<p class="quiet">Nothing under that name. <a href="/guide/request">Ask the book-keepers for it.</a></p>`;
  }

  filterInput.addEventListener("input", paint);
  for (const btn of document.querySelectorAll(".gloss-kind")) {
    btn.addEventListener("click", () => {
      kind = btn.dataset.kind;
      for (const b of document.querySelectorAll(".gloss-kind")) b.classList.toggle("on", b === btn);
      paint();
    });
  }

  paint();
  if (presetQuery) filterInput.focus();
}

// ── Riddles & Chronicles ──
// The book's growing pages: riddles with their answers hidden, the arena's
// chronicled duels, place portraits, the anthology and the almanac. One fetch
// of /api/guide/verse; the tabs are drawn from the files themselves.
let verseCache = null;
async function getVerse() {
  if (verseCache) return verseCache;
  const d = await getJson("/api/guide/verse");
  if (!Array.isArray(d)) return null;
  verseCache = d;
  return verseCache;
}

// Inline markdown: bold, then italic. Everything else is escaped first.
const mdInline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>");

// One block of the file: a heading, a quote, a rule, a lone italic note, or
// a paragraph of prose.
function mdBlock(block) {
  const flat = block.trim();
  if (!flat) return "";
  if (flat === "---") return `<hr class="verse-hr" />`;
  if (flat.startsWith("### ")) return `<h4 class="verse-h">${mdInline(flat.slice(4))}</h4>`;
  if (flat.startsWith("## ")) return `<h3 class="verse-h">${mdInline(flat.slice(3))}</h3>`;
  if (flat.startsWith("# ")) return "";
  if (flat.startsWith("> ")) return `<blockquote class="verse-quote">${mdInline(flat.slice(2))}</blockquote>`;
  const one = flat.replace(/\n/g, " ");
  if (/^\*[^*]+\*$/.test(one)) return `<p class="verse-note">${mdInline(one)}</p>`;
  return `<p>${one.split(/\s{2,}/).map(mdInline).join(" ")}</p>`;
}

// The file split into its entries: everything before the first "## " is the
// preamble, each "## " starts an entry. Newest first for the chronicles.
function verseEntries(body, reverse) {
  const parts = body.split(/^## /m);
  const preamble = parts[0];
  let entries = parts.slice(1).map((p) => "## " + p);
  if (reverse) entries = entries.reverse();
  return { preamble, entries };
}

// Clean text for guessing riddles
function cleanRiddleToken(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function checkRiddleGuess(rawGuess, rawAnswer) {
  const g = cleanRiddleToken(rawGuess);
  const a = cleanRiddleToken(rawAnswer);
  if (!g || !a) return false;
  if (g === a) return true;

  const stopWords = new Set(["the", "a", "an", "of", "lord", "king", "queen", "lady"]);
  const gWords = g.split(" ").filter((w) => !stopWords.has(w) && w.length > 1);
  const aWords = a.split(" ").filter((w) => !stopWords.has(w) && w.length > 1);

  if (gWords.length === 0 || aWords.length === 0) return false;

  const aSet = new Set(aWords);
  const matchesAllG = gWords.every((w) => aSet.has(w) || aWords.some((aw) => aw.includes(w) || w.includes(aw)));
  if (matchesAllG && gWords.length >= Math.min(1, aWords.length - 1)) return true;

  if (aWords.length === 1 && gWords.length === 1 && (aWords[0].includes(gWords[0]) || gWords[0].includes(aWords[0]))) {
    if (gWords[0].length >= 3) return true;
  }
  return false;
}

// A riddle: interactive game card with guessing box and Gollum-style reveals.
function riddleHtml(chunk, idx) {
  const nl = chunk.indexOf("\n");
  const head = chunk.slice(0, nl).trim();
  const rest = chunk.slice(nl + 1).trim();
  const m = rest.match(/\n\n\*([^*]+)\*\s*$/);
  const answer = m ? m[1].trim() : "";
  const verse = (m ? rest.slice(0, m.index) : rest).trim();
  const stanzas = verse.split(/\n{2,}/)
    .map((s) => s.split(/\n/).map(mdInline).join("<br />"))
    .map((s) => `<span class="riddle-stanza">${s}</span>`)
    .join("");
  return `<div class="riddle-card" data-answer="${esc(answer)}" data-idx="${idx}">
    <div class="riddle-card-head">
      <h4 class="verse-h">${mdInline(head)}</h4>
      <span class="riddle-badge">Unsolved</span>
    </div>
    <p class="riddle-verse">${stanzas}</p>
    <form class="riddle-guess-form" onsubmit="return false;">
      <div class="riddle-input-group">
        <input type="text" class="riddle-input" placeholder="What is it, precious? Type your guess..." autocomplete="off" spellcheck="false" />
        <button type="submit" class="riddle-check-btn">Guess</button>
        <button type="button" class="riddle-gate">🕯️ Reveal</button>
      </div>
      <div class="riddle-feedback"></div>
    </form>
    <div class="riddle-answer"><span>Answer: ${mdInline(answer)}</span></div>
  </div>`;
}

function verseDocHtml(doc) {
  if (!doc.body.trim()) {
    return `<p class="quiet">Nothing written here yet — the keepers are still at work.</p>`;
  }
  if (doc.slug === "riddles") {
    const chunks = doc.body.split(/^### /m).slice(1);
    if (!chunks.length) return `<p class="quiet">No riddles yet.</p>`;
    const caveHeader = `
      <div class="riddle-cave-banner">
        <div class="riddle-cave-top">
          <span class="cave-icon">👁️‍🗨️</span>
          <div class="cave-headings">
            <h2>Riddles in the Dark</h2>
            <p class="cave-quote">“What has it got in its pocketses? Ask us, yes, ask us!”</p>
          </div>
          <div class="riddle-score-pill">
            <span class="score-num" id="riddles-score">0 / ${chunks.length}</span>
            <span class="score-lbl">solved</span>
          </div>
        </div>
        <div class="riddle-disclaimer">
          <strong>📜 Note on origins:</strong> These riddles are modern fan-composed verses written hourly in the manner of Bilbo and Gollum’s contest beneath the Misty Mountains, grounded strictly in Tolkien’s books. They are not original verses by J.R.R. Tolkien.
        </div>
      </div>`;
    return caveHeader + `<div class="riddles-list">${chunks.map((c, i) => riddleHtml(c, i)).join("")}</div>`;
  }
  const { preamble, entries } = verseEntries(doc.body, doc.slug === "duels" || doc.slug === "anthology");
  const intro = preamble.split(/\n{2,}/).map(mdBlock).join("");
  const body = entries.map((e) => {
    const blocks = e.split(/\n{2,}/);
    return `<div class="verse-entry">${blocks.map(mdBlock).join("")}</div>`;
  }).join("");
  return intro + body;
}

async function renderVerse() {
  setTitle("Riddles & Chronicles");
  content().innerHTML = `<p class="center quiet">Opening the chronicles…</p>`;
  const docs = await getVerse();
  if (!docs) return errorPanel("The chronicles");
  saveHub("/guide/verse", "Riddles & Chronicles");

  const counts = {};
  for (const d of docs) {
    counts[d.slug] = d.slug === "riddles"
      ? d.body.split(/^### /m).length - 1
      : d.body.split(/^## /m).length - 1;
  }

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article verse-page">
      <p class="kicker">pages the keepers add to, hour by hour</p>
      <h1>Riddles &amp; Chronicles</h1>
      <p class="desc intro">The Red Book keeps a few pages that grow of their own accord — riddles in the old manner, the bouts the arena has witnessed, portraits of the lands, the curator's chosen chapters, and an almanac of remembered deeds. All from the books alone.</p>
      <div class="verse-tabs" role="group" aria-label="Choose a page">
        ${docs.map((d, i) => `<button type="button" class="verse-tab${i === 0 ? " on" : ""}" data-slug="${d.slug}">${esc(d.title)} <span class="n">${counts[d.slug]}</span></button>`).join("")}
      </div>
      <p id="verse-kicker" class="verse-kicker"></p>
      <div id="verse-body"></div>
    </div>`;

  const bodyEl = $("verse-body");
  const kickerEl = $("verse-kicker");

  function show(slug) {
    const doc = docs.find((d) => d.slug === slug) || docs[0];
    kickerEl.textContent = doc.kicker;
    bodyEl.innerHTML = verseDocHtml(doc);
    bodyEl.scrollIntoView({ block: "nearest" });
  }

  for (const btn of document.querySelectorAll(".verse-tab")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".verse-tab")) b.classList.toggle("on", b === btn);
      show(btn.dataset.slug);
    });
  }

  function updateRiddleScore() {
    const scoreEl = $("riddles-score");
    if (!scoreEl) return;
    const cards = bodyEl.querySelectorAll(".riddle-card");
    const solved = bodyEl.querySelectorAll(".riddle-card.solved").length;
    scoreEl.textContent = `${solved} / ${cards.length}`;
  }

  // The reveal gate: one click, one answer.
  bodyEl.addEventListener("click", (e) => {
    const gate = e.target.closest(".riddle-gate");
    if (!gate) return;
    const card = gate.closest(".riddle-card");
    const answer = card ? card.querySelector(".riddle-answer") : gate.nextElementSibling;
    if (!answer) return;
    const open = answer.classList.toggle("open");
    gate.textContent = open ? "🕯️ Hide" : "🕯️ Reveal";
    gate.classList.toggle("on", open);
  });

  // The guess gate: type a name, hit Guess, and see if it matches the verse.
  bodyEl.addEventListener("submit", (e) => {
    const form = e.target.closest(".riddle-guess-form");
    if (!form) return;
    e.preventDefault();
    const card = form.closest(".riddle-card");
    if (!card) return;
    const answer = card.dataset.answer || "";
    const input = form.querySelector(".riddle-input");
    const feedback = form.querySelector(".riddle-feedback");
    const badge = card.querySelector(".riddle-badge");
    const guess = input.value.trim();

    if (!guess) return;

    if (checkRiddleGuess(guess, answer)) {
      card.classList.add("solved");
      if (badge) {
        badge.textContent = "✓ Solved";
      }
      if (feedback) {
        feedback.className = "riddle-feedback correct";
        feedback.innerHTML = `✨ Correct, my preciousss! It is <strong>${esc(answer)}</strong>.`;
      }
      const ansDiv = card.querySelector(".riddle-answer");
      if (ansDiv) ansDiv.classList.add("open");
      const gate = form.querySelector(".riddle-gate");
      if (gate) {
        gate.textContent = "🕯️ Hide";
        gate.classList.add("on");
      }
      updateRiddleScore();
    } else {
      if (feedback) {
        feedback.className = "riddle-feedback incorrect";
        feedback.textContent = "❌ Not what's in our pocketses... try another guess or click Reveal!";
      }
    }
  });

  show(docs[0]?.slug || "riddles");
}

// ── Dictionary ──
// Every word the books invented — searchable, and extendable: readers add
// their own words, which go to the server's database where it is writable
// (local) and into this browser's storage where it is not (the read-only
// serverless build).
const DICT_LS_KEY = "redbook-dictionary-additions";
const dictNorm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const dictLocal = () => { try { return JSON.parse(localStorage.getItem(DICT_LS_KEY) || "[]"); } catch { return []; } };

async function renderDictionary(presetQuery = "") {
  setTitle("Dictionary of Middle-earth");
  content().innerHTML = `<p class="center quiet">Opening the dictionary…</p>`;
  const data = await getJson("/api/guide/dictionary");
  if (!Array.isArray(data)) return errorPanel("The dictionary");
  const bookWords = data;

  const all = () => [...bookWords, ...dictLocal()]
    .sort((a, b) => dictNorm(a.word).localeCompare(dictNorm(b.word), "en", { sensitivity: "base" }));

  setTitle("Dictionary of Middle-earth");
  saveHub("/guide/dictionary", "Dictionary of Middle-earth");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article dict-page">
      <p class="kicker">the words the books invented</p>
      <h1>Dictionary of Middle-earth</h1>
      <p class="desc intro">Every name here is Tolkien's own coinage — things, peoples, languages, plants and sayings that exist in no other book. Persons and places have their own pages (find them all in the <a href="/guide/glossary">Glossary</a>); this is for the rest of the vocabulary. And like any good dictionary, it can grow: add a word of the books below.</p>
      <input id="dict-filter" type="text" placeholder="Search the dictionary — try mithril, or mathom…" autocomplete="off" spellcheck="false" value="${esc(presetQuery)}" />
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
  const listEl = $("dict-list");
  const countEl = $("dict-count");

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
  filterInput.addEventListener("input", paint);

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
        bookWords.push(body);
        note.textContent = `“${word}” is inked into the book's dictionary.`;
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
  });

  paint();
  if (presetQuery) filterInput.focus();
}

// ── Request an addition ──
// Reached from the bottom of every search: the reader names something the
// book lacks, and the request goes to the editor's email (via the API's
// provider) — or, where no mail is configured, as a prefilled letter they
// send themselves.
function renderRequest(presetQuery = "") {
  setTitle("Request an addition");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article request-page">
      <p class="kicker">the margins of the book</p>
      <h1>Request an addition</h1>
      <p class="desc intro">The Red Book is missing something? Name it — a person, a place, a word of the books — and say what it is. Good requests get their own page, credited to the shelf.</p>
      <form id="request-form">
        <div class="req-row">
          <label>It is a…
            <select name="kind">
              <option value="person">Person</option>
              <option value="place">Place</option>
              <option value="word">Word or thing</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label>Name or word
            <input name="name" type="text" placeholder="e.g. Goldberry" maxlength="80" required value="${esc(presetQuery)}" />
          </label>
        </div>
        <label>What is it? (as the books tell it)
          <textarea name="meaning" rows="4" placeholder="A sentence or three is plenty — who they are, or what the word means…" maxlength="1200" required></textarea>
        </label>
        <div class="req-row">
          <label>Where it appears (optional)
            <input name="book" type="text" placeholder="e.g. The Fellowship of the Ring, ch. 7" maxlength="120" />
          </label>
          <label>Your email (optional, for a reply)
            <input name="email" type="email" placeholder="you@example.com" maxlength="80" />
          </label>
        </div>
        <button type="submit" class="retry-btn">Send the request</button>
        <p id="request-note" class="quiet"></p>
      </form>
    </div>`;

  const note = $("request-note");
  $("request-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target;
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true;
    note.textContent = "Sealing the letter…";
    try {
      const r = await fetch("/api/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: f.kind.value, name: f.name.value.trim(), meaning: f.meaning.value.trim(),
          book: f.book.value.trim(), email: f.email.value.trim(),
        }),
      });
      const body = await r.json().catch(() => null);
      if (r.ok && body && body.ok && body.delivered) {
        note.innerHTML = `Sent — thank you. Your request is on its way to the book's keeper.`;
        f.reset();
      } else if (r.ok && body && body.ok && body.mailto) {
        const addressed = !/^mailto:\?/.test(body.mailto);
        note.innerHTML = `The raven is resting tonight, so the letter must go by hand: <a href="${body.mailto}">open it, ready written, in your own mail</a>${addressed ? " and send it along." : " — it will open addressed and filled in; send it to the book's keeper."}`;
      } else {
        throw new Error((body && body.error) || "could not send");
      }
    } catch (err) {
      note.textContent = (err && err.message ? err.message : "The letter blew away — try again in a moment.");
    }
    btn.disabled = false;
  });
}

// ── Router ──
function route() {
  const p = location.pathname;
  if (p === "/guide" || p === "/guide/") return renderHome();
  if (p === "/guide/glossary" || p === "/guide/glossary/")
    return renderGlossary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/verse" || p === "/guide/verse/") return renderVerse();
  if (p === "/guide/dictionary" || p === "/guide/dictionary/")
    return renderDictionary(new URLSearchParams(location.search).get("q") || "");
  if (p === "/guide/request" || p === "/guide/request/")
    return renderRequest(new URLSearchParams(location.search).get("q") || "");
  const m = p.match(/^\/guide\/(character|place|article)\/([a-z0-9-]+)\/?$/);
  if (!m) return renderHome();
  if (m[1] === "character") return renderCharacter(m[2]);
  if (m[1] === "place") return renderPlace(m[2]);
  return renderArticle(m[2]);
}
window.route = route; // the retry button uses it
route();
paintToggle();

// ── Referrer tracking for contextual back-links ──
// Hub pages (contents, articles, dictionary) remember themselves so that
// character/place pages can offer "back to <that page>".
const HUB_KEY = "redbook-hub";
function saveHub(pathname, title) {
  try { sessionStorage.setItem(HUB_KEY, JSON.stringify({ path: pathname, title: title })); } catch {}
}
function getHub() {
  try { return JSON.parse(sessionStorage.getItem(HUB_KEY) || "null"); } catch { return null; }
}
function clearHub() {
  try { sessionStorage.removeItem(HUB_KEY); } catch {}
}
function hubBackLink() {
  const hub = getHub();
  if (!hub) return "";
  return `<a class="backlink hub-back" href="${hub.path}">← back to ${esc(hub.title)}</a>`;
}

// Attach hub-saving to the existing router targets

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
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      const kindLabel = ({ character: "person", place: "place", article: "article", dictionary: "word" })[r.kind] || "page";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${kindLabel}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        closeDrop();
        const href = r.kind === "dictionary"
          ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
          : `/guide/${r.kind}/${r.slug}`;
        history.pushState(null, "", href);
        route();
        window.scrollTo(0, 0);
      });
      drop.appendChild(div);
    }
    // …then the full index, for anything the short list missed.
    const all = document.createElement("div");
    all.className = "opt request";
    all.innerHTML = `<span class="sub">See all ${res.length + 1}+ matches in the glossary</span><span class="kind">📖</span>`;
    all.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      const href = `/guide/glossary?q=${encodeURIComponent(q)}`;
      history.pushState(null, "", href);
      route();
      window.scrollTo(0, 0);
    });
    drop.appendChild(all);
    // …and always, at the bottom of the list, the open door:
    const req = document.createElement("div");
    req.className = "opt request";
    req.innerHTML = `<span class="sub">Can't find what you want? Request an addition</span><span class="kind">✉️</span>`;
    req.addEventListener("mousedown", (e) => {
      e.preventDefault();
      input.value = "";
      closeDrop();
      const href = `/guide/request?q=${encodeURIComponent(q)}`;
      history.pushState(null, "", href);
      route();
      window.scrollTo(0, 0);
    });
    drop.appendChild(req);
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
