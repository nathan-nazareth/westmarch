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

async function getJson(url) {
  const r = await fetch(url);
  return r.ok ? r.json() : null;
}
const setTitle = (t) => { document.title = t ? `${t} — The Red Book` : "Middle-earth — The Red Book"; };

// deep section — the rubric
function deepBlock(deepHtml) {
  if (!deepHtml) return "";
  return `
    <button class="deep-gate" onclick="this.nextElementSibling.classList.toggle('open')">the ending is hidden — tap to read it now</button>
    <div class="deep-body ${spoilersOn ? "open" : ""}">
      <div class="deep-inner"><h4>What came after</h4>${deepHtml}</div>
    </div>`;
}
function paragraphs(html) {
  return html.split(/\n\n+/).map((p) => `<p>${p}</p>`).join("");
}

// ── Home: contents page ──
async function renderHome() {
  setTitle(null);
  content().innerHTML = `
    <div class="toc">
      <h1>The Red Book of Westmarch</h1>
      <p class="subtitle">Being a guide to the persons, peoples and places of Middle-earth — written plainly, and correct.</p>
      <a class="toc-row" href="/guide/article/start-here">
        <span class="toc-name">Where to begin reading</span><span class="leader"></span><span class="toc-sub">two minutes</span>
      </a>
      <a class="toc-row" href="/guide/article/the-three-ages">
        <span class="toc-name">The Three Ages of the world</span><span class="leader"></span><span class="toc-sub">one page</span>
      </a>
      <a class="toc-row" href="/guide/character/bilbo-baggins">
        <span class="toc-name">Bilbo Baggins</span><span class="leader"></span><span class="toc-sub">where it starts</span>
      </a>
      <a class="toc-row" href="/guide/character/luthien">
        <span class="toc-name">Lúthien Tinúviel</span><span class="leader"></span><span class="toc-sub">the greatest tale</span>
      </a>
      <a class="toc-row" href="/guide/place/gondolin">
        <span class="toc-name">Gondolin</span><span class="leader"></span><span class="toc-sub">the hidden city</span>
      </a>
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
        <p class="quiet" style="font-size:.88rem">Endings and fates sit behind the lamp above — off until you light it, so nothing is spoiled before its page.</p>
      </div>
    </div>`;
}

// ── Character ──
async function renderCharacter(slug) {
  const d = await getJson(`/api/guide/character/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet">No such character. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  const badges = d.books.map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
  const grouped = REL_GROUPS.map(([title, kinds]) => {
    const rows = d.relations.filter((r) => kinds.includes(r.relation));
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
        <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" />
        <div class="caption">${esc(d.species)}</div>
      </div>
      <div>
        <h1>${esc(d.name)}</h1>
        <p class="meta">${esc(d.faction)}</p>
        <div class="badges">${badges}</div>
        <div class="desc">${paragraphs(d.desc_html)}</div>
        ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
        <a class="arena-cta" href="/?a=${d.slug}">⚔️ settle who would win, in the arena</a>
        ${grouped ? `<div class="rels">${grouped}</div>` : ""}
      </div>
    </div>`;
}

// ── Place ──
async function renderPlace(slug) {
  const d = await getJson(`/api/guide/place/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet">No such place. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="place-page article">
      <h1>${esc(d.name)}</h1>
      <p class="meta">${esc(d.type)}</p>
      <div class="badges">${(d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("")}</div>
      <div class="desc">${paragraphs(d.desc_html)}</div>
      ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
    </div>`;
}

// ── Article ──
async function renderArticle(slug) {
  const d = await getJson(`/api/guide/article/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet">No such article. <a href="/guide">Contents.</a></p>`; return; }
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
});
window.addEventListener("popstate", route);

// ── Search ──
const input = $("search-input"), drop = $("search-drop");
let token = 0;
input.addEventListener("input", () => {
  const q = input.value.trim();
  const t = ++token;
  if (!q) { drop.innerHTML = ""; return; }
  setTimeout(async () => {
    if (token !== t) return;
    const res = await (await fetch(`/api/guide/search?q=${encodeURIComponent(q)}`)).json();
    if (token !== t || !Array.isArray(res)) return;
    drop.innerHTML = "";
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${r.kind === "place" ? "place" : "person"}</span>`;
      div.addEventListener("mousedown", (e) => {
        e.preventDefault();
        input.value = "";
        drop.innerHTML = "";
        const href = `/guide/${r.kind}/${r.slug}`;
        history.pushState(null, "", href);
        route();
      });
      drop.appendChild(div);
    }
  }, 160);
});
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    const first = drop.querySelector(".opt");
    if (first) first.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
  }
});
input.addEventListener("blur", () => setTimeout(() => (drop.innerHTML = ""), 150));
