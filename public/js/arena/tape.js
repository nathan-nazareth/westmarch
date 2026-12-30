// ── The tale of the tape: power, the five weighted stats, and vigour ─────
import { $, REDUCED, esc, isEldest, scrollBehavior, state, store, UNKNOWN } from "./core.js";

// Memoize the weighted raw sum per fighter object: a roster fighter's five
// stats are immutable for the life of the loaded roster and the weights are
// frozen, so repeat tape re-renders and resolves answer the five multiplies
// from one stored slot instead of re-paying them on every pass. The WeakMap
// key is the fighter object itself, so the memo holds nothing after a reload
// replaces the roster (no manual clearing, zero retained cost), and the
// stored value is bit-identical to the fresh arithmetic.
const RAW_MEMO = new WeakMap();
const rawOf = (c) => {
  let r = RAW_MEMO.get(c);
  if (r === undefined) {
    r = c.strength * store.weights.strength + c.mental * store.weights.mental +
        c.weapon * store.weights.weapon + c.agility * store.weights.agility +
        c.experience * store.weights.experience;
    RAW_MEMO.set(c, r);
  }
  return r;
};
const vigourOf = (c) => { const raw = rawOf(c); return raw > 0 ? Math.max(0, Math.min(100, Math.round((c.power / raw) * 100))) : 0; };

const TAPE = [
  { key: "power", label: "Power", get: (c) => c.power, fmt: (v) => v.toFixed(1), isPower: true },
  { key: "weapon", label: "Weapon", weight: "weapon", get: (c) => c.weapon },
  { key: "strength", label: "Strength", weight: "strength", get: (c) => c.strength },
  { key: "experience", label: "Experience", weight: "experience", get: (c) => c.experience },
  { key: "mental", label: "Mental", weight: "mental", get: (c) => c.mental },
  { key: "agility", label: "Agility", weight: "agility", get: (c) => c.agility },
  // Print vigour with a percent sign: the row's bars already read as a share,
  // so the bare integer "87" next to "Power 412.3" leaves a reader guessing
  // what scale vigour lives on. "%": 100% = the warrior stands at full power,
  // the drop is the vigour cost of their age — the cue the number now carries
  // on its face instead of waiting for a hover.
  { key: "vigour", label: "Vigour", get: vigourOf, fmt: (v) => `${Math.round(v)}%` },
];
// Key the rows by key so markTapeLeads' per-iteration lookup is a map read
// instead of a linear scan of the seven rows.
const TAPE_BY_KEY = new Map(TAPE.map((r) => [r.key, r]));
// Tracks whether the last render had both sides filled, so the one transition
// from a half-picked duel into a full one can re-open a collapsed tape (below)
// without overriding a manual collapse made while both sides were already set.
let bothPrev = false;
// Tracks whether the Resolve button was ready on the last update, so the single
// transition into a ready duel (both sides filled, different warriors, not mid-
// resolve) can bring the button gently into view for a reader who just named the
// last fighter and is parked out of sight of it. No scroll on repeats — only the
// one false→true edge — and "nearest" so a reader already looking at the button
// is never yanked.
let fightReadyPrev = false;

