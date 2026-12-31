// ── Picking a warrior: the search box, the dropdown, the duel cards ───────
import { $, REDUCED, clean, disp, esc, hooks, isEldest, normalize, opponentOf, scrollBehavior, showToast, state, store, UNKNOWN } from "./core.js";

// Mobile keyboards fight a fantasy-name box: iOS autocorrect rewrites
// "Tinuviel" into a dictionary word and auto-capitalises the first letter of a
// name the matcher accepts in any case, and the phone's return key still reads
// "return" on a field that only ever searches. The markup already carries
// autocomplete/spellcheck; these three attributes are the phone-side
// equivalents, applied here so both fighter slots stay in step. A missing slot
// (a trimmed build) is simply skipped.
const tuneSearchKeyboards = () => {
  for (const id of ["input-a", "input-b"]) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.setAttribute("autocorrect", "off");
    el.setAttribute("autocapitalize", "none");
    el.setAttribute("enterkeyhint", "search");
    el.setAttribute("inputmode", "search");
    el.setAttribute("spellcheck", "false");
    el.setAttribute("role", "combobox");
    el.setAttribute("aria-autocomplete", "list");
    el.setAttribute("aria-haspopup", "listbox");
    el.setAttribute("aria-expanded", "false");
    // A combobox that never names its popup leaves a screen-reader user with a
    // box that announces "has popup" and nothing to move to. Point it at this
    // slot's own dropdown when the markup already carries it, and make sure
    // that popup is announced as the listbox its options live in. Both are
    // guarded, one-way additions: a trimmed build with no dropdown, or one
    // that already declares a role, is left exactly as it was.
    const drop = document.getElementById(id.replace("input-", "drop-"));
    if (drop) {
      el.setAttribute("aria-controls", drop.id);
      if (!drop.hasAttribute("role")) drop.setAttribute("role", "listbox");
    }
  }
};
// Module scripts are deferred, so the inputs normally exist already; the guard
// only covers a build that pulls this module in before the markup is parsed.
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tuneSearchKeyboards);
else tuneSearchKeyboards();

// A filled fighter box is a name the reader almost always wants to REPLACE,
// not extend: tabbing (or tapping) back into a slot that already holds a
// picked warrior and typing "g" would append to it ("Gandalfg"), a miss that
// has to be backspaced out before the real query can start. Selecting the
// whole name on focus makes the next keystroke begin a fresh query — the same
// hand-off every other focus hand-off in this module already gives ("select
// any existing text so the next keystroke replaces the query"). One delegated
// focusin listener on the document serves both slots, so there is no per-input
// handler to keep in step and no inline handler to trip the strict CSP.
let selectOnFocusWired = false;
const wireSelectOnFocus = () => {
  if (selectOnFocusWired) return;
  selectOnFocusWired = true;
  document.addEventListener("focusin", (e) => {
    const el = e.target;
    if (!el || (el.id !== "input-a" && el.id !== "input-b")) return;
    const side = el.id === "input-a" ? "a" : "b";
    const picked = state[side];
    // Only when the box holds exactly the picked warrior's name: a half-typed
    // query, an alias the reader is still editing, or an empty box is left
    // alone, so focus never hijacks a name mid-edit. A mouse click lands after
    // focus and places its own caret, so this sticks for keyboard and tap
    // focus only — which is exactly the hand-off that was missing.
    if (!picked || el.value !== picked.name) return;
    try { el.select(); } catch { /* a non-text field cannot be selected */ }
  });
};
wireSelectOnFocus();

// The focus hand-off above deliberately stops short of the pointer: a mouse
// click lands after focus and places its own caret, so a reader who clicked
// into a filled slot to REPLACE the warrior still had to backspace the whole
// name out (or drag across it) before the real query could start. Select the
// picked name on the click as well — but only when the click left a bare
// caret behind: a drag that already selected a range is the reader's own
// choice and is left exactly as it landed. Same gates as the focus hand-off
// (only a box holding exactly the picked warrior's name), and one delegated
// listener on the document, so there is no per-input handler and no inline
// attribute to trip the strict CSP.
let selectOnClickWired = false;
const wireSelectOnClick = () => {
  if (selectOnClickWired) return;
  selectOnClickWired = true;
  // pointerup, not mouseup: it also fires for touch and pen, so a tap on a
  // filled slot selects the name there too and the next keystroke replaces it.
  document.addEventListener("pointerup", (e) => {
    const el = e.target;
    if (!el || (el.id !== "input-a" && el.id !== "input-b")) return;
    const side = el.id === "input-a" ? "a" : "b";
    const picked = state[side];
    if (!picked || el.value !== picked.name) return;
    try {
      // A range the reader dragged out themselves stays theirs.
      if (el.selectionStart !== el.selectionEnd) return;
      el.select();
    } catch { /* a non-text field cannot be selected */ }
  });
};
wireSelectOnClick();

// Keyboard parity with the pointer: tabbing into a filled duelist box selects
// its name, so the next keystroke replaces it just as a click or tap does.
// focusin (not focus) bubbles, so one document listener covers both boxes.
document.addEventListener("focusin", (e) => {
  const el = e.target;
  if (!el || (el.id !== "input-a" && el.id !== "input-b")) return;
  const side = el.id === "input-a" ? "a" : "b";
  const picked = state[side];
  if (!picked || el.value !== picked.name) return;
  try {
    if (el.selectionStart !== el.selectionEnd) return;
    el.select();
  } catch { /* a non-text field cannot be selected */ }
});

// A pasted matchup names BOTH duelists, but the box it lands in can answer
// only one slot: pasting "Gandalf vs Sauron" (copied out of a recap, a post
// or a chat) scored the paste for the first name only — the scorer's
// stopword list drops the "vs" — and the second warrior was stranded in the
// query, to be retyped by hand. Catch the paste before it lands, split it on
// the same joiners the scorer already treats as noise ("vs", "v", "versus",
// "against", "and"), and fill both slots in one gesture. Strict gates keep
// prose safe: exactly two parts, and BOTH halves must resolve to a real
// duellable warrior at prefix strength or better (the same bar the
// auto-pick gate uses) — anything else falls through to the native paste
// untouched, so ordinary names and sentences behave exactly as before. One
// delegated listener on the document serves both boxes: no per-input
// handler, no inline attributes — the strict CSP holds.
let pasteMatchupWired = false;
const wirePasteMatchupFill = () => {
  if (pasteMatchupWired) return;
  pasteMatchupWired = true;
  document.addEventListener("paste", (e) => {
    const el = e.target;
    if (!el || (el.id !== "input-a" && el.id !== "input-b")) return;
    const text =
      (e.clipboardData && e.clipboardData.getData && e.clipboardData.getData("text")) || "";
    // Split on a spaced joiner with an optional trailing period ("Gandalf
    // v. Sauron") — the same forms the scorer's stopword list drops — plus
    // the two joiners readers most often paste out of a recap, a post or a
    // chat that the list never covered: an ampersand ("Gandalf & Sauron")
    // and a spaced dash ("Gandalf - Sauron", "Gandalf — Sauron"). Neither
    // can occur inside a warrior's name, and the two-halves gate below
    // still demands that BOTH sides resolve to a real duellable warrior at
    // prefix strength, so "Gandalf & friends" and other prose keep falling
    // through to the native paste exactly as before.
    // A comma is the other joiner readers paste out of a list, a forum post or
    // a chat ("Gandalf, Sauron"), and the glued form ("Gandalf,Sauron") is the
    // case the scorer already has to split by hand — so the same two-halves
    // gate below now answers it too. It cannot occur inside a warrior's name,
    // and a three-name list still splits into three parts and falls through
    // to the native paste exactly as before.
    // A slash is the glued joiner readers paste out of a matchup graphic, a
    // bracket post or a forum signature ("Gandalf/Sauron"), and like the comma
    // above it needs no surrounding spaces to count — so it rides the same
    // alternative. No warrior's name carries one, and the two-halves gate
    // below still demands that BOTH sides resolve to a real duellable warrior
    // at prefix strength, so anything else (a path, a URL fragment, prose)
    // falls through to the native paste exactly as before.
    // A pipe or multiplication sign is the other glued joiner readers paste
    // out of a table, bracket graphic or matchup post ("Gandalf | Sauron",
    // "Gandalf×Sauron"); neither can appear in a warrior's name, and the
    // two-halves prefix gate below keeps unrelated text falling through to the
    // native paste untouched.
    // A spaced "x" is the ASCII cousin of the multiplication sign readers paste
    // out of matchup posts and chats ("Gandalf x Sauron"); no warrior's name
    // contains a standalone "x", and the two-halves prefix gate below keeps
    // unrelated prose falling through to the native paste untouched.
    const parts = text.trim().split(/\s+(?:vs\.?|versus|against|and|v|x|&|-|–|—)\.?\s+|\s*[,/|×]\s*/i);
    if (parts.length !== 2) return;
    const [rawA, rawB] = parts;
    // Both halves must name a real duellable warrior, or the paste is prose:
    // the gate mirrors topScore's own auto-pick honesty, so a one-sided paste
    // ("Sauron and friends") or a merely-wordy one never hijacks the box.
    if (topScore(rawA) < 85 || topScore(rawB) < 85) return;
    const first = searchRoster(rawA).find((c) => c.duellable !== false);
    const second = searchRoster(rawB).find((c) => c.duellable !== false);
    // A trimmed build's index can disagree with the score gate; if either
    // half cannot actually be picked, let the native paste run untouched
    // rather than swallowing the reader's text into a half-filled duel.
    if (!first || !second) return;
    // We own this paste now: the two boxes show the two names instead of one
    // box wearing the whole glued query.
    e.preventDefault();
    const side = el.id === "input-a" ? "a" : "b";
    const otherSide = side === "a" ? "b" : "a";
    pick(side, first, { setInput: true });
    // Fill the other side only when it is open and the two names really are
    // two warriors: never clobber a settled slot, and never stage a
    // self-duel (two aliases of one fighter, "Gandalf vs Mithrandir").
    if (!state[otherSide] && second.slug !== first.slug) {
      pick(otherSide, second, { setInput: true });
    }
    // The same hand-off a suggestion pick gives: when the paste filled the
    // whole duel, hand the keys to Resolve so Space/Enter starts it
    // immediately. A one-sided fill leaves focus where pick put it — the
    // open box is the next keystroke's destination.
    if (state.a && state.b) {
      const btn = $("fight-btn");
      if (btn && !btn.disabled) {
        btn.focus({ preventScroll: true });
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // Match the F-key hand-off in main.js: a brief outline pulse signals
        // to pointer and touch readers that both slots filled and Resolve is
        // ready to run, skipped under reduced motion.
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          btn.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
      }
    }
  });
};
wirePasteMatchupFill();

/** Marker matched fragments of `text` with `<mark>` so a name like “Tironwe” lights up inside
 *  “Luthien Tinuviel” as the user types — one pass per option, no RegExp recompile. */
