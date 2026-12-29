// ── Arena core — shared helpers and the single mutable store ──────────────
// One object holds the arena's mutable state. ES module bindings can't be
// reassigned from importing modules, so everything the boot/pick/fight flow
// mutates lives as a property here instead of a bare `let`.

import { scrollBehavior, scrollBlock, isReduced } from "./scroll-behavior.js";
export { scrollBehavior, scrollBlock };

export const $ = (id) => document.getElementById(id);
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// The reduced-motion preference lives behind one shared MediaQueryList in
// scroll-behavior.js: the old per-call matchMedia() probe built a fresh
// object on every scroll hand-off, while the live reader pays one 'change'
// event on resize or setting flip. The boolean value is the same.
export const REDUCED = isReduced();
export const disp = (a) => /\p{Lu}/u.test(a); // display aliases contain a capital; lowercase ones are search helpers
// The replacement table is hoisted to module scope: the old inline arrow
// rebuilt a fresh `{ "&": ..., "'": ... }` object on every match of every
// esc() call — one allocation per special character on the hot render path.
// A single module-scope callback closes over the frozen table, so esc() pays
// no per-call, per-match object allocation. The five pairs are unchanged,
// so every escape stays byte-identical.
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escRepl = (m) => ESC_MAP[m];
export const esc = (s) => String(s).replace(/[&<>"']/g, escRepl);

// Both helpers are pure. The arena calls them on every keystroke with the
// same short strings (the live query and the two names already on the board),
// so a bounded cache removes the NFD pass, the accent strip, the lower-case
// and the trim from the steady state. The cache is capped and cleared on
// overflow, so a long session of distinct inputs cannot grow it without
// bound; a non-string takes the original expression untouched, so both still
// throw exactly as they did before.
const NORM_CACHE_MAX = 4096;
const normalizeCache = new Map();
const cleanCache = new Map();
const normalizeRaw = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const cleanRaw = (s) => s.replace(/[^a-z0-9]+/g, "");

export function normalize(s) {
  if (typeof s !== "string") return normalizeRaw(s);
  const hit = normalizeCache.get(s);
  if (hit !== undefined) return hit;
  const value = normalizeRaw(s);
  if (normalizeCache.size >= NORM_CACHE_MAX) normalizeCache.clear();
  normalizeCache.set(s, value);
  return value;
}

export function clean(s) {
  if (typeof s !== "string") return cleanRaw(s);
  const hit = cleanCache.get(s);
  if (hit !== undefined) return hit;
  const value = cleanRaw(s);
  if (cleanCache.size >= NORM_CACHE_MAX) cleanCache.clear();
  cleanCache.set(s, value);
  return value;
}

// Simple toast notification for transient messages (visible to all users).
// The toast used to run on a fixed timer with no way to hold or dismiss it: a
// longer message could fade out mid-read, a tap on it did nothing (the
// stylesheet keeps the resting toast pointer-transparent), and a second toast
// raised inside the 150ms fade-out of the first was hidden by that pending
// timer. It now pauses while the pointer rests on it, dismisses on click or
// tap, and cancels the stale fade-out — so the full message stays up for as
// long as the reader needs it. Listeners are attached once, when the element
// is first created; there are no inline handlers.
let toastTimer = null;
let toastHideTimer = null;
let toastLeft = 0;     // ms still to run on the auto-hide timer
let toastShownAt = 0;  // when the current run of that timer started

function hideToast(el) {
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  el.classList.remove("show");
  el.style.pointerEvents = "none";
  toastHideTimer = setTimeout(() => { el.hidden = true; }, 150);
}

function armToast(el) {
  toastShownAt = Date.now();
  toastTimer = setTimeout(() => hideToast(el), toastLeft);
}

// Alternates on every toast so a repeated message is never byte-identical to
// the one it replaces (see showToast).
let toastFlip = false;

export function showToast(html, ms = 3000) {
  let el = document.getElementById("arena-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "arena-toast";
    el.className = "arena-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    // Announce the whole toast message each time, not just the changed fragment.
    el.setAttribute("aria-atomic", "true");
    el.style.cursor = "pointer";
    // Sighted mouse users had no hint that a toast could be dismissed early;
    // a tooltip names the click action without changing the toast's text.
    el.title = "Click, tap or press Esc to dismiss";
    // Screen-reader users get the same dismiss hint the tooltip gives sighted users.
    el.setAttribute("aria-keyshortcuts", "Escape");
    el.addEventListener("click", () => hideToast(el));
    // Keyboard parity with the pointer: a toast could be held or dismissed by
    // hover and tap but not from the keyboard, so a keyboard user had to wait
    // out the timer on a message they had finished reading. Esc now dismisses
    // whatever toast is on screen. Attached once, with no inline handlers, and
    // it only acts while a toast is actually showing.
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (el.hidden || !el.classList.contains("show")) return;
      // A held Esc auto-repeats and a modified Esc belongs to something else;
      // neither should dismiss a toast the reader is still reading.
      hideToast(el);
    });
    el.addEventListener("pointerenter", () => {
      if (!el.classList.contains("show")) return;
      clearTimeout(toastTimer);
      // Never resume with less than a readable beat left.
      toastLeft = Math.max(toastLeft - (Date.now() - toastShownAt), 800);
    });
    el.addEventListener("pointerleave", () => {
      if (!el.classList.contains("show")) return;
      armToast(el);
    });
    document.body.appendChild(el);
  }
  // A toast that repeats the very message already on screen — a rapid second
  // "Link copied", or the same reminder re-armed — replaces the live region's
  // text with an identical string, and a polite region announces nothing when
  // its text has not changed: a screen-reader reader gets no confirmation for
  // the action they just took. Alternate an invisible trailing no-break space
  // so the string always differs from the one before it and the region speaks
  // every time. The space is text, not markup, so it cannot disturb the HTML
  // the caller passed in, and it is invisible to a sighted reader.
  toastFlip = !toastFlip;
  el.innerHTML = toastFlip ? `${html}\u00a0` : html;
  el.hidden = false;
  el.classList.add("show");
  el.style.pointerEvents = "auto";
  clearTimeout(toastTimer);
  clearTimeout(toastHideTimer);
  toastLeft = ms;
  armToast(el);
}

