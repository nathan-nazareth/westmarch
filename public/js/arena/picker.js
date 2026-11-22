// ── Picking a warrior: the search box, the dropdown, the duel cards ───────
import { $, debounce, disp, esc, normalize, opponentOf, state, store } from "./core.js";
import { searchRoster } from "./search.js";
||||||| c6c48c4
import { $, disp, esc, normalize, opponentOf, state, store } from "./core.js";
||||||| fe9b581
import { $, disp, esc, normalize, opponentOf, state, store } from "./core.js";
import { $, disp, esc, normalize, opponentOf, state, store, debounce } from "./core.js";
import { searchRoster } from "./search.js";
import { $, disp, esc, normalize, opponentOf, state, store } from "./core.js";
import { searchRoster, debouncedSearchRoster, clearSearchCache } from "./search.js";
import { clearResult } from "./fight.js";
import { updateCenter } from "./tape.js";

const opts = { a: [], b: [] };
const activeIdx = { a: -1, b: -1 };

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
    if (setInput) { $(`input-${side}`).value = state[side] ? state[side].name : ""; syncClear(side); }
    return;
  }
  if (setInput) { $(`input-${side}`).value = c.name; syncClear(side); }
  closeDrop(side);
  if (state[side] && state[side].slug === c.slug) return;
  if (!quiet) clearResult();
  state[side] = c;
  renderCard(side, c);
  updateCenter();
  syncUrl();
}

export function renderCard(side, c) {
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
export function syncUrl() {
  const p = new URLSearchParams();
  if (state.a) p.set("a", state.a.slug);
  if (state.b) p.set("b", state.b.slug);
  const q = p.toString();
  history.replaceState(null, "", q ? `/arena?${q}` : "/arena");
  document.title = state.a && state.b
    ? `${state.a.name} vs ${state.b.name} — Westmarch`
    : "Westmarch · The Arena";
}

export function fmtAge(age) {
  if (typeof age !== "number") return String(age);
  return age >= 10000 ? `${(age / 1000).toFixed(0)},000+ yrs` : age >= 1000 ? `${(age / 1000).toFixed(1)}k yrs` : age;
}

export function clearSide(side) {
  state[side] = null;
  $(`card-${side}`).hidden = true;
  $(`hint-${side}`).hidden = false;
  $(`badge-${side}`).hidden = true;
  $(`card-${side}`).classList.remove("victorious", "defeated");
  clearResult();
  updateCenter();
}

export function closeDrop(side) {
  $(`drop-${side}`).innerHTML = "";
  $(`drop-${side}`).setAttribute("aria-hidden", "true");
  opts[side] = [];
  activeIdx[side] = -1;
  $(`input-${side}`).removeAttribute("aria-activedescendant");
  $(`input-${side}`).setAttribute("aria-expanded", "false");
  syncClear(side);
}

// The × tucked inside the search box: hidden until there is text to clear,
// and a real button so it survives Tab and screen readers. One tap sends the
// side back to its hint — the fastest way to start over on one side.
function syncClear(side, input) {
  const btn = $(`clear-${side}`);
  if (!btn) return;
  btn.hidden = !input.value.trim();
}
function clearSideViaButton(side) {
  const input = $(`input-${side}`);
  input.value = "";
  closeDrop(side);
  clearSide(side);
  syncClear(side, input);
  input.focus();
}

function renderOptions(side, list, opponent) {
  const dropEl = $(`drop-${side}`);
  opts[side] = list;
  activeIdx[side] = list.length ? 0 : -1;
  drop.innerHTML = "";
  drop.setAttribute("aria-hidden", "false");
||||||| fe9b581
  drop.innerHTML = "";
  dropEl.innerHTML = "";
  if (!list.length) {
    const none = document.createElement("div");
    none.className = "opt none";
    none.id = `opt-${side}-0`;
    none.setAttribute("role", "option");
    none.setAttribute("tabindex", "-1");
    none.innerHTML = opponent
      ? `<span class="what">${esc(opponent.name)} is already in this duel — choose another warrior</span>`
      : `<span class="what">no warrior by that name — <a href="/guide">try the Red Book</a></span>`;
    dropEl.appendChild(none);
    $(`input-${side}`).setAttribute("aria-expanded", "false");
    $(`input-${side}`).removeAttribute("aria-activedescendant");
    syncClear(side);
    return;
  }
  list.forEach((c, i) => {
    const div = document.createElement("div");
    div.className = "opt" + (i === 0 ? " active" : "");
    div.id = `opt-${side}-${i}`;
    div.setAttribute("role", "option");
    div.setAttribute("tabindex", "-1");
    div.innerHTML = `<span class="who">${esc(c.name)}</span><span class="what">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    div.addEventListener("mousedown", (e) => { e.preventDefault(); pick(side, c, { setInput: true }); });
    div.addEventListener("mouseenter", () => setActive(side, i));
    div.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick(side, c, { setInput: true });
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive(side, Math.min(i + 1, list.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive(side, Math.max(i - 1, 0));
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeDrop(side);
        input.focus();
      }
    });
    drop.appendChild(div);
||||||| c80437b
    const div = document.createElement("div");
    div.className = "opt" + (i === 0 ? " active" : "");
    div.id = `opt-${side}-${i}`;
    div.setAttribute("role", "option");
||||||| e2331f5
    div.setAttribute("tabindex", "-1");
    div.innerHTML = `<span class="who">${esc(c.name)}</span><span class="what">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    div.addEventListener("mousedown", (e) => { e.preventDefault(); pick(side, c, { setInput: true }); });
    div.addEventListener("mouseenter", () => setActive(side, i));
    drop.appendChild(div);
    const btn = document.createElement("button");
    btn.className = "opt" + (i === 0 ? " active" : "");
    btn.id = `opt-${side}-${i}`;
    btn.type = "button";
    btn.setAttribute("role", "option");
    btn.setAttribute("tabindex", i === 0 ? "0" : "-1");
    btn.innerHTML = `<span class="who">${esc(c.name)}</span><span class="what">${esc(c.kind ?? c.species)} · ⚡${c.power}</span>`;
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); pick(side, c, { setInput: true }); });
    btn.addEventListener("mouseenter", () => setActive(side, i));
    drop.appendChild(btn);
||||||| fe9b581
    drop.appendChild(div);
    dropEl.appendChild(div);
  });
  const input = $(`input-${side}`);
  input.setAttribute("aria-expanded", String(list.length > 0));
  if (list.length) input.setAttribute("aria-activedescendant", `opt-${side}-0`);
  else input.removeAttribute("aria-activedescendant");
}

