// ─── Night-shift board ──────────────────────────────────────────────────
// Fetches the shift window and session reports, renders the board, and
// updates a live countdown timer locally (no polling — the server just
// serves static JSON, the browser counts down from the shift window).

const $ = (id) => document.getElementById(id);
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ESCAPES[m]);

const STALE_AFTER_MS = 45 * 60 * 1000;

// The countdown runs on one animation frame. A refresh must not leave an old
// loop ticking behind the new one, so the handle is kept and cancelled.
let rafId = null;
let refreshing = false;

async function fetchJSON(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status}`);
    return await r.json();
  } catch {
    return null;
  }
}

function formatDuration(ms) {
  if (ms <= 0) return "0:00";
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return h > 0 ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}` : `${m}:${s.toString().padStart(2, "0")}`;
}

function renderSession(s) {
  const ageMs = s.updatedAt ? Date.now() - Date.parse(s.updatedAt) : null;
  // Stale means "was working and went quiet" — a session that never started
  // is idle, not stale.
  const stale = s.state !== "done" && s.state !== "idle" && s.updatedAt && (Date.now() - Date.parse(s.updatedAt) > STALE_AFTER_MS);
  const pill = `<span class="state ${s.state} ${stale ? "stale" : ""}">${s.state.toUpperCase()}</span>`;
  const checks = s.checks && Object.keys(s.checks).length
    ? `<div class="session-checks">${Object.entries(s.checks).map(([k, v]) => `<span class="check"><span class="check-key">${esc(k)}</span> <span class="check-value">${esc(v)}</span></span>`).join("")}</div>`
    : "";
  const meta = [
    s.startedAt && `started: ${new Date(s.startedAt).toLocaleTimeString()}`,
    s.updatedAt && `last: ${new Date(s.updatedAt).toLocaleTimeString()}`,
    s.commits > 0 && `commits: ${s.commits}`,
  ].filter(Boolean).join(" | ");
  const notes = s.notes && s.notes.length
    ? `<ul class="session-notes">${s.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>`
    : "";
  return `
    <article class="session" data-id="${esc(s.id)}">
      <header class="session-head">
        <h2 class="session-title">${esc(s.title)}</h2>
        ${pill}
        ${s.scope ? `<span class="session-scope">${esc(s.scope)}</span>` : ""}
      </header>
      ${s.summary ? `<p class="session-summary">${esc(s.summary)}</p>` : ""}
      ${checks}
      ${notes}
      <footer class="session-meta">
        <span class="value">${meta || "—"}</span>
      </footer>
    </article>`;
}

function render() {
  return fetchJSON("/api/nightshift").then(data => {
    if (!data) {
      document.getElementById("content").innerHTML = `<p class="empty">No shift data yet. Start the shift with <code>bun run shift:start</code>.</p>`;
      return;
    }
    const { sessions, totals, startedAt, endsAt } = data;

    // Summary row
    const summary = `
      <div class="summary-item working"><span class="num">${totals.working}</span><span class="label">working</span></div>
      <div class="summary-item done"><span class="num">${totals.done}</span><span class="label">done</span></div>
      <div class="summary-item blocked"><span class="num">${totals.blocked}</span><span class="label">blocked</span></div>
      <div class="summary-item idle"><span class="num">${totals.idle}</span><span class="label">idle</span></div>
      ${totals.stale ? `<div class="summary-item stale"><span class="num">${totals.stale}</span><span class="label">stale</span></div>` : ""}
      <div class="summary-item"><span class="num">${totals.sessions}</span><span class="label">total</span></div>
    `;

    // Sessions
    const sessionsHTML = data.sessions.length
      ? data.sessions.map(renderSession).join("")
      : `<p class="empty">No session reports yet. Create <code>data/nightshift/session-01.json</code> to start.</p>`;

    document.getElementById("content").innerHTML = `
      <div class="timer-bar" id="timer-bar">Shift ends in <span id="timer">—</span></div>
      <div class="board-summary">${summary}</div>
      <div class="board-main">${sessionsHTML}</div>
    `;

    // Say when this picture of the shift was taken, so a reader knows how old
    // the numbers on the board are.
    const stamp = document.getElementById("updated-at");
    if (stamp) stamp.textContent = `updated ${new Date().toLocaleTimeString()}`;

    // Live countdown - update both timer elements
    if (endsAt) {
      const endMs = Date.parse(endsAt);
      const tick = () => {
        const left = endMs - Date.now();
        const timerText = formatDuration(left);
        const el1 = document.getElementById("timer");
        const el2 = document.getElementById("timer-header");
        if (el1) el1.textContent = timerText;
        if (el2) el2.textContent = timerText;
        if (left > 0) rafId = requestAnimationFrame(tick);
        else rafId = null;
      };
      if (rafId) cancelAnimationFrame(rafId);
      tick();
    }
  });
}

/* ── Boot ── */
document.addEventListener("DOMContentLoaded", render);

/* Refresh */
// The board is read live, not frozen at first paint: one delegated listener
// handles the button, and "r" refreshes from anywhere on the board.
function refreshBoard() {
  if (refreshing) return;
  refreshing = true;
  const btn = document.getElementById("refresh-btn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Refreshing\u2026";
  }
  return Promise.resolve(render()).finally(() => {
    refreshing = false;
    const b = document.getElementById("refresh-btn");
    if (b) {
      b.disabled = false;
      b.textContent = "Refresh board";
    }
  });
}

document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target.closest("#refresh-btn") : null;
  if (!target) return;
  e.preventDefault();
  refreshBoard();
});

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() !== "r" || e.repeat) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  e.preventDefault();
  refreshBoard();
});

// Expose for manual refresh from console
window.refreshBoard = refreshBoard;
