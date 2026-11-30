// ── Picking a warrior: the search box, the dropdown, the duel cards ───────
import { $, disp, esc, isEldest, normalize, opponentOf, state, store, UNKNOWN } from "./core.js";
import { searchRoster } from "./search.js";
import { clearResult } from "./fight.js";
import { updateCenter } from "./tape.js";

const opts = { a: [], b: [] };
const activeIdx = { a: -1, b: -1 };
let searchShortcutWired = false;

export function pick(side, c, { setInput = false, quiet = false } = {}) {
  // Dropdown/Enter passes the lean search-index entry; always upgrade to the
  // full roster record so stats, age and blurb are present.
  const full = store.bySlug.get(c.slug);
  if (full) c = full;
  // A warrior cannot stand on both sides of the duel. The dropdown already
  // hides the opponent, so this guards the other doors in — Enter on a stale
  // list, and a hand-edited or shared ?a=&b= URL naming the same fighter twice.
  const opponent = opponentOf(side);
  if (opponent && opponent.slug === c.slug) {
    closeDrop(side);
    if (setInput) $(`input-${side}`).value = state[side] ? state[side].name : "";
    const searchStatus = document.getElementById(`search-status-${side}`);
    if (searchStatus) searchStatus.textContent = `${opponent.name} is already in the other slot. Choose a different warrior.`;
    return;
  }
  if (setInput) {
    const input = $(`input-${side}`);
    input.value = c.name;
    // After a pick, park the caret at the end of the box so typing to search
    // appends without clobbering the selected name.
    try { input.setSelectionRange(input.value.length, input.value.length); } catch { /* readonly inputs refuse a caret */ }
    const clearBtn = $(`clear-${side}`);
    const searchbox = input.closest(".searchbox");
    if (clearBtn) clearBtn.hidden = false;
    if (searchbox) searchbox.classList.add("has-text");
  }
  closeDrop(side);
  if (state[side] && state[side].slug === c.slug) {
    // Re-picking the same warrior is a no-op — say so instead of leaving
    // the search status blank.
    const status = document.getElementById(`search-status-${side}`);
    if (status) status.textContent = `${c.name} is already on this side.`;
    return;
  }
  if (!quiet) clearResult();
  state[side] = c;
  const clearBtn = $(`clear-${side}`);
  if (clearBtn) clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter`);
  const searchStatus = document.getElementById(`search-status-${side}`);
  if (searchStatus) {
    const bothReady = Boolean(state.a && state.b);
    searchStatus.textContent = bothReady
      ? `${c.name} selected. Both warriors are ready — press Enter (in a search box) or F anywhere to start the duel.`
      : `${c.name} selected. Choose the other warrior to continue.`;
  }
  renderCard(side, c);
  updateCenter();
  syncUrl();
}

/* After a warrior is chosen, put the hands where the work continues: the
   other slot, if it is still empty. Keyboard users keep the caret where they
   left it; only the mouse-pick hands over the baton. */
function advanceFocus(side) {
  const other = side === "a" ? "b" : "a";
  if (!state[other]) {
    const otherInput = $(`input-${other}`);
    if (!otherInput) return;
    otherInput.focus();
    otherInput.select();
    return;
  }
  // Both sides are ready: put the user at the action that resolves the duel.
  $("fight-btn").focus();
}

export function renderCard(side, c) {
  const card = $(`card-${side}`);
  card.hidden = false;
  card.classList.remove("victorious", "defeated");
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
  $(`meta-${side}`).textContent = isEldest(c)
    ? `${c.kind ?? c.species} · ${c.faction} · age ${UNKNOWN}`
    : `${c.kind ?? c.species} · ${c.faction} · age ${fmtAge(c.age ?? "—")}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(disp).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb || "";
  const gl = $(`guide-${side}`);
  if (gl) gl.href = `/guide/character/${c.slug}`;
  $(`power-${side}`).textContent = isEldest(c) ? `⚡ ${UNKNOWN}` : `⚡ ${c.power}`;
}

