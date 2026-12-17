// ── Night-shift board ─────────────────────────────────────────────────
// Fetches the shift window and session reports, renders the board, and
// updates a live countdown timer locally (no polling - the server just
// serves static JSON, the browser counts down from the shift window).

const $ = (id) => document.getElementById(id);
const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ESCAPES[m]);

const STALE_AFTER_MS = 45 * 60 * 1000;

// The countdown runs on one animation frame. A refresh must not leave an old
// loop ticking behind the new one, so the handle is kept and cancelled.
let rafId = null;
let refreshing = false;

// A filter click redraws the whole board, so the button the reader pressed
// is replaced. Remember the choice so the focus can be put back afterwards.
let restoreFilterFocus = false;
const FILTERS = [
  { key: "all", label: "All" },
  { key: "working", label: "Working" },
  { key: "done", label: "Done" },
  { key: "blocked", label: "Blocked" },
  { key: "idle", label: "Idle" },
  { key: "stale", label: "Stale" },
];
// The board can be narrowed to one kind of session. The chosen filter
// survives refreshes, so a reader watching the blocked work keeps that view
// while the numbers underneath keep moving. It also rides in the address
// bar, so the view survives a reload and can be shared as a plain link.
const FILTER_KEYS = new Set(FILTERS.map((f) => f.key));
const wantedFilter = new URLSearchParams(location.search).get("filter");
let activeFilter = FILTER_KEYS.has(wantedFilter) ? wantedFilter : "all";

// Keep the address bar in step with the filter, so the board can be reloaded
// or handed to a colleague without losing the reader's chosen view.
function syncFilterUrl() {
  const url = new URL(location.href);
  if (activeFilter === "all") url.searchParams.delete("filter");
  else url.searchParams.set("filter", activeFilter);
  history.replaceState(null, "", url.pathname + url.search + url.hash);
}

// A session is stale when it was working and then went quiet. The summary
// has always counted those, but the reader had no way to narrow the board
// down to them, so the filter list carries them as a view of their own.
function isStale(s) {
  if (!s || s.state === "done" || s.state === "idle" || !s.updatedAt) return false;
  return Date.now() - Date.parse(s.updatedAt) > STALE_AFTER_MS;
}