export function updateCenter() {
  const both = !!(state.a && state.b);
  // Mirror the current lineup in the tab title: a live, shareable label when a
  // reader backgrounds the tab mid-duel, with no handler wiring to maintain.
  const baseTitle = "Westmarch Arena";
  // The power figures ride the title too: a reader who backgrounds the tab
  // mid-pick sees not just who stands where but how the matchup leans —
  // the same ⚡ reading the tape's toggle button prints.
  const pwOf = (c) => `⚡${isEldest(c) ? UNKNOWN : (Number.isFinite(c.power) ? c.power.toFixed(1) : "—")}`;
  if (both) document.title = `${state.a.name} ${pwOf(state.a)} vs ${state.b.name} ${pwOf(state.b)}${state.a.slug === state.b.slug ? " — the same warrior stands on both sides" : ""} — ${baseTitle}`;
  else if (state.a) document.title = `${state.a.name} ${pwOf(state.a)} — choose the challenger — ${baseTitle}`;
  else if (state.b) document.title = `${state.b.name} ${pwOf(state.b)} — choose the rival — ${baseTitle}`;
  else document.title = baseTitle;
  const tape = $("tape");
  const tapeLabel = $("tape-label");
  const tapeToggle = $("tape-toggle");
  // Auto-show the tape whenever both warriors stand — it's worth seeing while
  // picking too, so readers can watch the gaps close. aria-hidden must follow:
  // its static "true" from markup would hide a visible tape from readers
  // while its rows stay focusable (axe aria-hidden-focus).
  // Focus rescue on the fold-away: a reader whose focus sits inside the
  // comparison (or on its toggle) when a side is cleared from elsewhere —
  // Safari, for one, does not move focus to a clicked button — would be
  // dropped on <body> by the hidden attribute and lose their place in the tab
  // order. Hand focus to the box that names the missing fighter instead, so
  // the next keystroke lands where the duel is waiting for a pick.
  if (!both) {
    const active = document.activeElement;
    if (active instanceof Element && (tape.contains(active) || (tapeToggle && tapeToggle.contains(active)))) {
      const box = state.a ? $("input-b") : $("input-a");
      if (box) box.focus();
    }
  }
  tape.hidden = !both;
  tape.setAttribute("aria-hidden", both ? "false" : "true");
  // The one transition from a half-picked duel (one side filled) into a full
  // one (both sides) is the moment the full comparison first earns its showing:
  // re-open a tape the reader collapsed while picking, but only on that single
  // transition. A manual collapse made while both sides were already set stays
  // folded — bothPrev is the one flag that tells those two cases apart.
  const wasBoth = bothPrev;
  bothPrev = both;
  if (both && !wasBoth && tape.classList.contains("collapsed")) {
    tape.classList.remove("collapsed");
    tape.setAttribute("aria-collapsed", "false");
    // The rows were taken out of the tab order when the reader folded the tape
    // (see toggleTape); re-opening must lift that too, or the comparison comes
    // back visible but unreachable by keyboard.
    tape.removeAttribute("inert");
  }
  // On the single transition from a half-picked duel into a full one, the
  // tape becomes worth seeing for the first time: the reader who named the
  // last fighter from a search box is likely parked out of sight of it, so
  // a nearest-block scroll brings the fresh comparison into view without
  // yanking a reader already looking at it (no scroll on repeats — bothPrev
  // gates it). A re-open of a manually collapsed tape takes the same path.
  if (both && !wasBoth) tape.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  if (tapeToggle) {
    tapeToggle.hidden = !both;
    // The Eldest has no power to print — see the tape rows.
    const pw = (c) => `⚡${isEldest(c) ? UNKNOWN : (Number.isFinite(c.power) ? c.power.toFixed(1) : "—")}`;
    const winnerName = state.a && state.b ? `${state.a.name} ${pw(state.a)} · ${state.b.name} ${pw(state.b)}` : null;
    // Respect the collapsed state: re-rendering must not relabel a hidden tape
    // as open ("the tale of the tape — …") — it would lie about the button's
    // own effect. toggleTape is the only other writer of this label.
    const collapsed = tape.classList.contains("collapsed");
    // Keep the expanded tooltip consistent with toggleTape's wording — naming the
    // action too, not just the summary, so a cursor parked on the button says
    // what a click will do in both code paths. Name the T shortcut there too:
    // the key works from anywhere in the arena (main.js owns the listener), but
    // nothing on the page told a reader it existed, so the shortcut stayed
    // invisible to everyone who had not already stumbled on it.
    tapeToggle.title = winnerName ? (collapsed ? "The tale of the tape is hidden — click or press T to expand" : `Hide the tale of the tape (or press T) — ${winnerName}`) : "";
    // …and hand the same shortcut to assistive tech the standard way, so a
    // screen-reader reader tabbing onto the button hears it instead of having
    // to go looking for the arena's keyboard help. Re-stamped on every update,
    // so a toggle that rewrites the button cannot quietly drop it.
    // These three attributes are a pure function of the current state, and
    // updateCenter re-runs on every lineup change. Writing them unconditionally
    // still marks the attribute dirty and costs a style recalc for a DOM value
    // that did not move, so each is written only when it actually differs.
    const ariaExpanded = String(!collapsed);
    if (tapeToggle.getAttribute("aria-expanded") !== ariaExpanded) {
      tapeToggle.setAttribute("aria-expanded", ariaExpanded);
    }
    if (tapeToggle.getAttribute("aria-keyshortcuts") !== "T") {
      tapeToggle.setAttribute("aria-keyshortcuts", "T");
    }
    // Point assistive tech at the region this button folds and unfolds: a
    // screen-reader reader tabbing onto the toggle hears only "expanded" or
    // "collapsed" with no programmatic tie to the comparison rows it governs,
    // and the toggle is the only control standing between them and the tape.
    // Read the id off the element itself so the relationship cannot drift from
    // the markup the way a hard-coded string could.
    if (tape.id) tapeToggle.setAttribute("aria-controls", tape.id);
    // When the tape is collapsed its matchup names are out of sight too: a
    // mouse reader who has folded the tape has no standing cue for who is in
    // the field (the title tooltip only arrives on hover), so keep the names
    // in the label — collapsed reads as an invitation to expand, not a blank
    // button.
    tapeToggle.textContent = winnerName
      ? (collapsed
          ? `Show the tale of the tape — ${winnerName}`
          : `Hide the tale of the tape — ${winnerName}`)
      : `Show full comparison`;
    // aria-expanded is written once, guarded, in the aria block above — the
    // collapsed state it reads is a const for the whole update, so that block
    // already carries this call's value.
  }
  if (tapeLabel) tapeLabel.hidden = !both;
  updateFightButton();
  if (both) {
    renderTape();
    markTapeLeads();
  }
}

