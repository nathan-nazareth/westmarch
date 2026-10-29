/* ── Westmarch · the arena ──
   Boots from a single /api/roster payload (sessionStorage-cached), so search,
   picks, the tale of the tape and stats render instantly, client-side. */
"use strict";

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const disp = (a) => /\p{Lu}/u.test(a); // display aliases contain a capital; lowercase ones are search helpers

const state = { a: null, b: null, resolving: false };
const bySlug = new Map();
let ROSTER = null; // { v, weights, characters, fights, fights_total, readonly }
let WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 };

/* ── Search: same fuzzy scoring as the server (src/matcher.ts) ── */
const normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const clean = (s) => s.replace(/[^a-z0-9]+/g, "");

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// Exact > prefix > whole word > substring > Levenshtein similarity.
function scoreTokens(tokens, qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  for (const t of tokens) {
    const tc = clean(t);
    if (!tc) continue;
    let s = 0;
    if (tc === qc) s = 100;
    else if (tc.startsWith(qc)) s = 85;
    else if (t.split(/[^a-z0-9]+/).includes(qn)) s = 80;
    else if (tc.includes(qc)) s = 70;
    else if (qc.length >= 3) {
      const sim = 1 - lev(qc, tc) / Math.max(qc.length, tc.length);
      if (sim >= 0.55) s = Math.round(sim * 60);
    }
    if (s > best) best = s;
  }
  return best;
}

let SEARCH_INDEX = []; // [{ slug, name, species, faction, power, tokens }]
const nameToSlug = new Map(); // normalized name → slug (history rows reload matchups)
// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
function searchRoster(q, excludeSlug) {
  const qn = normalize(q);
  if (!qn) return [];
  return SEARCH_INDEX
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => ({ c, score: scoreTokens(c.tokens, qn) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.c.power - a.c.power)
    .slice(0, 8)
    .map((x) => x.c);
}

// The warrior picked on the other side, if any.
const opponentOf = (side) => state[side === "a" ? "b" : "a"];

/* ── Roster bootstrap: one request, then everything is local ── */
const STORE_KEY = "westmarch:roster";
let booted = false;

function applyRoster(data) {
  ROSTER = data;
  if (data.weights) WEIGHTS = data.weights;
  bySlug.clear();
  SEARCH_INDEX = [];
  nameToSlug.clear();
  for (const c of data.characters) {
    bySlug.set(c.slug, c);
    nameToSlug.set(normalize(c.name), c.slug);
    const tokens = [normalize(c.name)];
    for (const a of (c.aliases || "").split(",")) {
      const t = normalize(a);
      if (t) tokens.push(t);
    }
    SEARCH_INDEX.push({ slug: c.slug, name: c.name, species: c.species, kind: c.kind, faction: c.faction, power: c.power, tokens });
  }
  setFooter();
  renderRanks();
  loadHistory();
  if (!booted) {
    booted = true;
    prefill();
  }
}

async function boot() {
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null"); } catch {}
  if (cached && Array.isArray(cached.characters) && cached.characters.length) applyRoster(cached);

  try {
    const res = await fetch("/api/roster");
    const data = res.ok ? await res.json() : null;
    if (!data || !Array.isArray(data.characters) || !data.characters.length) return;
    if (!cached || cached.v !== data.v) { // unchanged since the cached copy
      applyRoster(data);
      try { sessionStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
    }
  } catch { /* offline: the cached roster (if any) still runs the arena */ }
  refreshFooter(); // the fight count is no longer part of the roster payload
}

/* Featured matchup when arriving without ?a=&b= — the classic on the bridge. */
function prefill() {
  const params = new URLSearchParams(location.search);
  const pa = params.get("a"), pb = params.get("b");
  if (pa || pb) {
    if (pa && bySlug.has(pa)) pick("a", bySlug.get(pa), { setInput: true });
    if (pb && bySlug.has(pb)) pick("b", bySlug.get(pb), { setInput: true });
    return;
  }
  const featA = bySlug.get("gandalf") ?? ROSTER.characters[0];
  const featB = bySlug.get("durins-bane") ?? ROSTER.characters[1];
  if (featA) pick("a", featA, { setInput: true, quiet: true });
  if (featB && featB.slug !== featA?.slug) pick("b", featB, { setInput: true, quiet: true });
}

/* ── Search box wiring (instant, keyboard-navigable) ── */
const opts = { a: [], b: [] };
const activeIdx = { a: -1, b: -1 };

for (const side of ["a", "b"]) {
  const input = $(`input-${side}`);
  const drop = $(`drop-${side}`);

  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (!q) { closeDrop(side); clearSide(side); return; }
    const opponent = opponentOf(side);
    const list = searchRoster(q, opponent?.slug); // local & instant — no debounce needed
    // If the only match is the warrior already in this duel, say so plainly
    // rather than the usual "no warrior by that name".
    const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
    renderOptions(side, list, onlyTheOpponent ? opponent : null);
  });

  input.addEventListener("keydown", (e) => {
    const list = opts[side];
    if (e.key === "ArrowDown" && list.length) { e.preventDefault(); setActive(side, Math.min(activeIdx[side] + 1, list.length - 1)); }
    else if (e.key === "ArrowUp" && list.length) { e.preventDefault(); setActive(side, Math.max(activeIdx[side] - 1, 0)); }
    else if (e.key === "Enter") {
      e.preventDefault();
      if (list.length) pick(side, list[Math.max(activeIdx[side], 0)], { setInput: true });
    } else if (e.key === "Escape") {
      closeDrop(side);
      if (!opts[side].length && input.value) { input.value = ""; clearSide(side); }
    }
  });
  input.addEventListener("blur", () => {
    setTimeout(() => {
      closeDrop(side);
      // Tabbing away from a fully-typed name loads it (exact match only).
      const q = normalize(input.value.trim());
      if (q && (!state[side] || normalize(state[side].name) !== q)) {
        const opponent = opponentOf(side);
        // The warrior already on the other side resolves to nothing — clear
        // the box, so an empty side never looks chosen.
        if (opponent && normalize(opponent.name) === q) { input.value = ""; return; }
        const hit = SEARCH_INDEX.find((c) => c.slug !== opponent?.slug && c.tokens.some((t) => t === q));
        if (hit) pick(side, bySlug.get(hit.slug), { setInput: true });
      }
    }, 150);
  });
}