let lastFetchOk = false;
// Distinguishes "we tried and it failed" (board genuinely unreachable) from
// "the first fetch is still in flight": the title's cue must not read as a
// failure before the first request has even resolved.
let fetchAttempted = false;
// A failed fetch (network blip, 500, …) must not masquerade as "no shift data
// yet": the reader needs to know to retry, not to start the shift.
async function fetchJSON(url) {
  lastFetchOk = false;
  fetchAttempted = true;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status}`);
    const data = await r.json();
    lastFetchOk = true;
    return data;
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

// "4 min ago" next to the last-updated stamp so a reader sees at a glance which
// sessions have gone quiet - without hunting for the Stale filter. The wall-clock
// stamp stays for precision; the relative label is the one you actually read.
function relAgo(ms) {
  if (ms == null) return "";
  // A negative reading means the stamp sits in the future (clock skew or a
  // mis-dated report): "just now" is wrong for a far-future stamp, so name
  // the gap conversationally with the same units the past-side labels use —
  // the arena's relTime makes the same choice for its chronicle rows.
  if (ms < 0) {
    const ahead = Math.round(-ms / 60000);
    if (ahead < 1) return "just now";
    if (ahead < 60) return `in ${ahead} min`;
    const hrsA = Math.round(ahead / 60);
    if (hrsA < 24) return `in ${hrsA} hr${hrsA === 1 ? "" : "s"}`;
    const daysA = Math.round(hrsA / 24);
    return `in ${daysA} day${daysA === 1 ? "" : "s"}`;
  }
  const mins = Math.round(ms / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  const days = Math.round(hrs / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

// The board is only re-fetched by hand (Refresh / "r"), so the "4 min ago"
// labels would sit frozen at their first-paint value while the countdown keeps
// ticking — the very signal a reader uses to spot a session going quiet would
// age badly exactly when the shift is busiest. One local ticker re-reads the
// stamps already on the page once a minute: no network, no re-render, and so
// no lost focus, no reset filter button and no restarted countdown.
function tickAges() {
  const now = Date.now();
  for (const el of document.querySelectorAll("#content [data-updated]")) {
    const stamp = Date.parse(el.dataset.updated || "");
    if (Number.isNaN(stamp)) continue;
    el.textContent = relAgo(now - stamp);
  }
}
setInterval(tickAges, 60000);

// Overnight shifts cross midnight: a bare clock time for a stamp from another
// day reads as today's time, so carry the date until the stamp is today again.
function whenLabel(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const sameDay = d.toDateString() === new Date().toDateString();
  return sameDay ? d.toLocaleTimeString() : d.toLocaleString();
}

function renderSession(s) {
  const ageMs = s.updatedAt ? Date.now() - Date.parse(s.updatedAt) : null;
  // Stale means "was working and went quiet" - a session that never started
  // is idle, not stale.
  const stale = isStale(s);
  // The pill's "stale" class recolors for sighted readers; a text marker carries
  // the same signal to anyone scanning by name, via the accessibility tree, or
  // on a high-contrast theme — "WORKING · STALE" says the session went quiet
  // instead of reading as still alive.
  const pill = `<span class="state ${s.state} ${stale ? "stale" : ""}">${s.state.toUpperCase()}${stale ? " · STALE" : ""}</span>`;
  const checks = s.checks && Object.keys(s.checks).length
    ? `<div class="session-checks">${Object.entries(s.checks).map(([k, v]) => `<span class="check"><span class="check-key">${esc(k)}</span> <span class="check-value">${esc(v)}</span></span>`).join("")}</div>`
    : "";
  const meta = [
    s.startedAt && `started: ${whenLabel(s.startedAt)}`,
    s.updatedAt && `last: ${whenLabel(s.updatedAt)} (<span data-updated="${esc(s.updatedAt)}">${relAgo(ageMs)}</span>)`,
    s.commits > 0 && `commits: ${s.commits}`,
  ].filter(Boolean).join(" | ");
  const notes = s.notes && s.notes.length
    ? `<ul class="session-notes">${s.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>`
    : "";
  return `
    <article class="session" tabindex="0" data-id="${esc(s.id)}">
      <header class="session-head">
        <h2 class="session-title">${esc(s.title)}</h2>
        ${pill}
        ${s.scope ? `<span class="session-scope">${esc(s.scope)}</span>` : ""}
      </header>
      ${s.summary ? `<p class="session-summary">${esc(s.summary)}</p>` : ""}
      ${checks}
      ${notes}
      <footer class="session-meta">
        <span class="value">${meta || "-"}</span>
      </footer>
    </article>`;
}

function render() {
  return fetchJSON("/api/nightshift").then(data => {
    if (!data) {
      // Distinguish "the shift was never started" from "the fetch itself
      // failed": on a failure the reader's next move is to retry (the
      // Refresh button or the "r" key already exist), not to start the shift.
      const msg = lastFetchOk
        ? `No shift data yet. Start the shift with <code>bun run shift:start</code>.`
        : `The board could not be reached just now — press <strong>Refresh</strong> or hit <code>r</code> to retry.`;
      document.getElementById("content").innerHTML = `<p class="empty">${msg}</p>`;
      return;
    }
    const { sessions, totals, startedAt, endsAt } = data;

    // Summary row — the totals are the board's fastest filter: each chip is a
    // button that jumps to that view through the same delegated [data-filter]
    // listener the filter bar uses, so a click on "3 working" narrows the
    // board without hunting for the row of small buttons.
    // The summary chips ride the same [data-filter] listener as the filter bar,
    // so give them the bar's active-state signals too — the active chip's
    // "active" class recolors it and aria-pressed tells the tree which view the
    // chip is currently holding, the way the filter buttons already do. A reader
    // can tell at a glance which chip owns the board instead of assuming.
    const chip = (key, num, label, cls = "") => {
      const on = key === activeFilter;
      const clsAll = [cls, on ? "active" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="summary-item${clsAll ? ` ${clsAll}` : ""}" data-filter="${key}" aria-pressed="${on ? "true" : "false"}" title="${cls ? `Filter the board to ${label} sessions` : "Show all sessions"}"><span class="num">${num}</span><span class="label">${label}</span></button>`;
    };
    const summary = `
      ${chip("working", totals.working, "working", "working")}
      ${chip("done", totals.done, "done", "done")}
      ${chip("blocked", totals.blocked, "blocked", "blocked")}
      ${chip("idle", totals.idle, "idle", "idle")}
      ${totals.stale ? chip("stale", totals.stale, "stale", "stale") : ""}
      ${chip("all", totals.sessions, "total")}
    `;

    // Sessions - narrowed to the chosen filter. The filter buttons carry the
    // count beside each state, so the reader sees what a click will show.
    const counts = { all: sessions.length };
    for (const s of sessions) {
      counts[s.state] = (counts[s.state] || 0) + 1;
      // Stale sessions also carry their own state, so the stale view counts
      // them without taking them away from the working/blocked views.
      if (isStale(s)) counts.stale = (counts.stale || 0) + 1;
    }
    const shown = activeFilter === "all"
      ? sessions
      : activeFilter === "stale"
        ? sessions.filter((s) => isStale(s))
        : sessions.filter((s) => s.state === activeFilter);
    const filterBar = `<div class="board-filter" role="group" aria-label="Filter sessions by state">${FILTERS.map((f, i) => {
      const n = counts[f.key] || 0;
      const on = f.key === activeFilter;
      const disabled = n === 0 && f.key !== "all" ? " disabled" : "";
      // Keyboard discoverability: the 1–6 / 0 filter shortcuts are wired on the
      // document but nothing on the board advertises them — a hover title names
      // each button's number key so a mouse reader finds the one-key view out.
      // The step and refresh keys (n / p walk the views, r re-fetches) ride in
      // the same hint: they exist in the keydown handler but no control on the
      // board ever mentions them, so a mouse reader has no door to the sweep.
      const keyNum = i + 1;
      const hint = f.key === "all"
        ? `Show every session — press ${keyNum}, 0 or a (n / p step the views · r refreshes)`
        : `Filter to ${f.label.toLowerCase()} sessions — press ${keyNum} (Esc clears the view · n / p step · 0 or a shows all · r refreshes)`;
      return `<button type="button" class="filter-btn${on ? " active" : ""}" data-filter="${f.key}" aria-pressed="${on ? "true" : "false"}"${disabled} title="${hint}">${f.label} <span class="filter-count">${n}</span></button>`;
    }).join("")}</div>`;

    // A narrowed view that comes up empty used to leave the reader with no
    // in-view exit: the "all" chip and the 0/a key press exist, but a mouse
    // reader staring at "No sessions are blocked right now" has to hunt for
    // the filter bar to widen back out. An inline "show all" door rides the
    // same delegated [data-filter] listener as the chips and the bar - the
    // same shape the stamp line's "retry now" link already uses after a
    // failed refresh, reusing its retry-link styling.
    const emptyLabel = (FILTERS.find((f) => f.key === activeFilter)?.label || activeFilter).toLowerCase();
    const sessionsHTML = shown.length
      ? shown.map(renderSession).join("")
      : sessions.length
        ? `<p class="empty">No sessions are ${emptyLabel} right now — <button type="button" data-filter="all" class="retry-link" title="Widen back to every session — or press 0, a or Esc">show all sessions</button>.</p>`
        : `<p class="empty">No session reports yet. Create <code>data/nightshift/session-01.json</code> to start.</p>`;

    // The bar tells the reader where the shift stands: a countdown while it
    // runs, and plain words once the window has passed or was never set —
    // a dash in place of a time tells nobody anything.
    const endMs = endsAt ? Date.parse(endsAt) : 0;
    const ended = !!endMs && endMs <= Date.now();
    const endedNote = `The shift ended ${new Date(endMs).toLocaleString()} — the board shows the last reports.`;
    const timerBar = !endsAt
      ? `<div class="timer-bar idle">No shift window is set — the board shows the last reports.</div>`
      : ended
        ? `<div class="timer-bar idle">${endedNote}</div>`
        : `<div class="timer-bar" id="timer-bar">Shift ends in <span id="timer">-</span></div>`;
    const subtitle = document.querySelector(".subtitle");
    if (subtitle && !endsAt) subtitle.textContent = "Ten sessions · one shift · no window set";
    else if (subtitle && ended) subtitle.textContent = "Ten sessions · one shift · the shift has ended";

    document.getElementById("content").innerHTML = `
      ${timerBar}
      <div class="board-summary">${summary}</div>
      ${filterBar}
      <div class="board-main">${sessionsHTML}</div>
    `;

    // A filter click redraws the board, and the redraw replaces the button
    // the reader pressed. Put the focus back on the active filter so
    // keyboard and screen-reader users do not lose their place.
    if (restoreFilterFocus) {
      restoreFilterFocus = false;
      const activeBtn = document.querySelector(`#content [data-filter="${activeFilter}"]`);
      if (activeBtn) activeBtn.focus();
    }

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
        else {
          // The window closed while the board was open: the bar says so.
          const bar = document.getElementById("timer-bar");
          if (bar) {
            bar.classList.add("idle");
            bar.textContent = endedNote;
          }
          rafId = null;
        }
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
  // A keyboard reader focused on a filter chip when the board redraws
  // would otherwise be dropped onto the page body: remember which view
  // the focus owned and hand it back to the redrawn control.
  const active = document.activeElement;
  // The redraw also replaces the stamp line's "retry now" door (a failed
  // refresh leaves a reader who pressed r parked on exactly that link):
  // remember it by its data attribute so focus lands back on the
  // re-inserted retry when the feed is still broken.
  const focusFilter =
    active instanceof Element && active.dataset && active.dataset.filter ? active.dataset.filter : null;
  const focusRetry =
    active instanceof Element && active.hasAttribute("data-nightshift-retry") ? "retry" : null;
  // A keyboard reader parked on a session card itself (now a tab stop) would
  // otherwise be dropped to the page body when the redraw replaces the card:
  // remember which card owned the focus so it can be handed back by data-id.
  const focusSession =
    active instanceof Element ? active.closest("#content .session")?.dataset.id || null : null;
  return Promise.resolve(render()).finally(() => {
    refreshing = false;
    if (focusFilter) {
      const chip = document.querySelector(`#content [data-filter="${focusFilter}"]`);
      if (chip && !chip.disabled) chip.focus({ preventScroll: true });
    }
    if (focusRetry) {
      const door = document.querySelector("[data-nightshift-retry]");
      if (door) door.focus({ preventScroll: true });
    }
    // Hand focus back to the session card a keyboard reader was parked on:
    // the card re-renders on every refresh, so its identity is the data-id.
    // Scroll back to the card too, or the reader is left on a card that is no
    // longer in view.
    if (focusSession) {
      const card = document.querySelector(`#content .session[data-id="${focusSession}"]`);
      if (card) card.focus({ preventScroll: true });
      if (card) card.scrollIntoView({ block: "nearest" });
    }
    const b = document.getElementById("refresh-btn");
    if (b) {
      b.disabled = false;
      b.textContent = "Refresh board";
    }
    // A failed refresh must not read as "nothing is happening": the stamp
    // line keeps the last good picture's timestamp, so a bare "updated …" next
    // to a broken feed lies. Put a clickable retry door on that very line the
    // reader is already looking at, and remove it again when the feed heals.
    const stamp = document.getElementById("updated-at");
    if (stamp) {
      const door = stamp.querySelector("[data-nightshift-retry]");
      if (!lastFetchOk && !door) {
        stamp.insertAdjacentHTML(
          "beforeend",
          " · the feed broke - " +
            `<button type="button" data-nightshift-retry class="retry-link">retry now</button>`,
        );
      } else if (lastFetchOk && door) {
        door.remove();
      }
    }
  });
}

