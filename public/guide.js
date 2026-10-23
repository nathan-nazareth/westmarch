/* ── The Guide: SPA router & rendering ── */
"use strict";

const $ = (id) => document.getElementById(id);
const content = () => $("content");
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

const REL_GROUPS = [
  ["Parents & Children", ["father", "mother", "child"]],
  ["Spouse", ["spouse"]],
  ["Siblings", ["sibling"]],
  ["Kin", ["kin", "cousin", "uncle", "ancestor"]],
  ["Mentors & Masters", ["mentor", "student", "master"]],
  ["Companions & Allies", ["companion", "ally", "servant"]],
  ["Foes & Fates", ["enemy", "slayer", "slain-by"]],
];

function relLabel(r) {
  return { father: "father", mother: "mother", child: "child", spouse: "spouse", sibling: "sibling",
    cousin: "cousin", uncle: "uncle", ancestor: "ancestor", kin: "kin", mentor: "mentor", student: "taught",
    master: "master of", servant: "servant of", companion: "companion", ally: "ally", enemy: "foe",
    slayer: "slew", "slain-by": "slain by" }[r] || r;
}

async function getJson(url) {
  const r = await fetch(url);
  if (!r.ok) return null;
  return r.json();
}

function setTitle(t) { document.title = t ? `${t} — Middle-earth Guide` : "Middle-earth — The Guide"; }

// ── Home ──
async function renderHome() {
  setTitle(null);
  content().innerHTML = `
    <a class="article-card" href="/guide/article/start-here">
      <h2>🗺️ Start Here: Which Tolkien Book First?</h2>
      <p>Never read Tolkien? The honest reading order, and why — in one short page.</p>
      <span class="go">Read →</span>
    </a>
    <a class="article-card" href="/guide/article/the-three-ages">
      <h2>⏳ The Three Ages, In One Page</h2>
      <p>The whole history of the world — from the Two Trees to the One Ring — on a single page.</p>
      <span class="go">Read →</span>
    </a>
    <p class="home-h">Or search anyone, above — from Gandalf to Golfimbul.</p>
    <p class="home-h">Try</p>
    <p class="quiet" style="line-height:2">
      <a href="/guide/character/luthien">Lúthien</a> ·
      <a href="/guide/character/turin">Túrin</a> ·
      <a href="/guide/character/eowyn">Éowyn</a> ·
      <a href="/guide/place/gondolin">Gondolin</a> ·
      <a href="/guide/place/moria-gate">The West-gate of Moria</a> ·
      <a href="/guide/character/gollum">Gollum</a> ·
      <a href="/guide/place/minas-tirith">Minas Tirith</a>
    </p>`;
}

// ── Character profile ──
async function renderCharacter(slug) {
  const d = await getJson(`/api/guide/character/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet center">No such character. <a href="/guide">Back to the guide.</a></p>`; return; }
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
    <a class="backlink" href="/guide">← The Guide</a>
    <div class="profile">
      <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" />
      <div>
        <h1>${esc(d.name)}</h1>
        <p class="meta">${esc(d.species)} · ${esc(d.faction)}</p>
        <div class="badges">${badges}</div>
        <div class="desc">${d.desc_html}</div>
        <a class="arena-cta" href="/?a=${d.slug}">⚔️ Think you know who'd win? Settle it in the arena →</a>
        ${grouped ? `<div class="rels">${grouped}</div>` : ""}
      </div>
    </div>`;
}

// ── Place profile ──
async function renderPlace(slug) {
  const d = await getJson(`/api/guide/place/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet center">No such place. <a href="/guide">Back to the guide.</a></p>`; return; }
  setTitle(d.name);
  content().innerHTML = `
    <a class="backlink" href="/guide">← The Guide</a>
    <div class="article">
      <h1>📍 ${esc(d.name)}</h1>
      <p class="meta">${esc(d.type)}</p>
      <div class="badges">${(d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("")}</div>
      <div class="desc">${d.desc_html}</div>
    </div>`;
}

// ── Article ──
async function renderArticle(slug) {
  const d = await getJson(`/api/guide/article/${slug}`);
  if (!d) { content().innerHTML = `<p class="quiet center">No such article. <a href="/guide">Back.</a></p>`; return; }
  setTitle(d.title);
  content().innerHTML = `
    <a class="backlink" href="/guide">← The Guide</a>
    <div class="article">
      <h1>${esc(d.title)}</h1>
      ${d.html}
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
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${r.kind}</span>`;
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
