/* ── Westmarch · the arena ── */
"use strict";

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const state = { a: null, b: null, resolving: false };
let WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 }; // refreshed from /api/stats

/* ── Search & autocomplete ──
   Fuzzy, case-insensitive; auto-loads the closest match while typing. */
const searchTokens = { a: 0, b: 0 };
const pendingPick = { a: 0, b: 0 };

for (const side of ["a", "b"]) {
  const input = $(`input-${side}`);
  const drop = $(`drop-${side}`);

  input.addEventListener("input", () => {
    const q = input.value.trim();
    const token = ++searchTokens[side];
    if (!q) { drop.innerHTML = ""; clearSide(side); return; }

    // Debounced search; top result auto-loads as the closest match.
    setTimeout(async () => {
      if (searchTokens[side] !== token) return;
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const list = await res.json();
      if (searchTokens[side] !== token) return;

      drop.innerHTML = "";
      list.forEach((c, i) => {
        const div = document.createElement("div");
        div.className = "opt" + (i === 0 ? " active" : "");
        div.innerHTML = `<span class="who">${esc(c.name)}</span><span class="what">${esc(c.species)} · ⚡${c.power}</span>`;
        div.addEventListener("mousedown", (e) => { e.preventDefault(); pick(side, c); });
        drop.appendChild(div);
      });

      if (list.length) {
        pendingPick[side] = searchTokens[side]; // gate this auto-pick against newer keystrokes
        pick(side, list[0], { auto: true }); // load closest match
      }
    }, 180);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = drop.querySelector(".opt");
      if (first) first.dispatchEvent(new MouseEvent("mousedown", { cancelable: true }));
    } else if (e.key === "Escape") drop.innerHTML = "";
  });
  input.addEventListener("blur", () => setTimeout(() => (drop.innerHTML = ""), 150));
}

function pick(side, c, opts = {}) {
  if (!opts.auto) $(`input-${side}`).value = c.name; // canonicalize only on explicit pick
  $(`drop-${side}`).innerHTML = "";
  if (state[side] && state[side].slug === c.slug) return; // already loaded
  if (opts.auto && pendingPick[side] !== searchTokens[side]) return; // superseded by newer keystrokes
  fetch(`/api/character/${c.slug}`)
    .then((r) => r.json())
    .then((full) => {
      if (!full || !full.slug) return; // 404 -> nothing
      if (opts.auto && pendingPick[side] !== searchTokens[side]) return; // stale, dropped
      state[side] = full;
      renderCard(side, full);
      updateFightButton();
    })
    .catch(() => {}); // ignore: user moved on to a new search
}