function renderTape() {
  const tape = $("tape");
  // A keyboard reader parked on a row loses that focus when the tape re-renders
  // after a new pick; hand it back to the same row so they keep their place and
  // the tip panel re-opens for free.
  const focusKey = document.activeElement instanceof Element ? document.activeElement.closest(".tape-row")?.dataset.key : null;
  tape.innerHTML = "";
  // Announce each row's position ("3 of 7") in the label too: a keyboard
  // reader walking the rows with the arrow keys keeps a place in the list
  // without a visual scrollbar, and Home/End land on named ends.
  for (const [i, row] of TAPE.entries()) {
    const va = row.get(state.a), vb = row.get(state.b);
    const div = document.createElement("div");
    div.className = "tape-row" + (row.isPower ? " is-power" : "");
    div.dataset.key = row.key;
    const wt = row.weight ? `<span class="wt">×${store.weights[row.weight].toFixed(2)}</span>` : "";
    const fmt = row.fmt ?? ((v) => Math.round(v));
    // The Eldest is not measurable: his side of every line reads "?" and the
    // bar refuses to settle, because the arena has nothing to weigh.
    const unknownA = isEldest(state.a), unknownB = isEldest(state.b);
    const vaTxt = unknownA ? "cannot be measured" : fmt(va);
    const vbTxt = unknownB ? "cannot be measured" : fmt(vb);
    div.setAttribute("role", "group");
    div.setAttribute("tabindex", "0");
    // Screen readers get no tip panel, so name the row's own lead in the label:
    // when one side outweighs the other, say which; an Eldest side leaves it flat.
    const leadTxt = (unknownA || unknownB) ? "" : va > vb ? ` — ${state.a.name} leads` : vb > va ? ` — ${state.b.name} leads` : " — tied";
    // The row's key actions only fire while the Resolve button is unlocked: with
    // the button locked (a duel unfolding, or the same warrior on both sides)
    // the keys are swallowed, so the label must not promise a start that a
    // screen-reader user pressing Enter would never see happen.
    const keysLive = !state.resolving && state.a.slug !== state.b.slug;
    // Name the locked reason, not just the lock: a screen reader hearing "the
    // keys are idle" with no cause can't tell a duel unfolding from a mirrored
    // lineup, and the two states need different next moves (wait, or break the
    // mirror with S).
    const actionTxt = keysLive
      ? " Press Enter or Space to start the duel, F to start it too, S to swap the sides, arrow keys to walk the rows, and Home or End to jump to the first or last row."
      : state.resolving
        ? " The duel is unfolding, so the row's keys are idle until it settles."
        : " The same warrior stands on both sides, so the row's keys are idle, and S stays locked too — swapping identical warriors would not change the lineup. Choose two different warriors to unlock the row's keys.";
    div.setAttribute("aria-label", `${row.label} (${i + 1} of ${TAPE.length}): ${state.a.name} ${vaTxt}, ${state.b.name} ${vbTxt}${leadTxt}.${actionTxt}`);
    // A tip panel appears on focus so keyboard users who tab through the
    // tape see which side of the row leads — the same split the bars paint,
    // but in text, not colour.
    const tip = document.createElement("div");
    tip.className = `tape-tip${(va > vb ? " lead-a" : va < vb ? " lead-b" : "")}`;
    tip.hidden = true;
    // The tip is a visual restatement of what the row's aria-label already gives
    // a screen reader (both values, which side leads, the key shortcuts): keep it
    // out of the accessibility tree so focusing a row does not double-announce
    // the same data. Mouse hover still paints it for sighted users.
    tip.setAttribute("aria-hidden", "true");
    // A visual key-hint in the tip helps sighted keyboard users who focus a
    // row without hovering: the aria-label already names the shortcuts for
    // screen readers, but the tip is the only place a keyboard-only reader
    // sees them without the mouse title. When the Resolve button is locked
    // the hint must say so, not promise keys that won't fire.
    // Mirror the Resolve and Swap button titles: a locked key-hint explains
    // *why* the rows' keys are idle, not just that they are — a reader
    // resting on a row mid-resolve hears the same "unfolding" promise the
    // buttons make, and a mirror duel gets the same "pick a different
    // fighter" nudge the error banner prints, instead of a dead-end
    // "the keys are idle" with no next step named.
    const tipHint = keysLive
      ? "Enter/F → duel · S → swap · ↑↓ walk · Home/End jump"
      : state.resolving
        ? "The duel is unfolding — the row's keys are idle"
        : "Choose two different warriors to unlock the rows' keys";
    tip.innerHTML = `<span class="tw">${esc(state.a.name)} · <b>${vaTxt}</b></span><span class="tl">${esc(state.b.name)} · <b>${vbTxt}</b></span><span class="thint">${tipHint}</span>`;
    div.appendChild(tip);
    // The tip panel shows on focus for keyboard users AND on hover for mouse
    // users, so anyone resting a cursor on a row sees which side of it leads
    // — the same split the bars paint, in text not colour.
    // The tip is owned by both hover and focus: when a keyboard reader is
    // parked on the row, an unrelated pointer leaving it must not close the
    // tip — it stays open while either owner holds it, and only closes when
    // the last one releases.
    let rowFocus = false;
    let rowHover = false;
    const syncTip = () => { tip.hidden = !(rowFocus || rowHover); };
    div.addEventListener("focus", () => { rowFocus = true; syncTip(); });
    div.addEventListener("blur", () => { rowFocus = false; syncTip(); });
    div.addEventListener("pointerenter", () => { rowHover = true; syncTip(); });
    div.addEventListener("pointerleave", () => { rowHover = false; syncTip(); });
    // Arrow/Home/End row-walking is owned by the container-level delegated
    // keydown listener further down: it wraps at the ends and scrolls the
    // stepped-to row into view, which a per-row handler re-attached on every
    // render could not (and would run twice against it on the same key).
    // The bars and the two end labels print rounded values; a hover title keeps
    // the exact numbers to hand on — most useful on the power line, where the
    // decimal is what actually decides a close duel.
    // The Eldest side prints "cannot be measured" in the bar; the hover
    // title must say the same thing instead of showing a bare 0 next to
    // the other warrior's real figure. When both sides are Eldest forms the
    // title carries that wording too — never leave a row with a silent bar
    // and no explanation for why it reads "?".
    // A keyboard shortcut hint in the title makes the Enter/Space/F/S row
    // actions discoverable for mouse users who don't know about the tape
    // keydowns — the same set the aria-label above names for screen readers.
    // The actions work even when one side is the Eldest — the row still
    // starts the duel or swaps the lineup — so never withhold the hint just
    // because a bar cannot be measured.
    // Mirror the aria-label's honesty in the mouse title too: when the Resolve
    // button is locked the hint would advertise keys that do nothing.
    const keyHint = keysLive
      ? " · (focus this row: Enter, Space or F → duel, S → swap)"
      : " · (the Resolve button is locked — the row's keys are idle)";
    div.title = `${row.label} — ${state.a.name}: ${vaTxt} · ${state.b.name}: ${vbTxt}${keyHint}`;
    // Append bars after tip so focus/blur listeners survive. Must use
    // insertAdjacentHTML: re-assigning innerHTML would re-parse the children
    // and replace the live tip node, so the focus/blur handlers would then
    // toggle a detached clone and the hover tip would never appear.
    div.insertAdjacentHTML("beforeend",
      `<span class="tv left${unknownA ? " unknown" : ""}">${unknownA ? "?" : vaTxt}</span>` +
      `<span class="tbar left"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect class="tfill${unknownA ? " unknown" : ""}" x="0" y="0" width="0" height="6" rx="3" /></svg></span>` +
      `<span class="tlabel">${row.label}${wt}</span>` +
      `<span class="tbar right"><svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true"><rect class="tfill${unknownB ? " unknown" : ""}" x="0" y="0" width="0" height="6" rx="3" /></svg></span>` +
      `<span class="tv right${unknownB ? " unknown" : ""}">${unknownB ? "?" : vbTxt}</span>`);
    tape.appendChild(div);
    const wl = div.querySelector(".tbar.left .tfill");
    const wr = div.querySelector(".tbar.right .tfill");
    // When the Eldest sits on one side, only that side is unknowable: leave its
    // bar to the CSS, but still weigh the known side against the 0–100 scale so
    // its printed number and its bar tell the same story instead of the bar
    // falsely reading empty next to a real figure.
    if (unknownA && unknownB) continue;
    requestAnimationFrame(() => setTimeout(() => {
      if (!unknownA && !unknownB) {
        // Both bars are drawn on a shared scale: when either value exceeds 100
        // (the power line, often), cap at the larger value so the bars still
        // show the relative gap instead of both reading as a full bar.
        const scale = Math.max(100, va, vb);
        wl.setAttribute("width", ((va / scale) * 100).toFixed(1));
        wr.setAttribute("width", ((vb / scale) * 100).toFixed(1));
      } else {
        // One side is the Eldest: weigh only the known side on the 0–100 scale.
        if (!unknownA) wl.setAttribute("width", (Math.min(1, va / Math.max(100, va)) * 100).toFixed(1));
        if (!unknownB) wr.setAttribute("width", (Math.min(1, vb / Math.max(100, vb)) * 100).toFixed(1));
      }
    }, 8));
  }
  // Restore the parked focus (aria-hidden rows are skipped — tape is hidden
  // until both warriors stand, so there is nothing to return to there).
  // A re-render can also move the tape on the page: the one-sided-to-full
  // transition re-opens a collapsed tape, and the Resolve button's armed
  // scroll shifts the viewport. A keyboard reader whose row re-focused
  // off-screen would lose the tip panel that focus re-opened, so bring the
  // restored row back into view the way the arrow-key walk does — "nearest"
  // so an in-view row never scrolls, and reduced motion respected like every
  // other arena scroll.
  const restoredRow = focusKey ? tape.querySelector(`.tape-row[data-key="${focusKey}"]`) : null;
  restoredRow?.focus({ preventScroll: true });
  if (restoredRow) restoredRow.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
}