// The rule the arena, the API and the canon checker share: a fighter may be
// named by slug, by name or by any alias, compared without case, accents or
// punctuation.
export const normName = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/**
 * Index every name and alias to a slug. A fighter's own name beats another
 * fighter's alias; where two fighters claim the same alias the stronger one
 * wins, then the alphabetically first slug — so the answer never depends on
 * the order the roster came in.
 */
export function buildNameIndex(characters) {
  const index = new Map();
  const kind = new Map();
  const power = new Map(characters.map((c) => [c.slug, c.power ?? 0]));
  const better = (a, b) => {
    const pa = power.get(a) ?? 0;
    const pb = power.get(b) ?? 0;
    return pa !== pb ? pa > pb : a < b;
  };
  const put = (key, slug, isAlias) => {
    if (!key) return;
    const held = index.get(key);
    if (held === undefined) {
      index.set(key, slug);
      kind.set(key, isAlias ? "alias" : "name");
      return;
    }
    if (kind.get(key) === "name" && isAlias) return;
    if (kind.get(key) === "alias" && !isAlias) {
      index.set(key, slug);
      kind.set(key, "name");
      return;
    }
    if (better(slug, held)) index.set(key, slug);
  };
  for (const c of characters) put(normName(c.name), c.slug, false);
  for (const c of characters) {
    for (const alias of String(c.aliases || "").split(",")) put(normName(alias.trim()), c.slug, true);
  }
  return index;
}