/* ── Swap sides: the same duel, read the other way round ── */
export function swapSides() {
  const a = state.a;
  const b = state.b;
  if (!a || !b) return false;
  clearResult();
  state.a = b;
  state.b = a;
  for (const [side, c] of [["a", b], ["b", a]]) {
    const input = $(`input-${side}`);
    if (input) {
      input.value = c.name;
      const searchbox = input.closest(".searchbox");
      if (searchbox) searchbox.classList.add("has-text");
    }
    const clearBtn = $(`clear-${side}`);
    if (clearBtn) {
      clearBtn.hidden = false;
      clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter`);
    }
    const searchStatus = document.getElementById(`search-status-${side}`);
    if (searchStatus) searchStatus.textContent = `${c.name} now stands on this side.`;
    renderCard(side, c);
  }
  updateCenter();
  syncUrl();
  return true;
}

/* ── URL & title stay in step with the matchup, so any duel is shareable ── */
export function syncUrl() {
  const p = new URLSearchParams();
  if (state.a) p.set("a", state.a.slug);
  if (state.b) p.set("b", state.b.slug);
  const q = p.toString();
  history.replaceState(null, "", q ? `/arena?${q}` : "/arena");
  document.title = state.a && state.b
    ? `${state.a.name} vs ${state.b.name} — Westmarch`
    : state.a ? `${state.a.name} · Westmarch Arena` : state.b ? `${state.b.name} · Westmarch Arena` : "Westmarch · The Arena";
}

export function fmtAge(age) {
  if (typeof age !== "number") return String(age);
  return age >= 10000 ? `${(age / 1000).toFixed(0)},000+ yrs` : age >= 1000 ? `${(age / 1000).toFixed(1)}k yrs` : age;
}

export function clearSide(side, { focus = true } = {}) {
  state[side] = null;
  const clearBtn = $(`clear-${side}`);
  if (clearBtn) clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter search`);
  $(`card-${side}`).hidden = true;
  $(`hint-${side}`).hidden = false;
  $(`badge-${side}`).hidden = true;
  $(`card-${side}`).classList.remove("victorious", "defeated");
  clearResult();
  updateCenter();
  syncUrl();
  const searchStatus = document.getElementById(`search-status-${side}`);
  if (searchStatus) {
    searchStatus.textContent = `${side === "a" ? "First" : "Second"} fighter cleared. Search for another warrior.`;
  }
  const input = $(`input-${side}`);
  if (input) {
    input.value = '';
    clearBtn.hidden = true;
    const searchbox = input.closest('.searchbox');
    if (searchbox) searchbox.classList.remove('has-text');
    if (focus) {
      input.focus();
      input.select();
    }
  }
}

export function closeDrop(side) {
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
  // Keep a "selected" confirmation visible when the chosen warrior is still
  // on this side; only wipe stale search-result lines.
  // Keep the swap and re-pick confirmations visible through a blur; only
  // wipe stale search-result lines.
  const keepMsg = /selected|now stands on this side|already on this side/.test(String(status.textContent || ""));
  if (status && !keepMsg) status.textContent = "";
  $(`input-${side}`).removeAttribute("aria-activedescendant");
  $(`input-${side}`).setAttribute("aria-expanded", "false");
}

/* When a warrior is found by another of their names, say so: "Tinuviel"
   matches "Luthien", and the result should explain itself. */
function matchedAlias(c, query) {
  const qn = normalize(query);
  if (!qn) return "";
  const aliases = String(store.bySlug.get(c.slug)?.aliases || "").split(",").map((a) => a.trim()).filter(Boolean);
  for (const a of aliases) {
    const an = normalize(a);
    if (an && (an === qn || an.startsWith(qn) || qn.startsWith(an))) return a;
  }
  return "";
}
function renderOptions(side, list, opponent, query = "") {
  const drop = $(`drop-${side}`);
  opts[side] = list;
  activeIdx[side] = -1;
  drop.innerHTML = "";
  const status = document.getElementById(`search-status-${side}`);
  if (status) {
    status.textContent = list.length
      ? `Showing ${list.length} best ${list.length === 1 ? "match" : "matches"}. Use arrow keys and Enter to choose.`
      : opponent
        ? `${opponent.name} is already in this duel. Choose another warrior.`
        : "No warriors found.";
  }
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
    div.className = "opt";
    div.id = `opt-${side}-${i}`;
    div.setAttribute("role", "option");
    div.setAttribute("tabindex", "-1");
    div.setAttribute("aria-selected", "false");
    div.dataset.slug = c.slug;
    const aka = matchedAlias(c, query);
    const faction = c.faction ? ` · ${esc(c.faction)}` : "";
    div.innerHTML = `<span class="who">${esc(c.name)}${aka ? " <span class=\"what\">aka " + esc(aka) + "</span>" : ""}</span><span class="what">${esc(c.kind ?? c.species)}${faction} · ⚡${isEldest(c) ? UNKNOWN : c.power}</span>`;
    div.addEventListener("mouseenter", () => setActive(side, i));
    div.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(side, Math.min(activeIdx[side] + 1, list.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(side, activeIdx[side] <= 0 ? list.length - 1 : activeIdx[side] - 1); }
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick(side, c, { setInput: true });
        // Same handoff as the mouse pick: move the user to the next open slot,
        // so a keyboard choice leaves the page where a pointer choice does.
        if (state[side] && state[side].slug === c.slug) advanceFocus(side);
      }
    });
    drop.appendChild(div);
  });
  // Make the top-ranked match visibly active so Enter, arrow keys, and
  // assistive technology all refer to the same highlighted result.
  const input = $(`input-${side}`);
  input.setAttribute("aria-expanded", String(list.length > 0));
  input.removeAttribute("aria-activedescendant");
  if (list.length) setActive(side, 0);
}