function renderCard(side, c) {
  // Loading a new fighter cancels any in-progress resolution and hides its result.
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated"));
  $("result").hidden = true;
  $("again-buttons").hidden = true;

  $(`card-${side}`).hidden = false;
  $(`hint-${side}`).hidden = true;
  $(`img-${side}`).src = `/api/portrait/${c.slug}`;
  $(`name-${side}`).textContent = c.name;
  $(`meta-${side}`).textContent = `${c.species} · ${c.faction} · age ${fmtAge(c.age)}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb;
  const lifeFrac = Math.min(1, c.age / c.max_age);
  const raw = ["weapon", "strength", "experience", "mental", "agility"].reduce((sum, k) => sum + c[k] * WEIGHTS[k], 0);
  const vigour = Math.max(0, Math.min(100, Math.round((c.power / raw) * 100))); // how much of their stats the years leave them
  const stats = [
    ["Weapon", c.weapon, WEIGHTS.weapon, "str"],
    ["Strength", c.strength, WEIGHTS.strength, "str"],
    ["Experience", c.experience, WEIGHTS.experience, "str"],
    ["Mental", c.mental, WEIGHTS.mental, "str"],
    ["Agility", c.agility, WEIGHTS.agility, "str"],
    ["Vigour", vigour, null, "lifeline"],
    ["Power", Math.round(c.power), null, "power"],
  ];
  const box = $(`stats-${side}`);
  box.innerHTML = "";
  for (const [label, val, weight, cls] of stats) {
    const row = document.createElement("div");
    row.className = `stat ${cls}`;
    const labelHtml = weight != null ? `${label} <span class="wt">×${weight.toFixed(2)}</span>` : label;
    row.innerHTML = `<span class="label">${labelHtml}</span><span class="bar"><span class="fill"></span></span><span class="val">${val}${cls === "lifeline" ? "%" : ""}</span>`;
    box.appendChild(row);
    requestAnimationFrame(() => setTimeout(() => (row.querySelector(".fill").style.width = `${Math.min(100, val)}%`), 30));
  }
}

function fmtAge(age) {
  return age >= 10000 ? `${(age / 1000).toFixed(0)},000+ yrs` : age >= 1000 ? `${(age / 1000).toFixed(1)}k yrs` : age;
}

function clearSide(side) {
  state[side] = null;
  $(`card-${side}`).hidden = true;
  $(`hint-${side}`).hidden = false;
  $(`crown-${side}`).parentElement.parentElement.classList.remove("victorious", "defeated");
  updateFightButton();
}

function updateFightButton() {
  $("fight-btn").disabled = !(state.a && state.b) || state.resolving;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ── Resolve a matchup ── */
$("fight-btn").addEventListener("click", () => resolveMatchup());
$("rematch-btn").addEventListener("click", () => resolveMatchup());
$("new-btn").addEventListener("click", () => reset());

async function resolveMatchup() {
  if (!state.a || !state.b || state.resolving) return;
  state.resolving = true;
  updateFightButton();
  $("result").hidden = true;
  $("again-buttons").hidden = true;
  document.querySelectorAll(".card").forEach((c) => c.classList.remove("victorious", "defeated"));
  document.querySelectorAll(".crown").forEach((c) => (c.style.transform = ""));

  const fightPromise = fetch("/api/fight", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ a: state.a.slug, b: state.b.slug }),
  }).then((r) => (r.ok ? r.json() : Promise.reject(new Error(rJsonError(r)))));

  // The two warriors close to meet in the centre.
  $("arena").classList.add("clash");
  await wait(620);

  // Impact.
  $("arena").classList.add("shake");
  $("flash").classList.add("on");
  burstSparks();
  setTimeout(() => $("flash").classList.remove("on"), 130);
  await wait(430);
  $("arena").classList.remove("shake");

  // The verdict.
  let result;
  try {
    result = await fightPromise;
  } catch (e) {
    $("arena").classList.remove("clash");
    alert(e.message || "Could not resolve the matchup.");
    state.resolving = false;
    updateFightButton();
    return;
  }

  const winnerSide = state.a.slug === result.winner.slug ? "a" : "b";
  const loserSide = winnerSide === "a" ? "b" : "a";

  $(`card-${winnerSide}`).classList.add("victorious");
  $(`card-${loserSide}`).classList.add("defeated");

  const r = $("result");
  r.hidden = false;
  $("result-title").textContent = `${result.winner.name} prevails`;
  $("result-subhead").textContent = `Effective power: ${result.winner.name} ${result.winner.power} to ${result.loser.name} ${result.loser.power}`;
  $("result-why").textContent = result.why;
  $("result-detail").textContent =
    `⚡ ${result.winner.name} ${result.winner.power}  ·  ${result.loser.name} ${result.loser.power}  ·  margin ${Math.round((result.winner.power - result.loser.power) * 10) / 10}`;
  $("again-buttons").hidden = false;

  await wait(1200);
  $("arena").classList.remove("clash");
  state.resolving = false;
  updateFightButton();
  recordMatchup(result.winner.name, result.loser.name);
  loadHistory();
  loadStats();
}

function rJsonError(r) {
  return `Matchup failed (${r.status}).`;
}

function reset() {
  for (const side of ["a", "b"]) {
    $(`input-${side}`).value = "";
    clearSide(side);
  }
  $("arena").classList.remove("clash", "shake");
  $("result").hidden = true;
  $("again-buttons").hidden = true;
}

/* ── Sparks (brief impact burst over the arena canvas) ── */
function burstSparks() {
  const canvas = $("sparks");
  const arena = $("arena");
  const dpr = window.devicePixelRatio || 1;
  canvas.width = arena.clientWidth * dpr;
  canvas.height = arena.clientHeight * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const cx = arena.clientWidth / 2;
  const cy = arena.clientHeight * 0.42;
  const parts = [];
  for (let i = 0; i < 46; i++) {
    const ang = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 9;
    parts.push({
      x: cx, y: cy,
      vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed - 2,
      life: 1, decay: 0.02 + Math.random() * 0.03,
      size: 1.5 + Math.random() * 2.5,
      color: Math.random() < 0.6 ? "#ffb347" : "#fff3d6",
    });
  }
  const t0 = performance.now();
  (function tick(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (const p of parts) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.life -= p.decay;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    }
    ctx.globalAlpha = 1;
    if (alive && now - t0 < 900) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  })(performance.now());
}

/* ── History & stats ──
   On serverless (Vercel) the server can't record matchups, so they're kept in
   this browser, keyed by winner/loser name. */
const localMatches = () => {
  try { return JSON.parse(localStorage.getItem("matchups") || "[]"); } catch { return []; }
};
const recordMatchup = (winner, loser) => {
  const list = localMatches();
  list.unshift({ winner, loser, fought_at: new Date().toISOString().slice(0, 19).replace("T", " ") });
  localStorage.setItem("matchups", JSON.stringify(list.slice(0, 12)));
};

async function loadHistory() {
  let list = [];
  try { list = await (await fetch("/api/fights")).json(); } catch {}
  if (!Array.isArray(list) || !list.length) list = localMatches();
  const ul = $("history-list");
  if (!list.length) {
    ul.innerHTML = '<li class="quiet">No matchups yet. The chronicle awaits.</li>';
    return;
  }
  ul.innerHTML = "";
  for (const f of list) {
    const li = document.createElement("li");
    li.innerHTML = `<span><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span>`;
    ul.appendChild(li);
  }
}

async function loadStats() {
  const s = await (await fetch("/api/stats")).json();
  if (s.weights) WEIGHTS = s.weights;
  const fights = s.fights + (s.readonly ? localMatches().length : 0);
  $("roster-count").textContent = `${s.characters} warriors in the chronicle · ${fights} matchups resolved`;
}

loadStats();
loadHistory();

// Guide handoff: /?a=slug (&b=slug) prefills fighters from the Guide.
(async () => {
  const params = new URLSearchParams(location.search);
  for (const side of ["a", "b"]) {
    const slug = params.get(side);
    if (!slug) continue;
    const c = await (await fetch(`/api/character/${slug}`)).json();
    if (c && c.slug) {
      $(`input-${side}`).value = c.name;
      state[side] = c;
      renderCard(side, c);
      updateFightButton();
    }
  }
})();
