// public/js/arena/scroll-behavior.js
var mqlReduced = matchMedia("(prefers-reduced-motion: reduce)");
var isReducedNow = mqlReduced.matches;
mqlReduced.addEventListener("change", (e) => {
  isReducedNow = e.matches;
});
var isReduced = () => isReducedNow;
var scrollBehavior = () => isReducedNow ? "auto" : "smooth";
var mql900 = matchMedia("(max-width: 900px)");
var isNarrowNow = mql900.matches;
mql900.addEventListener("change", (e) => {
  isNarrowNow = e.matches;
});
var scrollBlock = () => isNarrowNow ? "start" : "nearest";

// public/js/arena/core.js
var $ = (id) => document.getElementById(id);
var REDUCED = isReduced();
var disp = (a) => /\p{Lu}/u.test(a);
var ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var escRepl = (m) => ESC_MAP[m];
var esc = (s) => String(s).replace(/[&<>"']/g, escRepl);
var normalize = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
var clean2 = (s) => s.replace(/[^a-z0-9]+/g, "");
var toastTimer = null;
var toastHideTimer = null;
var toastLeft = 0;
var toastShownAt = 0;
function hideToast(el) {
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  el.classList.remove("show");
  el.style.pointerEvents = "none";
  toastHideTimer = setTimeout(() => {
    el.hidden = true;
  }, 150);
}
function armToast(el) {
  toastShownAt = Date.now();
  toastTimer = setTimeout(() => hideToast(el), toastLeft);
}
function showToast(html, ms = 3000) {
  let el = document.getElementById("arena-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "arena-toast";
    el.className = "arena-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.style.cursor = "pointer";
    el.addEventListener("click", () => hideToast(el));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || el.hidden || !el.classList.contains("show"))
        return;
      hideToast(el);
    });
    el.addEventListener("pointerenter", () => {
      if (!el.classList.contains("show"))
        return;
      clearTimeout(toastTimer);
      toastLeft = Math.max(toastLeft - (Date.now() - toastShownAt), 800);
    });
    el.addEventListener("pointerleave", () => {
      if (!el.classList.contains("show"))
        return;
      armToast(el);
    });
    document.body.appendChild(el);
  }
  el.innerHTML = html;
  el.hidden = false;
  el.classList.add("show");
  el.style.pointerEvents = "auto";
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  toastLeft = ms;
  armToast(el);
}
var normName = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
function buildNameIndex(characters) {
  const index = new Map;
  const kind = new Map;
  const power = new Map(characters.map((c) => [c.slug, c.power ?? 0]));
  const better = (a, b) => {
    const pa = power.get(a) ?? 0;
    const pb = power.get(b) ?? 0;
    return pa !== pb ? pa > pb : a < b;
  };
  const put = (key, slug, isAlias) => {
    if (!key)
      return;
    const held = index.get(key);
    if (held === undefined) {
      index.set(key, slug);
      kind.set(key, isAlias ? "alias" : "name");
      return;
    }
    if (kind.get(key) === "name" && isAlias)
      return;
    if (kind.get(key) === "alias" && !isAlias) {
      index.set(key, slug);
      kind.set(key, "name");
      return;
    }
    if (better(slug, held))
      index.set(key, slug);
  };
  for (const c of characters)
    put(normName(c.name), c.slug, false);
  for (const c of characters) {
    for (const alias of String(c.aliases || "").split(","))
      put(normName(alias.trim()), c.slug, true);
  }
  return index;
}
var store = {
  roster: null,
  weights: { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 },
  bySlug: new Map,
  nameToSlug: new Map,
  searchIndex: [],
  booted: false
};
var state = { a: null, b: null, resolving: false };
function resolveFighter(name) {
  if (!name)
    return null;
  const direct = store.bySlug.get(name);
  if (direct)
    return direct;
  const slug = store.nameToSlug.get(normName(name));
  return slug && store.bySlug.get(slug) || null;
}
var hooks = {
  loadMatchup: null,
  syncFloater: null
};
var opponentOf = (side) => state[side === "a" ? "b" : "a"];
var isEldest = (c) => !!c && c.slug === "tom-bombadil";
var UNKNOWN = "?";
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.repeat)
      return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "")))
      return;
    const a = document.getElementById("input-a");
    const b = document.getElementById("input-b");
    if (!a || !b)
      return;
    const box = !a.value.trim() ? a : !b.value.trim() ? b : a;
    e.preventDefault();
    box.focus();
    if (typeof box.select === "function")
      box.select();
  });
}