function renderOptions(side, list, opponent) {
  const drop = $(`drop-${side}`);
  opts[side] = list;
  activeIdx[side] = list.length ? 0 : -1;
  drop.innerHTML = "";
  if (!list.length) {
    const none = document.createElement("div");
    none.className = "opt none";
    none.innerHTML = opponent
      ? `<span class="what">${esc(opponent.name)} is already in this duel — choose another warrior</span>`
      : `<span class="what">no warrior by that name — <a href="/guide">try the Red Book</a></span>`;
    drop.appendChild(none);
    $(`input-${side}`).setAttribute("aria-expanded", "false");
    $(`input-${side}`).removeAttribute("aria-activedescendant");
    return;
  }
  list.forEach((c, i) => {
    const div = document.createElement("div");
    div.className = "opt" + (i === 0 ? " active" : "");
    div.id = `opt-${side}-${i}`;
    div.setAttribute("role", "option");
    div.innerHTML = `<span class="who">${esc(c.name)}</span><span class="what">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    div.addEventListener("mousedown", (e) => { e.preventDefault(); pick(side, c, { setInput: true }); });
    div.addEventListener("mouseenter", () => setActive(side, i));
    drop.appendChild(div);
  });
  const input = $(`input-${side}`);
  input.setAttribute("aria-expanded", String(list.length > 0));
  if (list.length) input.setAttribute("aria-activedescendant", `opt-${side}-0`);
  else input.removeAttribute("aria-activedescendant");
}

function setActive(side, i) {
  activeIdx[side] = i;
  const kids = $(`drop-${side}`).querySelectorAll(".opt");
  kids.forEach((el, k) => el.classList.toggle("active", k === i));
  const el = kids[i];
  if (el) {
    el.scrollIntoView({ block: "nearest" });
    $(`input-${side}`).setAttribute("aria-activedescendant", el.id);
  }
}

function closeDrop(side) {
  $(`drop-${side}`).innerHTML = "";
  opts[side] = [];
  activeIdx[side] = -1;
  $(`input-${side}`).removeAttribute("aria-activedescendant");
  $(`input-${side}`).setAttribute("aria-expanded", "false");
}

/* ── Selection & rendering (all local data — instant) ── */
function pick(side, c, { setInput = false, quiet = false } = {}) {
  // Dropdown/Enter passes the lean search-index entry; always upgrade to the
  // full roster record so stats, age and blurb are present.
  const full = bySlug.get(c.slug);
  if (full) c = full;
  // A warrior cannot stand on both sides of the duel. The dropdown already
  // hides the opponent, so this guards the other doors in — Enter on a stale
  // list, and a hand-edited or shared ?a=&b= URL naming the same fighter twice.
  const opponent = opponentOf(side);
  if (opponent && opponent.slug === c.slug) {
    closeDrop(side);
    if (setInput) $(`input-${side}`).value = state[side] ? state[side].name : "";
    return;
  }
  if (setInput) $(`input-${side}`).value = c.name;
  closeDrop(side);
  if (state[side] && state[side].slug === c.slug) return;
  if (!quiet) clearResult();
  state[side] = c;
  renderCard(side, c);
  updateCenter();
  syncUrl();
}

function renderCard(side, c) {
  $(`card-${side}`).hidden = false;
  $(`hint-${side}`).hidden = true;
  const img = $(`img-${side}`);
  img.src = `/api/portrait/${c.slug}`;
  img.alt = `Portrait of ${c.name}`;
  $(`name-${side}`).textContent = c.name;
  $(`meta-${side}`).textContent = `${c.kind ?? c.species} · ${c.faction} · age ${fmtAge(c.age ?? "—")}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(disp).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb || "";
  const gl = $(`guide-${side}`);
  if (gl) gl.href = `/guide/character/${c.slug}`;
  $(`power-${side}`).textContent = `⚡ ${c.power}`;
}

/* ── URL & title stay in step with the matchup, so any duel is shareable ── */
function syncUrl() {
  const p = new URLSearchParams();
  if (state.a) p.set("a", state.a.slug);
  if (state.b) p.set("b", state.b.slug);
  const q = p.toString();
  history.replaceState(null, "", q ? `/?${q}` : "/");
  document.title = state.a && state.b
    ? `${state.a.name} vs ${state.b.name} — Westmarch`
    : "Westmarch · The Arena";
}

function fmtAge(age) {
  if (typeof age !== "number") return String(age);
  return age >= 10000 ? `${(age / 1000).toFixed(0)},000+ yrs` : age >= 1000 ? `${(age / 1000).toFixed(1)}k yrs` : age;
}

function clearSide(side) {
  state[side] = null;
  $(`card-${side}`).hidden = true;
  $(`hint-${side}`).hidden = false;
  $(`badge-${side}`).hidden = true;
  $(`card-${side}`).classList.remove("victorious", "defeated");
  clearResult();
  updateCenter();
}

/* ── The tale of the tape ── */
const rawOf = (c) =>
  c.strength * WEIGHTS.strength + c.mental * WEIGHTS.mental + c.weapon * WEIGHTS.weapon +
  c.agility * WEIGHTS.agility + c.experience * WEIGHTS.experience;
const vigourOf = (c) => { const raw = rawOf(c); return raw > 0 ? Math.max(0, Math.min(100, Math.round((c.power / raw) * 100))) : 0; };

const TAPE = [
  { key: "power", label: "Power", get: (c) => c.power, fmt: (v) => v.toFixed(1), isPower: true },
  { key: "weapon", label: "Weapon", weight: "weapon", get: (c) => c.weapon },
  { key: "strength", label: "Strength", weight: "strength", get: (c) => c.strength },
  { key: "experience", label: "Experience", weight: "experience", get: (c) => c.experience },
  { key: "mental", label: "Mental", weight: "mental", get: (c) => c.mental },
  { key: "agility", label: "Agility", weight: "agility", get: (c) => c.agility },
  { key: "vigour", label: "Vigour", get: vigourOf, fmt: (v) => `${Math.round(v)}` },
];

function updateCenter() {
  const both = !!(state.a && state.b);
  $("tape").hidden = !both;
  $("tape-label").hidden = !both;
  updateFightButton();
  if (both) renderTape();
}

function renderTape() {
  const tape = $("tape");
  tape.innerHTML = "";
  for (const row of TAPE) {
    const va = row.get(state.a), vb = row.get(state.b);
    const div = document.createElement("div");
    div.className = "tape-row" + (row.isPower ? " is-power" : "");
    div.dataset.key = row.key;
    const wt = row.weight ? `<span class="wt">×${WEIGHTS[row.weight].toFixed(2)}</span>` : "";
    const fmt = row.fmt ?? ((v) => Math.round(v));
    div.innerHTML =
      `<span class="tv left">${fmt(va)}</span>` +
      `<span class="tbar left"><span class="tfill"></span></span>` +
      `<span class="tlabel">${row.label}${wt}</span>` +
      `<span class="tbar right"><span class="tfill"></span></span>` +
      `<span class="tv right">${fmt(vb)}</span>`;
    tape.appendChild(div);
    const wl = div.querySelector(".tbar.left .tfill").style;
    const wr = div.querySelector(".tbar.right .tfill").style;
    requestAnimationFrame(() => setTimeout(() => {
      wl.width = `${Math.min(100, va)}%`;
      wr.width = `${Math.min(100, vb)}%`;
    }, 20));
  }
}

function markTapeLeads() {
  for (const div of $("tape").querySelectorAll(".tape-row")) {
    const row = TAPE.find((r) => r.key === div.dataset.key);
    const va = row.get(state.a), vb = row.get(state.b);
    div.classList.toggle("lead-a", va > vb);
    div.classList.toggle("lead-b", vb > va);
  }
}

/* ── Resolve a matchup ── */
function updateFightButton() {
  const btn = $("fight-btn");
  const both = !!(state.a && state.b);
  const same = both && state.a.slug === state.b.slug;
  btn.disabled = !both || same || state.resolving;
  if (same) showError("Choose two different warriors — no warrior duels himself.");
  else hideError();
}

async function resolveMatchup() {
  if (!state.a || !state.b || state.resolving) return;
  state.resolving = true;
  updateFightButton();
  clearResult();
  const btn = $("fight-btn");
  btn.textContent = "Resolving…";
  btn.classList.add("is-resolving");

  try {
    const [result] = await Promise.all([
      fetch("/api/fight", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ a: state.a.slug, b: state.b.slug }),
      }).then(async (r) => {
        if (!r.ok) {
          const e = await r.json().catch(() => null);
          throw new Error((e && e.error) || `The duel could not be resolved (${r.status}).`);
        }
        return r.json();
      }),
      wait(REDUCED ? 0 : 700),
    ]);
    showVerdict(result);
  } catch (e) {
    showError(e.message || "Could not resolve the matchup.");
  } finally {
    state.resolving = false;
    btn.textContent = "Resolve the duel";
    btn.classList.remove("is-resolving");
    updateFightButton();
  }
}