function setActive(side, i) {
  activeIdx[side] = i;
  const kids = $(`drop-${side}`).querySelectorAll(".opt");
  kids.forEach((el, k) => {
    el.classList.toggle("active", k === i);
    // Sync visual focus: when keyboard navigation selects an option, focus it
    el.classList.toggle("keyboard-focused", k === i);
  });
  const el = kids[i];
  if (el) {
    el.scrollIntoView({ block: "nearest" });
    el.focus();
    $(`input-${side}`).setAttribute("aria-activedescendant", el.id);
  }
}

/* ── Copy-link button on a verdict ── */
export function wireCopyLink() {
  const btn = $("copy-link");
  if (!btn || btn._wired) return;
  btn._wired = true;
  btn.addEventListener("click", async () => {
    const url = `${location.origin}/arena${location.search}`;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = "Copied!";
      btn.classList.add("copied");
    } catch {
      // The page is not secure (file://) or the API is missing — fall back
      // to a hidden textarea the user can select and copy manually.
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); btn.textContent = "Copied!"; btn.classList.add("copied"); }
      catch { btn.textContent = "Copy manually"; }
      ta.remove();
    }
  });
}

/* ── Search box wiring (instant, keyboard-navigable) ── */
function syncClear(side) {
  const input = $(`input-${side}`);
  const btn = $(`clear-${side}`);
  if (!btn) return;
  const on = !!input.value.trim();
  btn.hidden = !on;
  input.parentElement.classList.toggle("has-text", on);
}