// public/js/arena/search.js
var WHITESPACE_SPLIT_RE = /\s+/;
var STOP_RE = /^(the|a|an|de|la|les|van|el|los|of|and|or|vs|versus|against)$/;
var levPrev = null;
var levCur = null;
function lev(a, b, limit = Infinity) {
  const m = a.length, n = b.length;
  if (!m)
    return n;
  if (!n)
    return m;
  if (!levPrev || levPrev.length < n + 1) {
    levPrev = new Int32Array(Math.max(n + 2, 64));
    levCur = new Int32Array(Math.max(n + 2, 64));
  }
  for (let i = 0;i <= n; i++)
    levPrev[i] = i;
  for (let i = 1;i <= m; i++) {
    levCur[0] = i;
    const ai = a.charCodeAt(i - 1);
    let rowMin = i;
    for (let j = 1;j <= n; j++) {
      const v = Math.min(levPrev[j] + 1, levCur[j - 1] + 1, levPrev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1));
      levCur[j] = v;
      if (v < rowMin)
        rowMin = v;
    }
    if (rowMin > limit)
      return limit + 1;
    const t = levPrev;
    levPrev = levCur;
    levCur = t;
  }
  return levPrev[n];
}
var fighterTokenCache = new WeakMap;
function scoreTokens(tokens, ctokens, cwords, qn, query = qn) {
  const qc = clean2(qn);
  if (!qc)
    return 0;
  let best = 0;
  for (let i = 0;i < tokens.length; i++) {
    const tc = ctokens[i];
    if (!tc)
      continue;
    let s = 0;
    if (tc === qc) {
      s = 100;
    } else if (tc.startsWith(qc)) {
      s = 85;
    } else if (cwords[i].includes(qc)) {
      s = 80;
    } else if (qc.length >= 2 && tc.includes(qc)) {
      s = 70;
    } else if (qc.length >= 3) {
      const maxLen = Math.max(qc.length, tc.length);
      if (Math.abs(qc.length - tc.length) <= maxLen * 0.45) {
        const sim = 1 - lev(qc, tc, Math.floor(maxLen * 0.45)) / maxLen;
        if (sim >= 0.55)
          s = Math.round(sim * 60);
      }
    }
    if (s > best)
      best = s;
    if (best === 100)
      break;
  }
  const words = String(query).split(WHITESPACE_SPLIT_RE).map(clean2).filter((w) => w && !STOP_RE.test(w));
  if (words.length > 1) {
    const scores = words.map((word) => scoreTokens(tokens, ctokens, cwords, word));
    if (scores.every((sc) => sc > 0)) {
      const avg = scores.reduce((sum, sc) => sum + sc, 0) / scores.length;
      best = Math.max(best, Math.round(avg));
    } else {
      let mx = 0;
      for (let k = 0;k < scores.length; k++)
        if (scores[k] > mx)
          mx = scores[k];
      best = Math.max(best, mx);
    }
  }
  return best;
}
function dedupeByName(rows) {
  const out = [];
  const idxByName = new Map;
  for (const c of rows) {
    const key = c.name.toLowerCase();
    const idx = idxByName.get(key);
    if (idx === undefined) {
      idxByName.set(key, out.length);
      out.push(c);
      continue;
    }
    if (out[idx].duellable === false && c.duellable !== false)
      out[idx] = c;
  }
  return out;
}
var rankPower = (c) => c.duellable === false ? -Infinity : c.power || 0;
function normaliseQuery(q) {
  return normalize(String(q ?? "").trim().replace(/[_-]+/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/['’]s$/i, "").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\u00AD/g, "").replace(/^\(+/g, "").replace(/\)+$/g, "").replace(/^[\u0022\u0027`()\[\]{}<>\u002D\u2013\u2014]+|[\u0022\u0027`()\[\]{}<>\u002D\u2013\u2014]+$/g, "").replace(/^[\u201C\u201D\u2018\u2019\u201E\u201F\u00AB\u00BB]+|[\u201C\u201D\u2018\u2019\u201E\u201F\u00AB\u00BB]+$/g, "").replace(/^[*_`~]+|[*_`~]+$/g, "").replace(/^[?!.,;:@\-–—_]+/, "").replace(/[?!.,;:@\-–—_]+$/, "").replace(/^\d+\s*[.)]\s*/, "").replace(/\u2026+/g, "").replace(/[\u00A0\u2000-\u200A\u2028\u2029\u3000]+/g, "").replace(/\s+/g, " ").replace(/\s+vs\b.*$/i, "").replace(/\s+(?:v|versus|against|and|or)\b.*$/i, "").replace(/^\d+\s*[.)]\s+/, "").replace(/^[\u2022\u25CF\u2013\u2014]+\s+/, "").replace(/['\u2019]s(?=\s|$)/g, "").replace(/s['\u2019](?=\s|$)/g, "").replace(/^(?:the|an|a)(?=\s)/i, ""));
}
function searchRoster(q, excludeSlug) {
  const qn = normaliseQuery(q);
  if (!store.searchIndex)
    return [];
  if (!qn) {
    return dedupeByName(store.searchIndex.filter((c) => c.slug !== excludeSlug && c.duellable !== false).sort((a, b) => rankPower(b) - rankPower(a) || a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug))).slice(0, 20);
  }
  const hits = dedupeByName(store.searchIndex.filter((c) => c.slug !== excludeSlug).map((c) => ({ c, score: scoreTokens(c.tokens, c.ctokens, c.cwords, qn) })).filter((x) => x.score > 0).sort((a, b) => b.score - a.score || rankPower(b.c) - rankPower(a.c) || a.c.name.localeCompare(b.c.name) || a.c.slug.localeCompare(b.c.slug)).map((x) => x.c)).slice(0, 20);
  if (hits.length)
    return hits;
  const cap = qn.length >= 4 ? Math.max(2, Math.round(qn.length * 0.5)) : 1;
  const candidates = store.searchIndex.filter((c) => c.slug !== excludeSlug).map((c) => {
    const ts = c.ctokens.filter(Boolean);
    let d = qn.length;
    if (ts.length) {
      let min = Infinity;
      for (const t of ts) {
        if (Math.abs(t.length - qn.length) > cap)
          continue;
        const v = lev(t, qn);
        if (v < min)
          min = v;
      }
      d = min === Infinity ? cap + 1 : min;
    }
    return { c, d };
  });
  const uniqueCands = [];
  {
    const seenName = new Map;
    for (const x of candidates) {
      const key = x.c.name.toLowerCase();
      const idx = seenName.get(key);
      if (idx === undefined) {
        seenName.set(key, uniqueCands.length);
        uniqueCands.push(x);
        continue;
      }
      if (x.d < uniqueCands[idx].d || x.d === uniqueCands[idx].d && x.c.duellable !== false && uniqueCands[idx].c.duellable === false)
        uniqueCands[idx] = x;
    }
  }
  const near = uniqueCands.filter((x) => x.d <= cap).sort((a, b) => a.d - b.d || rankPower(b.c) - rankPower(a.c) || a.c.name.localeCompare(b.c.name)).slice(0, 10);
  const picked = near.length ? near : [...uniqueCands].sort((a, b) => a.d - b.d || (b.c.duellable !== false) - (a.c.duellable !== false) || rankPower(b.c) - rankPower(a.c) || a.c.name.localeCompare(b.c.name)).slice(0, qn.length >= 4 ? 5 : 3);
  return dedupeByName(picked.map((x) => x.c));
}
function topScore(q, excludeSlug) {
  const qn = normaliseQuery(q);
  if (!qn || qn.length <= 1 || !store.searchIndex)
    return 0;
  let best = 0;
  for (const c of store.searchIndex) {
    if (c.slug === excludeSlug)
      continue;
    if (c.duellable === false)
      continue;
    const s = scoreTokens(c.tokens, c.ctokens, c.cwords, qn);
    if (s > best) {
      best = s;
      if (best === 100)
        break;
    }
  }
  return best;
}

// public/js/arena/tape.js
var RAW_MEMO = new WeakMap;
var rawOf = (c) => {
  let r = RAW_MEMO.get(c);
  if (r === undefined) {
    r = c.strength * store.weights.strength + c.mental * store.weights.mental + c.weapon * store.weights.weapon + c.agility * store.weights.agility + c.experience * store.weights.experience;
    RAW_MEMO.set(c, r);
  }
  return r;
};
var vigourOf = (c) => {
  const raw = rawOf(c);
  return raw > 0 ? Math.max(0, Math.min(100, Math.round(c.power / raw * 100))) : 0;
};
var TAPE = [
  { key: "power", label: "Power", get: (c) => c.power, fmt: (v) => v.toFixed(1), isPower: true },
  { key: "weapon", label: "Weapon", weight: "weapon", get: (c) => c.weapon },
  { key: "strength", label: "Strength", weight: "strength", get: (c) => c.strength },
  { key: "experience", label: "Experience", weight: "experience", get: (c) => c.experience },
  { key: "mental", label: "Mental", weight: "mental", get: (c) => c.mental },
  { key: "agility", label: "Agility", weight: "agility", get: (c) => c.agility },
  { key: "vigour", label: "Vigour", get: vigourOf, fmt: (v) => `${Math.round(v)}%` }
];
var TAPE_BY_KEY = new Map(TAPE.map((r) => [r.key, r]));
var bothPrev = false;
var fightReadyPrev = false;
function updateCenter() {
  const both = !!(state.a && state.b);
  const baseTitle = "Westmarch Arena";
  const pwOf = (c) => `⚡${isEldest(c) ? UNKNOWN : Number.isFinite(c.power) ? c.power.toFixed(1) : "—"}`;
  if (both)
    document.title = `${state.a.name} ${pwOf(state.a)} vs ${state.b.name} ${pwOf(state.b)}${state.a.slug === state.b.slug ? " — the same warrior stands on both sides" : ""} — ${baseTitle}`;
  else if (state.a)
    document.title = `${state.a.name} ${pwOf(state.a)} — choose the challenger — ${baseTitle}`;
  else if (state.b)
    document.title = `${state.b.name} ${pwOf(state.b)} — choose the rival — ${baseTitle}`;
  else
    document.title = baseTitle;
  const tape = $("tape");
  const tapeLabel = $("tape-label");
  const tapeToggle = $("tape-toggle");
  tape.hidden = !both;
  tape.setAttribute("aria-hidden", both ? "false" : "true");
  const wasBoth = bothPrev;
  bothPrev = both;
  if (both && !wasBoth && tape.classList.contains("collapsed")) {
    tape.classList.remove("collapsed");
    tape.setAttribute("aria-collapsed", "false");
    tape.removeAttribute("inert");
  }
  if (both && !wasBoth)
    tape.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  if (tapeToggle) {
    tapeToggle.hidden = !both;
    const pw = (c) => `⚡${isEldest(c) ? UNKNOWN : Number.isFinite(c.power) ? c.power.toFixed(1) : "—"}`;
    const winnerName = state.a && state.b ? `${state.a.name} ${pw(state.a)} · ${state.b.name} ${pw(state.b)}` : null;
    const collapsed = tape.classList.contains("collapsed");
    tapeToggle.title = winnerName ? collapsed ? "The tale of the tape is hidden — click or press T to expand" : `Hide the tale of the tape (or press T) — ${winnerName}` : "";
    tapeToggle.setAttribute("aria-keyshortcuts", "T");
    if (tape.id)
      tapeToggle.setAttribute("aria-controls", tape.id);
    tapeToggle.textContent = winnerName ? collapsed ? `Show the tale of the tape — ${winnerName}` : `Hide the tale of the tape — ${winnerName}` : `Show full comparison`;
    tapeToggle.setAttribute("aria-expanded", String(!collapsed));
  }
  if (tapeLabel)
    tapeLabel.hidden = !both;
  updateFightButton();
  if (both) {
    renderTape();
    markTapeLeads();
  }
}
function renderTape() {
  const tape = $("tape");
  const focusKey = document.activeElement instanceof Element ? document.activeElement.closest(".tape-row")?.dataset.key : null;
  tape.innerHTML = "";
  for (const [i, row] of TAPE.entries()) {
    const va = row.get(state.a), vb = row.get(state.b);
    const div = document.createElement("div");
    div.className = "tape-row" + (row.isPower ? " is-power" : "");
    div.dataset.key = row.key;
    const wt = row.weight ? `<span class="wt">×${store.weights[row.weight].toFixed(2)}</span>` : "";
    const fmt = row.fmt ?? ((v) => Math.round(v));
    const unknownA = isEldest(state.a), unknownB = isEldest(state.b);
    const vaTxt = unknownA ? "cannot be measured" : fmt(va);
    const vbTxt = unknownB ? "cannot be measured" : fmt(vb);
    div.setAttribute("role", "group");
    div.setAttribute("tabindex", "0");
    const leadTxt = unknownA || unknownB ? "" : va > vb ? ` — ${state.a.name} leads` : vb > va ? ` — ${state.b.name} leads` : " — tied";
    const keysLive = !state.resolving && state.a.slug !== state.b.slug;
    const actionTxt = keysLive ? " Press Enter or Space to start the duel, F to start it too, S to swap the sides, arrow keys to walk the rows, and Home or End to jump to the first or last row." : state.resolving ? " The duel is unfolding, so the row's keys are idle until it settles." : " The same warrior stands on both sides, so the row's keys are idle, and S stays locked too — swapping identical warriors would not change the lineup. Choose two different warriors to unlock the row's keys.";
    div.setAttribute("aria-label", `${row.label} (${i + 1} of ${TAPE.length}): ${state.a.name} ${vaTxt}, ${state.b.name} ${vbTxt}${leadTxt}.${actionTxt}`);
    const tip = document.createElement("div");
    tip.className = `tape-tip${va > vb ? " lead-a" : va < vb ? " lead-b" : ""}`;
    tip.hidden = true;
    tip.setAttribute("aria-hidden", "true");
    const tipHint = keysLive ? "Enter/F → duel · S → swap · ↑↓ walk · Home/End jump" : state.resolving ? "The duel is unfolding — the row's keys are idle" : "Choose two different warriors to unlock the rows' keys";
    tip.innerHTML = `<span class="tw">${esc(state.a.name)} · <b>${vaTxt}</b></span><span class="tl">${esc(state.b.name)} · <b>${vbTxt}</b></span><span class="thint">${tipHint}</span>`;
    div.appendChild(tip);
    let rowFocus = false;
    let rowHover = false;
    const syncTip = () => {
      tip.hidden = !(rowFocus || rowHover);
    };
    div.addEventListener("focus", () => {
      rowFocus = true;
      syncTip();
    });
    div.addEventListener("blur", () => {
      rowFocus = false;
      syncTip();
    });
    div.addEventListener("pointerenter", () => {
      rowHover = true;
      syncTip();
    });
    div.addEventListener("pointerleave", () => {
      rowHover = false;
      syncTip();
    });
    const keyHint = keysLive ? " · (focus this row: Enter, Space or F → duel, S → swap)" : " · (the Resolve button is locked — the row's keys are idle)";
    div.title = `${row.label} — ${state.a.name}: ${vaTxt} · ${state.b.name}: ${vbTxt}${keyHint}`;
    div.insertAdjacentHTML("beforeend", `<span class="tv left${unknownA ? " unknown" : ""}">${unknownA ? "?" : vaTxt}</span>` + `<span class="tbar left"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect class="tfill${unknownA ? " unknown" : ""}" x="0" y="0" width="0" height="6" rx="3" /></svg></span>` + `<span class="tlabel">${row.label}${wt}</span>` + `<span class="tbar right"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect class="tfill${unknownB ? " unknown" : ""}" x="0" y="0" width="0" height="6" rx="3" /></svg></span>` + `<span class="tv right${unknownB ? " unknown" : ""}">${unknownB ? "?" : vbTxt}</span>`);
    tape.appendChild(div);
    const wl = div.querySelector(".tbar.left .tfill");
    const wr = div.querySelector(".tbar.right .tfill");
    if (unknownA && unknownB)
      continue;
    requestAnimationFrame(() => setTimeout(() => {
      if (!unknownA && !unknownB) {
        const scale = Math.max(100, va, vb);
        wl.setAttribute("width", (va / scale * 100).toFixed(1));
        wr.setAttribute("width", (vb / scale * 100).toFixed(1));
      } else {
        if (!unknownA)
          wl.setAttribute("width", (Math.min(1, va / Math.max(100, va)) * 100).toFixed(1));
        if (!unknownB)
          wr.setAttribute("width", (Math.min(1, vb / Math.max(100, vb)) * 100).toFixed(1));
      }
    }, 8));
  }
  const restoredRow = focusKey ? tape.querySelector(`.tape-row[data-key="${focusKey}"]`) : null;
  restoredRow?.focus({ preventScroll: true });
  if (restoredRow)
    restoredRow.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
}
function markTapeLeads() {
  const aEldest = isEldest(state.a), bEldest = isEldest(state.b);
  for (const div of $("tape").querySelectorAll(".tape-row")) {
    if (aEldest || bEldest) {
      div.classList.remove("lead-a", "lead-b");
      continue;
    }
    const row = TAPE_BY_KEY.get(div.dataset.key);
    const va = row.get(state.a), vb = row.get(state.b);
    div.classList.toggle("lead-a", va > vb);
    div.classList.toggle("lead-b", vb > va);
  }
}
var tapeEl = $("tape");
if (tapeEl) {
  tapeEl.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "Home" && k !== "End" && k !== "PageDown" && k !== "PageUp")
      return;
    const row = e.target.closest(".tape-row");
    if (!row)
      return;
    e.preventDefault();
    const rows = [...tapeEl.querySelectorAll(".tape-row")];
    const i = rows.indexOf(row);
    const step = k === "PageDown" ? 5 : k === "PageUp" ? -5 : k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0;
    const next = k === "End" ? rows.length - 1 : k === "Home" ? 0 : ((i + step) % rows.length + rows.length) % rows.length;
    const target = rows[next];
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
  });
  tapeEl.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (e.key !== "Enter" && e.key !== " " && k !== "s" && k !== "f")
      return;
    if (k === "f" && e.repeat)
      return;
    if (!e.target.closest(".tape-row"))
      return;
    if (k === "f" && ($("fight-btn")?.disabled || $("verdict") && !$("verdict").hidden))
      return;
    if (k === "f")
      e.preventDefault();
    if (e.key.toLowerCase() === "s") {
      const swap = $("swap-btn");
      if (!swap || swap.disabled) {
        if (swap && !REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          swap.scrollIntoView({ block: "nearest" });
          swap.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
        }
        return;
      }
      e.preventDefault();
      swap.click();
      return;
    }
    const btn = $("fight-btn");
    e.preventDefault();
    if (!btn || btn.disabled) {
      if (btn) {
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
        }
      }
      return;
    }
    btn.click();
  });
}
function updateFightButton() {
  const btn = $("fight-btn");
  const both = !!(state.a && state.b);
  const same = both && state.a.slug === state.b.slug;
  btn?.toggleAttribute("disabled", !both || same || state.resolving);
  const ready = both && !same && !state.resolving;
  btn?.classList.toggle("is-ready", ready);
  if (ready && !fightReadyPrev) {
    btn?.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
    if (!REDUCED && btn) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
    }
  }
  fightReadyPrev = ready;
  if (btn) {
    btn.title = state.resolving ? "The duel is unfolding — hold on…" : same ? "Both sides hold the same warrior — pick a different second fighter." : !both ? state.a ? "Side B is empty — type a second warrior into the second field to open the duel." : "Side A is empty — type a first warrior into the first field to open the duel." : "Resolve the duel — press Enter or Space to start, or press S to swap the sides first";
    if (btn.disabled)
      btn.setAttribute("aria-label", btn.title);
    else
      btn.removeAttribute("aria-label");
    const hint = $("fight-hint");
    if (hint) {
      const locked = !ready && !state.resolving;
      hint.hidden = !locked;
      if (locked)
        hint.textContent = btn.title;
    }
  }
  const swap = $("swap-btn");
  if (swap) {
    swap.toggleAttribute("disabled", !both || same || state.resolving);
    swap.title = state.resolving ? "The duel is unfolding — hold on…" : same ? "Both sides hold the same warrior — swapping changes nothing." : !both ? state.a ? "Side B is empty — pick a second warrior to open the duel, then the sides can be swapped." : "Side A is empty — pick a first warrior to open the duel, then the sides can be swapped." : "Swap the two fighters — press S anywhere outside a text field";
    if (swap.disabled)
      swap.setAttribute("aria-label", swap.title);
    else
      swap.removeAttribute("aria-label");
  }
  const errShown = !$("arena-error").hidden;
  if (same) {
    if (!errShown)
      showError("Choose two different warriors — no warrior duels himself. Pick a different second fighter — the Swap button stays locked while both sides hold the same warrior.");
  } else if (errShown) {
    hideError();
  }
}
function showError(msg) {
  const el = $("arena-error");
  const alreadyShown = !el.hidden && el.textContent === msg;
  el.textContent = msg;
  el.hidden = false;
  el.setAttribute("role", "alert");
  el.setAttribute("tabindex", "-1");
  if (!alreadyShown) {
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }
}
function hideError() {
  $("arena-error").hidden = true;
}
document.addEventListener("keydown", (e) => {
  if (e.repeat)
    return;
  if (e.key.toLowerCase() !== "s" || e.ctrlKey || e.metaKey || e.altKey)
    return;
  const t = e.target;
  if (t instanceof Element && (t.closest(".tape-row") || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable))
    return;
  const swap = $("swap-btn");
  if (!swap || swap.disabled) {
    e.preventDefault();
    if (swap && !REDUCED) {
      swap.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      swap.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
    }
    return;
  }
  e.preventDefault();
  swap.click();
  swap.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  if (!REDUCED) {
    const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
    swap.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
  }
});