const RE_NON_ALPHANUM = /[^a-z0-9]+/g;
const RE_COMBINING = /[\u0300-\u036f]/g;
// Per-codepoint accent strip ("é" → "e"): one source char to one output
// char, so <mark> slice indexes stay aligned with the original display
// text while still accepting the accent-free spellings the scorer (core's
// normalize) already matches — typing "eomer" highlights "Éomer" instead
// of leaving a hit unmarked.
// The accent-stripped form of a single codepoint depends only on that
// codepoint, so memoize it: names reuse the same few accented letters on
// every keystroke, and the old per-char normalize("NFD") paid O(n) string
// work for each of the O(n) chars — one O(n²) pass per mark() call.
const alignedChar = new Map();
const alignedCharOf = (ch) => {
  let m = alignedChar.get(ch);
  if (m === undefined) {
    m = ch.normalize("NFD").replace(RE_COMBINING, "").toLowerCase();
    alignedChar.set(ch, m);
  }
  return m;
};
const alignedNorm = (s) => [...s].map(alignedCharOf).join("");
function mark(text, query) {
  if (!query) return esc(text);
  const q = alignedNorm(text);
  // Hoist the RegExp out of the hot loop — compiled once, reused per call.
  RE_NON_ALPHANUM.lastIndex = 0;
  const p = alignedNorm(String(query)).replace(RE_NON_ALPHANUM, " ");
  if (!p) return esc(text);
  // Split the query into segments once, not once per character of the name,
  // so multi-word searches over long display names don't re-allocate the
  // segment array on every iteration of the scan loop.
  const segs = p.split(/[\s]+/).filter(Boolean);
  let out = "";
  let i = 0;
  while (i < text.length) {
    let hit = null;
    for (const seg of segs) {
      const j = q.indexOf(seg, i);
      if (j !== -1 && (!hit || j < hit[0])) hit = [j, seg.length];
    }
    if (hit) {
      out += esc(text.slice(i, hit[0]));
      out += `<mark>${esc(text.slice(hit[0], hit[0] + hit[1]))}</mark>`;
      i = hit[0] + hit[1];
    } else {
      // hit null means no segment occurs at or after i — every later
      // iteration would stay null too, so append the tail in one pass
      // instead of one O(n²) string concat per character.
      out += esc(text.slice(i));
      break;
    }
  }
  return out;
}

// Folk of the Red Book are searchable but have no duel record: the books
// never showed how strong they are, so there is nothing behind their ⚡.
// The dropdown's power reads the same way the leaderboard's row does: one
// decimal, never the raw float the roster happens to carry. A row whose power
// is missing or non-numeric (a trimmed build, a stale cached roster) shows the
// unknown mark instead of printing "⚡ undefined" into the suggestion list.
const powerLabel = (c) => {
  if (c.duellable === false) return `no duel record (Red Book)`;
  if (isEldest(c)) return `⚡ ${UNKNOWN}`;
  const p = c.power == null || c.power === "" ? NaN : Number(c.power);
  return `⚡ ${Number.isFinite(p) ? p.toFixed(1) : UNKNOWN}`;
};
import { searchRoster, topScore } from "./search.js";
import { clearResult } from "./fight.js";
import { updateCenter } from "./tape.js";

const opts = { a: [], b: [] };
const activeIdx = { a: -1, b: -1 };
let searchShortcutWired = false;