function showVerdict(result) {
  const winnerSide = state.a.slug === result.winner.slug ? "a" : "b";
  const loserSide = winnerSide === "a" ? "b" : "a";

  const wCard = $(`card-${winnerSide}`), lCard = $(`card-${loserSide}`);
  wCard.classList.add("victorious");
  lCard.classList.add("defeated");
  const wBadge = $(`badge-${winnerSide}`), lBadge = $(`badge-${loserSide}`);
  wBadge.textContent = "Victor";
  wBadge.className = "badge win";
  lBadge.textContent = "Vanquished";
  lBadge.className = "badge loss";
  wBadge.hidden = false;
  lBadge.hidden = false;

  markTapeLeads();

  const wp = result.winner.power, lp = result.loser.power;
  const gap = wp - lp;
  const margin =
    gap < 2 ? "A duel decided by a hair's breadth" :
    gap < 5 ? "A narrow verdict" :
    gap < 12 ? "A clear verdict" :
    gap < 25 ? "A decisive victory" :
    "No contest";

  $("verdict-title").textContent = `${result.winner.name} prevails`;
  $("verdict-scores").innerHTML =
    `<span class="sw">${esc(result.winner.name)} ⚡${wp}</span><span class="sl">⚡${lp} ${esc(result.loser.name)}</span>`;
  $("verdict-margin").textContent = `${margin} — margin ${(Math.round(gap * 10) / 10).toFixed(1)}.`;
  $("verdict-why").textContent = result.why;

  // The book's own account, when the books record this duel.
  const canon = result.canon;
  const canonWrap = $("verdict-canon-wrap");
  if (canonWrap) {
    if (canon) {
      $("verdict-canon").textContent = `📖 ${canon.note}`;
      $("verdict-canon-src").textContent = "— " + ({ h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion" })[canon.src];
      canonWrap.hidden = false;
    } else canonWrap.hidden = true;
  }
  $("verdict").hidden = false;
  $("again-buttons").hidden = false;

  // The power bar settles to the winner's share of total strength.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  wFill.style.width = lFill.style.width = "50%";
  const wShare = (wp / (wp + lp)) * 100;
  requestAnimationFrame(() => setTimeout(() => {
    wFill.style.width = `${wShare}%`;
    lFill.style.width = `${100 - wShare}%`;
  }, 30));

  recordMatchup(result.winner.name, result.loser.name);
  loadHistory();
  refreshFooter();

  // On a phone the verdict lands below the fold — bring it into view.
  if (matchMedia("(max-width: 900px)").matches)
    $("verdict").scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
}

function clearResult() {
  $("verdict").hidden = true;
  $("again-buttons").hidden = true;
  const cw = $("verdict-canon-wrap");
  if (cw) cw.hidden = true;
  hideError();
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated"));
  document.querySelectorAll(".badge").forEach((el) => (el.hidden = true));
  $("tape").querySelectorAll(".tape-row").forEach((el) => el.classList.remove("lead-a", "lead-b"));
}

function showError(msg) { const el = $("arena-error"); el.textContent = msg; el.hidden = false; }
function hideError() { $("arena-error").hidden = true; }

/* ── Tools ── */
$("fight-btn").addEventListener("click", resolveMatchup);
$("new-btn").addEventListener("click", reset);
$("random-btn").addEventListener("click", () => {
  if (!ROSTER || ROSTER.characters.length < 2) return;
  clearResult();
  let i = Math.floor(Math.random() * ROSTER.characters.length);
  let j = Math.floor(Math.random() * (ROSTER.characters.length - 1));
  if (j >= i) j++;
  pick("a", ROSTER.characters[i], { setInput: true, quiet: true });
  pick("b", ROSTER.characters[j], { setInput: true, quiet: true });
});

function reset() {
  clearResult();
  for (const side of ["a", "b"]) {
    $(`input-${side}`).value = "";
    state[side] = null;
    $(`card-${side}`).hidden = true;
    $(`hint-${side}`).hidden = false;
  }
  updateCenter();
  history.replaceState(null, "", "/");
  document.title = "Westmarch · The Arena";
  $("input-a").focus();
}

/* ── History & footer ──
   On serverless (Vercel, readonly roster) matchups live in this browser's
   localStorage; on the Bun server the chronicle is authoritative. */
const localMatches = () => {
  try { return JSON.parse(localStorage.getItem("matchups") || "[]"); } catch { return []; }
};
const recordMatchup = (winner, loser) => {
  if (!ROSTER?.readonly) return; // the Bun server records it in the fights table
  const list = localMatches();
  list.unshift({ winner, loser, fought_at: new Date().toISOString().slice(0, 19).replace("T", " ") });
  localStorage.setItem("matchups", JSON.stringify(list.slice(0, 12)));
};

async function loadHistory() {
  let list = [];
  if (ROSTER && !ROSTER.readonly) {
    try { list = await (await fetch("/api/fights")).json(); } catch {}
  }
  if (!Array.isArray(list) || !list.length) list = localMatches();
  const ul = $("history-list");
  if (!list.length) {
    ul.innerHTML = '<li class="quiet">No matchups yet. The chronicle awaits.</li>';
    return;
  }
  ul.innerHTML = "";
  for (const f of list) {
    const wa = nameToSlug.get(normalize(f.winner));
    const lb = nameToSlug.get(normalize(f.loser));
    const li = document.createElement("li");
    if (wa && lb && bySlug.has(wa) && bySlug.has(lb)) {
      li.innerHTML = `<button class="hist-row" type="button" title="Load this matchup"><span><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span></button>`;
      li.querySelector("button").addEventListener("click", () => {
        clearResult();
        pick("a", bySlug.get(wa), { setInput: true, quiet: true });
        pick("b", bySlug.get(lb), { setInput: true, quiet: true });
      });
    } else {
      li.innerHTML = `<span><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span>`;
    }
    ul.appendChild(li);
  }
}

function setFooter() {
  if (!ROSTER) return;
  const fights = (ROSTER.fights_total ?? 0) + (ROSTER.readonly ? localMatches().length : 0);
  $("roster-count").textContent = `${ROSTER.characters.length} warriors in the chronicle · ${fights} matchups resolved`;
}
async function refreshFooter() {
  if (ROSTER && !ROSTER.readonly) {
    try {
      const s = await (await fetch("/api/stats")).json();
      if (typeof s.fights === "number") ROSTER.fights_total = s.fights;
    } catch {}
  }
  setFooter();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ── "/" focuses the first search from anywhere (parity with the guide) ── */
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  e.preventDefault();
  $("input-a").focus();
  $("input-a").select();
});

/* ── The leaderboard: the roster's strongest and humblest, by its own measure ── */
function renderRanks() {
  if (!ROSTER) return;
  const top = $("rank-top"), bottom = $("rank-bottom");
  if (!top || !bottom) return;
  const sorted = [...ROSTER.characters].sort((a, b) => b.power - a.power);
  const row = (c) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="/?a=${c.slug}">${esc(c.name)}</a> <span class="p">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    return li;
  };
  top.innerHTML = bottom.innerHTML = "";
  for (const c of sorted.slice(0, 15)) top.appendChild(row(c));
  for (const c of [...sorted].reverse().slice(0, 5)) bottom.appendChild(row(c));
}

boot();