function setActive(side, i) {
  activeIdx[side] = i;
  const kids = $(`drop-${side}`).querySelectorAll(".opt");
  kids.forEach((el, k) => {
    el.classList.toggle("active", k === i);
    el.classList.toggle("keyboard-focused", k === i);
    el.setAttribute("aria-selected", k === i ? "true" : "false");
  });
  const el = kids[i];
  if (el) {
    el.scrollIntoView({ block: "nearest" });
    $(`input-${side}`).setAttribute("aria-activedescendant", el.id);
  }
}

/* ── Search box wiring (instant, keyboard-navigable) ── */
export function wireSearchBoxes() {
  const firstInput = $("input-a");
  firstInput.setAttribute("aria-keyshortcuts", "/ Control+Enter Meta+Enter");
  firstInput.title = "Press / to jump to a fighter search box; Ctrl+Enter (or Cmd+Enter) starts the duel when both warriors are chosen";
  if (!searchShortcutWired) {
    searchShortcutWired = true;
    document.addEventListener("keydown", (e) => {
      if (e.key !== "/" || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      if (target instanceof HTMLElement &&
          (target.matches("input, textarea, select") || target.isContentEditable)) return;
      e.preventDefault();
            // Continue the matchup where the user left off: once one fighter is
      // chosen, the slash shortcut takes them straight to the other slot.
      const targetInput = state.a && !state.b ? $("input-b") : firstInput;
      targetInput.focus();
      targetInput.select();
    });
  }
    // "F" starts the duel when both warriors are chosen — the search status
    // already promises "press Ctrl+Enter, Cmd+Enter, or F"; wire it up.
    document.addEventListener("keydown", (e) => {
      if ((e.key !== "f" && e.key !== "F") || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target;
      if (target instanceof HTMLElement &&
          (target.matches("input, textarea, select") || target.isContentEditable)) return;
      if (!state.a || !state.b) return;
      e.preventDefault();
      $("fight-btn").click();
    });

  for (const side of ["a", "b"]) {
    const input = $(`input-${side}`);
    input.setAttribute("aria-keyshortcuts", "/ Control+Enter Meta+Enter");
    input.title = "Press / to jump to a fighter search box; Ctrl+Enter (or Cmd+Enter) starts the duel when both warriors are chosen";
    const drop = $(`drop-${side}`);
    const clearBtn = $(`clear-${side}`);

    // Keep search-result feedback available to screen-reader users without
    // adding visual clutter to the picker.
    const searchStatus = document.createElement("div");
    searchStatus.className = "search-status";
    searchStatus.id = `search-status-${side}`;
    searchStatus.setAttribute("role", "status");
    searchStatus.setAttribute("aria-live", "polite");
    searchStatus.setAttribute("aria-atomic", "true");
    input.setAttribute("aria-describedby", searchStatus.id);
    input.closest(".searchbox").appendChild(searchStatus);

    // Handle pointer and touch activation through one delegated listener.
    drop.addEventListener("click", (e) => {
      const option = e.target instanceof Element ? e.target.closest(".opt") : null;
      if (!option || !option.dataset.slug) return;
      const choice = opts[side].find((c) => c.slug === option.dataset.slug);
      if (!choice) return;
      pick(side, choice, { setInput: true });
      if (state[side] && state[side].slug === choice.slug) advanceFocus(side);
    });
    // Expose the search field and result list as one combobox to assistive tech.
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-haspopup", "listbox");
    const dropId = drop.id || `drop-${side}`;
    drop.id = dropId;
    input.setAttribute("aria-controls", dropId);
    input.setAttribute("aria-describedby", `search-status-${side}`);
    drop.setAttribute("role", "listbox");
    const searchbox = input.closest(".searchbox");
    let searchTimer;
    let selectedBeforeSearch = null;

    // Toggle clear button visibility based on input content
    function toggleClearBtn() {
      const hasText = input.value.trim().length > 0;
      searchbox.classList.toggle("has-text", hasText);
      clearBtn.hidden = !hasText;
    }

    input.addEventListener("input", () => {
      // Invalidate stale matches immediately so Enter cannot select a
      // fighter from the previous query while the next search is debouncing.
      closeDrop(side);
      toggleClearBtn();
      // A new query invalidates the old card; keep the board from showing a
      // fighter who no longer matches what the search box says.
      if (state[side] && normalize(input.value.trim()) !== normalize(state[side].name)) {
        selectedBeforeSearch = state[side];
        clearSide(side, { focus: false });
      }
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const q = input.value.trim();
        if (!q) { closeDrop(side); clearSide(side); return; }
        const opponent = opponentOf(side);
        const list = searchRoster(q, opponent?.slug); // local & instant — debounced
        // If the only match is the warrior already in this duel, say so plainly
        // rather than the usual "no warrior by that name".
        const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
        renderOptions(side, list, onlyTheOpponent ? opponent : null, q);
      }, 60);
    });

    // Clear button click handler
    clearBtn.addEventListener("click", () => {
      selectedBeforeSearch = null;
      input.value = "";
      toggleClearBtn();
      closeDrop(side);
      clearSide(side);
      input.focus();
    });

    input.addEventListener("keydown", (e) => {
      const list = opts[side];
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (state.a && state.b) {
          $("fight-btn").click();
        } else {
          const missingSide = state.a ? "b" : "a";
          const missingInput = $(`input-${missingSide}`);
          if (missingInput) {
            missingInput.focus();
            missingInput.select();
          }
          const missingStatus = document.getElementById(`search-status-${missingSide}`);
          if (missingStatus) {
            missingStatus.textContent = state.a || state.b
              ? "Choose the other warrior before starting the duel."
              : "Choose a warrior before starting the duel.";
          }
        }
        return;
      }
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && input.value.trim()) {
        e.preventDefault();
        if (!list.length) {
          // Do not swallow the first arrow key while the 60 ms search debounce
          // is pending: show the matches now and let the user choose at once.
          clearTimeout(searchTimer);
          const q = input.value.trim();
          const opponent = opponentOf(side);
          const matches = searchRoster(q, opponent?.slug);
          const onlyTheOpponent = opponent && !matches.length && searchRoster(q).some((c) => c.slug === opponent.slug);
          if (matches.length || onlyTheOpponent) {
            renderOptions(side, matches, onlyTheOpponent ? opponent : null, q);
            if (matches.length) setActive(side, e.key === "ArrowDown" ? 0 : matches.length - 1);
          }
        } else {
          setActive(side, e.key === "ArrowDown"
            ? activeIdx[side] >= list.length - 1 ? 0 : activeIdx[side] + 1
            : activeIdx[side] <= 0 ? list.length - 1 : activeIdx[side] - 1);
        }
      }
      else if (e.key === "Home" && list.length) { e.preventDefault(); setActive(side, 0); }
      else if (e.key === "End" && list.length) { e.preventDefault(); setActive(side, list.length - 1); }
      else if (e.key === "Enter" && state.a && state.b && !list.length) {
        e.preventDefault();
        clearTimeout(searchTimer);
        $("fight-btn").click();
      }
      else if (e.key === "Enter") {
        e.preventDefault();
        // Cancel any pending debounced search so choosing a quick matchup does not reopen the results.
        clearTimeout(searchTimer);
        let choice = list.length ? list[Math.max(activeIdx[side], 0)] : null;
        let onlyTheOpponent = false;
        if (!choice) {
          // The 60 ms search debounce may not have populated the dropdown yet.
          // Search immediately so a quick type-and-Enter still selects a match.
          const q = input.value.trim();
          if (q) {
            const opp = opponentOf(side);
            // A bare "No warriors found." can hide the warrior who is already
            // in the other slot: say so instead of claiming no one matches.
            const allMatches = searchRoster(q);
            onlyTheOpponent = Boolean(opp)
              && !allMatches.some((c) => c.slug !== opp.slug)
              && allMatches.some((c) => c.slug === opp.slug);
            if (!onlyTheOpponent) choice = allMatches[0] ?? null;
          }
        }
        if (choice) {
          pick(side, choice, { setInput: true });
          advanceFocus(side);
        } else {
          const searchStatus = document.getElementById(`search-status-${side}`);
          if (searchStatus) {
            searchStatus.textContent = onlyTheOpponent
              ? `${opponentOf(side).name} is already in the other slot. Choose a different warrior.`
              : input.value.trim()
              ? "No warriors found."
              : "Enter a warrior's name to search.";
          }
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearTimeout(searchTimer);
        const selected = state[side] ?? selectedBeforeSearch;
        closeDrop(side);
        // Cancel the search: restore the chosen fighter, or leave an empty slot blank.
        if (selected) {
          pick(side, selected, { setInput: true, quiet: true });
        } else {
          input.value = "";
          toggleClearBtn();
        }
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
          const hit = store.searchIndex.find((c) => c.slug !== opponent?.slug && c.tokens.some((t) => t === q));
          const setStatus = (msg) => {
            const status = document.getElementById(`search-status-${side}`);
            if (status) status.textContent = msg;
          };
          if (hit) pick(side, store.bySlug.get(hit.slug), { setInput: true });
          else {
            const typed = input.value.trim();
            const near = typed && !state[side] ? searchRoster(typed, opponent?.slug)[0] : null;
            if (state[side]) {
              const keep = state[side].name;
              input.value = keep;
              setStatus(`No warrior exactly named “${typed}” — keeping ${keep}.`);
            } else if (typed) {