document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target.closest("#refresh-btn") : null;
  if (target) { e.preventDefault(); refreshBoard(); return; }
  // The "retry now" door on the stamp line after a failed refresh: the same
  // delegated style as the refresh button, no per-element handlers.
  if (e.target.closest && e.target.closest("[data-nightshift-retry]")) refreshBoard();
});

// Filter buttons are rendered fresh on every refresh, so they are handled by
// one delegated listener on the document rather than by handlers attached to
// each button as it appears.
// The click and the number-key paths share one application, so the URL sync
// and focus restore live in exactly one place.
function setFilter(key) {
  if (!FILTERS.some((f) => f.key === key) || key === activeFilter) return;
  activeFilter = key;
  syncFilterUrl();
  // The redraw below replaces the button that was clicked, so remember to
  // hand the focus back to the filter once the new board is in place.
  restoreFilterFocus = true;
  render();
}

document.addEventListener("click", (e) => {
  const btn = e.target instanceof Element ? e.target.closest("[data-filter]") : null;
  if (!btn || btn.disabled) return;
  e.preventDefault();
  setFilter(btn.dataset.filter);
});

// The filter chips and summary buttons are real <button> elements that a
// keyboard reader can tab to, but without a Space/Enter handler on them the
// tab stop is a dead end: pressing Enter or Space on a focused button
// activates nothing — only a mouse click applies the view. A delegated
// keydown on the document closes that gap with the same no-per-element-handler
// shape the click listener above uses: when a [data-filter] button has focus
// and Space or Enter is pressed, apply its filter exactly as the click path
// would, and preventDefault so Space does not also scroll the board.
document.addEventListener("keydown", (e) => {
  if (e.key !== " " && e.key !== "Enter") return;
  const t = e.target instanceof Element ? e.target : null;
  if (!t) return;
  const btn = t.closest("[data-filter]");
  if (!btn || btn.disabled || !btn.matches("button")) return;
  e.preventDefault();
  setFilter(btn.dataset.filter);
});