||||||| fe9b581
/* ── Search box wiring (instant, keyboard-navigable) ── */
/* ── Search box wiring (debounced for performance) ── */
export function wireSearchBoxes() {
  for (const side of ["a", "b"]) {
    const input = $(`input-${side}`);
    const drop = $(`drop-${side}`);
    const clearBtn = $(`clear-${side}`);

    function syncClear() {
      clearBtn.hidden = !input.value.trim();
    }

    clearBtn.addEventListener("click", () => {
      input.value = "";
      closeDrop(side);
      clearSide(side);
      syncClear();
      input.focus();
    });

    // Initialize ARIA attributes for accessible autocomplete
    drop.setAttribute("aria-hidden", "true");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", `drop-${side}`);
||||||| c6c48c4
    let debounceTimer = null;

    // Initialize ARIA attributes for accessible autocomplete
    drop.setAttribute("aria-hidden", "true");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", `drop-${side}`);
||||||| f1929f6
    const clearBtn = $(`clear-${side}`);

    function toggleClear() { clearBtn.hidden = !input.value.trim(); }
    toggleClear();
    clearBtn.addEventListener("click", () => { input.value = ""; toggleClear(); closeDrop(side); clearSide(side); input.focus(); });
||||||| c06022e
    const clearBtn = $(`clear-${side}`);

    input.addEventListener("input", () => {
||||||| 8f85c97
    input.addEventListener("input", () => {
    const debouncedSearch = debounce(() => {
||||||| c06022e
    input.addEventListener("input", () => {
    if (clearBtn) clearBtn.addEventListener("click", () => {
      input.value = "";
      closeDrop(side);
      clearSide(side);
      syncClear(side);
      input.focus();
    });

    input.addEventListener("input", () => { syncClear(side);
||||||| fe9b581
    const drop = $(`drop-${side}`);

    input.addEventListener("input", () => {
    
    // Debounced search function - delays execution until typing pauses
    const handleSearch = debounce(() => {
      const q = input.value.trim();
      syncClear(side, input);
      if (!q) { closeDrop(side); clearSide(side); return; }
      syncClear();
      const opponent = opponentOf(side);
      const list = searchRoster(q, opponent?.slug);
      const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
      renderOptions(side, list, onlyTheOpponent ? opponent : null);
    }, 150);

    input.addEventListener("input", debouncedSearch);
||||||| c6c48c4
      const opponent = opponentOf(side);
      const list = searchRoster(q, opponent?.slug);
      // If the only match is the warrior already in this duel, say so plainly
      // rather than the usual "no warrior by that name".
      const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
      renderOptions(side, list, onlyTheOpponent ? opponent : null);
    });
      
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(async () => {
        const opponent = opponentOf(side);
        const list = searchRoster(q, opponent?.slug); // local & cached — fast
        // If the only match is the warrior already in this duel, say so plainly
        // rather than the usual "no warrior by that name".
        const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
        renderOptions(side, list, onlyTheOpponent ? opponent : null);
      }, 30);
    });
||||||| fe9b581
    });
    }, 150);
    
    input.addEventListener("input", handleSearch);

    input.addEventListener("keydown", (e) => {
      const list = opts[side];
      if (e.key === "ArrowDown" && list.length) {
        e.preventDefault();
        setActive(side, Math.min(activeIdx[side] + 1, list.length - 1));
      }
      else if (e.key === "ArrowUp" && list.length) {
        e.preventDefault();
        setActive(side, Math.max(activeIdx[side] - 1, 0));
      }
      else if (e.key === "Enter") {
        e.preventDefault();
        const idx = activeIdx[side] >= 0 && activeIdx[side] < list.length ? activeIdx[side] : (list.length ? 0 : -1);
        if (idx >= 0 && list[idx]) pick(side, list[idx], { setInput: true });
      } else if (e.key === "Escape") {
||||||| f1929f6
        if (list.length) pick(side, list[Math.max(activeIdx[side], 0)], { setInput: true });
      } else if (e.key === "Escape") {
        if (list.length) pick(side, list[Math.max(activeIdx[side], 0)], { setInput: true });
      }
      else if (e.key === "Escape") {
        closeDrop(side);
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); }
        syncClear();
||||||| 883dc17
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); }
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); syncClear(side, input); }
||||||| c06022e
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); }
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); syncClear(side); }
||||||| f1929f6
        if (!opts[side].length && input.value) { input.value = ""; clearSide(side); }
        if (!opts[side].length && input.value) {
          input.value = "";
          clearSide(side);
        }
      }
      else if (e.key.length === 1) {
        // Handle typing to filter results
        setTimeout(() => {
          const q = input.value.trim();
          if (!q) { closeDrop(side); clearSide(side); return; }
          const opponent = opponentOf(side);
          const list = searchRoster(q, opponent?.slug);
          const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
          renderOptions(side, list, onlyTheOpponent ? opponent : null);
        }, 0);
      }
      // Add keyboard navigation for typing
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        const char = e.key.toLowerCase();
        const currentIndex = activeIdx[side] === -1 ? 0 : activeIdx[side];
        for (let i = currentIndex + 1; i < list.length; i++) {
          if (list[i].name.toLowerCase().startsWith(char)) {
            e.preventDefault();
            setActive(side, i);
            break;
          }
        }
      }
    });
    $(`clear-${side}`).addEventListener("click", () => clearSideViaButton(side));
    input.addEventListener("blur", () => {
      setTimeout(() => {
        syncClear(side);
        closeDrop(side);
        syncClear(side, input);
        // Tabbing away from a fully-typed name loads it (exact match only).
        const q = normalize(input.value.trim());
        if (q && (!state[side] || normalize(state[side].name) !== q)) {
          const opponent = opponentOf(side);
          // The warrior already on the other side resolves to nothing — clear
          // the box, so an empty side never looks chosen.
          if (opponent && normalize(opponent.name) === q) { input.value = ""; syncClear(); return; }
||||||| c06022e
          if (opponent && normalize(opponent.name) === q) { input.value = ""; return; }
          if (opponent && normalize(opponent.name) === q) { input.value = ""; syncClear(side); return; }
          const hit = store.searchIndex.find((c) => c.slug !== opponent?.slug && c.tokens.some((t) => t === q));
          if (hit) pick(side, store.bySlug.get(hit.slug), { setInput: true });
        }
      }, 150);
    });
  }
}