// public/js/arena/fight.js
var _isNarrow = () => scrollBlock() === "start";
function pulseOutline(el) {
  const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
  el.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
}
function wireDuelKey() {
  document.addEventListener("keydown", (e) => {
    const isEnter = e.key === "Enter";
    const isRematchKey = !isEnter && (e.key === "r" || e.key === "R");
    if (!isEnter && !isRematchKey)
      return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat)
      return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable))
      return;
    if (t instanceof Element && t.closest("button, a"))
      return;
    const btn = $("fight-btn");
    if (!btn || t === btn)
      return;
    if (t && t.closest && t.closest(".tape-row"))
      return;
    const verdict = $("verdict");
    if (verdict && !verdict.hidden) {
      const rematch = $("rematch-btn");
      if (rematch) {
        e.preventDefault();
        rematch.click();
      }
      return;
    }
    if (!isEnter)
      return;
    if (btn.disabled) {
      if (!state.resolving) {
        const emptySide = !state.a ? "a" : !state.b ? "b" : null;
        if (emptySide) {
          const input = $(`input-${emptySide}`);
          if (input) {
            e.preventDefault();
            input.focus({ preventScroll: true });
            input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            input.select();
            if (!REDUCED)
              pulseOutline(input);
            return;
          }
        } else {
          e.preventDefault();
          const input = $("input-a");
          if (input) {
            input.focus({ preventScroll: true });
            input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            input.select();
            if (!REDUCED)
              pulseOutline(input);
          }
        }
      } else {
        e.preventDefault();
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
      return;
    }
    if (t && t.closest && t.closest(".tape-row"))
      return;
    e.preventDefault();
    btn.click();
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", wireDuelKey, { once: true });
else
  wireDuelKey();
function wireEscapeDismiss() {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.ctrlKey || e.metaKey || e.altKey || e.repeat)
      return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable))
      return;
    const verdict = $("verdict");
    if (verdict && !verdict.hidden) {
      clearResult();
      const inp = $("input-a");
      if (inp) {
        inp.focus({ preventScroll: true });
        inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        inp.select();
      }
    }
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", wireEscapeDismiss, { once: true });
else
  wireEscapeDismiss();
function clearResult() {
  const hadVerdict = !$("verdict").hidden;
  $("verdict").hidden = true;
  $("again-buttons").hidden = true;
  {
    const target = !state.a ? "input-a" : !state.b ? "input-b" : "fight-btn";
    if (_isNarrow()) {
      $(target)?.scrollIntoView({ block: "start", behavior: scrollBehavior() });
    } else {
      $(target)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
  const cw = $("verdict-canon-wrap");
  if (cw)
    cw.hidden = true;
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  if (wFill)
    wFill.setAttribute("width", "50");
  if (lFill) {
    lFill.setAttribute("x", "50");
    lFill.setAttribute("width", "50");
  }
  hideError();
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated", "selected"));
  document.querySelectorAll(".badge").forEach((el) => el.hidden = true);
  $("tape").querySelectorAll(".tape-row").forEach((el) => el.classList.remove("lead-a", "lead-b"));
  updateCenter();
  hooks.syncFloater?.();
  const btn = $("fight-btn");
  if (btn && !btn.disabled) {
    btn.focus({ preventScroll: true });
    if (hadVerdict && !REDUCED) {
      pulseOutline(btn);
    }
  } else {
    const emptySide = !state.a ? "a" : !state.b ? "b" : null;
    if (emptySide) {
      const inp = $(`input-${emptySide}`);
      if (inp) {
        inp.focus({ preventScroll: true });
        inp.select();
        inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED)
          pulseOutline(inp);
      }
    } else if (hadVerdict && state.a && state.b && state.a.slug === state.b.slug) {
      const input = $("input-a");
      if (input) {
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED)
          pulseOutline(input);
      }
    }
  }
}