/** Everything the arena mutates after boot. */
export const store = {
  roster: null,        // the /api/roster payload { v, weights, characters, … }
  weights: { weapon: 0.24, strength: 0.21, experience: 0.2, mental: 0.19, agility: 0.16 },
  bySlug: new Map(),   // slug → full roster record
  nameToSlug: new Map(), // normalized name or alias → slug (history rows reload matchups)
  searchIndex: [],     // [{ slug, name, species, faction, power, tokens }]
  booted: false,
};

/** The two duelists and whether a resolution is in flight. */
export const state = { a: null, b: null, resolving: false };

/** The fighter a slug, name or alias points at. */
export function resolveFighter(name) {
  if (!name) return null;
  const direct = store.bySlug.get(name);
  if (direct) return direct;
  const slug = store.nameToSlug.get(normName(name));
  return (slug && store.bySlug.get(slug)) || null;
}

/**
 * Cross-module callbacks, wired up in main.js. The arena's modules form a
 * loop (picker → fight → history → picker), so the one edge that would need
 * a circular import is expressed as a hook instead.
 */
export const hooks = {
  /** Load a past matchup back onto the board: (slugA, slugB) => void */
  loadMatchup: null,
  /** Re-sync the floating next-action button after the board state changes. */
  syncFloater: null,
};

export const opponentOf = (side) => state[side === "a" ? "b" : "a"];

/**
 * The Eldest cannot be weighed. Tom Bombadil stands outside the arena's
 * arithmetic — the Ring had no power over him in his own land — so his
 * numbers are shown as "?" wherever the arena would otherwise print them.
 */
export const isEldest = (c) => !!c && c.slug === "tom-bombadil";
export const UNKNOWN = "?";

/* "/" jumps to the next empty fighter box. A duel is two names and the flow
 * starts by typing the first one, but reaching that box meant tabbing past the
 * header and the roster every time. One delegated keydown on the document does
 * it: the key is ignored while a form control has focus (so a slash typed into
 * a box or a <select> still types), and with any modifier held, so browser
 * shortcuts are untouched. It prefers the empty side, otherwise the first box,
 * and selects the contents so a re-pick overtypes instead of appending.
 * The guard keeps the module importable outside a browser (the unit tests load
 * it under Bun, where the document stub has no addEventListener). */
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""))) return;
    const a = document.getElementById("input-a");
    const b = document.getElementById("input-b");
    if (!a || !b) return;
    const box = !a.value.trim() ? a : !b.value.trim() ? b : a;
    e.preventDefault();
    box.focus();
    if (typeof box.select === "function") box.select();
  });
}