// A clickable "closest match" suggestion picks in place instead of reloading
// the whole page through the shared-URL door: one delegated listener on the
// document handles every suggestion link (no per-link onclick, no inline
// handlers, so the strict CSP still holds), and a stray typo is one click from
// a clean, state-preserving pick. The link keeps its href as the no-JS door.
function wireSuggestionLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest("a.sug") : null;
    if (!a) return;
    const slug = a.dataset.slug;
    const side = a.dataset.side;
    if (!slug || (side !== "a" && side !== "b")) return;
    // A modified click (Ctrl/Cmd/Shift/Alt) or a non-primary button is the
    // reader asking for a new tab or window: let the link's own href carry it
    // instead of swallowing the click into an in-place pick, so a suggestion
    // can be opened alongside the duel rather than replacing it. A plain click
    // — and Enter on the focused link, which reports no modifiers — still picks
    // in place. Without JS the href door covers every case anyway.
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const c = store.bySlug.get(slug);
    // A slug that left the roster (a reseed or a trimmed build) cannot be
    // picked in place: don't swallow the click, let the link's own
    // ?<side>=<slug> door navigate so prefill can report the miss instead
    // of a dead, do-nothing control.
    if (!c) return;
    e.preventDefault();
    pick(side, c, { setInput: true });
    // Only hand the keys off when the pick actually landed on this side:
    // a non-duellable or conflicting pick resets its own slot and owns the
    // focus handoff (back onto this side's input, next to the message that
    // explains the refusal), so the generic hand-off below would steal focus
    // away from that message and strand the reader on a foreign field.
    if (state[side]?.slug !== c.slug) return;
    // After the suggestion pick, hand the keys to the next real action:
    // if the other slot is already filled, focus Resolve so Space/Enter starts
    // the duel immediately; otherwise focus the open side's input so the
    // reader is one keystroke from naming the opponent. Select any existing
    // text so the next keystroke replaces the query — the same hand-off the
    // "/" shortcut gives.
    const otherSide = side === "a" ? "b" : "a";
    if (state[otherSide]) {
      const btn = $("fight-btn");
      if (btn && !btn.disabled) {
        btn.focus({ preventScroll: true });
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // The just-picked side's status line (a ready hint or a corrected
        // matchup) can sit just off-screen on a long, settled page: bring it
        // into view too — the same guard the other hand-off branches apply — so
        // the reader sees the field is ready on the side they just picked, not
        // only the now-armed Resolve button holding the hands.
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // The same visible hand-off prefill's focusResolve gives on a settled
        // page: when "nearest" did not move the button into a new position, a
        // brief outline pulse draws the mouse user's eye to Resolve — a
        // keyboard reader already has the focus ring, but a mouse user who
        // just clicked a suggestion link would not otherwise notice the move.
        // Skipped under reduced motion, where the focus ring already carries
        // the cue — matching the guard the tape module's armed-edge pulse uses.
        if (!REDUCED) {
          // The pulse rides the shared --focus-width token instead of a free
          // 2px, so a focus-width refresh re-tunes this hand-off pulse beside
          // every other ring in the arena, one source.
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          btn.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
      }
      else {
        // Resolve not yet armed (a duel is mid-resolve or the board is still
        // settling): hand the keys back to the side the user just picked so
        // they are not stranded on the suggestion link with no next action.
        const input = $(`input-${side}`);
        if (input) {
          input.focus({ preventScroll: true });
          input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          // Select the just-picked name so the next keystroke replaces it
          // instead of appending — the same hand-off every other fallback in
          // the module gives a reader parked on a filled box.
          input.select();
          // The side's status line (a miss message, a ready hint, or the
          // just-corrected matchup) can sit just off-screen on a long, settled
          // page: bring it into view too, the same guard the rejected-pick
          // path applies next to its input focus.
          document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        }
      }
    } else {
      const otherInput = $(`input-${otherSide}`);
      if (otherInput) {
        otherInput.focus({ preventScroll: true });
        otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        otherInput.select();
        // The just-filled side's status line (its ready hint or the confirmation
        // a pick left behind) can sit just off-screen on a long, settled page:
        // bring it into view too, the same guard the filled-other-side branch
        // above applies, so the reader sees the field is ready on the side they
        // just picked, not only the now-empty box holding the hands.
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireSuggestionLinks, { once: true });
else wireSuggestionLinks();

// ── "/" jumps straight to a fighter box from anywhere on the page ──
// Typing a name is the first thing most readers do here, yet reaching the box
// costs a mouse trip (or a Tab run past the header links) every single time.
// A bare "/" — the quick-find key many sites train people to expect — hands
// focus to the first box still waiting for a name, falling back to the first
// box once both are filled. Delegated on the document like the other arena
// shortcuts, so there is no per-input handler and no inline attribute; it
// stays silent while the reader is typing in a field, so a query that really
// contains "/" still types through untouched.
function wireQuickFocus() {
  // Advertise the "/" shortcut on both fighter boxes so screen-reader and
  // keyboard users can discover it without reading the docs. Set from JS, so
  // the markup stays free of inline attributes.
  for (const id of ["input-a", "input-b"]) {
    const box = $(id);
    if (!box) continue;
    if (!box.hasAttribute("aria-keyshortcuts")) box.setAttribute("aria-keyshortcuts", "/");
    // Mobile keyboards show a "search" return key instead of "Enter", so a
    // reader on a phone sees that the box searches as they type — the same
    // touch the guide's header box carries.
    if (!box.hasAttribute("enterkeyhint")) box.setAttribute("enterkeyhint", "search");
    // Sighted readers get the shortcut as a tooltip (it is invisible otherwise
    // on a box with only a placeholder), matching the guide box's hint. Only
    // fills in a title the markup does not already set.
    if (!box.title) box.title = "Search fighters (press / to jump here; Esc clears)";
    // Keep the browser's own autofill history out of the fighter boxes: its
    // dropdown paints straight over the arena's fuzzy-match list and swallows
    // the Enter that was meant for a match, so a reader who once typed a name
    // sees a browser suggestion covering the warriors they were choosing
    // between. Spellcheck underlines warrior names as misspellings too, and
    // the box is a search field, not prose. Both are set only when the markup
    // has not already spoken for them.
    if (!box.hasAttribute("autocomplete")) box.setAttribute("autocomplete", "off");
    if (!box.hasAttribute("spellcheck")) box.setAttribute("spellcheck", "false");
  }
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const t = e.target;
    const a = $("input-a");
    const b = $("input-b");
    // The reader's hands may already be parked in one fighter box: when the
    // other box is still waiting for a name, the same "/" that quick-focuses
    // from anywhere now jumps across to it instead of typing a character no
    // warrior name or alias ever contains — one stroke from naming the rival
    // without a mouse trip. Both boxes filled, the slash types through
    // untouched (nothing to hand focus to yet, and it costs nothing to type).
    if (t && (t.id === "input-a" || t.id === "input-b")) {
      const other = t.id === "input-a" ? b : a;
      if (other && !other.value.trim()) {
        e.preventDefault();
        other.focus({ preventScroll: true });
        other.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (typeof other.select === "function") other.select();
        return;
      }
      // The rival slot already holds a name and this one is still waiting:
      // a slash can never be part of any warrior name or alias, so typing it
      // here only glues the box — swallow it and re-select the empty field,
      // so the reader's hands stay exactly where the next name will be typed
      // instead of landing a stray character in the slot to be named.
      if (other && !t.value.trim() && other.value.trim()) {
        e.preventDefault();
        t.focus({ preventScroll: true });
        t.select();
        return;
      }
      // Both boxes settled while the hands are still parked in one: give the
      // same handoff the document-level path offers from anywhere - arm the
      // enabled Resolve button one stroke from the fight instead of typing a
      // "/" (no warrior name or alias contains one) into a settled query.
      if (other && t.value.trim() && other.value.trim()) {
        const btn = $("fight-btn");
        // A resolving duel locks Resolve (state.resolving disables it): the
        // "/" has no next action to hand off to while the board settles —
        // but unlike the S-swap's inert path it previously just typed a
        // slash into a settled name with no cue at all. Mirror the tape's
        // S shortcut: swallow the key and point at the locked button, so
        // the reader sees the wait instead of the key dying silently.
        if (btn && !btn.disabled) {
          e.preventDefault();
          btn.focus({ preventScroll: true });
          btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        } else if (btn) {
          // A trimmed build with no Resolve button keeps the slash free:
          // nothing to point at, and the character is harmless in a box.
          e.preventDefault();
          btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            btn.animate(
              [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
              { duration: 500, easing: "ease-out" },
            );
          }
        }
      }
      return;
    }
    if (t && (t.isContentEditable || (t.matches && t.matches("input, textarea, select")))) return;
    const target = a && !a.value.trim() ? a : b && !b.value.trim() ? b : a;
    if (!target) return;
    e.preventDefault();
    // Both boxes settled — the only shape that falls through to the first
    // box above is a filled a beside a filled b — the next real action is
    // the duel, not re-editing a warrior's name, so hand "/" to the armed
    // Resolve button instead of selecting the first box: one more keypress
    // from the fight rather than a stray overwrite of a settled name. A
    // disabled Resolve (a duel in flight) keeps the first-box handoff.
    const btn = $("fight-btn");
    const dest = target === a && a.value.trim() && b && b.value.trim() && btn && !btn.disabled ? btn : target;
    dest.focus({ preventScroll: true });
    dest.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    if (typeof dest.select === "function") dest.select();
    // When the hand-off lands on the Resolve button, a brief outline pulse makes
    // the "/" move visible to a mouse user — a focus on an already-visible
    // button is otherwise easy to miss — the same cue the other hand-offs in
    // this module give their destination. Skipped under reduced motion, the
    // way the tape's locked-swap pulse is, and riding the shared --focus-width
    // token like every other hand-off pulse in the arena.
    if (dest === btn && !REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireQuickFocus, { once: true });
else wireQuickFocus();

// ── Esc clears the side's box: a reader who typed a miss or a partial name
//    can back out of the field in one keypress instead of selecting-and-
//    deleting. The same handoff the cleared-miss branch gives a few lines
//    down — focus back in the (now empty) input, the clear button and the
//    has-text chrome agree with the empty slot, and the field is brought into
//    view so the reader sees exactly where the hands landed. One delegated
//    listener on the document covers both boxes (no per-input onkeydown, no
//    inline handlers, so the strict CSP still holds).
function wireEscapeClear() {
  document.addEventListener("keydown", (e) => {
    // An Escape pressed while an IME is composing belongs to the composition: it cancels the half-built name, and clearing the box underneath it would drop the reader text on the floor. The arena slash and Ctrl+K shortcuts guard the same way.
    if (e.key !== "Escape" || e.isComposing) return;
    const input = e.target;
    if (!input || !input.matches || !input.matches("input[id^='input-']")) return;
    const side = input.id === "input-a" ? "a" : "b";
    e.preventDefault();
    // An open search dropdown (a partial name still on screen) must close too:
    // previously Escape only cleared the typed text, leaving the result list
    // open underneath — one more stray tap to dismiss. Close it first, so the
    // same keypress that cancels the field also cancels the pick it surfaced.
    // Escape backs out one step at a time, the way a reader expects: the first
    // press dismisses an open result list and leaves the typed name in the box,
    // a second press clears the box itself. Wiping the query along with the
    // list forced anyone who only wanted the list out of the way — to read the
    // page, or to re-check a spelling — to retype the whole name. An open
    // browse list over an already-empty box has nothing to preserve, so it
    // keeps the old single-press behaviour.
    const typedNow = input.value;
    const listOpen = !!document.getElementById(`drop-${side}`)?.querySelector(".opt")
      || input.getAttribute("aria-expanded") === "true";
    if (listOpen && typedNow.trim()) {
      closeDrop(side);
      activeIdx[side] = -1;
      const status = document.getElementById(`search-status-${side}`);
      // closeDrop blanks the result line; say plainly what the next Escape does
      // so the two-step hand-off explains itself instead of reading as a dead key.
      if (status) status.textContent = "List closed — press Esc again to clear the box.";
      // A debounced search from the last keystroke can land just after this
      // Escape and re-open the list the reader just dismissed: close once more
      // after that window, but only while the query is unchanged — a keystroke
      // typed since means the reader is searching again and owns the list.
      setTimeout(() => {
        if (input.value === typedNow && activeIdx[side] === -1 && document.getElementById(`drop-${side}`)?.querySelector(".opt")) closeDrop(side);
      }, 120);
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    closeDrop(side);
    // A stale arrow-key highlight must not survive the escape: if the
    // dropdown's index survived, the next arrow press would re-open the list
    // on a hidden row. Reset it so the hands land on a clean box.
    activeIdx[side] = -1;
    // The status line must agree with the blank box on every Escape, not
    // only on a typed-text clear: a reader who backs out of an open browse
    // or a standing miss message with an already-empty input would otherwise
    // read a warning that no longer describes anything. A programmatic
    // clear never fires the debounced "input" handler that restores the
    // idle prompt, so reset the line here to the same idle prompt main.js
    // gives a freshly cleared side.
    const status = document.getElementById(`search-status-${side}`);
    // Mirror the backspace-to-empty path in the input handler: when the
    // opponent slot already holds a warrior, the idle prompt names that
    // warrior so the reader knows exactly who to face next.
    const opp = state[side === "a" ? "b" : "a"];
    const idlePrompt = opp
      ? `Enter a warrior's name to face ${opp.name}.`
      : "Enter a warrior's name to search.";
    if (input.value) {
      input.value = "";
      const clearBtn = $(`clear-${side}`);
      if (clearBtn) clearBtn.hidden = true;
      input.closest(".searchbox")?.classList.remove("has-text");
      if (status) status.textContent = idlePrompt;
    } else if (status && status.textContent !== idlePrompt) {
      status.textContent = idlePrompt;
    }
    // preventScroll keeps the handoff to one smooth nearest-block scroll:
    // a bare focus() would first jump the page to the input, and the
    // explicit scrollIntoView below would then scroll it back — a visible
    // double-jump on a long, settled page. Re-select the (now empty) field so
    // the next keystroke types a corrected name, not appends to a stale one.
    input.focus({ preventScroll: true });
    input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    input.select();
    // The same brief outline pulse every other hand-off in the arena gives
    // ("/", "f", "1"/"2", swap): an Esc that clears a box can land on a field
    // at the very edge of the viewport, and without the pulse a sighted reader
    // gets no on-screen confirmation the keystroke cleared anything — the text
    // just vanishes. Skipped under reduced motion, like every other pulse
    // here, and it rides the shared --focus-width token so a focus-width
    // refresh re-tunes it beside every other ring.
    if (!REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      input.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
    // The side's status line (a miss message, a stand-in hint, or the
    // just-corrected matchup) can sit just off-screen on a long, settled
    // page: bring it into view too, the same guard the rejected-pick path
    // in pick() applies next to its input focus.
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireEscapeClear, { once: true });
else wireEscapeClear();

// ── Clicking outside a fighter's open list closes it ──────────────────────
// A reader who changes their mind about a search — or who just wants the
// results out of the way — has to hunt for Escape or pick a match to make an
// open dropdown go away today. Dismissing it on a click anywhere else on the
// page is the behaviour every autocomplete on the web does, and it costs no
// keys. One delegated listener on the document serves both slots (no
// per-input handler, no inline attribute, so the strict CSP still holds). A
// click that lands on a slot's own input or result list is left to that slot's
// existing pick / escape / clear doors, so this can only ever close a list the
// reader has stepped away from. closeDrop is idempotent, so a list already
// closed is simply left alone.
let clickOutsideCloseWired = false;
const wireClickOutsideClose = () => {
  if (clickOutsideCloseWired) return;
  clickOutsideCloseWired = true;
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("#input-a, #drop-a, #input-b, #drop-b")) return;
    for (const s of ["a", "b"]) {
      const drop = $(`drop-${s}`);
      if (drop && drop.innerHTML) closeDrop(s);
    }
  });
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireClickOutsideClose, { once: true });
else wireClickOutsideClose();

/* When the closest match differs from the typed name only by alias, name the
   alias the user actually typed — e.g. "Morgoth" → "Melkor — also known as
   morgoth" — so a hit that reads as a miss is not one. */
const aliasHint = (c, q) => {
  const qc = clean(normalize(q));
  if (!qc) return "";
  const part = (c.aliases || "").split(",").map((t) => t.trim()).find((t) => disp(t) && clean(normalize(t)) === qc);
  return part ? ` — also known as <mark>${esc(part)}</mark>` : "";
};

export function pick(side, c, { setInput = false, quiet = false } = {}) {
  // Dropdown/Enter passes the lean search-index entry; always upgrade to the
  // full roster record so stats, age and blurb are present.
  const full = store.bySlug.get(c.slug);
  if (full) c = full;
  // Folk of the Red Book are searchable but not duellable — the books never
  // showed their strength, so the arena refuses them here, with the reason.
  if (c.duellable === false) {
    closeDrop(side);
    const searchStatus = document.getElementById(`search-status-${side}`);
    const msg =
      `There is not enough info about ${esc(c.name)}'s strength to fight — ` +
      `<a href="/guide/character/${c.slug}">read their page in the Red Book</a> instead, ` +
      `or type a different warrior's name to keep searching.`;
    // Keep the screen-reader status for accessibility.
    if (searchStatus) searchStatus.innerHTML = msg;
    // Also show a visible toast so sighted users see the reason.
    showToast(msg, 4000);
    // Reset the slot on both doors (typed pick and dropdown click): a name
    // that cannot fight should never look filled in the search box, so the
    // clear button and the has-text chrome agree with the empty slot either
    // way, and the keys land back in the input, one keystroke from a valid
    // name instead of stranded on a dead pick.
    {
      const input = $(`input-${side}`);
      if (input) {
        input.value = "";
        const clearBtn = $(`clear-${side}`);
        if (clearBtn) clearBtn.hidden = true;
        input.closest(".searchbox")?.classList.remove("has-text");
        // preventScroll keeps the handoff to one smooth nearest-block scroll:
        // a bare focus() would first jump the page to the input, and the
        // explicit scrollIntoView below would then scroll it back — a visible
        // double-jump on a long settled page.
        input.focus({ preventScroll: true });
        input.select();
        // A mouse pick deep in the list can leave the box off-screen; bring
        // it into view so the user sees exactly where the hands landed.
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // The refusal line names the remedy (read the Red Book page or retype)
        // — "nearest" on the input alone can leave that status just off-screen,
        // so bring it into view too: the reader sees the why, not just an
        // emptied field.
        document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
    return;
  }
  // A warrior cannot stand on both sides of the duel. The dropdown already
  // hides the opponent, so this guards the other doors in — Enter on a stale
  // list, and a hand-edited or shared ?a=&b= URL naming the same fighter twice.
  const opponent = opponentOf(side);
  if (opponent && opponent.slug === c.slug) {
    closeDrop(side);
    {
      const inp = $(`input-${side}`);
      inp.value = state[side] ? state[side].name : "";
      const clr = $(`clear-${side}`);
      if (clr) clr.hidden = !state[side];
      inp.closest(".searchbox")?.classList.toggle("has-text", Boolean(state[side]));
    }
    const searchStatus = document.getElementById(`search-status-${side}`);
    if (searchStatus)
      searchStatus.textContent =
        `${opponent.name} is already in the other slot. Choose a different warrior, ` +
        `or clear this slot to start over.`;
    const inp = $(`input-${side}`);
    // Hand off the same way a rejected pick does: select the name the slot
    // already holds so the next keystroke replaces it instead of appending,
    // and bring the box into view in case the conflict was reached from a
    // stale dropdown on a long page — focus is never left stranded.
    // preventScroll keeps the handoff to one smooth nearest-block scroll: a
    // bare focus() would first jump the page to the input and the explicit
    // scrollIntoView below would scroll it back — a visible double-jump on a
    // long settled page, the same guard the rejected-pick paths use.
    inp.focus({ preventScroll: true });
    inp.select();
    inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // The conflict line explains the remedy (choose another, or clear the slot):
    // the same guard the rejected-pick paths apply — on a long, settled page the
    // status can sit just off-screen, so bring it into view beside the input.
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  // A valid pick — from the dropdown, Enter, or a hand-entered exact match —
  // reflects the chosen warrior in the box so the input, the clear button and
  // the duel card all read the same name instead of the stale typed query that
  // started the search. (No-op and opponent-conflict picks returned above.)
  {
    const input = $(`input-${side}`);
    input.value = c.name;
    const clearBtn = $(`clear-${side}`);
    const searchbox = input.closest(".searchbox");
    if (clearBtn) clearBtn.hidden = false;
    if (searchbox) searchbox.classList.add("has-text");
    // A valid pick supersedes any earlier miss message on this side: clear it so
    // a stale "no warrior named …" hint doesn't linger under the now-committed
    // name and read as a warning about a warrior that is in fact picked.
    const status = document.getElementById(`search-status-${side}`);
    if (status) status.innerHTML = "";
  }

  closeDrop(side);
  // A warrior cannot be picked twice on the same side — treat it as a no-op.
  if (state[side] && state[side].slug === c.slug) {
    // Re-picking the same warrior is a no-op — say so instead of leaving
    // the search status blank.
    const status = document.getElementById(`search-status-${side}`);
    if (status) {
      const bothReady = Boolean(state.a && state.b);
      status.textContent = bothReady
        ? `${c.name} is already on this side. Both warriors are ready — press Space or Enter to start the duel, or swap the sides to reverse the matchup.`
        : `${c.name} is already on this side. Choose the other warrior to continue.`;
    }
    // Same handoff as a fresh pick: when both slots are filled, bring the
    // Resolve button into focus and view so Escape-cancelling a search (or
    // re-confirming a pick) lands the user on the next action instead of
    // leaving focus stranded in the input box. When the other slot is still
    // open, hand the keys there — re-confirming a warrior is a no-op, so the
    // next real action is choosing the opponent, one keystroke away.
    if (state.a && state.b) {
      const btn = $("fight-btn");
      if (btn && !btn.disabled) { btn.focus({ preventScroll: true }); btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() }); }
      else {
        // A disabled Resolve button (a mirror duel staged programmatically)
        // would swallow focus() as a silent no-op; hand the keys back to the
        // slot that was just re-confirmed so the next real action is one
        // keystroke away instead of leaving focus stranded.
        const inp = $(`input-${side}`);
        inp?.focus({ preventScroll: true });
        // A mouse re-confirm deep in the dropdown can leave the box off-screen;
        // bring it into view so the user sees where the hands landed, matching
        // the enabled-Resolve path's scroll handoff.
        inp?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    } else {
      const other = side === "a" ? "b" : "a";
      const otherInput = $(`input-${other}`);
      if (otherInput) {
        // Same handoff shape as the fresh-pick and suggestion paths: focus
        // without scrolling, then one explicit nearest-block scroll — a bare
        // focus() plus scrollIntoView double-jumps the page on a long, settled
        // arena.
        otherInput.focus({ preventScroll: true });
        otherInput.select();
        otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
    return;
  }
  if (!quiet) clearResult();
  state[side] = c;
  const clearBtn = $(`clear-${side}`);
  if (clearBtn) {
    clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter`);
    // Mirror the label as a hover tooltip so a mouse reader sees what × will clear.
    clearBtn.title = `Clear ${side === "a" ? "first" : "second"} fighter`;
  }
  const searchStatus = document.getElementById(`search-status-${side}`);
  if (searchStatus) {
    const bothReady = Boolean(state.a && state.b);
    const fightBtn = $("fight-btn");
    // Promise the focus handoff only when it actually happens: a disabled
    // Resolve button (a mirror duel staged programmatically) swallows
    // focus(), so a both-ready line claiming "in focus" would lie to the
    // reader — the same honesty guard the swap flow applies to its handoff.
    searchStatus.textContent = bothReady
      ? `${c.name} selected. Both warriors are ready — ${fightBtn && !fightBtn.disabled ? "the Resolve button is in focus; " : ""}press Space or Enter to start the duel.`
      : `${c.name} selected. Choose the other warrior to continue.`;
    // The status line promises the Resolve button "is in focus": make it so.
    // Landing the user on the next action — the same philosophy as the
    // history-replay flow — instead of a silent focus stranded in the box.
    if (bothReady) {
      if (fightBtn && !fightBtn.disabled) { fightBtn.focus({ preventScroll: true }); fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() }); }
      else $(`input-${side}`)?.focus({ preventScroll: true });
    }
  }
  renderCard(side, c);
  updateCenter();
  syncUrl();
  advanceFocus(side);
}

/* After a warrior is chosen, put the hands where the work continues: the
   other slot, if it is still empty. Keyboard users keep the caret where they
   left it; only the mouse-pick hands over the baton. */
function advanceFocus(side) {
  const other = side === "a" ? "b" : "a";
  if (!state[other]) {
    const otherInput = $(`input-${other}`);
    if (!otherInput) return;
    // preventScroll keeps the handoff to one smooth nearest-block scroll: a
    // bare focus() would first jump the page to the input and the explicit
    // scrollIntoView below would scroll it back — the same double-jump guard
    // the other focus handoffs in this module apply.
    otherInput.focus({ preventScroll: true });
    otherInput.select();
    // A mouse pick on a long page can leave the next open slot off-screen;
    // bring it into view so the user sees exactly where the hands went.
    otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  // Both sides are ready: put the user at the action that resolves the duel.
  // preventScroll keeps a long page from jumping; scrollIntoView brings it
  // into view gently instead.
  const fightBtn = $("fight-btn");
  // A disabled Resolve button (a mirror duel staged programmatically) would
  // swallow focus() as a silent no-op and strand the user; leave them where
  // the keyboard shortcut already points instead — same guard pick() applies
  // to its both-ready status handoff.
  if (fightBtn.disabled) {
    // A disabled Resolve button (a mirror duel staged programmatically) would
    // swallow focus() as a silent no-op and strand the reader on the just-closed
    // dropdown; hand the keys back to the slot they just filled instead, so the
    // next action (editing or swapping that warrior) is one keystroke away. A
    // mouse pick deep in a dropdown can leave that box off-screen on a long
    // page, so bring it into view — the same scroll the pick() path applies
    // to its disabled-Resolve handoff before handing focus over.
    const inp = $(`input-${side}`);
    inp?.focus({ preventScroll: true });
    inp?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    return;
  }
  fightBtn.focus({ preventScroll: true });
  fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
}

export function renderCard(side, c) {
  const card = $(`card-${side}`);
  card.hidden = false;
  card.classList.remove("victorious", "defeated");
  // Reset animation state so each pick replays the pulse.
  card.style.animationName = "none";
  void card.offsetHeight; // force reflow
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
  $(`meta-${side}`).textContent = isEldest(c)
    ? `${UNKNOWN} · ${c.faction} · age ${UNKNOWN}`
    : `${c.kind ?? c.species} · ${c.faction} · age ${fmtAge(c.age ?? "—")}`;
  const akas = (c.aliases || "").split(",").map((t) => t.trim()).filter(disp).slice(0, 4);
  $(`akas-${side}`).textContent = akas.length ? `aka ${akas.join(" · ")}` : "";
  $(`blurb-${side}`).textContent = c.blurb || "";
  const gl = $(`guide-${side}`);
  if (gl) gl.href = `/guide/character/${c.slug}`;
  $(`power-${side}`).textContent = powerLabel(c);
}

/* ── Swap sides: the same duel, read the other way round ── */
export function swapSides() {
  const a = state.a;
  const b = state.b;
  if (!a || !b) return false;
  clearResult();
  state.a = b;
  state.b = a;
  // Any dropdown still open on either side lists options scored against the
  // pre-swap lineup (the exclusion list is now stale); close both so arrows
  // and Enter reach fresh matches, and reset their aria state to match.
  closeDrop("a");
  closeDrop("b");
  // Hoisted above the loop so the per-side status lines can report honestly
  // whether the Resolve button actually receives focus.
  const fightBtn = $("fight-btn");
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
    if (searchStatus) {
      // A disabled Resolve button (mirror duel) never receives focus, so only
      // promise "in focus" when it actually will — the same guard advanceFocus
      // applies to its own handoff.
      searchStatus.textContent = fightBtn?.disabled
        ? `${c.name} now stands on this side. Press Space or Enter to start the duel.`
        : `${c.name} now stands on this side. Both warriors are ready — the Resolve button is in focus; press Space or Enter to start the duel.`;
    }
    renderCard(side, c);
  }
  updateCenter();
  syncUrl();
  // Both warriors stand ready after the swap, so hand the keys to the action
  // that resolves the duel — the same philosophy as advanceFocus: for keyboard
  // users a second Enter now starts the fight instead of hunting for it.
  // Guard like advanceFocus does: a swap reached through a path where the
  // Resolve button hasn't wired yet (or is disabled mid-clear) must not
  // crash the swap — the duel is already swapped and visible by then.
  if (fightBtn && !fightBtn.disabled) {
    fightBtn.focus({ preventScroll: true });
    // A swap triggered from the chronicle or leaderboard can leave the
    // Resolve button off-screen; bring it into view the same way
    // advanceFocus does, so the user lands exactly on the next action
    // instead of a blank viewport.
    fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // The same visible hand-off the suggestion-link pick and prefill give
    // when Resolve receives focus: a brief outline pulse draws the mouse
    // user's eye to the button after a click-initiated swap, where the
    // focus ring alone is easy to miss — skipped under reduced motion,
    // matching the guards those hand-offs apply.
    if (!REDUCED) {
      // The pulse rides the shared --focus-width token instead of a free 2px,
      // so a focus-width refresh re-tunes every hand-off pulse beside all the
      // other rings in the arena, one source — matching the suggestion-pick
      // and prefill pulses.
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      fightBtn.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
  } else {
    // A disabled Resolve button swallows focus(); hand the keys to side A's
    // search box the same way the chronicle replays do, so a reader who
    // swapped from the tape or leaderboard is one keystroke from the next
    // real action instead of stranded on the swap trigger.
    const fallback = $("input-a");
    if (fallback) {
      fallback.focus({ preventScroll: true });
      fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      // Select the backfilled name so the next keystroke replaces the stand-in
      // instead of appending to it — the same hand-off prefill, the floater
      // and clearSide already give a reader parked on a search box.
      fallback.select();
    }
  }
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

export function clearSide(side, { focus = true, keepText = false } = {}) {
  state[side] = null;
  const clearBtn = $(`clear-${side}`);
  if (clearBtn) {
    clearBtn.setAttribute("aria-label", `Clear ${side === "a" ? "first" : "second"} fighter search`);
    clearBtn.title = `Clear ${side === "a" ? "first" : "second"} fighter search`;
  }
  $(`card-${side}`).hidden = true;
  $(`hint-${side}`).hidden = false;
  $(`badge-${side}`).hidden = true;
  $(`card-${side}`).classList.remove("victorious", "defeated", "selected");
  clearResult();
  updateCenter();
  syncUrl();
  // The board just lost a slot: the floater may still advertise the
  // ready-board shortcuts from before the clear ("m Rematch" or "f
  // Resolve"), so re-sync it the same way fight.js does after a verdict -
  // it now points at filling the open side instead of a fight that no
  // longer stands.
  hooks.syncFloater?.();
  const searchStatus = document.getElementById(`search-status-${side}`);
  if (searchStatus) {
    const otherSide = side === "a" ? "b" : "a";
    const otherName = state[otherSide] ? state[otherSide].name : null;
    searchStatus.textContent = otherName
      ? `${side === "a" ? "First" : "Second"} fighter cleared. ${otherName} still holds the other slot — search for a new opponent, or clear that side too.`
      : `${side === "a" ? "First" : "Second"} fighter cleared. Search for a warrior to open the chronicle.`;
  }
  const input = $(`input-${side}`);
  if (input) {
    if (!keepText) {
      input.value = '';
      clearBtn.hidden = true;
      const searchbox = input.closest('.searchbox');
      if (searchbox) searchbox.classList.remove('has-text');
    }
    if (focus) {
      // preventScroll keeps the handoff to one smooth nearest-block scroll: a
      // bare focus() would first jump the page to the input and the explicit
      // scrollIntoView below would then scroll it back — the same double-jump
      // guard the rejected-pick paths use.
      input.focus({ preventScroll: true });
      input.select();
      // Clearing the slot hands the keys back to this box; bring it into
      // view so the user sees exactly where the next name goes — the same
      // handoff philosophy as advanceFocus after a mouse pick.
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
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
  if (status && !String(status.textContent).includes("selected")) status.textContent = "";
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
  // A miss is not a dead end: surface the closest fuzzy match as a one-tap
  // pick, so a typo is a single click (or Enter) away instead of a re-typed
  // search. The suggestion joins the option list so arrows and Enter reach it.
  // Excluding the opponent keeps the suggestion a legal pick even when the
  // other slot is already filled — previously a typo with an opponent set
  // showed no "did you mean" at all.
  const closest = (!list.length && query) ? searchRoster(query, opponent?.slug)[0] ?? null : null;
  const status = document.getElementById(`search-status-${side}`);
  if (status) {
    status.textContent = list.length
      ? `${list.length === 1 ? "Match found" : "Matches found"} — click or press Enter to choose${list.length > 1 ? "; arrow keys to browse" : ""}.`
      : closest
        ? `No exact match for that name — did you mean ${closest.name}? Click or press Enter to pick.`
        : opponent
          ? `No warrior found for that name — and ${opponent.name} is already in this duel, so choose a different warrior.`
          : query
            ? "No warriors found — try a shorter name or a different spelling."
            : "No warriors on the board yet — type a name to search.";
  }
  if (!list.length) {
    const none = document.createElement("div");
    if (closest) {
      none.className = "opt";
      none.id = `opt-${side}-closest`;
      none.setAttribute("role", "option");
      none.setAttribute("tabindex", "-1");
      none.setAttribute("aria-selected", "false");
      none.dataset.slug = closest.slug;
      none.dataset.closest = "true";
      // Give the suggestion the same hover & key handling as a regular option,
      // so it highlights on mouseover and Enter/Space pressed on the option
      // itself picks it — not just the input-level Enter.
      none.addEventListener("mouseenter", () => setActive(side, 0));
      none.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick(side, closest, { setInput: true });
          if (state[side] && state[side].slug === closest.slug) advanceFocus(side);
        } else if (e.key === "Escape") {
          // An escaped suggestion returns the keys to the input box and hands
          // the event to its Escape door, which closes the dropdown and either
          // restores the chosen warrior or blanks the slot with the idle prompt.
          e.preventDefault();
          const inp = $(`input-${side}`);
          inp.focus({ preventScroll: true });
          inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
        }
      });
      const faction = closest.faction ? ` · ${esc(closest.faction)}` : "";
      none.innerHTML =
        `<span class="what">did you mean</span>` +
        // Name the alias the user actually typed ("Morgoth" → "Melkor — also
        // known as morgoth") the same way the blur-miss message does, so a hit
        // that reads as a miss is not one.
        `<span class="who">${esc(closest.name)}${aliasHint(closest, query)}</span>` +
        `<span class="what">${esc(closest.kind ?? closest.species)}${closest.faction ? ` · <span class="faction-tag">${esc(closest.faction)}</span>` : ""} · ${powerLabel(closest)}</span>`;
      drop.appendChild(none);
      // Join the keyboard list so Enter and arrow keys can take the suggestion
      // the same way they take a normal match.
      opts[side] = [closest];
      setActive(side, 0);
    } else {
      none.className = "opt none";
      // A miss that no fuzzy near-miss can salvage: say what was actually typed
      // (so the dead end confirms the user's intent, not just "no match") and
      // name the one real remedy — retry with fewer characters — beside the
      // Red Book door, instead of a single generic link.
      // A true miss with a typed query gets the same top-powers door the
      // Enter-miss status line gives: the strongest three picks as one-click
      // .sug links (the delegated listener already picks them in place, and the
      // no-JS href preserves the standing opponent). A reader staring at the
      // open drop has a way forward without clearing the box and re-typing —
      // mirroring the "Strongest to try instead" remedy, just on the mouse path.
      const top = query ? searchRoster("", opponent?.slug).slice(0, 3) : [];
      const topHint = top.length
        ? `. Strongest to try: ${top
            .map((c) => {
              const otherSide = side === "a" ? "b" : "a";
              const other = state[otherSide]?.slug;
              const tail = other && other !== c.slug ? `&${otherSide}=${esc(other)}` : "";
              return `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${tail}${location.hash}">${esc(c.name)}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>`;
            })
            .join(" · ")}`
        : "";
      none.innerHTML = opponent
        ? `<span class="what">${esc(opponent.name)} is already in this duel — choose another warrior</span>`
        : `<span class="what">no warrior named ${query ? `“${esc(query)}”` : "that"} — <a href="/guide">try the Red Book</a>, or use a shorter name${topHint}</span>`;
      drop.appendChild(none);
    }
    $(`input-${side}`).setAttribute("aria-expanded", String(Boolean(closest)));
    // Only clear the active-descendant when no option is active: the "did
    // mean" suggestion above just set it via setActive, and wiping it here
    // would leave keyboard and screen-reader users on an active option they
    // cannot see as focused.
    if (!closest) $(`input-${side}`).removeAttribute("aria-activedescendant");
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
    const faction = c.faction ? ` · <span class="faction-tag">${esc(c.faction)}</span>` : "";
    // Highlight the matched fragment inside the alias hint too ("tinuviel" →
    // "aka Tinuviel"), so a name found through an alias reads as a hit, not
    // a mystery. mark() escapes the non-matched text before splicing.
    div.innerHTML = `<span class="who">${mark(c.name, query)}${aka ? " <span class=\"what\">aka " + mark(aka, query) + "</span>" : ""}</span><span class=\"what\">${esc(c.kind ?? c.species)}${faction} · ${powerLabel(c)}</span>`;
    div.addEventListener("mouseenter", () => setActive(side, i));
    div.addEventListener("keydown", (e) => {
      // The input's own arrow door wraps both ways (Down past the last row
      // returns to the first, Up past the first returns to the last), but a
      // reader whose focus sits on an option got a dead key at the bottom:
      // ArrowDown clamped while ArrowUp wrapped, so the same list behaved two
      // different ways depending on where the hands happened to be. Wrap Down
      // the way Up already does, and the way the input does, so a single arrow
      // is a ring in either direction (PageDown/PageUp still clamp).
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(side, activeIdx[side] >= list.length - 1 ? 0 : activeIdx[side] + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(side, activeIdx[side] <= 0 ? list.length - 1 : activeIdx[side] - 1); }
      else if (e.key === "Home") { e.preventDefault(); setActive(side, 0); }
      else if (e.key === "End") { e.preventDefault(); setActive(side, list.length - 1); }
      else if (e.key === "PageDown" || e.key === "PageUp") {
        // The input's own keydown door already leaps five rows on PageDown /
        // PageUp, but a reader whose hands sit on an option (a pointer that
        // clicked one and left the focus there, a screen reader moving the
        // caret onto it) only had the single-row arrows, so crossing the
        // twenty-deep result list still cost twenty keypresses. Mirror the
        // input's clamped five-row leap here so the list behaves the same
        // wherever the focus happens to be — clamped at both ends, never
        // wrapping the way a single arrow does.
        e.preventDefault();
        const cur = Number.isFinite(activeIdx[side]) ? activeIdx[side] : 0;
        const step = e.key === "PageDown" ? 5 : -5;
        setActive(side, Math.min(list.length - 1, Math.max(0, cur + step)));
      }
      else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick(side, c, { setInput: true });
        // Same handoff as the mouse pick: move the user to the next open slot,
        // so a keyboard choice leaves the page where a pointer choice does.
        if (state[side] && state[side].slug === c.slug) advanceFocus(side);
      }
      else if (e.key === "Escape") {
        // An escaped result option hands the event to the input's Escape door,
        // so cancelling closes the dropdown and restores the chosen warrior —
        // the same outcome as pressing Escape at the box itself.
        e.preventDefault();
        const inp = $(`input-${side}`);
        inp.focus({ preventScroll: true });
        inp.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      }
      else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing) {
        // Type-to-return: with the focus parked on a result row (a pointer that
        // clicked one and left the hands there, a screen reader that moved the
        // caret onto it) every printable keystroke used to be swallowed, so a
        // reader who simply went on typing a name saw nothing happen and had to
        // hunt for the box again. Hand the keys back to the input and let the
        // keystroke land there: the character is appended to the query the box
        // already holds (a refinement, never a silent wipe of what was typed),
        // and an input event is dispatched so the search runs exactly as if it
        // had been typed at the box. Modified keys (Ctrl/Cmd/Alt shortcuts) and
        // an IME composition are left alone, and Space/Enter still pick above.
        e.preventDefault();
        const inp = $(`input-${side}`);
        if (!inp) return;
        inp.focus({ preventScroll: true });
        inp.value = `${inp.value}${e.key}`;
        inp.dispatchEvent(new Event("input", { bubbles: true }));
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
    el.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    $(`input-${side}`).setAttribute("aria-activedescendant", el.id);
  }
}

/* ── Ambient focus: ring both search boxes during tab so the reader never
    loses which slot is still waiting for input. Only visible on keyboard
    focus — mouse focus keeps the normal single-box treatment.            */
export function showHint(side) {
  const other = side === "a" ? "b" : "a";
  const el = document.getElementById(`searchbox-${other}`);
  if (el) el.classList.add("is-ambient");
}
export function clearHint(side) {
  const el = document.getElementById(`searchbox-${side}`);
  if (el) el.classList.remove("is-ambient");
}

/* ── Search box wiring (instant, keyboard-navigable) ── */
export function wireSearchBoxes() {
  const firstInput = $("input-a");
  // Every search box carries its own shortcut hint so a reader tabbing to the
  // second slot never has to guess whether F and / work there too.
  const shareKeyShortcuts = (input, side) => {
    input.setAttribute("aria-keyshortcuts", "/ Control+Enter Meta+Enter F");
    input.title = `Press / to jump here; Ctrl+Enter, Cmd+Enter, or F starts the duel when both warriors are chosen`;
    // A single query-only hint lives on the side-label so screen readers announce
    // the relevant guidance as the user tabs from label to input.
    const label = document.querySelector(`label[for="input-${side}"]`);
    if (label) label.setAttribute("aria-label", `${side === "a" ? "First" : "Second"} fighter — press / to jump here; Ctrl+Enter, Cmd+Enter, or F starts the duel when both warriors are chosen`);
  };
  shareKeyShortcuts(firstInput, "a");
  const secondInput = $("input-b");
  if (secondInput) shareKeyShortcuts(secondInput, "b");
  if (!searchShortcutWired) {
    searchShortcutWired = true;
    // Keyboard shortcuts live in main.js — this block only sets the initial
    // status text on a shared / hit so the picker UI stays informed without
    // maintaining a second listener.
  }

  for (const side of ["a", "b"]) {
    const input = $(`input-${side}`);
    input.setAttribute("aria-keyshortcuts", "/ Control+Enter Meta+Enter F");
    input.title = "Press / to jump to a fighter search box; Ctrl+Enter, Cmd+Enter, or F starts the duel when both warriors are chosen";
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

    // Prevent mousedown on an option from blurring the input: the blur timer
    // would tear the list down mid-click and the option's click never fires.
    drop.addEventListener("mousedown", (e) => {
      e.preventDefault();
    });
    // Handle pointer and touch activation through one delegated listener.
    drop.addEventListener("click", (e) => {
      const option = e.target instanceof Element ? e.target.closest(".opt") : null;
      if (!option || !option.dataset.slug) return;
      // A miss can show a "did you mean" suggestion that isn't in the match
      // list: resolve it from the roster store instead.
      let choice = opts[side].find((c) => c.slug === option.dataset.slug);
      if (!choice && option.dataset.closest) choice = store.bySlug.get(option.dataset.slug);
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
    // The live status and the result listbox are both described: an overwrite
    // that dropped the listbox left screen-reader users with the status text
    // but no link to the results they were being told about.
    input.setAttribute("aria-describedby", `${dropId} search-status-${side}`);
    drop.setAttribute("role", "listbox");
    const searchbox = input.closest(".searchbox");
    let searchTimer;
    let pickTimer;
    let blurTimer;
    let selectedBeforeSearch = null;

    // Toggle clear button visibility based on input content
    function toggleClearBtn() {
      const hasText = input.value.trim().length > 0;
      searchbox.classList.toggle("has-text", hasText);
      clearBtn.hidden = !hasText;
    }
    // Wire-time sync: a reload can restore the field's text straight from the
    // browser's saved form state without ever firing an input event, leaving a
    // name in the box but no one-click clear (and no has-text styling) until
    // the first keystroke. Derive the state once from the real value here so
    // the clear affordance agrees with the restored box from the first paint.
    toggleClearBtn();

    input.addEventListener("input", () => {
      // Invalidate stale matches immediately so Enter cannot select a
      // fighter from the previous query while the next search is debouncing.
      closeDrop(side);
      toggleClearBtn();
      // A new query invalidates the old card; keep the board from showing a
      // fighter who no longer matches what the search box says.
      if (state[side] && normalize(input.value.trim()) !== normalize(state[side].name)) {
        selectedBeforeSearch = state[side];
        // The reader is mid-word: uncommit the card but keep what they typed.
        clearSide(side, { focus: false, keepText: true });
      }
      clearTimeout(searchTimer);
      // Drain any pending auto-pick so a fresh keystroke starts a new window
      // rather than racing a stale timer against a changed query.
      clearTimeout(pickTimer);
      const q = input.value.trim();
      if (!q) {
        closeDrop(side);
        clearSide(side);
        // Backspacing the box down to empty leaves the status line blank; restore
        // the idle prompt so it agrees with the blank box — the same restoration
        // the Escape door applies. Only fill when blank so a "selected" confirmation
        // or a clearSide message set just above is never clobbered.
        const idleStatus = document.getElementById(`search-status-${side}`);
        if (idleStatus && !idleStatus.textContent) {
          const opp = state[side === "a" ? "b" : "a"];
          idleStatus.textContent = opp
            ? `Enter a warrior's name to face ${opp.name}.`
            : "Enter a warrior's name to search.";
        }
        // An emptied box hands the reader straight to the next open slot
        // instead of leaving their hands in the field they just cleared:
        // the same hand-off the F door and advanceFocus give - focus without
        // a jump, one nearest-block hop, caret selected so the next
        // keystroke types a name. With both slots settled there is nothing
        // to fill, so the hand-off stays off and the reader keeps the
        // caret where it is.
        const otherSide = side === "a" ? "b" : "a";
        if (!state[otherSide]) {
          const otherInput = $(`input-${otherSide}`);
          if (otherInput) {
            otherInput.focus({ preventScroll: true });
            otherInput.select();
            otherInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          }
        }
        return;
      }
      const opponent = opponentOf(side);
      // An exact name match is picked immediately so the reader does not have
      // to press Enter to see the card — the blur handler only re-fills the
      // box on a fuzzy miss, never on a confirmed exact hit. Partial matches
      // ("Gala" → "Galadriel") wait until the reader stops typing.
      const instant = searchRoster(q, opponent?.slug);
      if (
        instant.length === 1 &&
        (!opponent || instant[0].slug !== opponent.slug) &&
        clean(normalize(instant[0].name)) === clean(q)
      ) {
        pick(side, instant[0], { setInput: true });
        clearTimeout(searchTimer); // cancel the debounce — the pick is settled
        // The instant pick settles the card the moment the exact name is
        // completed, with the hands still in the box. Re-select the settled
        // name so the next keystroke replaces it instead of appending to it —
        // the same hand-off the debounced auto-pick path gives below — and
        // bring the "… selected" line into view so a reader parked at the end
        // of a long name sees the settle rather than a quiet card rewrite.
        input.select();
        const status = document.getElementById(`search-status-${side}`);
        // The promise must check the *other* slot: the old `!state.b` looked at
        // the side just picked, so settling side b with side a still empty
        // claimed the duel was ready and invited a start that cannot happen.
        if (status) {
          const otherEmpty = side === "a" ? !state.b : !state.a;
          status.textContent = `${instant[0].name} selected — ${otherEmpty ? "choose the other warrior." : "press F or Enter to start the duel."}`;
          status.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        }
      } else {
        // A single unambiguous *partial* match waits briefly before choosing —
        // gives the reader room to keep typing if the hit was only partial
        // ("Gala" → "Galadriel", but maybe they meant "Galahad"). Arrow keys
        // and Enter still pick instantly regardless of whether the dropdown has
        // appeared.
        clearTimeout(pickTimer);
        pickTimer = setTimeout(() => {
          const list = searchRoster(q, opponent?.slug);
          // searchRoster always surfaces "closest few" near-misses when
          // nothing hits, so a lone result is not proof of a real match:
          // gate the auto-pick on a genuine score so pausing after a stray
          // typo never silently adopts a warrior the reader never meant.
          if (
            list.length === 1 &&
            (!opponent || list[0].slug !== opponent.slug) &&
            topScore(q, opponent?.slug) > 0
          ) {
            const match = list[0];
            pick(side, match, { setInput: true });
            const status = document.getElementById(`search-status-${side}`);
            if (status) {
              const otherEmpty = side === "a" ? !state.b : !state.a;
              status.textContent = `${match.name} selected — ${otherEmpty ? "choose the other warrior." : "press F or Enter to start the duel."}`;
            }
            // The 280 ms auto-pick lands while the hands are still parked in
            // the box: the pick rewrites the field to the warrior's name but
            // never re-selects it, so a stray keystroke typed right after the
            // pick appends to the settled name instead of replacing it, and a
            // reader deep on a long page gets the "selected" line off-screen.
            // Re-select the standing name (the same hand-off the tab/digit pick
            // paths give) and bring the status line into view, matching every
            // other hand-off in this module.
            input.focus({ preventScroll: true });
            input.select();
            input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            status?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          }
        }, 280);
      }
      searchTimer = setTimeout(() => {
        if (!q) { closeDrop(side); clearSide(side); return; }
        // The slot settled on a warrior and the box still reads that warrior's
        // own name — the instant or auto-pick just completed. Re-rendering the
        // options here would reopen a "matches found" dropdown on a pick that
        // is already made; close it and let the hands stay where the pick put
        // them instead of stranding the reader back in the option list.
        const settled = state[side] && normalize(input.value.trim()) === normalize(state[side].name);
        if (settled) { closeDrop(side); return; }
        const list = searchRoster(q, opponent?.slug); // local & instant — debounced
        // If the only match is the warrior already in this duel, say so plainly
        // rather than the usual "no warrior by that name".
        const onlyTheOpponent = opponent && !list.length && searchRoster(q).some((c) => c.slug === opponent.slug);
        renderOptions(side, list, onlyTheOpponent ? opponent : null, q);
      }, 60);
    });

    // Prevent mousedown from blurring the input before click fires, and clear
    // all pending search/auto-pick/blur timers so stale matches never pop back.
    // Give the × a tooltip and accessible name from the start, so a reader
    // hovering it before the first pick still sees what it will clear.
    if (!clearBtn.title) clearBtn.title = `Clear ${side === "a" ? "first" : "second"} fighter search (Esc)`;
    // The × alone reads as "times" to a screen reader; name it with the same text as the tooltip.
    if (!clearBtn.getAttribute("aria-label")) clearBtn.setAttribute("aria-label", clearBtn.title);
    clearBtn.addEventListener("mousedown", (e) => {
      e.preventDefault();
    });
    clearBtn.addEventListener("click", () => {
      clearTimeout(searchTimer);
      clearTimeout(pickTimer);
      clearTimeout(blurTimer);
      selectedBeforeSearch = null;
      closeDrop(side);
      clearSide(side);
      toggleClearBtn();
      input.focus();
    });

    // Ambient focus ring: when one search box gains keyboard focus, ring the
    // other so a tabbing user never loses track of which slot still needs input.
    input.addEventListener("focus", () => {
      clearTimeout(blurTimer);
      showHint(side);
    });

    input.addEventListener("keydown", (e) => {
      const list = opts[side];
      if ((e.key === "f" || e.key === "F") && state.a && state.b) {
        e.preventDefault();
        // The search boxes advertise F as the duel-start shortcut; make it
        // work where the hands already are, not only on page keydown.
        // Guard the disabled mirror-duel button like the Enter/Space doors
        // below: a bare .click() on a disabled button swallows the keypress
        // as a silent no-op and strands the user with no explanation.
        if (state.a.slug === state.b.slug) {
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = `${state.a.name} stands on both sides — no warrior duels himself. Clear one side to choose a new opponent.`;
          return;
        }
        $("fight-btn").click();
        return;
      }
      if (e.key === "Tab") {
        // A tabbing reader leaves the search box toward the next slot or the
        // Resolve button. With a match list open, Tab adopts the highlighted
        // row instead of tabbing out of the listbox (the native ARIA pattern:
        // Tab dismisses the list), so keyboard users stay inside the flow;
        // with nothing to adopt, Tab just lets the browser walk to the next
        // focusable control. The Enter+Ctrl door below already jumps to the
        // missing slot, but plain Tab now carries that hand-off too.
        if (list.length && activeIdx[side] >= 0) {
          e.preventDefault();
          pick(side, list[activeIdx[side]], { setInput: true });
          closeDrop(side);
          if (state[side] && state[side].slug === list[activeIdx[side]].slug) advanceFocus(side);
          return;
        }
        // Leaving the box without adopting a highlighted row: dismiss the open
        // results list, so the input stops claiming aria-expanded and a stale
        // dropdown does not linger on the side the reader just tabbed away
        // from. The status line keeps its "selected" confirmation when one is
        // standing (closeDrop preserves it); arrows or a new keystroke re-open
        // the list on the reader's return.
        if (list.length) closeDrop(side);
        if (side === "a" && !state.b) {
          e.preventDefault();
          const next = $("input-b");
          if (next) { next.focus({ preventScroll: true }); next.select(); }
          return;
        }
        // The mirror image: tabbing out of the b box with b still open carries
        // the keys back to the filled a slot to adopt or type over, instead
        // of the browser walking away from the empty slot the duel is waiting
        // on. The same focus + select hand-off the a-side door gives.
        if (side === "b" && !state.a) {
          e.preventDefault();
          const next = $("input-a");
          if (next) { next.focus({ preventScroll: true }); next.select(); }
          return;
        }
        if (state.a && state.b) {
          e.preventDefault();
          const btn = $("fight-btn");
          if (btn && !btn.disabled) btn.focus({ preventScroll: true });
          else {
            const input = $(`input-${side}`);
            if (input) { input.focus({ preventScroll: true }); input.select(); }
          }
        }
        // Otherwise leave native Tab in place: the browser walks to the next
        // control and the reader is never stranded on a swallowed keypress.
      }
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        if (state.a && state.b) {
          const btn = $("fight-btn");
          // The same guarded door the F shortcut gives a locked button: with
          // Resolve disabled (a mirror duel or a duel still unfolding) a bare
          // .click() swallows the keypress as a silent no-op, so say why
          // instead of leaving the reader guessing the board is dead.
          if (btn.disabled) {
            const status = document.getElementById(`search-status-${side}`);
            if (status)
              status.textContent =
                state.a.slug === state.b.slug
                  ? `${state.a.name} stands on both sides — no warrior duels himself. Clear one side to choose a new opponent.`
                  : "The duel is still unfolding — wait for it to settle, then press Enter again.";
            return;
          }
          btn.click();
        } else {
          const missingSide = state.a ? "b" : "a";
          const missingInput = $(`input-${missingSide}`);
          if (missingInput) {
            // The same hand-off every other branch in this module gives: focus
            // without a scroll jump, then one nearest-block hop so a reader
            // deep on a long, settled page sees the box they are meant to
            // fill instead of the page leaping to it under a bare focus().
            missingInput.focus({ preventScroll: true });
            missingInput.select();
            missingInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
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
      // PageUp/PageDown are listbox keys here too, not page-scroll keys: with
      // the result list still closed (a fresh query inside the 60 ms debounce,
      // or a blank box) they open it and land on a row the way the arrows do,
      // instead of falling through to the browser and scrolling the whole page
      // away from the box the reader is typing in.
      if (
        e.key === "ArrowDown" || e.key === "ArrowUp" ||
        ((e.key === "PageDown" || e.key === "PageUp") && !list.length)
      ) {
        e.preventDefault();
        if (!list.length) {
          // Do not swallow the first arrow key while the 60 ms search debounce
          // is pending: show the matches now and let the user choose at once.
          // A blank box opens the top-powers browse list instead of a silent
          // no-op, so a keyboard reader can walk the strongest warriors with
          // no typing at all (searchRoster("") is the browse path).
          clearTimeout(searchTimer);
          const q = input.value.trim();
          const opponent = opponentOf(side);
          const matches = searchRoster(q, opponent?.slug);
          const onlyTheOpponent = opponent && !matches.length && searchRoster(q).some((c) => c.slug === opponent.slug);
          if (matches.length || onlyTheOpponent) {
            renderOptions(side, matches, onlyTheOpponent ? opponent : null, q);
            if (matches.length) setActive(side, e.key === "ArrowDown" || e.key === "PageDown" ? 0 : matches.length - 1);
          } else {
            // A typo with no plausible near-miss: open the dead-end box so
            // the arrow press gives a visible cue ("no warrior found — try a
            // shorter name or a different spelling") instead of a silent no-op.
            // The pending 60 ms debounce re-renders the same dead end through
            // the same renderOptions path, so the two renders never conflict.
            renderOptions(side, [], opponent, q);
          }
        } else {
          setActive(side, e.key === "ArrowDown"
            ? activeIdx[side] >= list.length - 1 ? 0 : activeIdx[side] + 1
            : activeIdx[side] <= 0 ? list.length - 1 : activeIdx[side] - 1);
        }
      }
      else if (e.key === "Home" && list.length) { e.preventDefault(); setActive(side, 0); }
      else if (e.key === "End" && list.length) { e.preventDefault(); setActive(side, list.length - 1); }
      else if ((e.key === "PageDown" || e.key === "PageUp") && list.length) {
        // A full result list is 20 warriors deep: crossing it one arrow press
        // at a time is twenty keypresses to reach the bottom. PageDown/PageUp
        // leap five rows and clamp at the ends (they never wrap the way a
        // single arrow does), so a keyboard user reaches a distant match fast.
        e.preventDefault();
        const cur = Number.isFinite(activeIdx[side]) ? activeIdx[side] : 0;
        const step = e.key === "PageDown" ? 5 : -5;
        setActive(side, Math.min(list.length - 1, Math.max(0, cur + step)));
      }
      else if (e.key === "Delete" && input.selectionStart === 0 && input.selectionEnd === input.value.length && input.value) {
        // The name was just selected by the tab/pick handoff: one Delete resets
        // the whole slot — state, card and URL — not just the box.
        e.preventDefault();
        clearTimeout(searchTimer);
        clearSide(side);
      }
      else if (e.key === "Backspace" && input.selectionStart === input.selectionEnd && input.selectionStart === input.value.length && /\S+$/.test(input.value)) {
        // Collapsed cursor at the end of the typed name: one Backspace swallows
        // the whole last word ("Gandalf the Gray" → "Gandalf") instead of one
        // character at a time, and the synthetic input event re-runs the
        // debounced search so the dropdown follows the shorter name at once.
        e.preventDefault();
        input.value = input.value.replace(/\S+$/, "");
        input.dispatchEvent(new Event("input", { bubbles: true }));
      }
      // The status line under an open match list promises "press Enter to
      // choose", but a plain Enter on the box itself did nothing: the key only
      // landed after the reader had arrowed onto an option. Take the
      // highlighted row the way Tab adoption and the option's own Enter door
      // already do, so one keystroke — no arrow, no mouse, no Tab — turns the
      // top match into the pick. The fight-btn Enter door below only runs when
      // the list is closed (!list.length), so the two doors never overlap.
      else if (e.key === "Enter" && list.length && activeIdx[side] >= 0) {
        e.preventDefault();
        const chosen = list[activeIdx[side]];
        pick(side, chosen, { setInput: true });
        closeDrop(side);
        if (state[side] && state[side].slug === chosen.slug) advanceFocus(side);
        return;
      }
      else if (e.key === "Enter" && state.a && state.b && !list.length) {
        e.preventDefault();
        clearTimeout(searchTimer);
        const btn = $("fight-btn");
        if (state.resolving) {
          // A duel is already unfolding: Resolve is locked, so a bare click
          // would silently do nothing. Say what is happening instead of
          // leaving the reader pressing Enter on a dead board.
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = "The duel is unfolding — hold on…";
        } else if (state.a.slug === state.b.slug) {
          // Both sides hold the same warrior: the Resolve button is disabled
          // and a bare .click() would silently do nothing. Say why, and point
          // at the fix, instead of leaving the user stranded.
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = `${state.a.name} stands on both sides — no warrior duels himself. Clear one side to choose a new opponent.`;
          // The message points at the fix but leaves the hands on the box they
          // just pressed Enter in: hand the keys to the *other* side's input
          // and select its standing name so the next keystroke types a new
          // opponent in place — the same hand-off the suggestion picks give,
          // so the dead end is one character from a valid duel.
          const other = $(`input-${side === "a" ? "b" : "a"}`);
          if (other) other.focus({ preventScroll: true });
          other?.select();
        } else if (btn && !btn.disabled) {
          btn.click();
        }
      }
      else if (e.key === " " && state.a && state.b && !list.length) {
        // The status line promises "press Space or Enter to start the duel":
        // when both slots are filled and no dropdown is open, Space is a safe
        // alias for Enter — the box still holds the chosen name, not a new
        // search being typed — so let it resolve the duel instead of typing a
        // stray space into the field.
        e.preventDefault();
        clearTimeout(searchTimer);
        const btn = $("fight-btn");
        if (state.resolving) {
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = "The duel is unfolding — hold on…";
        } else if (state.a.slug === state.b.slug) {
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = `${state.a.name} stands on both sides — no warrior duels himself. Clear one side to choose a new opponent.`;
          // The same hand-off the Enter path gives: the other side's input
          // takes the keys with its standing name selected, one keystroke
          // from a new opponent instead of a stranded box.
          const other = $(`input-${side === "a" ? "b" : "a"}`);
          if (other) other.focus({ preventScroll: true });
          other?.select();
        } else if (btn && !btn.disabled) {
          btn.click();
        }
      }
      else if (list.length && /^[0-9]$/.test(e.key) && (Number(e.key) === 0 || Number(e.key) <= list.length)) {
        // Quick pick while the results are on screen: "3" adopts the third row
        // straight away instead of a walk of two-and-a-half arrow presses.
        // Only when a list is actually open — with none, the digit is an
        // ordinary keystroke that narrows the search (the input default). A
        // digit with no matching row ("9" over a 4-row list) is the same
        // ordinary keystroke: without the bound it preventDefaulted and
        // adopted `list[8]` — undefined — a silent dead end instead of
        // typing the digit and narrowing the search.
        // Mirror the Enter-pick flow exactly: adopt the row, move on to the
        // next slot, and cancel any pending debounce so a stale re-render
        // never pops a list back open over the settled pick.
        e.preventDefault();
        clearTimeout(searchTimer);
        pick(side, list[Number(e.key) === 0 ? list.length - 1 : Number(e.key) - 1], { setInput: true });
        advanceFocus(side);
      }
      else if (e.key === "Enter" && state.a && state.b && !list.length && state[side] && input.value === state[side].name) {
        // The status line promises "press Space or Enter to start the duel",
        // and the Space branch above keeps that promise — but Enter from
        // inside the box never did: it fell through to the search branch
        // below, which re-picked the very warrior already standing in the
        // slot (a no-op) and only handed the keys onward, so a reader who
        // took the status line at its word pressed Enter twice — once to
        // re-confirm a pick that never changed, and once more on the
        // Resolve button — while Space resolved at once. Keep the promise
        // the same way Space does. The gate mirrors the Space branch (both
        // slots filled, no dropdown open) and adds the one guard Space never
        // needed: the box must hold exactly the picked warrior's own name,
        // not a half-typed new query — a reader mid-search still falls
        // through to the Enter branch below, where Enter picks what they
        // typed. One delegated listener on the input, no inline attributes,
        // so the strict CSP holds.
        e.preventDefault();
        clearTimeout(searchTimer);
        const btn = $("fight-btn");
        if (state.resolving) {
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = "The duel is unfolding — hold on…";
        } else if (state.a.slug === state.b.slug) {
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = `${state.a.name} stands on both sides — no warrior duels himself. Clear one side to choose a new opponent.`;
          // The same hand-off the Space branch gives: the other side's input
          // takes the keys with its standing name selected, one keystroke
          // from a new opponent instead of a stranded box.
          const other = $(`input-${side === "a" ? "b" : "a"}`);
          if (other) other.focus({ preventScroll: true });
          other?.select();
        } else if (btn && !btn.disabled) {
          btn.click();
        }
      }
      else if (e.key === "Enter") {
        e.preventDefault();
        // Cancel any pending debounced search so choosing a quick matchup does not reopen the results.
        clearTimeout(searchTimer);
        let choice = list.length ? list[Math.max(activeIdx[side], 0)] : null;
        if (!choice) {
          // The 60 ms search debounce may not have populated the dropdown yet.
          // Search immediately so a quick type-and-Enter still selects a match.
          const q = input.value.trim();
          // Mirror the debounced auto-pick gate: only adopt the match when
          // there is a *genuine* hit. searchRoster always surfaces near-miss
          // "closest few" on a blank, so an un-gated pick would silently
          // adopt a fuzzy guess on a quick type-and-Enter (or a 1-char
          // browse) that the reader never confirmed. No real hit falls
          // through to the "did you mean" miss message below instead.
          if (q && topScore(q, opponentOf(side)?.slug) > 0)
            // The gate proves a duellable hit exists, but searchRoster's sort can
            // surface a non-duellable Red Book form ahead of it (a higher name
            // score outweighs the rankPower tiebreak) — adopt the first pickable
            // warrior instead of a fighter who cannot step into the arena.
            choice =
              searchRoster(q, opponentOf(side)?.slug).find((c) => c.duellable !== false) ??
              null;
          else if (!q) {
            // A blank box is not a miss: open the top-powers browse
            // dropdown (the same door a first arrow press gives) so a
            // keyboard user with one side filled reaches the strongest
            // one-click picks with arrow keys instead of a mouse. No
            // auto-pick — renderOptions' own hand-off arms row 0 and the
            // reader confirms with a second Enter.
            const matches = searchRoster("", opponentOf(side)?.slug);
            if (matches.length) {
              renderOptions(side, matches, opponentOf(side), "");
              return;
            }
          }
        }
        if (choice) {
          pick(side, choice, { setInput: true });
          advanceFocus(side);
        } else {
          const searchStatus = document.getElementById(`search-status-${side}`);
          if (searchStatus) {
            const q = input.value.trim();
            const opponent = opponentOf(side);
            // Typing the opponent's own name hits this door, not a miss: say
            // plainly who is already standing where instead of a dead-end
            // "no warriors found".
            const isOpponent = !!(q && opponent && normalize(q) === normalize(opponent.name));
            const near = !isOpponent && q.length >= 2 ? searchRoster(q, opponent?.slug).slice(0, q.length >= 4 ? 5 : 3) : [];
            // A clickable door like the blur-miss link: each suggestion prefills
            // through the shared ?<side>=<slug> URL (the other side's slug rides
            // along so the click never clobbers a picked opponent), so a typo
            // is one click from the corrected pick instead of a retype.
            const missHint = near.length
              ? ` — did you mean ${near.map((c) => {
                  const otherSide = side === "a" ? "b" : "a";
                  const other = state[otherSide]?.slug;
                  const tail = other && other !== c.slug ? `&${otherSide}=${esc(other)}` : "";
                  return `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${tail}${location.hash}">${esc(c.name)}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>${aliasHint(c, q)}`;
                }).join(" or ")}?`
              : (() => {
                  // No plausible near miss (a gibberish or lone-character browse): instead of a
                  // dead end, offer the few strongest warriors as one-click doors — the same
                  // remedy the blur-miss path gives — so an Enter-keyed miss is never a status
                  // line with no clickable way out.
                  const top = searchRoster("", opponent?.slug).slice(0, 3);
                  return top.length
                    ? `. Strongest to try instead (click to pick): ${top
                        .map((c) => {
                          const otherSide = side === "a" ? "b" : "a";
                          const other = state[otherSide]?.slug;
                          const tail = other && other !== c.slug ? `&${otherSide}=${esc(other)}` : "";
                          return `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${tail}${location.hash}">${esc(c.name)}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>`;
                        })
                        .join(" · ")}`
                    : "";
                })();
            if (isOpponent) {
              // Typing the opponent's name is a conflict, not a miss — and the
              // text-only "pick a different warrior" left a keyboard-only reader
              // with no door out. Give the same remedy the emptied-box branch
              // gives: the few strongest candidates as clickable links (the
              // delegated .sug listener already wired in this module picks them
              // in place, and the href preserves the standing opponent so a
              // no-JS click still lands correctly).
              const otherSide = side === "a" ? "b" : "a";
              const top = searchRoster("", opponent?.slug).slice(0, 3);
              const topHint = top.length
                ? `. Strongest to take this side (click to pick): ${top
                    .map(
                      (c) =>
                        `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}&${otherSide}=${esc(opponent.slug)}">${esc(c.name)}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>`,
                    )
                    .join(" · ")}`
                : "";
              // innerHTML: the suggestion links ride the delegated .sug
              // listener; every dynamic value is esc()-ed before markup.
              searchStatus.innerHTML = `${opponent.name} already stands on the other side${topHint}.`;
            } else if (q) {
              // innerHTML: the near-miss names are clickable links; every
              // dynamic value is esc()-ed before it reaches the markup. When the
              // hint carried the "strongest to try" door (no plausible near miss),
              // the clickable list already ends the sentence, so drop the
              // "try a shorter name" tail that would contradict it.
              searchStatus.innerHTML = near.length
                ? `No warriors found${missHint} — try a shorter name or a different spelling.`
                : `No warriors found${missHint}.`;
              // The box still holds the failed query, cursor at its end: the
              // reader's next keystroke would append to the miss
              // ("gandalfx") instead of replacing it. Select the whole query
              // — the same handoff the blur-miss path gives — and bring the
              // now link-carrying status line into view with the same nearest
              // guard every other miss branch applies.
              input.select();
              searchStatus.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            } else {
              // An emptied box with a warrior already standing on the other side
              // is not just an idle prompt: offer the few strongest candidates
              // as one-click doors (the same remedy the blur-miss path gives),
              // so the open slot is never a dead end — the top-powers picks are
              // the most likely fill for this side.
              const otherSide = side === "a" ? "b" : "a";
              const otherSlug = state[otherSide]?.slug;
              if (opponent) {
                const top = searchRoster("", otherSlug).slice(0, 3);
                const topHint = top.length
                  ? `. Strongest to take this side (click to pick): ${top
                      .map(
                        (c) =>
                          `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${otherSlug ? `&${otherSide}=${esc(otherSlug)}` : ""}${location.hash}">${esc(c.name)}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>`,
                      )
                      .join(" · ")}`
                  : "";
                // innerHTML: the suggestion links ride the delegated .sug
                // listener already wired in this module; every dynamic value is
                // esc()-ed before it reaches the markup.
                searchStatus.innerHTML = `${opponent.name} already stands on the other side${topHint}.`;
              } else {
                searchStatus.textContent = "Enter a warrior's name to search.";
              }
            }
          }
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        clearTimeout(searchTimer);
        clearTimeout(pickTimer);
        const selected = state[side] ?? selectedBeforeSearch;
        closeDrop(side);
        // Cancel the search: restore the chosen fighter, or leave an empty slot blank.
        if (selected) {
          pick(side, selected, { setInput: true, quiet: true });
        } else {
          input.value = "";
          toggleClearBtn();
          // An escaped empty slot can leave a stale “No warriors found…”
          // miss message describing a search that no longer exists; restore
          // the box's idle prompt so the status line and the blank input
          // agree.
          const status = document.getElementById(`search-status-${side}`);
          if (status) status.textContent = "Enter a warrior's name to search.";
        }
      }
    });
    input.addEventListener("blur", () => {
      clearHint(side);
      clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        closeDrop(side);
        // Tabbing away from a fully-typed name loads it (exact match only).
        const q = normalize(input.value.trim());
        if (q && (!state[side] || normalize(state[side].name) !== q)) {
          // Call opponentOf fresh so the check uses the real current lineup,
          // not a stale closure variable captured earlier.
          const opponent = opponentOf(side);
          // The warrior already on the other side resolves to nothing — clear
          // the box, so an empty side never looks chosen.
          if (opponent && normalize(opponent.name) === q) {
            input.value = "";
            toggleClearBtn();
            // A silently emptied box leaves the user wondering what happened;
            // say plainly why the slot was cleared.
            const status = document.getElementById(`search-status-${side}`);
            if (status) status.textContent = `${opponent.name} already stands on the other side — pick a different warrior.`;
            return;
          }
          let hit = store.searchIndex.find((c) => c.slug !== opponent?.slug && c.tokens.some((t) => t === q));
          // A fully-typed name that only prefixes a warrior ("saur" → Sauron) should
          // load on Tab too: a top fuzzy score of 85+ is prefix territory and the
          // 3-char floor keeps two-letter prefixes too ambiguous to auto-pick — one
          // Tab lands the ready pick instead of a "closest match" miss message that
          // asks for a retype.
          if (!hit && q.length >= 3 && topScore(input.value.trim(), opponent?.slug) >= 85) {
            hit = searchRoster(input.value.trim(), opponent?.slug)[0];
          }
          // innerHTML, not textContent: the miss message now carries a clickable
          // closest-match link. Every dynamic value in those messages is esc()
          // -ed before it reaches here.
          const setStatus = (msg) => {
            const status = document.getElementById(`search-status-${side}`);
            if (status) status.innerHTML = msg;
          };
          if (hit) pick(side, store.bySlug.get(hit.slug), { setInput: true });
          else {
            // A typed name that misses on exact match can still be salvaged:
            // name the few closest fuzzy matches so a typo is one click away,
            // and a wrong first guess is two. Up to three candidates ride a
            // clickable, in-place suggestion — the ?<side>=<slug> prefill the
            // shared-URL door already knows — so no new listener is needed. The
            // other side's slug rides along so the reload never clobbers an
            // already-picked opponent.
            // A one-letter query is a browse, not a miss: searchRoster answers
            // it with the top-powers list, which would otherwise be dressed up
            // as the "closest match" to a stray keystroke. Only offer the
            // click-to-pick suggestions when the typed name is at least two
            // characters, so the miss line stays honest about what was meant.
            // A longer typo reaches more plausible warriors: surface up to five near
// matches once the query is five characters on, so a stray miss is still
// one click from the intended name. Shorter queries stay at three so the
// suggestion line never sprawls for a two- or three-letter fragment.
const near = q.length >= 2 ? searchRoster(input.value.trim(), opponent?.slug).slice(0, q.length >= 4 ? 5 : 3) : [];
            const otherSide = side === "a" ? "b" : "a";
            const otherSlug = state[otherSide]?.slug;
            const linkFor = (c) =>
              // Show each suggestion's strength next to its name so a reader can
              // weigh "closest match" against "strongest" before committing a
              // click — duellable rows only, since non-duellable folk carry no
              // record of strength (the guide link below already says that). A
              // title tooltip names the warrior up front so a mouse reader sees
              // exactly who the click will pick before it lands — the one-click
              // door stays a standard link, so the strict CSP holds.
              `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" title="Pick ${esc(c.name)}${c.duellable === false ? " (folk of the Red Book, no duel record)" : ""} into the ${side === "a" ? "first" : "second"} fighter slot — click it, or press Enter while it is focused; Ctrl/Cmd-click opens the duel in a new tab" href="?${side}=${esc(c.slug)}${otherSlug ? `&${otherSide}=${esc(otherSlug)}` : ""}${location.hash}">${esc(c.name)}${aliasHint(c, input.value.trim())}${c.duellable === false ? " · Red Book" : ` ${powerLabel(c)}`}</a>`;
            const hintLink = near.length
              ? `, closest match${near.length > 1 ? "es" : ""} (click to pick): ${near.map(linkFor).join(" · ")}`
              : (() => {
                  // A gibberish miss has no plausible near match: instead of a dead end,
                  // offer one-click doors to the strongest warriors — the same door the
                  // empty-box branch a few lines down gives an open slot.
                  const top = searchRoster("", opponent?.slug).slice(0, 3);
                  return top.length
                    ? `, strongest to try instead (click to pick): ${top.map(linkFor).join(" · ")}`
                    : "";
                })();
            if (state[side]) { const keep = state[side].name; const typed = input.value.trim(); input.value = keep; setStatus(`No warrior exactly named “${esc(typed)}”${hintLink} — keeping ${esc(keep)}.`);
              // A preserved pick still leaves the reader's hands out of the box: re-select the restored
              // name and bring the field into view so the next keystroke edits it, matching the
              // cleared-miss handoff a few lines down instead of stranding focus off-screen.
              input.focus({ preventScroll: true }); input.select(); input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
              // The status line now carries the clickable "closest match" suggestions (hintLink);
              // bring it into view too — the same guard the other miss branches below apply — so a
              // reader who typed a miss deep in the list can see and tap the one-click doors.
              document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            }
            else if (input.value.trim()) {
              const typed = input.value.trim();
              input.value = "";
              toggleClearBtn();
              setStatus(`No warrior exactly named “${esc(typed)}”${hintLink} — try another name.`);
              // Same handoff the rejected-pick paths use: a cleared miss should
              // not leave the reader's hands adrift after the box empties.
              // Park focus in the (now empty) input so the next keystroke types
              // a corrected name instead of the reader hunting for the field.
              input.focus({ preventScroll: true });
              input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
              input.select();
              // The status line now carries the clickable “closest match”
              // suggestions (hintLink): bring it into view too, the same guard
              // the keeping-the-pick branch above applies, so a reader who
              // typed a miss sees the one-click doors without scrolling back.
              document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            }
            else if (!input.value.trim() && opponent) {
              // Empty box (or a just-cleared miss) with the other side filled:
              // say plainly who is standing where, and offer the few strongest
              // warriors as one-click doors so an open slot is never a dead end
              // — the top-powers list is the most likely pick for this side.
              const top = searchRoster("", opponent?.slug).slice(0, 3);
              const topHint = top.length
                ? `, strongest to take this side (click to pick): ${top.map(linkFor).join(" · ")}`
                : "";
              setStatus(`${opponent.name} already stands on the other side — pick a different warrior${topHint}.`);
              // An open slot with the other side filled leaves the reader's
              // hands adrift after the box clears: park focus in the empty
              // input so the next keystroke types a name — the same handoff
              // the cleared-miss branch above gives — and bring the
              // suggestion line into view so the one-click doors are visible.
              input.focus({ preventScroll: true });
              input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
              document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            }
          }
        }
      }, 80);
    });
  }
}

// ── Naming each slot's status line to its own box ─────────────────────────
// Every fighter box already has a live status line beside it (search-status-a
// / search-status-b) carrying the "No warrior exactly named…", "keeping X" and
// "…already stands on the other side" advice — but nothing ties the two
// together, so a screen-reader reader who tabs back into a box hears only the
// field while the advice waits silently beside it. Point each box at its own
// line with aria-describedby, so the advice is announced on re-entry as well
// as when it changes. One-way and guarded, like the keyboard tuning at the top
// of this file: a build with no status element, or a box that already declares
// its own description, is left exactly as it was.
const nameStatusLines = () => {
  for (const id of ["input-a", "input-b"]) {
    const el = document.getElementById(id);
    if (!el || el.hasAttribute("aria-describedby")) continue;
    const status = document.getElementById(id.replace("input-", "search-status-"));
    if (!status) continue;
    if (!status.id) status.id = `${id}-status`;
    el.setAttribute("aria-describedby", status.id);
  }
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", nameStatusLines);
else nameStatusLines();