// public/js/arena/picker.js
var tuneSearchKeyboards = () => {
  for (const id of ["input-a", "input-b"]) {
    const el = document.getElementById(id);
    if (!el)
      continue;
    el.setAttribute("autocorrect", "off");
    el.setAttribute("autocapitalize", "none");
    el.setAttribute("enterkeyhint", "search");
  }
};
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", tuneSearchKeyboards);
else
  tuneSearchKeyboards();
var alignedChar = new Map;
var powerLabel = (c) => {
  if (c.duellable === false)
    return `no duel record (Red Book)`;
  if (isEldest(c))
    return `⚡ ${UNKNOWN}`;
  const p = c.power == null || c.power === "" ? NaN : Number(c.power);
  return `⚡ ${Number.isFinite(p) ? p.toFixed(1) : UNKNOWN}`;
};
var opts = { a: [], b: [] };
var activeIdx = { a: -1, b: -1 };
function wireSuggestionLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest("a.sug") : null;
    if (!a)
      return;
    const slug = a.dataset.slug;
    const side = a.dataset.side;
    if (!slug || side !== "a" && side !== "b")
      return;
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
      return;
    const c = store.bySlug.get(slug);
    if (!c)
      return;
    e.preventDefault();
    pick(side, c, { setInput: true });
    if (state[side]?.slug !== c.slug)
      return;
    const otherSide = side === "a" ? "b" : "a";
    if (state[otherSide]) {
      const btn = $("fight-btn");
      if (btn && !btn.disabled) {
        btn.focus({ preventScroll: true });
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
        }
      } else {
        const input = $(`input-${side}`);
        if (input) {
          input.focus({ preventScroll: true });
          input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          input.select();
          document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        }
      }
    } else {
      const otherInput = $(`input-${otherSide}`);
      if (otherInput) {
        otherInput.focus({ preventScroll: true });
        otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        otherInput.select();
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", wireSuggestionLinks, { once: true });
else
  wireSuggestionLinks();
function wireQuickFocus() {
  for (const id of ["input-a", "input-b"]) {
    const box = $(id);
    if (!box)
      continue;
    if (!box.hasAttribute("aria-keyshortcuts"))
      box.setAttribute("aria-keyshortcuts", "/");
    if (!box.hasAttribute("enterkeyhint"))
      box.setAttribute("enterkeyhint", "search");
    if (!box.title)
      box.title = "Search fighters (press / to jump here; Esc clears)";
    if (!box.hasAttribute("autocomplete"))
      box.setAttribute("autocomplete", "off");
    if (!box.hasAttribute("spellcheck"))
      box.setAttribute("spellcheck", "false");
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented)
      return;
    const t = e.target;
    const a = $("input-a");
    const b = $("input-b");
    if (t && (t.id === "input-a" || t.id === "input-b")) {
      const other = t.id === "input-a" ? b : a;
      if (other && !other.value.trim()) {
        e.preventDefault();
        other.focus({ preventScroll: true });
        other.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (typeof other.select === "function")
          other.select();
        return;
      }
      if (other && !t.value.trim() && other.value.trim()) {
        e.preventDefault();
        t.focus({ preventScroll: true });
        t.select();
        return;
      }
      if (other && t.value.trim() && other.value.trim()) {
        const btn = $("fight-btn");
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.focus({ preventScroll: true });
          btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        } else if (btn) {
          e.preventDefault();
          btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
          }
        }
      }
      return;
    }
    if (t && (t.isContentEditable || t.matches && t.matches("input, textarea, select")))
      return;
    const target = a && !a.value.trim() ? a : b && !b.value.trim() ? b : a;
    if (!target)
      return;
    e.preventDefault();
    const btn = $("fight-btn");
    const dest = target === a && a.value.trim() && b && b.value.trim() && btn && !btn.disabled ? btn : target;
    dest.focus({ preventScroll: true });
    dest.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    if (typeof dest.select === "function")
      dest.select();
    if (dest === btn && !REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
    }
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", wireQuickFocus, { once: true });
else
  wireQuickFocus();
function wireEscapeClear() {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape")
      return;
    const input = e.target;
    if (!input || !input.matches || !input.matches("input[id^='input-']"))
      return;
    const side = input.id === "input-a" ? "a" : "b";
    e.preventDefault();
    const typedNow = input.value;
    const listOpen = !!document.getElementById(`drop-${side}`)?.querySelector(".opt") || input.getAttribute("aria-expanded") === "true";
    if (listOpen && typedNow.trim()) {
      closeDrop(side);
      activeIdx[side] = -1;
      const status = document.getElementById(`search-status-${side}`);
      if (status)
        status.textContent = "List closed — press Esc again to clear the box.";
      setTimeout(() => {
        if (input.value === typedNow && activeIdx[side] === -1 && document.getElementById(`drop-${side}`)?.querySelector(".opt"))
          closeDrop(side);
      }, 120);
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    closeDrop(side);
    activeIdx[side] = -1;
    const status = document.getElementById(`search-status-${side}`);
    const opp = state[side === "a" ? "b" : "a"];
    const idlePrompt = opp ? `Enter a warrior's name to face ${opp.name}.` : "Enter a warrior's name to search.";
    if (input.value) {
      input.value = "";
      const clearBtn = $(`clear-${side}`);
      if (clearBtn)
        clearBtn.hidden = true;
      input.closest(".searchbox")?.classList.remove("has-text");
      if (status)
        status.textContent = idlePrompt;
    } else if (status && status.textContent !== idlePrompt) {
      status.textContent = idlePrompt;
    }
    input.focus({ preventScroll: true });
    input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    input.select();
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", wireEscapeClear, { once: true });
else
  wireEscapeClear();
function pick(side, c, { setInput = false, quiet = false } = {}) {
  const full = store.bySlug.get(c.slug);
  if (full)
    c = full;
  if (c.duellable === false) {
    closeDrop(side);
    const searchStatus = document.getElementById(`search-status-${side}`);
    const msg = `There is not enough info about ${esc(c.name)}'s strength to fight — ` + `<a href="/guide/character/${c.slug}">read their page in the Red Book</a> instead, ` + `or type a different warrior's name to keep searching.`;
    if (searchStatus)
      searchStatus.innerHTML = msg;
    showToast(msg, 4000);
    {
      const input = $(`input-${side}`);
      if (input) {
        input.value = "";
        const clearBtn = $(`clear-${side}`);
        if (clearBtn)
          clearBtn.hidden = true;
        input.closest(".searchbox")?.classList.remove("has-text");
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
    return;
  }
  const opponent = opponentOf(side);
  if (opponent && opponent.slug === c.slug) {
    closeDrop(side);
    {
      const inp = $(`input-${side}`);
      inp.value = state[side] ? state[side].name : "";
      const clr = $(`clear-${side}`);
      if (clr)
        clr.hidden = !state[side];
      inp.closest(".searchbox")?.classList.toggle("has-text", Boolean(state[side]));
    }
    const searchStatus = document.getElementById(`search-status-${side}`);
    if (searchStatus)
      searchStatus.textContent = `${opponent.name} is already in the other slot. Choose a different warrior, ` + `or clear this slot to start over.`;
    const inp = $(`input-${side}`);
    inp.focus({ preventScroll: true });
    inp.select();
    inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  {
    const input = $(`input-${side}`);
    input.value = c.name;
    const clearBtn = $(`clear-${side}`);
    const searchbox = input.closest(".searchbox");
    if (clearBtn)
      clearBtn.hidden = false;
    if (searchbox)
      searchbox.classList.add("has-text");
    const status = document.getElementById(`search-status-${side}`);
    if (status)
      status.innerHTML = "";
  }
  closeDrop(side);
  if (state[side] && state[side].slug === c.slug) {
    const status = document.getElementById(`search-status-${side}`);
    if (status) {
      const bothReady = Boolean(state.a && state.b);
      status.textContent = bothReady ? `${c.name} is already on this side. Both warriors are ready — press Space or Enter to start the duel, or swap the sides to reverse the matchup.` : `${c.name} is already on this side. Choose the other warrior to continue.`;
    }
    if (state.a && state.b) {
      const btn = $("fight-btn");
      if (btn && !btn.disabled) {
        btn.focus({ preventScroll: true });
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      } else {
        const inp = $(`input-${side}`);
        inp?.focus({ preventScroll: true });
        inp?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    } else {
      const other = side === "a" ? "b" : "a";
      const otherInput = $(`input-${other}`);
      if (otherInput) {
        otherInput.focus({ preventScroll: true });
        otherInput.select();
        otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
    return;
  }
  if (!quiet)
    clearResult();
  state[side] = c;
  const clearBtn = $(`clear-${side}`);
  if (clearBtn) {
    clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter`);
    clearBtn.title = `Clear ${side === "a" ? "first" : "second"} fighter`;
  }
  const searchStatus = document.getElementById(`search-status-${side}`);
  if (searchStatus) {
    const bothReady = Boolean(state.a && state.b);
    const fightBtn = $("fight-btn");
    searchStatus.textContent = bothReady ? `${c.name} selected. Both warriors are ready — ${fightBtn && !fightBtn.disabled ? "the Resolve button is in focus; " : ""}press Space or Enter to start the duel.` : `${c.name} selected. Choose the other warrior to continue.`;
    if (bothReady) {
      if (fightBtn && !fightBtn.disabled) {
        fightBtn.focus({ preventScroll: true });
        fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      } else
        $(`input-${side}`)?.focus({ preventScroll: true });
    }
  }
  renderCard(side, c);
  updateCenter();
  syncUrl();
  advanceFocus(side);
}
function advanceFocus(side) {
  const other = side === "a" ? "b" : "a";
  if (!state[other]) {
    const otherInput = $(`input-${other}`);
    if (!otherInput)
      return;
    otherInput.focus({ preventScroll: true });
    otherInput.select();
    otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  const fightBtn = $("fight-btn");
  if (fightBtn.disabled) {
    const inp = $(`input-${side}`);
    inp?.focus({ preventScroll: true });
    inp?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  fightBtn.focus({ preventScroll: true });
  fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
}
function renderCard(side, c) {
  const card = $(`card-${side}`);
  card.hidden = false;
  card.classList.remove("victorious", "defeated");
  card.style.animationName = "none";
  card.offsetHeight;
  card.classList.add("selected");
  card.style.animationName = "";
  const badge = $(`badge-${side}`);
  if (badge) {
    badge.hidden = true;
    badge.textContent = "";
  }
  $(`hint-${side}`).hidden = true;
  const img = $(`img-${side}`);
  img.src = `/api/portrait/${c.slug}`;
  img.alt = `Portrait of ${c.name}`;
  $(`name-${side}`).textContent = c.name;
  $(`meta-${side}`).textContent = isEldest(c) ? `${UNKNOWN} · ${c.faction} · age ${UNKNOWN}` : `${c.kind ?? c.species} · ${c.faction} · age ${fmtAge(c.age ?? "—")}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(disp).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb || "";
  const gl = $(`guide-${side}`);
  if (gl)
    gl.href = `/guide/character/${c.slug}`;
  $(`power-${side}`).textContent = powerLabel(c);
}
function syncUrl() {
  const p = new URLSearchParams;
  if (state.a)
    p.set("a", state.a.slug);
  if (state.b)
    p.set("b", state.b.slug);
  const q = p.toString();
  history.replaceState(null, "", q ? `/arena?${q}` : "/arena");
  document.title = state.a && state.b ? `${state.a.name} vs ${state.b.name} — Westmarch` : state.a ? `${state.a.name} · Westmarch Arena` : state.b ? `${state.b.name} · Westmarch Arena` : "Westmarch · The Arena";
}
function fmtAge(age) {
  if (typeof age !== "number")
    return String(age);
  return age >= 1e4 ? `${(age / 1000).toFixed(0)},000+ yrs` : age >= 1000 ? `${(age / 1000).toFixed(1)}k yrs` : age;
}
function closeDrop(side) {
  const drop = $(`drop-${side}`);
  const optsEl = drop.querySelectorAll(".opt");
  optsEl.forEach((el) => {
    el.classList.remove("keyboard-focused");
    el.removeAttribute("tabindex");
  });
  drop.innerHTML = "";
  opts[side] = [];
  activeIdx[side] = -1;
  const status = document.getElementById(`search-status-${side}`);
  if (status && !String(status.textContent).includes("selected"))
    status.textContent = "";
  $(`input-${side}`).removeAttribute("aria-activedescendant");
  $(`input-${side}`).setAttribute("aria-expanded", "false");
}

// public/js/arena/prefill.js
function focusResolve(side = "a") {
  const btn = document.getElementById("fight-btn");
  if (btn && !btn.disabled) {
    for (const s of ["a", "b"])
      document.getElementById(`search-status-${s}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    btn.focus({ preventScroll: true });
    btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    if (!REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
    }
    return;
  }
  const fallback = document.getElementById(`input-${side}`);
  if (fallback) {
    fallback.focus({ preventScroll: true });
    fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    fallback.select();
    if (!REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      fallback.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
    }
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }
}
function prefill() {
  const params = new URLSearchParams(location.search);
  const pa = params.get("a"), pb = params.get("b");
  for (const side of ["a", "b"]) {
    const st = document.getElementById(`search-status-${side}`);
    if (!st)
      continue;
    if (!st.hasAttribute("role"))
      st.setAttribute("role", "status");
    if (!st.hasAttribute("aria-live"))
      st.setAttribute("aria-live", "polite");
  }
  const featA = store.bySlug.get("gandalf") ?? store.roster.characters[0];
  const featB = store.bySlug.get("durins-bane") ?? store.roster.characters[1];
  const a = pa && resolveFighter(pa);
  const b = pb && resolveFighter(pb);
  if (a || b) {
    if (a)
      pick("a", a, { setInput: true });
    if (b)
      pick("b", b, { setInput: true });
    if (a && b) {
      focusResolve();
      if (a.slug !== b.slug && state.a?.slug === a.slug && state.b?.slug === b.slug) {
        const msg = `The link named this duel — ${a.name} vs ${b.name}. Press Resolve to start it, or pick another warrior to change the field.`;
        for (const side of ["a", "b"]) {
          const st = document.getElementById(`search-status-${side}`);
          if (st)
            st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
      }
    }
    if (!state.b && state.a) {
      let cand = featB && featB.slug !== state.a.slug && featB.duellable !== false ? featB : featA && featA.slug !== state.a.slug && featA.duellable !== false ? featA : null;
      if (!cand)
        cand = store.roster.characters?.find((c) => c.slug !== state.a.slug && c.duellable !== false);
      if (cand) {
        pick("b", cand, { setInput: true, quiet: true });
        if (!pb || resolveFighter(pb) === null) {
          const st = document.getElementById("search-status-b");
          const msg = pb ? `The link's side B (${pb}) could not be found — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.` : `No side B in the link — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
          if (st)
            st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        focusResolve("b");
      }
    }
    if (!state.a && state.b) {
      let cand = featA && featA.slug !== state.b.slug && featA.duellable !== false ? featA : featB && featB.slug !== state.b.slug && featB.duellable !== false ? featB : null;
      if (!cand)
        cand = store.roster.characters?.find((c) => c.slug !== state.b.slug && c.duellable !== false);
      if (cand) {
        pick("a", cand, { setInput: true, quiet: true });
        if (!pa || resolveFighter(pa) === null) {
          const st = document.getElementById("search-status-a");
          const msg = pa ? `The link's side A (${pa}) could not be found — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.` : `No side A in the link — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
          if (st)
            st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        focusResolve();
      }
    }
    if (state.b?.slug && state.b.slug === state.a?.slug) {
      const cand = featB && featB.slug !== state.a.slug && featB.duellable !== false ? featB : store.roster.characters?.find((c) => c.slug !== state.a.slug && c.duellable !== false);
      if (cand) {
        pick("b", cand, { setInput: true, quiet: true });
        const st = document.getElementById("search-status-b");
        if (st) {
          const msg = `Both sides named ${state.a.name} — side B now shows ${cand.name}. Press Resolve to start the duel, or pick another warrior to change the field.`;
          st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        const stA = document.getElementById("search-status-a");
        if (stA) {
          const msgA = `Both sides named ${state.a.name} — ${cand.name} now stands on side B. Press Resolve, or pick another warrior to change the field.`;
          stA.textContent = stA.textContent ? `${stA.textContent} ${msgA}` : msgA;
        }
        focusResolve("b");
      }
    }
  } else {
    const aPick = featA && featA.duellable !== false ? featA : store.roster.characters?.find((c) => c.duellable !== false);
    if (aPick)
      pick("a", aPick, { setInput: true, quiet: true });
    const bPick = featB && featB.slug !== aPick?.slug && featB.duellable !== false ? featB : store.roster.characters?.find((c) => c.slug !== aPick?.slug && c.duellable !== false);
    if (bPick)
      pick("b", bPick, { setInput: true, quiet: true });
    if (state.a && state.b) {
      const msg = `Welcome to the arena — ${state.a.name} and ${state.b.name} stand in for you. Press Resolve to start the duel, or pick another warrior to change the field.`;
      for (const side of ["a", "b"]) {
        const st = document.getElementById(`search-status-${side}`);
        if (st)
          st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
      }
      focusResolve();
    }
  }
  let badSide = null;
  for (const [side, slug] of [["a", pa], ["b", pb]]) {
    if (!slug || resolveFighter(slug))
      continue;
    badSide = side;
    let msg = `“${esc(slug)}” isn’t in the roster — ${state[side]?.name ?? "a featured warrior"} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
    if (topScore(slug) < 80) {
      const otherSide = side === "a" ? "b" : "a";
      const otherSlug = state[otherSide]?.slug;
      const standInSlug = state[side]?.slug;
      const near = searchRoster(slug, standInSlug ?? null).filter((c) => c.duellable !== false && c.slug !== standInSlug && c.slug !== otherSlug).slice(0, 3);
      if (near.length) {
        const extra = ["hist-offset", "hist-asc"].map((k) => params.get(k) !== null ? `&${k}=${esc(params.get(k))}` : "").filter(Boolean).join("");
        msg += ` Did you mean ${near.map((c) => `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${otherSlug ? `&${otherSide}=${esc(otherSlug)}` : ""}${extra}${location.hash}">${esc(c.name)}${isEldest(c) ? ` ⚡${UNKNOWN}` : ` ⚡${c.power}`}</a>`).join(" · ")}?`;
      }
      const fixSlug = (() => {
        const standIn = state[side]?.slug;
        const otherSl = state[side === "a" ? "b" : "a"]?.slug;
        const fixed = String(slug).replace(/['\u2019]s(?=\s|$)/g, "").replace(/s['\u2019](?=\s|$)/g, "").replace(/^(?:the|an|a)(?=\s)/i, "").trim();
        if (!fixed || fixed === String(slug).trim())
          return null;
        const hits = searchRoster(fixed, standIn ?? null).filter((c) => c.duellable !== false && c.slug !== standIn && c.slug !== otherSl);
        if (!hits.length)
          return null;
        const whole = hits.every((c) => c.ctokens.some((t) => t && t === clean(fixed)) || c.cwords.some((w) => w.includes(clean(fixed))));
        return whole ? hits[0] : null;
      })();
      if (fixSlug) {
        const extra = ["hist-offset", "hist-asc"].map((k) => params.get(k) !== null ? `&${k}=${esc(params.get(k))}` : "").filter(Boolean).join("");
        const oside = side === "a" ? "b" : "a";
        const oslug = state[oside]?.slug;
        msg += ` Or perhaps ${fixSlug.name}? Tap <a class="sug" data-slug="${esc(fixSlug.slug)}" data-side="${side}" href="?${side}=${esc(fixSlug.slug)}${oslug ? `&${oside}=${esc(oslug)}` : ""}${extra}${location.hash}">${esc(fixSlug.name)}${isEldest(fixSlug) ? ` ⚡${UNKNOWN}` : ` ⚡${fixSlug.power}`}</a> to fix it.`;
      }
    }
    const status = document.getElementById(`search-status-${side}`);
    if (status)
      status.innerHTML = status.innerHTML ? `${status.innerHTML} ${msg}` : msg;
  }
  if (badSide)
    focusResolve(badSide);
  if (state.a?.slug || state.b?.slug) {
    const sp = new URLSearchParams;
    if (state.a?.slug)
      sp.set("a", state.a.slug);
    if (state.b?.slug)
      sp.set("b", state.b.slug);
    for (const k of ["hist-offset", "hist-asc"]) {
      const v = params.get(k);
      if (v !== null)
        sp.set(k, v);
    }
    history.replaceState(null, "", `${location.pathname}?${sp}${location.hash}`);
  }
  if (state.a?.slug || state.b?.slug)
    updateCenter();
}

// public/js/arena/history.js
var localMatches = () => {
  try {
    return JSON.parse(localStorage.getItem("matchups") || "[]");
  } catch {
    return [];
  }
};
var remember = (list) => {
  try {
    localStorage.setItem("matchups", JSON.stringify(list));
  } catch {}
};
var forget = () => {
  try {
    localStorage.removeItem("matchups");
  } catch {}
};
var historyClickWired = false;
var clearConfirmTimer;
var historyClockStarted = false;
var _sp0 = new URLSearchParams(location.search);
var historyCopyToastTimer = null;
var historyOffset = Math.max(0, parseInt(_sp0.get("hist-offset") || "0", 10) || 0);
var pagingPending = false;
var readOrder = () => {
  try {
    return localStorage.getItem("hist-asc") === "1";
  } catch {
    return false;
  }
};
var writeOrder = (asc) => {
  try {
    localStorage.setItem("hist-asc", asc ? "1" : "0");
  } catch {}
};
var _qsOrder = _sp0.get("hist-asc");
var historyAsc = _qsOrder === null ? readOrder() : _qsOrder === "1";
var chronicleShareParams = () => {
  const q = new URLSearchParams;
  if (historyOffset)
    q.set("hist-offset", String(historyOffset));
  if (historyAsc)
    q.set("hist-asc", "1");
  return q;
};
var PAGE_SIZE = 8;
var _lbRoster = null;
var _lbSorted = null;
function relTime(foughtAt) {
  if (!foughtAt || foughtAt === "undefined" || foughtAt === "null")
    return "—";
  const s = String(foughtAt).slice(0, 16).replace(" ", "T");
  const t = new Date(s);
  if (isNaN(t))
    return String(foughtAt);
  const mins = Math.round((Date.now() - t.getTime()) / 60000);
  if (mins < 1) {
    if (mins >= -1)
      return "just now";
    const ahead = -mins;
    if (ahead < 60)
      return `in ${ahead} min`;
    const hrsA = Math.round(ahead / 60);
    if (hrsA < 24)
      return `in ${hrsA} hr${hrsA === 1 ? "" : "s"}`;
    const daysA = Math.round(hrsA / 24);
    if (daysA > 14) {
      const label = s.slice(5, 16).replace("T", " ");
      return t.getFullYear() === new Date().getFullYear() ? label : `${s.slice(0, 4)}-${label}`;
    }
    return daysA === 1 ? "tomorrow" : daysA === 0 ? "today" : `in ${daysA} days`;
  }
  if (mins < 60)
    return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24)
    return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  const days = Math.round(hrs / 24);
  if (days === 1)
    return "yesterday";
  if (days < 7)
    return `${days} days ago`;
  if (days < 30) {
    const w = Math.round(days / 7);
    return w === 1 ? "1 week ago" : `${w} weeks ago`;
  }
  if (days < 365) {
    const mo = Math.max(1, Math.round(days / 30));
    return mo === 1 ? "1 month ago" : `${mo} months ago`;
  }
  const label = s.slice(5, 16).replace("T", " ");
  return t.getFullYear() === new Date().getFullYear() ? label : `${s.slice(0, 4)}-${label}`;
}
function absTime(foughtAt) {
  if (!foughtAt || foughtAt === "undefined" || foughtAt === "null")
    return "";
  const raw = String(foughtAt);
  const t = new Date(raw.slice(0, 16).replace(" ", "T"));
  if (isNaN(t))
    return raw;
  try {
    return t.toLocaleString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short"
    });
  } catch {
    return raw;
  }
}
function wireHistoryList(ul) {
  if (historyClickWired)
    return;
  historyClickWired = true;
  (ul.closest("section") ?? ul).addEventListener("keydown", (e) => {
    if (e.key !== "Escape")
      return;
    const clearBtn = document.querySelector("[data-history-clear]");
    if (clearBtn?.dataset.armed) {
      clearTimeout(clearConfirmTimer);
      delete clearBtn.dataset.armed;
      clearBtn.textContent = "Clear";
      clearBtn.removeAttribute("aria-label");
      clearBtn.focus({ preventScroll: true });
    }
  });
  (ul.closest("section") ?? ul).addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    const featured = target ? target.closest("a[data-featured-duel]") : null;
    if (featured) {
      e.preventDefault();
      prefill();
      return;
    }
    const choose = target ? target.closest('a[href="#input-a"]') : null;
    if (choose) {
      e.preventDefault();
      const inputA = $("input-a");
      if (inputA) {
        inputA.focus({ preventScroll: true });
        inputA.scrollIntoView({ block: "center", behavior: scrollBehavior() });
        inputA.select();
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          inputA.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
        }
      }
      return;
    }
    const clearBtn = target?.closest("[data-history-clear]");
    if (clearBtn) {
      if (clearBtn.dataset.armed) {
        clearTimeout(clearConfirmTimer);
        delete clearBtn.dataset.armed;
        clearBtn.textContent = "Clear";
        clearBtn.removeAttribute("aria-label");
        forget();
        historyOffset = 0;
        loadHistory();
        setFooter();
        const section = ul.closest("section");
        if (section) {
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        }
      } else {
        clearBtn.dataset.armed = "";
        clearBtn.textContent = "Clear all?";
        clearBtn.setAttribute("aria-label", "Confirm clearing all history");
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          clearBtn.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
        }
        clearTimeout(clearConfirmTimer);
        clearConfirmTimer = setTimeout(() => {
          delete clearBtn.dataset.armed;
          clearBtn.textContent = "Clear";
          clearBtn.removeAttribute("aria-label");
        }, 4000);
      }
      return;
    }
    const stale = target ? target.closest("button[data-stale-winner]") : null;
    if (stale) {
      const li = stale.closest("li");
      const slot = li ? Array.from(li.parentElement.children).indexOf(li) : -1;
      const list = localMatches().filter((m) => !(m.winner === stale.dataset.staleWinner && m.loser === stale.dataset.staleLoser || m.winner === stale.dataset.staleLoser && m.loser === stale.dataset.staleWinner));
      remember(list);
      historyOffset = 0;
      loadHistory();
      setFooter();
      const after = $("history-list")?.children[slot];
      if (after) {
        (after.querySelector("button") ?? after).focus({ preventScroll: true });
      } else {
        const section = ul.closest("section");
        if (section) {
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        }
      }
      return;
    }
    const copyRow = target ? target.closest("button[data-copy-a]") : null;
    if (copyRow) {
      const sp = new URLSearchParams;
      sp.set("a", copyRow.dataset.copyA);
      sp.set("b", copyRow.dataset.copyB);
      for (const [k, v] of chronicleShareParams())
        sp.set(k, v);
      const url = `${location.origin}${location.pathname}?${sp}${location.hash}`;
      const flash = (ok) => {
        const orig = copyRow.dataset.origText ?? (copyRow.dataset.origText = copyRow.textContent);
        copyRow.textContent = ok ? "✓ Copied" : "✕";
        copyRow.disabled = ok;
        if (ok) {
          const toast = document.getElementById("copy-toast");
          if (toast) {
            toast.classList.add("show");
            toast.removeAttribute("hidden");
            clearTimeout(historyCopyToastTimer);
            historyCopyToastTimer = setTimeout(() => {
              toast.classList.remove("show");
              toast.setAttribute("hidden", "");
            }, 1800);
          }
        }
        setTimeout(() => {
          copyRow.textContent = orig;
          copyRow.disabled = false;
          delete copyRow.dataset.origText;
        }, 1500);
      };
      const fallback = () => {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("aria-hidden", "true");
        ta.className = "copy-ghost";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand && document.execCommand("copy");
        ta.remove();
        flash(!!ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(url).then(() => flash(true)).catch(fallback);
      else
        fallback();
      return;
    }
    const button = target ? target.closest("button[data-winner-slug]") : null;
    if (!button)
      return;
    const winner = button.dataset.winnerSlug;
    const loser = button.dataset.loserSlug;
    if (winner && loser) {
      const prevHtml = button.innerHTML;
      const whenSpan = button.querySelector(".when");
      button.innerHTML = "Replayed ✓" + (whenSpan ? whenSpan.outerHTML : "");
      button.disabled = true;
      setTimeout(() => {
        button.innerHTML = prevHtml;
        button.disabled = false;
      }, 1500);
      hooks.loadMatchup?.(winner, loser);
      const sp = new URLSearchParams(location.search);
      sp.set("a", winner);
      sp.set("b", loser);
      history.replaceState(null, "", `${location.pathname}?${sp}${location.hash}`);
      const board = document.getElementById("fight-btn");
      board?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      if (board && !board.disabled) {
        board.focus({ preventScroll: true });
        if (!REDUCED)
          board.animate([{ outline: "var(--focus-width, 2px) solid currentColor", outlineOffset: "var(--focus-width, 2px)" }, { outline: "none" }], { duration: 500, easing: "ease-out" });
      } else {
        const fallback = $("input-a");
        if (fallback) {
          fallback.focus({ preventScroll: true });
          fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          fallback.select();
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            fallback.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
          }
        }
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape")
      return;
    const section = ul.closest("section");
    if (section && section.contains(e.target))
      return;
    const clearBtn = document.querySelector("[data-history-clear]");
    if (!clearBtn?.dataset.armed)
      return;
    clearTimeout(clearConfirmTimer);
    delete clearBtn.dataset.armed;
    clearBtn.textContent = "Clear";
    clearBtn.removeAttribute("aria-label");
  });
}
var histUl = $("history-list");
if (histUl) {
  histUl.setAttribute("role", "log");
  histUl.setAttribute("aria-live", "polite");
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End")
      return;
    if ((e.key === "Home" || e.key === "End") && (e.ctrlKey || e.metaKey || e.altKey))
      return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target)
      return;
    const rowBtn = target.closest("li button");
    if (rowBtn) {
      const li = rowBtn.closest("li");
      const sibs = Array.from(li.parentElement.children);
      const idx = sibs.indexOf(li);
      if (e.key === "ArrowDown" && idx === sibs.length - 1) {
        const moreBtn = $("history-show-more");
        if (moreBtn && !moreBtn.hidden && !moreBtn.disabled) {
          e.preventDefault();
          moreBtn.click();
          return;
        }
      }
      const next = e.key === "Home" ? sibs[0] : e.key === "End" ? sibs[sibs.length - 1] : e.key === "ArrowDown" ? sibs[(idx + 1) % sibs.length] : sibs[(idx - 1 + sibs.length) % sibs.length];
      if (next === li)
        return;
      e.preventDefault();
      const stepBtn = next.querySelector("button");
      stepBtn?.focus();
      stepBtn?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      return;
    }
  });
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter")
      return;
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest("button"))
      return;
    const dismiss = target?.closest("li")?.querySelector("button[data-stale-winner]");
    if (dismiss) {
      e.preventDefault();
      dismiss.click();
      return;
    }
    const moreBtn = $("history-show-more");
    if (!moreBtn || moreBtn.hidden || moreBtn.disabled || pagingPending)
      return;
    e.preventDefault();
    moreBtn.click();
  });
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "PageDown" || e.ctrlKey || e.metaKey || e.altKey)
      return;
    const moreBtn = $("history-show-more");
    if (!moreBtn || moreBtn.hidden || moreBtn.disabled || pagingPending)
      return;
    e.preventDefault();
    moreBtn.click();
  });
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "PageUp" || e.ctrlKey || e.metaKey || e.altKey)
      return;
    e.preventDefault();
    (histUl.closest("section") ?? histUl).scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" });
  });
}
async function loadHistory() {
  let list = [];
  let fromLocal = !!store.roster?.readonly;
  if (store.roster && !store.roster.readonly) {
    try {
      list = await (await fetch("/api/fights")).json();
    } catch {
      fromLocal = true;
    }
  }
  if (!Array.isArray(list) || !list.length) {
    list = localMatches();
    fromLocal = true;
  }
  const canDismiss = fromLocal && store.roster?.readonly;
  const ul = $("history-list");
  wireHistoryList(ul);
  if (!list.length) {
    ul.innerHTML = '<li class="quiet">No matchups yet. <a href="#input-a" title="Jump to the fighter pickers">Choose two warriors</a> to begin the chronicle, or <a href="/arena" data-featured-duel title="Prefill both sides of the featured duel, then press Space to fight" aria-label="Start the featured duel at the arena">start the featured duel</a>.</li>';
    const clearBtn = document.querySelector("[data-history-clear]");
    if (clearBtn) {
      clearTimeout(clearConfirmTimer);
      delete clearBtn.dataset.armed;
      clearBtn.textContent = "Clear";
      clearBtn.removeAttribute("aria-label");
      clearBtn.setAttribute("hidden", "");
    }
    hideSortToggle();
    hideCopyLinkButton();
    hideMoreButton();
    return;
  }
  const totalRows = list.length;
  historyOffset = Math.min(historyOffset, Math.max(0, totalRows - PAGE_SIZE));
  const startIdx = historyAsc ? historyOffset : Math.max(0, totalRows - PAGE_SIZE - historyOffset);
  const count = Math.min(PAGE_SIZE, totalRows - startIdx);
  const page = historyAsc ? list.slice(startIdx, startIdx + count) : list.slice(startIdx, startIdx + count).reverse();
  let html = "";
  for (const f of page) {
    const wa = store.nameToSlug.get(normName(f.winner));
    const lb = store.nameToSlug.get(normName(f.loser));
    const when = `<span class="when" data-when="${esc(f.fought_at)}" title="${esc(absTime(f.fought_at))}">${esc(relTime(f.fought_at))}</span>`;
    if (wa && lb && store.bySlug.has(wa) && store.bySlug.has(lb)) {
      html += `<li><button class="hist-row" type="button" title="Replay this matchup" data-winner-slug="${wa}" data-loser-slug="${lb}"><span>↻ Replay: <span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span>${when}</button><button class="hist-copy" type="button" title="Copy a shareable link to this matchup" aria-label="Copy link: ${esc(f.winner)} vs ${esc(f.loser)}" data-copy-a="${wa}" data-copy-b="${lb}">⧉</button></li>`;
    } else {
      const dismiss = canDismiss ? `<button class="hist-dismiss" type="button" data-stale-winner="${esc(f.winner)}" data-stale-loser="${esc(f.loser)}" title="Dismiss this stale entry" aria-label="Dismiss stale entry: ${esc(f.winner)} bested ${esc(f.loser)}">✕</button>` : "";
      html += `<li class="quiet"><span class="stale" tabindex="0" title="This warrior is no longer in the roster, so this old matchup cannot be replayed" aria-label="Cannot be replayed: a warrior in this matchup is no longer in the roster"><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span>${when}${dismiss}</li>`;
    }
  }
  ul.innerHTML = html;
  loadHistory.__wmClockNodes = Array.from(ul.querySelectorAll(".when[data-when]"));
  const clearBtn = document.querySelector("[data-history-clear]");
  if (clearBtn) {
    clearTimeout(clearConfirmTimer);
    delete clearBtn.dataset.armed;
    clearBtn.textContent = "Clear";
    clearBtn.removeAttribute("aria-label");
    clearBtn.removeAttribute("hidden");
  }
  if (!historyClockStarted) {
    historyClockStarted = true;
    setInterval(() => {
      const nodes = loadHistory.__wmClockNodes;
      if (nodes && nodes.length) {
        for (const el of nodes)
          el.textContent = relTime(el.dataset.when);
      }
    }, 60000);
  }
  if (totalRows > PAGE_SIZE) {
    showSortToggle();
    showCopyLinkButton();
  } else {
    hideSortToggle();
    hideCopyLinkButton();
  }
  if (historyAsc) {
    if (totalRows > historyOffset + PAGE_SIZE) {
      showMoreButton(totalRows - historyOffset - PAGE_SIZE);
    } else {
      hideMoreButton();
    }
  } else {
    if (totalRows > PAGE_SIZE + historyOffset) {
      showMoreButton(totalRows - PAGE_SIZE - historyOffset);
    } else {
      hideMoreButton();
    }
  }
}
function showCopyLinkButton() {
  const btn = $("history-copy-link");
  if (!btn)
    return;
  btn.hidden = false;
  btn.setAttribute("aria-pressed", "false");
}
function hideCopyLinkButton() {
  const btn = $("history-copy-link");
  if (!btn)
    return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
}
function showMoreButton(remaining) {
  const btn = $("history-show-more");
  if (!btn)
    return;
  btn.hidden = false;
  const dir = historyAsc ? "newer" : "older";
  btn.textContent = remaining <= PAGE_SIZE ? `Show last ${remaining} ${dir} matchup${remaining === 1 ? "" : "s"}` : `Show more ${dir} matchups (${remaining} remaining)`;
  const batch = Math.min(PAGE_SIZE, remaining);
  btn.title = historyAsc ? `Reveals the ${batch} row${batch === 1 ? "" : "s"} newer than those shown` : `Reveals the ${batch} row${batch === 1 ? "" : "s"} older than those shown`;
}
function hideMoreButton() {
  const btn = $("history-show-more");
  if (!btn)
    return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
}
function showSortToggle() {
  const btn = $("history-sort-toggle");
  if (!btn)
    return;
  btn.hidden = false;
  btn.textContent = historyAsc ? "Oldest first" : "Newest first";
  btn.setAttribute("aria-pressed", historyAsc ? "true" : "false");
  btn.title = historyAsc ? "Switch to newest first" : "Switch to oldest first";
}
function hideSortToggle() {
  const btn = $("history-sort-toggle");
  if (!btn)
    return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
  btn.setAttribute("aria-pressed", "false");
  btn.textContent = "Newest first";
}
document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target : null;
  const moreBtn = target?.closest("#history-show-more");
  if (moreBtn && !moreBtn.disabled && !moreBtn.hidden && !pagingPending) {
    pagingPending = true;
    historyOffset += PAGE_SIZE;
    const active = document.activeElement;
    const focusRestored = active instanceof Element && active.closest("#history-list, #history-show-more") !== null;
    loadHistory().then(() => {
      pagingPending = false;
      const b = $("history-show-more");
      if (b && !b.hidden)
        b.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
      if (focusRestored) {
        const ul = $("history-list");
        const lastRow = ul?.lastElementChild;
        const focusable = lastRow?.querySelector("button:not([disabled])");
        (focusable ?? b ?? ul)?.focus({ preventScroll: true });
      }
    });
    return;
  }
  const copyBtn = target?.closest("#history-copy-link");
  if (copyBtn && !copyBtn.hidden) {
    const sp = new URLSearchParams(location.search);
    sp.set("hist-asc", historyAsc ? "1" : "0");
    if (historyOffset > 0)
      sp.set("hist-offset", String(historyOffset));
    const href = `${location.pathname}?${sp}${location.hash}`;
    const done = () => {
      copyBtn.textContent = "Link copied";
      copyBtn.setAttribute("aria-pressed", "true");
      clearTimeout(copyBtn._copyT);
      copyBtn._copyT = setTimeout(() => {
        copyBtn.textContent = "Copy link";
        copyBtn.setAttribute("aria-pressed", "false");
      }, 1500);
    };
    const grab = () => {
      const ta = document.createElement("textarea");
      ta.value = href;
      ta.setAttribute("readonly", "");
      ta.setAttribute("aria-label", "Share link");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const grabbed = (() => {
        try {
          return document.execCommand("copy");
        } catch {
          return false;
        }
      })();
      if (grabbed) {
        ta.remove();
        done();
        return;
      }
      ta.focus({ preventScroll: true });
      ta.select();
      copyBtn.textContent = "Link selected — press Ctrl+C";
      copyBtn.setAttribute("aria-pressed", "false");
      clearTimeout(copyBtn._copyT);
      copyBtn._copyT = setTimeout(() => {
        if (document.activeElement === ta)
          copyBtn.focus({ preventScroll: true });
        ta.remove();
        copyBtn.textContent = "Copy link";
      }, 6000);
    };
    if (navigator.clipboard?.writeText) {
      try {
        navigator.clipboard.writeText(href).then(done, grab);
      } catch {
        grab();
      }
    } else {
      grab();
    }
    return;
  }
  const sortBtn = target?.closest("#history-sort-toggle");
  if (sortBtn && !sortBtn.disabled && !sortBtn.hidden) {
    const toggleHeldFocus = document.activeElement === sortBtn;
    sortBtn.disabled = true;
    historyAsc = !historyAsc;
    writeOrder(historyAsc);
    historyOffset = 0;
    loadHistory().then(() => {
      sortBtn.disabled = false;
      if (toggleHeldFocus)
        sortBtn.focus({ preventScroll: true });
      $("history-list")?.firstElementChild?.scrollIntoView?.({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
      showSortToggle();
    });
  }
});
function setFooter() {
  if (!store.roster)
    return;
  const el = $("roster-count");
  if (!el)
    return;
  el.setAttribute("role", "status");
  const fights = (store.roster.fights_total ?? 0) + (store.roster.readonly ? localMatches().length : 0);
  el.textContent = `${store.roster.characters.length} warriors in the chronicle · ${fights} matchups resolved`;
}
async function refreshFooter() {
  if (store.roster && !store.roster.readonly) {
    try {
      const s = await (await fetch("/api/stats")).json();
      if (typeof s.fights === "number")
        store.roster.fights_total = s.fights;
    } catch {}
  }
  setFooter();
}
function renderRanks() {
  if (!store.roster)
    return;
  const top = $("rank-top"), bottom = $("rank-bottom");
  if (!top || !bottom)
    return;
  for (const ul of [top, bottom]) {
    if (ul.dataset.wired)
      continue;
    ul.dataset.wired = "";
    ul.addEventListener("click", (e) => {
      const link = e.target instanceof Element ? e.target.closest(".rank-link") : null;
      if (!link)
        return;
      const qs = new URL(link.getAttribute("href"), location.origin).searchParams;
      const a = qs.get("a"), b = qs.get("b");
      if (!a || !b)
        return;
      e.preventDefault();
      hooks.loadMatchup?.(a, b);
      history.replaceState(null, "", `${link.getAttribute("href")}${location.hash}`);
      const board = $("fight-btn");
      board?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      if (board && !board.disabled)
        board.focus({ preventScroll: true });
      else {
        const fallback = $("input-a");
        if (fallback) {
          fallback.focus({ preventScroll: true });
          fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            fallback.animate([{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }], { duration: 500, easing: "ease-out" });
          }
        }
      }
    });
  }
  if (_lbSorted === null || _lbRoster !== store.roster) {
    _lbRoster = store.roster;
    _lbSorted = [...store.roster.characters].filter((c) => !isEldest(c) && c.duellable !== false).sort((a, b) => b.power - a.power);
  }
  const sorted = _lbSorted;
  const strongest = sorted[0];
  const humblest = sorted[sorted.length - 1];
  const row = (c, rank, partner) => {
    if (partner && partner.slug === c.slug)
      partner = undefined;
    const q = new URLSearchParams;
    if (c)
      q.set("a", c.slug);
    if (partner)
      q.set("b", partner.slug);
    if (historyOffset)
      q.set("hist-offset", String(historyOffset));
    if (historyAsc)
      q.set("hist-asc", "1");
    const li = document.createElement("li");
    const linkLabel = partner ? `replay ${esc(c.name)} vs ${esc(partner.name)} (ranked ${rank}) — opens the full duel` : `replay ${esc(c.name)} (ranked ${rank})`;
    const kind = esc(c.kind ?? c.species);
    const pwNum = c.power == null || c.power === "" ? NaN : Number(c.power);
    const pw = Number.isFinite(pwNum) ? pwNum.toFixed(1) : UNKNOWN;
    li.innerHTML = `<a class="rank-link" href="/arena?${q}" title="${linkLabel}" aria-label="${esc(c.name)}, ranked ${rank} · ${kind}, power ${pw}${partner ? `, versus ${esc(partner.name)}` : ""}"><span class="rk">${rank}.</span> ${esc(c.name)}</a> <span class="p">${kind} · ⚡${pw}</span>`;
    return li;
  };
  top.innerHTML = bottom.innerHTML = "";
  const bottomN = sorted.length < 10 ? Math.floor(sorted.length / 2) : 5;
  const topN = sorted.length < 10 ? Math.ceil(sorted.length / 2) : 5;
  if (topN > 0)
    sorted.slice(0, topN).forEach((c, i) => top.appendChild(row(c, i + 1, humblest)));
  if (bottomN > 0)
    sorted.slice(-bottomN).forEach((c, i) => bottom.appendChild(row(c, sorted.length - bottomN + 1 + i, strongest)));
}