/* "?" — Shift plus the same key — is the conventional help key, and the
 * arena's shortcuts are otherwise discoverable only one tooltip at a time.
 * One more delegated keydown on the document answers with a toast naming
 * them: "/" jumps to the empty fighter box, Esc clears that box (or
 * dismisses whatever is on screen, this toast included), the arrows and
 * Enter walk and take a suggestion. The same guards as "/" apply — the key
 * is ignored while a form control has focus (so a "?" typed into a search
 * box still types) and with any modifier held — plus the Bun import guard
 * that keeps the module loadable where the document stub has no
 * addEventListener. The toast is role=status, so a screen reader hears the
 * list too, and the Esc-dismiss wired at its creation covers this one.
 *
 * A held Shift+/ auto-repeats the keydown several times a second, and every
 * repeat re-ran showToast: the innerHTML was rebuilt and the invisible
 * trailing space flipped on each pass, so the polite live region saw a
 * changed string and re-announced the whole shortcut list over and over for
 * as long as the key stayed held. The guard is the one "/" and the floater
 * keys already carry — only the first press of a hold acts. */
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("keydown", (e) => {
    // An IME composition in progress owns its keystrokes: "?" typed mid-composition
    // must not pop the shortcut toast over a half-built name.
    if (e.key !== "?" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.isComposing) return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""))) return;
    e.preventDefault();
    // The same key that opened the list closes it again. "?" was a one-way
    // door: a reader who tapped it out of curiosity - or who dismissed the
    // list with a stray click and wanted it back - had only Esc or the toast's
    // nine-second lease to get rid of a panel covering the fighter boxes,
    // while every other shortcut in the arena toggles. Identify the help toast
    // by its own opening words rather than by a flag, so a toast that replaced
    // it in the meantime (the copy confirmation, a pick reminder) is never
    // hidden by a key that means "show the shortcuts".
    const open = document.getElementById("arena-toast");
    if (open && !open.hidden && open.classList.contains("show") &&
        open.textContent.trim().startsWith("Keyboard shortcuts")) {
      hideToast(open);
      return;
    }
    // The help toast now names the full document-level key set the floater
    // advertises state by state — F resolve, S/W swap, R roll, M rematch,
    // C copy, N new — beside the search-box keys, so "?" stays the one place
    // a reader sees every shortcut at once instead of a four-item list that
    // predated the rest. The longer list gets a longer lease than the
    // four-item toast carried, so a slower reader is not timed out of it.
    showToast(
      "Keyboard shortcuts — <strong>/</strong> or <strong>Ctrl/Cmd+K</strong> jump to the empty fighter box · <strong>Arrow keys</strong> walk the suggestions · <strong>Enter</strong> take the highlighted pick · <strong>F</strong> resolve the ready duel or fill the open slot · <strong>S</strong>/<strong>W</strong> swap the sides · <strong>R</strong> roll a random matchup · <strong>M</strong> rematch the settled duel · <strong>C</strong> copy the duel link · <strong>N</strong> start a new duel · <strong>Esc</strong> clear the box or dismiss this. <strong>T</strong> folds or unfolds the tale of the tape",
      12000,
    );
  });
}

/* The "/" shortcut wired above is invisible until a reader is told it exists:
   a keyboard reader who never tries the key, and a screen-reader reader who is
   never announced it, both reach the first box by Tab alone. Name the shortcut
   on both search boxes and give sighted readers the same hint as a tooltip,
   the way the guide's search box already does. Purely additive: anything the
   markup already sets wins, and the guards keep the module importable outside
   a browser (the unit tests load it under Bun, where the document stub may be
   missing pieces). */
/* The "?" toast names two keys that reach the fighter boxes, but the hint on
   the boxes themselves only carried "/": a screen-reader reader was never told
   that the Ctrl/Cmd+K they already know from every other search box works here
   (it is wired in main.js), and the tooltip hid it from sighted readers too.
   aria-keyshortcuts takes a space-separated list, so both keys fit in the one
   attribute; the title names them the same way. Purely additive: anything the
   markup already sets wins, and the guards keep the module importable outside
   a browser (the unit tests load it under Bun, where the document stub may be
   missing pieces). */
const BOX_SHORTCUTS = "/ Control+K Meta+K";
const BOX_TITLE = "Search warriors (press / or Ctrl/Cmd+K to jump here; Esc cancels)";
function markSlashShortcut() {
  if (typeof document === "undefined" || typeof document.getElementById !== "function") return;
  for (const id of ["input-a", "input-b"]) {
    const box = document.getElementById(id);
    if (!box || typeof box.setAttribute !== "function") continue;
    if (!box.getAttribute("aria-keyshortcuts")) box.setAttribute("aria-keyshortcuts", BOX_SHORTCUTS);
    if (!box.title) box.title = BOX_TITLE;
  }
}
markSlashShortcut();
if (typeof document !== "undefined" && typeof document.addEventListener === "function" && document.readyState === "loading") {
  // Boxes rendered after this module loads still get the hint. The pass is
  // idempotent (it only fills what is missing), so the same function serves.
  document.addEventListener("DOMContentLoaded", markSlashShortcut, { once: true });
}
