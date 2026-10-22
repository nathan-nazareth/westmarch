/* ── Middle-earth Duels ── */
"use strict";

const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const state = { a: null, b: null, animating: false };
let WEIGHTS = { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 }; // refreshed from /api/stats

/* ── Search & autocomplete ──
   Fuzzy, case-insensitive; auto-loads the closest match while typing. */
const searchTokens = { a: 0, b: 0 };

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

      if (list.length) pick(side, list[0], { auto: true }); // always load closest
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
  if (state[side] && state[side].slug === c.slug) return; // already shown — no flicker
  fetch(`/api/character/${c.slug}`)
    .then((r) => r.json())
    .then((full) => {
      state[side] = full;
      renderCard(side, full);
      updateFightButton();
    });
}

function renderCard(side, c) {
  $(`card-${side}`).hidden = false;
  $(`hint-${side}`).hidden = true;
  $(`img-${side}`).src = `/api/portrait/${c.slug}?v=${Date.now()}`;
  $(`name-${side}`).textContent = c.name;
  $(`meta-${side}`).textContent = `${c.species} · ${c.faction} · age ${fmtAge(c.age)}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(Boolean).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb;
  const lifeFrac = Math.min(1, c.age / c.max_age);
  const raw = ["weapon", "strength", "experience", "mental", "agility"].reduce((sum, k) => sum + c[k] * WEIGHTS[k], 0);
  const vigour = Math.max(0, Math.min(100, Math.round((c.power / raw) * 100))); // how much of their stats the years leave them
  const stats = [
    ["🗡️ Weapon", c.weapon, WEIGHTS.weapon, "str"],
    ["💪 Strength", c.strength, WEIGHTS.strength, "str"],
    ["⭐ Experience", c.experience, WEIGHTS.experience, "str"],
    ["🧠 Mental", c.mental, WEIGHTS.mental, "str"],
    ["🤸 Agility", c.agility, WEIGHTS.agility, "str"],
    ["🌿 Vigour", vigour, null, "lifeline"],
    ["⚡ Power", Math.round(c.power), null, "power"],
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
  $("fight-btn").disabled = !(state.a && state.b) || state.animating;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

/* ── The duel ── */
$("fight-btn").addEventListener("click", () => duel());
$("rematch-btn").addEventListener("click", () => duel());
$("new-btn").addEventListener("click", () => reset());

async function duel() {
  if (!state.a || !state.b || state.animating) return;
  state.animating = true;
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

  // 1. Charge!
  $("arena").classList.add("clash");
  await wait(620);

  // 2. Impact!
  $("arena").classList.add("shake");
  $("flash").classList.add("on");
  burstSparks();
  setTimeout(() => $("flash").classList.remove("on"), 130);
  await wait(430);
  $("arena").classList.remove("shake");

  // 3. The result
  let result;
  try {
    result = await fightPromise;
  } catch (e) {
    $("arena").classList.remove("clash");
    alert(e.message || "The duel failed.");
    state.animating = false;
    updateFightButton();
    return;
  }

  const winnerSide = state.a.slug === result.winner.slug ? "a" : "b";
  const loserSide = winnerSide === "a" ? "b" : "a";

  smokeOut(loserSide);
  $(`card-${winnerSide}`).classList.add("victorious");
  $(`card-${loserSide}`).classList.add("defeated");

  const r = $("result");
  r.hidden = false;
  $("result-title").textContent = `🏆 ${result.winner.name} is victorious!`;
  $("result-why").textContent = result.why;
  $("result-detail").textContent =
    `⚡ ${result.winner.name} ${result.winner.power}  ·  ${result.loser.name} ${result.loser.power}  ·  decided by ${Math.round((result.winner.power - result.loser.power) * 10) / 10}`;
  $("again-buttons").hidden = false;

  await wait(1200);
  $("arena").classList.remove("clash");
  state.animating = false;
  updateFightButton();
  loadHistory();
  loadStats();
}

function rJsonError(r) {
  return `Duel failed (${r.status}).`;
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

/* ── Sparks (impact burst on the arena canvas) ── */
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

/* ── Smoke (loser vanishes) ── */
function smokeOut(side) {
  const canvas = $(`fx-${side}`);
  const img = $(`img-${side}`);
  const w = img.clientWidth || 200;
  const h = img.clientHeight || 240;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const puffs = [];
  for (let i = 0; i < 130; i++) {
    puffs.push({
      x: w / 2 + (Math.random() - 0.5) * w * 0.8,
      y: h * (0.55 + Math.random() * 0.5),
      r: 6 + Math.random() * 16,
      grow: 0.35 + Math.random() * 0.75,
      vy: -(0.4 + Math.random() * 1.1),
      vx: (Math.random() - 0.5) * 0.7,
      alpha: 0.16 + Math.random() * 0.22,
      delay: Math.random() * 900,
    });
  }

  const t0 = performance.now();
  (function tick(now) {
    const t = now - t0;
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    for (const p of puffs) {
      const pt = t - p.delay;
      if (pt < 0) { alive = true; continue; }
      const fade = Math.max(0, 1 - pt / 1800);
      if (fade <= 0) continue;
      alive = true;
      const x = p.x + p.vx * pt * 0.06;
      const y = p.y + p.vy * pt * 0.06;
      const r = p.r + p.grow * pt * 0.02;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const a = p.alpha * fade;
      g.addColorStop(0, `rgba(190,180,170,${a})`);
      g.addColorStop(1, "rgba(120,110,100,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (alive && t < 2700) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, w, h);
  })(performance.now());
}

/* ── History & stats ── */
async function loadHistory() {
  const list = await (await fetch("/api/fights")).json();
  const ul = $("history-list");
  if (!list.length) {
    ul.innerHTML = '<li class="quiet">None yet. The chronicle awaits.</li>';
    return;
  }
  ul.innerHTML = "";
  for (const f of list) {
    const li = document.createElement("li");
    li.innerHTML = `<span><span class="w">${esc(f.winner)}</span> defeated <span class="l">${esc(f.loser)}</span></span><span class="when">${esc(String(f.fought_at).slice(5, 16).replace("T", " "))}</span>`;
    ul.appendChild(li);
  }
}

async function loadStats() {
  const s = await (await fetch("/api/stats")).json();
  if (s.weights) WEIGHTS = s.weights;
  $("roster-count").textContent = `${s.characters} warriors in the chronicle · ${s.fights} duels fought`;
}

loadStats();
loadHistory();