// public/js/arena/roster.js
var STORE_KEY = "westmarch:roster";
var ETAG_KEY = "westmarch:roster:etag";
function applyRoster(data) {
  store.roster = data;
  if (data.weights)
    store.weights = data.weights;
  store.bySlug.clear();
  store.searchIndex = [];
  store.nameToSlug.clear();
  for (const c of data.characters) {
    store.bySlug.set(c.slug, c);
    const tokens = [normalize(c.name)];
    for (const a of (c.aliases || "").split(",")) {
      const t = normalize(a);
      if (t)
        tokens.push(t);
    }
    const cwords = tokens.map((t) => t.split(/[^a-z0-9]+/));
    store.searchIndex.push({ slug: c.slug, name: c.name, species: c.species, kind: c.kind, faction: c.faction, power: c.power, tokens, ctokens: tokens.map(clean2), cwords });
  }
  for (const [key, slug] of buildNameIndex(data.characters))
    store.nameToSlug.set(key, slug);
  setFooter();
  renderRanks();
  loadHistory();
  if (!store.booted) {
    store.booted = true;
    prefill();
  }
}
async function boot() {
  let cached = null;
  try {
    cached = JSON.parse(sessionStorage.getItem(STORE_KEY) || "null");
  } catch {}
  let etag = null;
  try {
    etag = sessionStorage.getItem(ETAG_KEY);
  } catch {}
  if (cached && Array.isArray(cached.characters) && cached.characters.length)
    applyRoster(cached);
  const noteCachedRoster = (why = "The live roster could not be reached") => {
    for (const side of ["a", "b"]) {
      const st = document.getElementById(`search-status-${side}`);
      if (!st)
        continue;
      if (!st.hasAttribute("role"))
        st.setAttribute("role", "status");
      if (!st.hasAttribute("aria-live"))
        st.setAttribute("aria-live", "polite");
      const msg = `${why} — you are viewing the cached roster, which may be out of date. Reload the page to try again.`;
      st.append(document.createTextNode(st.textContent ? ` ${msg}` : msg));
    }
  };
  try {
    const res = await fetch("/api/roster", {
      headers: etag ? { "if-none-match": etag } : {}
    });
    const serverEtag = res.headers.get("etag");
    const unchanged = res.status === 304 || !!etag && !!serverEtag && serverEtag === etag;
    if (!unchanged && res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.characters) && data.characters.length) {
        if (!cached || cached.v !== data.v) {
          applyRoster(data);
          try {
            sessionStorage.setItem(STORE_KEY, JSON.stringify(data));
          } catch {}
        }
      }
    }
    if (serverEtag && serverEtag !== etag) {
      try {
        sessionStorage.setItem(ETAG_KEY, serverEtag);
      } catch {}
    }
    if (!unchanged && !res.ok && cached && Array.isArray(cached.characters) && cached.characters.length) {
      console.warn("Westmarch arena: roster fetch answered with an error status — running on the cached roster.");
      noteCachedRoster("The roster service could not be reached");
    }
  } catch {
    const cachedUsable = !!(cached && Array.isArray(cached.characters) && cached.characters.length);
    if (cachedUsable) {
      console.warn("Westmarch arena: live roster fetch failed — running on the cached roster.");
      noteCachedRoster();
    } else {
      console.warn("Westmarch arena: live roster fetch failed and no cached roster is available — the arena is running with no data.");
    }
  }
  const liveCount = store.roster && Array.isArray(store.roster.characters) ? store.roster.characters.length : 0;
  if (!liveCount) {
    for (const side of ["a", "b"]) {
      const st = document.getElementById(`search-status-${side}`);
      if (!st)
        continue;
      if (!st.hasAttribute("role"))
        st.setAttribute("role", "status");
      if (!st.hasAttribute("aria-live"))
        st.setAttribute("aria-live", "polite");
      st.textContent = "The roster could not be loaded, so there is nobody to pit against anyone yet. Reload the page to try again — if it keeps failing, the roster is temporarily unavailable.";
    }
  }
  for (const side of ["a", "b"]) {
    const st = document.getElementById(`search-status-${side}`);
    if (!st || !/Reload the page to try again/.test(st.textContent || ""))
      continue;
    if (st.querySelector("a.status-reload"))
      continue;
    st.append(" ");
    const door = document.createElement("a");
    door.className = "status-reload";
    door.href = `${location.pathname}${location.search}${location.hash}`;
    door.textContent = "Reload now";
    st.append(door);
    if (document.documentElement.hasAttribute("data-reload-wired"))
      continue;
    document.documentElement.setAttribute("data-reload-wired", "1");
    document.addEventListener("click", (e) => {
      const t = e.target && e.target.closest ? e.target.closest("a.status-reload") : null;
      if (!t)
        return;
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)
        return;
      e.preventDefault();
      location.reload();
    });
  }
  refreshFooter();
}
export {
  applyRoster,
  boot
};