// Number keys 1-6 pick a view directly (1 all, 2 working, 3 done, 4 blocked,
// 5 idle, 6 stale) and 0 returns to all: a reader watching one state of the
// board switches with a single keypress instead of hunting for the button
// row. Same guard as the "r" refresh - typing in a field never triggers it.
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const idx = "123456".indexOf(e.key);
  if (idx !== -1) {
    const key = FILTERS[idx].key;
    // A state with no sessions is disabled in the filter bar, so its number
    // must not open a view a click cannot: the press is a no-op, exactly
    // like pressing the disabled button. No filter bar on screen (a failed
    // board render) has no disabled rule to honor, so the press still applies
    // the view — and the render it triggers is the retry.
    const btn = document.querySelector(`#content [data-filter="${key}"]`);
    if (btn && btn.disabled) return;
    e.preventDefault();
    setFilter(key);
    return;
  }
  if (e.key === "0") {
    e.preventDefault();
    setFilter("all");
    return;
  }
  // "a" also returns to the all-sessions view: a reader cycling the numbered
  // state filters (1–6) has a plain-letter exit back to the full board, the
  // same quick-exit shape 0 already carries. A press on the "all" view is a
  // no-op, exactly like 0, and never steals from the 1–6 or r presses.
  if (e.key.toLowerCase() === "a") {
    e.preventDefault();
    setFilter("all");
    return;
  }
  // Escape undoes the current narrowed view: when a filter other than "all" is
  // active, one keypress resets the board back to every session instead of
  // hunting for the "all" chip — the same quick-exit shape the arena's
  // two-step clear guard borrows. "all" has nothing to undo, so it is a no-op
  // that never steals the press from the page's own handlers.
  if (e.key === "Escape" && activeFilter !== "all") {
    e.preventDefault();
    setFilter("all");
    return;
  }
  // "n" and "p" walk the filter views with and against the order (all → working
  // → done → blocked → idle → stale → all …) so a reader watching the board can
  // sweep the states with two keys instead of reaching for the 1–6 numbers —
  // the same quick-cycle shape 0/a already carry. The walk honors the filter
  // bar's disabled rule: a state with no sessions is skipped just as a click
  // would be, so a press hops straight to the next state that has sessions.
  if (e.key.toLowerCase() === "n" || e.key.toLowerCase() === "p") {
    // A held key fires an autorepeat burst: a reader resting on "n" or "p"
    // would otherwise page the filter views several times a second and lose
    // the sweep. Ignore repeats — one press, one hop, like the "r" refresh
    // key already does.
    if (e.repeat) return;
    const i = FILTERS.findIndex((f) => f.key === activeFilter);
    if (i === -1) return;
    const dir = e.key.toLowerCase() === "n" ? 1 : -1;
    // Walk past disabled filter states (those with no sessions) so the
    // keypress always lands on a view that actually shows something —
    // the same quick-exit shape 0/a already carry. A silent no-op on
    // a dead state left the reader wondering why "n" did nothing; now
    // the press skips straight to the next live state in the same
    // direction, cycling through every non-disabled filter in turn.
    let j = i;
    for (let skip = 0; skip < FILTERS.length - 1; skip++) {
      j = (j + dir + FILTERS.length) % FILTERS.length;
      const key = FILTERS[j].key;
      const btn = document.querySelector(`#content [data-filter="${key}"]`);
      if (!btn || !btn.disabled) {
        if (key === activeFilter) return; // every other state is disabled
        e.preventDefault();
        setFilter(key);
        return;
      }
    }
    // All other filters are disabled (board mid-render); bail.
  }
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