export function markTapeLeads() {
  // The Eldest test is side-scoped, not row-scoped: pay it once per call
  // instead of twice per row, and keep the row walk's per-iteration work to
  // a map lookup and the two weight gets.
  const aEldest = isEldest(state.a), bEldest = isEldest(state.b);
  for (const div of $("tape").querySelectorAll(".tape-row")) {
    // Nothing leads when the Eldest is on the tape: "?" cannot be ahead.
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

/** Toggle the full comparison collapsed/visible. */
export function toggleTape() {
  const tape = $("tape");
  const tapeToggle = $("tape-toggle");
  const tapeLabel = $("tape-label");
  if (!tape) return;
  const collapsed = tape.classList.toggle("collapsed");
  tape.setAttribute("aria-collapsed", String(collapsed));
  // A folded tape keeps every row at tabindex="0" — `.tape.collapsed` only
  // drops the box to zero height and fades it, so a keyboard reader who hid the
  // comparison would keep tabbing into rows nobody can see, with tips opening
  // off-screen and no way to tell where the focus went. `inert` takes the rows
  // out of the tab order and the accessibility tree together, so a collapsed
  // tape is simply skipped until it is re-opened (toggleTape below, or the
  // half-picked → full transition in updateCenter, clears it again).
  if (collapsed) tape.setAttribute("inert", "");
  else tape.removeAttribute("inert");
  // Focus parked on a row at the moment of the fold would otherwise be lost to
  // an inert subtree: hand it to the toggle that just closed the tape, which is
  // the control the reader pressed and the one that re-opens it.
  if (collapsed && tapeToggle && tape.contains(document.activeElement)) {
    tapeToggle.focus({ preventScroll: true });
  }
  if (tapeToggle) {
    if (collapsed) {
      // Collapsed: the button invites the reader back — plain wording is enough
      // because the summary is hidden. The auto-shown (updateCenter) state does
      // the same here, so collapsing then re-picking reads identically.
      tapeToggle.textContent = "Show full comparison";
      tapeToggle.title = "The tale of the tape is hidden — click to expand";
    } else {
      // Expanded: restore the winner summary that updateCenter prints for the
      // auto-shown tape, so a manual expand reads as rich as a re-render
      // instead of dropping to a bare "Hide full comparison".
      const pw = (c) => `⚡${isEldest(c) ? UNKNOWN : (Number.isFinite(c.power) ? c.power.toFixed(1) : "—")}`;
      const both = state.a && state.b;
      if (both) {
        const summary = `${state.a.name} ${pw(state.a)} · ${state.b.name} ${pw(state.b)}`;
        tapeToggle.textContent = `Hide the tale of the tape — ${summary}`;
        tapeToggle.title = `Hide the tale of the tape — ${summary}`;
      } else {
        tapeToggle.textContent = "Hide full comparison";
        tapeToggle.title = "Hide the tale of the tape";
      }
    }
    tapeToggle.setAttribute("aria-expanded", String(!collapsed));
  }
  if (tapeLabel) tapeLabel.hidden = collapsed;
  // An expand that leaves the rows off-screen is a trap: bring the tape back
  // into view so the reader sees the comparison they just asked for.
  // Respect reduced motion like the other arena scrolls: an instant jump when
  // the reader has opted out of animation, a gentle travel otherwise.
  if (!collapsed) tape.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
}

// Delegated arrow-key navigation between tape rows: a keyboard user who tabs
// onto a row can walk the whole comparison with ArrowDown/ArrowUp — wrapping
// at the ends, so cycling needs no re-tab — plus Home/End to jump. Focus is plain — each
// row already owns its focus/blur tip, so moving focus shows the next tip for
// free. A single listener on the container survives renderTape's innerHTML
// rewrite; the per-row focus handlers do the rest.
const tapeEl = $("tape");
if (tapeEl) {
  tapeEl.addEventListener("keydown", (e) => {
    const k = e.key;
    if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "Home" && k !== "End" && k !== "PageDown" && k !== "PageUp") return;
    const row = e.target.closest(".tape-row");
    if (!row) return;
    e.preventDefault();
    const rows = [...tapeEl.querySelectorAll(".tape-row")];
    const i = rows.indexOf(row);
    // Arrow keys wrap at the ends: a reader tabbed onto the middle of the tape
    // can cycle through the whole comparison without re-tabbing from the top.
    // PageUp/PageDown jump five rows at a time the way page keys do in lists,
    // still wrapping — a long chronicle tape is painful to walk row by row.
    const step = k === "PageDown" ? 5 : k === "PageUp" ? -5 : k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0;
    const next = k === "End" ? rows.length - 1
      : k === "Home" ? 0
      : (((i + step) % rows.length) + rows.length) % rows.length;
    // A bare focus() moves only the active element: on a wrap (ArrowDown on the
    // last row, ArrowUp on the first) or a Home/End jump the stepped-to row can
    // land outside the viewport while the bars stay put. Bring it into view the
    // way the history rows do — "nearest" so an in-view row never scrolls —
    // and respect reduced motion like every other arena scroll.
    const target = rows[next];
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
  });
  // Enter/Space on a focused row fires the duel when the Resolve button is ready,
  // so a keyboard reader who has walked the tape can start the fight without
  // tabbing all the way down to the button. Guarded on the button's own
  // readiness so the shortcut is inert while a pick is incomplete or a duel
  // is already unfolding.
  tapeEl.addEventListener("keydown", (e) => {
    // F is the duel-start shortcut advertised in the search boxes' hint text;
    // a reader parked on a tape row after reading the stats would otherwise
    // have to hunt the keyboard down to the boxes to fire it — meet them
    // where the keys already are.
    const k = e.key.toLowerCase();
    if (e.key !== "Enter" && e.key !== " " && k !== "s" && k !== "f") return;
    // A held F auto-repeats; one press must mean one duel, the same
    // repeat guard the "n" and "f" shortcuts keep on their document paths.
    if (k === "f" && e.repeat) return;
    if (!e.target.closest(".tape-row")) return;
    // F on a focused row resolves the duel directly — but only when the
    // Resolve button is actually live. A locked board (incomplete pick,
    // mirror pair, a duel unfolding, or a verdict already showing) has a
    // hand-off the document-level "f" listener owns (focus the rematch
    // button, hand the caret to the open slot, …): leaving the press
    // un-prevented lets that listener run, so the row's F is never a
    // dead key either — it just lands on the same finish line the
    // reader would have reached by tabbing to the board.
    if (k === "f" && ($("fight-btn")?.disabled || $("verdict") && !$("verdict").hidden)) return;
    if (k === "f") e.preventDefault();
    // S on a focused tape row fires the same swap the Swap button performs: a
    // keyboard reader tabbed through the comparison can reverse the lineup
    // without tabbing away from the tape.
    if (e.key.toLowerCase() === "s") {
      const swap = $("swap-btn");
      if (!swap || swap.disabled) {
        // Swapping stays locked while a duel unfolds or both sides hold the
        // same warrior: a keyboard reader resting on a tape row pressing S
        // otherwise gets no cue that the keypress did nothing (the document
        // listener owns S everywhere else, so this row's own path is the
        // only one they hit). Point at the locked button the way the
        // document-level inert S path does — a nearest-block scroll plus a
        // brief outline pulse, skipped under reduced motion, where the lock
        // state is already visible.
        if (swap && !REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          swap.scrollIntoView({ block: "nearest" });
          swap.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
        return;
      }
      e.preventDefault();
      swap.click();
      return;
    }
    const btn = $("fight-btn");
    // Enter never scrolls by default, but Space does — and it still does even
    // with a focusable tape row under the cursor. Keep the page put before
    // checking the Resolve button's readiness so a keyboard reader's next
    // Space isn't swallowed by an accidental scroll while a pick settles.
    e.preventDefault();
    if (!btn || btn.disabled) {
      // A keyboard reader who pressed Enter/Space on a row while the Resolve
      // button was still locked otherwise gets no cue: the row's aria-label
      // names the idle keys to screen readers, but a sighted keyboard-only
      // user sees nothing happen. A brief outline pulse on the button — the
      // same hand-off cue the S-to-swap and prefill paths draw — points at what
      // it is waiting for. Skipped under reduced motion, where the locked state
      // is already visible; null-guarded for a trimmed build where the button
      // is absent.
      if (btn) {
        // A keyboard reader who pressed Enter/Space on a tape row is out of
        // sight of the locked Resolve button on a long settled page: bring it
        // into view first, exactly the way the document-level inert-S path
        // does — "nearest" keeps an already-visible button in place, and the
        // scroll honours reduced motion like every other arena hand-off.
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED) {
          // Ride the shared --focus-width token like every other hand-off
          // pulse in the arena, so a focus-width refresh re-tunes this cue too.
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          btn.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
      }
      return;
    }
    btn.click();
  });
}


/** The Resolve button: enabled only for two different warriors. */
export function updateFightButton() {
  const btn = $("fight-btn");
  const both = !!(state.a && state.b);
  const same = both && state.a.slug === state.b.slug;
  btn?.toggleAttribute("disabled", !both || same || state.resolving);
  const ready = both && !same && !state.resolving;
  btn?.classList.toggle("is-ready", ready);
  // The one transition into a ready duel (the last fighter just named): bring
  // the button into view for a reader parked off-screen — "nearest" keeps a
  // reader already looking at it undisturbed, and the flag fires only on the
  // false→true edge so repeats never re-scroll.
  if (ready && !fightReadyPrev) {
    // Respect reduced motion like the other arena scrolls (toggleTape, the
    // tape-row walk): an instant jump when the reader has opted out of
    // animation, a gentle travel otherwise — so the button never jolks into
    // view for a motion-sensitive reader.
    btn?.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
    // Land the reader's hands on it: a keyboard user who just named the last
    // fighter can press Enter or Space to start the duel at once instead of
    // tabbing across the board to find the now-armed button.
    btn?.focus({ preventScroll: true });
    // The one armed edge: a reader who just typed the last fighter's name — or
    // arrived on a fully-prefilled shared URL — is parked out of sight of the
    // board. The same outline pulse a suggestion pick draws, so a mouse reader
    // who never saw the scroll notices Resolve is ready; skipped under reduced
    // motion, where the scroll alone already carried the cue.
    if (!REDUCED && btn) {
      // Ride the shared --focus-width token like every other hand-off pulse in
      // the arena (prefill, the picker's suggestion hand-off, the S-swap cues),
      // so a focus-width refresh re-tunes the Resolve-armed cue too instead of
      // leaving it stuck on a free 2px beside the re-tuned rings.
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
  }
  fightReadyPrev = ready;
  // A disabled Resolve button otherwise offers no explanation; a hover title
  // says what it's waiting for without stealing focus or scrolling like the
  // error panel does.
  if (btn) {
    // Name which slot is empty instead of the generic "the empty field": a
    // reader hovering the button from the top of the page has to scroll to
    // find out which box to type in, and the two fields read identically.
    btn.title = state.resolving
      ? "The duel is unfolding — hold on…"
      : same
        ? "Both sides hold the same warrior — pick a different second fighter."
        : !both
          ? state.a
            ? "Side B is empty — type a second warrior into the second field to open the duel."
            : "Side A is empty — type a first warrior into the first field to open the duel."
          : "Resolve the duel — press Enter or Space to start, or press S to swap the sides first";
    // title is a mouse-only hover cue: while the button is locked, mirror it to
    // aria-label so a screen-reader or touch user gets the same "what is this
    // waiting for" explanation; when it is armed, drop the label so the
    // button's own text ("Resolve the duel") is the accessible name.
    if (btn.disabled) btn.setAttribute("aria-label", btn.title);
    else btn.removeAttribute("aria-label");
    // The hover title never reaches a keyboard-only or touch reader parked
    // off-screen, so mirror the same waiting-for wording into the always-
    // visible hint line under the button: it shows only while the duel cannot
    // start, and its polite live region makes a screen reader announce the
    // new reason on each pick instead of going quiet.
    const hint = $("fight-hint");
    if (hint) {
      const locked = !ready && !state.resolving;
      hint.hidden = !locked;
      if (locked) hint.textContent = btn.title;
    }
  }
  const swap = $("swap-btn");
  if (swap) {
    swap.toggleAttribute("disabled", !both || same || state.resolving);
    // A locked Swap button keeps its boot-time "Press S to swap the two
    // sides" title (main.js sets it once at load), which goes quiet the
    // moment the button turns inert: a reader hovering a half-picked lineup
    // is told a shortcut works while the button refuses it. Name the lock's
    // reason on hover so a mouse reader learns what to do next — the same
    // cue the S keydown handler gives keyboard readers as a pulse on the
    // locked button — and keep the shortcut advertised whenever the swap is
    // actually armed.
    swap.title = !both
      ? "Swap is unavailable — choose a warrior on both sides first"
      : same
        ? "Swap is unavailable — the same warrior stands on both sides"
        : state.resolving
          ? "Swap is unavailable — the duel is still unfolding"
          : "Press S to swap the two sides";
    // Mirror the Resolve button's hover wording: a locked Swap otherwise
    // offers no explanation for why it is disabled.
    swap.title = state.resolving
      ? "The duel is unfolding — hold on…"
      : same
        ? "Both sides hold the same warrior — swapping changes nothing."
        : !both
          ? state.a
            ? "Side B is empty — pick a second warrior to open the duel, then the sides can be swapped."
            : "Side A is empty — pick a first warrior to open the duel, then the sides can be swapped."
          : "Swap the two fighters — press S anywhere outside a text field";
    // Same mirror as the Resolve button: a locked Swap explains itself to
    // screen readers and touch users, not just through the hover title.
    if (swap.disabled) swap.setAttribute("aria-label", swap.title);
    else swap.removeAttribute("aria-label");
  }
  // updateFightButton runs on every center update; only touch the error element
  // when its state actually changes, so a repeated same-warrior pick or a clean
  // pick neither yanks focus (showError) nor writes a no-op hide every render.
  const errShown = !$("arena-error").hidden;
  if (same) {
    if (!errShown) showError("Choose two different warriors — no warrior duels himself. Pick a different second fighter — the Swap button stays locked while both sides hold the same warrior.");
  } else if (errShown) {
    hideError();
  }
}

export function showError(msg) {
  const el = $("arena-error");
  // updateFightButton re-renders on every center update; when the same error is
  // already on screen, keep it quietly instead of yanking focus (and scroll)
  // away from wherever the reader is looking.
  const alreadyShown = !el.hidden && el.textContent === msg;
  el.textContent = msg;
  el.hidden = false;
  // An assertive live region so a screen-reader user hears the conflict the
  // moment it is raised — not only when focus lands on the banner — and the
  // role rides a stable element rather than a re-created node each render.
  el.setAttribute("role", "alert");
  el.setAttribute("tabindex", "-1");
  if (!alreadyShown) {
    el.focus({ preventScroll: true });
    // Honour the reader's reduced-motion preference on the hand-off scroll,
    // the way every other focus hand-off in the arena does — a conflict raised
    // off-screen should still reach the reader, but without a smooth glide.
    el.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }
}
export function hideError() { $("arena-error").hidden = true; }

// S to swap, from anywhere: a keyboard reader resting in the search fields or
// the roster can reverse the lineup without tabbing down to a tape row. The
// tape row's own keydown handler owns the shortcut there, so this document
// listener skips tape rows (a double firing would swap the sides twice and
// land back on the same lineup); text entry never triggers it, and the locked
// Swap button keeps the shortcut inert while a pick settles or a mirrored
// lineup stands.
document.addEventListener("keydown", (e) => {
  // A held S key auto-repeats, and swap is a toggle: without this guard the
  // auto-repeat flips the lineup back and forth for as long as the key stays
  // down (and, on a locked swap, re-pulses the locked button and re-scrolls to
  // it on every repeat). One press must mean one swap — ignore the echoes.
  if (e.repeat) return;
  // A key a more specific handler already consumed belongs to that handler:
  // every other arena shortcut ("t", "f", "n", "m", "w", "c", "/") bails on
  // e.defaultPrevented, and without the same guard here a component that
  // answers S itself would still be followed by the document-level swap —
  // two swaps in one press, landing back on the lineup the reader started
  // with, which reads as a dead key.
  if (e.defaultPrevented) return;
  if (typeof e.key !== "string" || e.key.toLowerCase() !== "s" || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  // SELECT is skipped too: a keyboard reader resting on a native <select> presses S
  // to jump to an option starting with S, and the select would swallow the key
  // (and move the selection) instead of the swap ever landing.
  if (t instanceof Element && (t.closest(".tape-row") || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  const swap = $("swap-btn");
  if (!swap || swap.disabled) {
    // Swallow the keypress even when the shortcut is inert: without
    // preventDefault the S key passes through to the browser and can fire an
    // unexpected default action — the same behaviour the armed path already
    // prevents by calling e.preventDefault() before swap.click().
    e.preventDefault();
    // A keyboard user pressing S while the swap is locked otherwise gets no
    // cue (the button's title only arrives on hover): a brief outline pulse
    // on the locked button points at what it is waiting for — the same
    // hand-off pulse prefill gives on a settled page. Skipped under reduced
    // motion, where the lock state is already visible. The pulse only fires
    // when the button is actually on the page: before the center section
    // exists (early boot) or in a trimmed build, the guard above still holds
    // with swap null, and calling animate on null would throw in the
    // keydown handler and swallow every later S press on the page.
    if (swap && !REDUCED) {
      // The pulse only points at the button when the reader can see it: a
      // keyboard user who pressed S from a search field or the roster is out
      // of sight of the locked button, so bring it into view first — the
      // same nearest-block hand-off the focus paths use — then pulse, so the
      // locked-state cue lands on screen instead of a glow nobody sees.
      // The scroll honours the reader's reduced-motion preference (auto under
      // REDUCED, smooth otherwise) the way every other hand-off scroll in the
      // arena does, instead of falling back to the page's unpinned CSS
      // scroll-behavior.
      swap.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      // Ride the shared --focus-width token like every other hand-off pulse in
      // the arena, so a focus-width refresh re-tunes the locked-swap cue too.
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      swap.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
    return;
  }
  e.preventDefault();
  swap.click();
  // A keyboard reader who pressed S from a search field or the roster is out
  // of sight of the Swap button: a brief pulse on it shows the lineup did
  // actually flip, so the shortcut's effect is visible even when the button
  // itself was never targeted. Skipped under reduced motion, the way the
  // inert path above skips its lock pulse. The pulse only lands where the
  // reader can see it: bring the button into view first — "nearest" keeps a
  // button already on screen in place — exactly the way the inert path's
  // lock pulse does, so the cue doesn't glow on an off-screen button nobody
  // sees. The scroll honours reduced motion like every other hand-off.
  swap.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  if (!REDUCED) {
    // Ride the shared --focus-width token like every other hand-off pulse in
    // the arena, so a focus-width refresh re-tunes the swap-landed cue too.
    const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
    swap.animate(
      [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
      { duration: 500, easing: "ease-out" },
    );
  }
});