// Keep the tab title in step with the shift clock: a reader with many tabs
// open sees the countdown ("H:MM:SS left") in the title bar itself, not just
// on the board — so the shift's end is visible without a single click. The
// span holds "—" when no window is set or the board is idle, in which case
// the title stays plain; the check is on the shape of the text (digits and
// colons), so no dependency on the timer bar's state classes.
function syncTitle() {
  const t = $("timer")?.textContent?.trim() ?? "";
  // A countdown that has run out reads "0:00" in the timer bar: with many
  // tabs open the title is the only cue a reader sees, so it must say the
  // shift is over rather than carry a permanent "0:00 left" that reads as
  // still in progress. The "—" placeholder (no window set) never matches
  // the digits-and-colons shape, so it keeps the plain title as before.
  const m = /^\d[\d:]*$/.test(t) ? (t === "0:00" ? " · shift ended" : ` · ${t} left`) : "";
  // A failed fetch leaves the timer on its last value, so the title would keep
  // reading as a live shift while the board is actually unreachable. When the
  // last fetch did not succeed, mark the title "board unreachable" instead of
  // showing a countdown that no longer reflects anything — the reader with the
  // tab backgrounded sees the cue and knows to press r or Refresh rather than
  // trusting a stale "… left".
  const cue = lastFetchOk ? m : `${m} · board unreachable`;
  document.title = `Westmarch · Night Shift Board${cue}`;
}
// The countdown paints every frame but the title used to refresh only every
// ten seconds, so a reader with the tab backgrounded watched the bar tick on
// while the tab title sat ten reads behind — and "shift ended" landed up to
// ten seconds after the bar already read 0:00. A one-second cadence keeps the
// tab cue honest with what is on screen (a title write per second is cheap
// and never more than a second stale).
setInterval(syncTitle, 1000);
syncTitle();
