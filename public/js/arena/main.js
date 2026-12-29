/* ── Westmarch · the arena ──
   Boots from a single /api/roster payload (sessionStorage-cached), so search,
   picks, the tale of the tape and stats render instantly, client-side.

   Split into modules by concern:
     core.js     — shared helpers and the mutable store
     search.js   — fuzzy scoring (mirrors src/domain/matcher.ts)
     roster.js   — bootstrap from /api/roster
     prefill.js  — the featured matchup
     picker.js   — search boxes, dropdowns, the duel cards
     tape.js     — the tale of the tape and the Resolve button
     fight.js    — resolving a duel and the verdict
     history.js  — matchup history, footer, leaderboard
     main.js     — wiring and start-up
*/
import { $, REDUCED, hooks, state, store, scrollBehavior } from "./core.js";
// Expose the floater re-sync to modules that change board state (fight verdicts,
// clears) so the floating next-action button stays honest after every event.
hooks.syncFloater = syncFloater;
import { clearResult, copyPermalink, resolveMatchup } from "./fight.js";
import { closeDrop, pick, swapSides, wireSearchBoxes, showHint } from "./picker.js";
import { boot } from "./roster.js";
import { showError, updateCenter, toggleTape } from "./tape.js";
// The floating “next” action stays pinned at screen corner so the reader can
// always see which key moves them forward — without scrolling up to a hint bar.
function syncFloater() {
  const btn = $("floater");
  if (!btn) return;
  // Announce label changes to screen readers: the floater's text updates on
  // every state transition (empty → one side → both → settled), so without
  // aria-live a keyboard or SR reader parking on the button never hears the
  // new next-action cue until they refocus it manually.
  if (btn.getAttribute("aria-live") !== "polite") btn.setAttribute("aria-live", "polite");
  // Mark the floater busy while a duel unfolds so assistive tech reads the
  // "Fighting…" label as a wait, not a button the reader can act on.
  btn.toggleAttribute("aria-busy", !!state.resolving);
  // Advertise the keys the floater names so assistive tech users can discover
  // the same shortcuts sighted keyboard users see on the button label. The
  // advertised set must match the branch that just ran: an empty board can
  // only "/", not "M C" — advertising dead keys on the button's static
  // attributes promised shortcuts that would do nothing until the duel
  // settled, so each branch now names its own working keys.
  let keys = "";
  if (state.a && state.b && !$("verdict").hidden) {
    // A settled duel invites sharing as much as refighting: surface the copy
    // shortcut alongside rematch and the side swap so a result is one
    // M/W/C away without leaving the floater, the same way the ready-state
    // bar pairs "f Resolve · s Swap". W was previously missing here even
    // though the verdict strip's swap button already advertises it. The
    // branch's own comment already names Enter and Space as working
    // rematch doors (the shared Enter/Space rematch listener in main.js
    // refights a settled pair from anywhere on the page), but neither
    // the label, the keys advertisement nor the title carried them — a
    // sighted keyboard user parked on the floater read the M/W/C/N label
    // as the complete key set and had to dig back into main.js's
    // listener to learn the one-key rematch already works.
    btn.textContent = "m Rematch · w Swap · c Copy · n New";
    btn.disabled = false;
    // F completes the advertised set: the document-level "f" listener (below)
    // focuses the Rematch button when a duel is settled, so listing it in
    // aria-keyshortcuts and the tooltip lets keyboard and screen-reader users
    // discover every working door without digging into main.js.
    keys = "F M W C N ENTER SPACE";
    btn.title = "Press M, Enter or Space to fight again, F to focus Rematch, W to swap the sides, C to copy the duel link, or N to start a new duel";
  } else if (state.a && state.b && state.resolving) {
    // A duel mid-resolve neither reads as "ready" nor as a mirror lock: the
    // floater used to fall through to the "/ Replace" mirror branch and tell a
    // reader to swap a warrior while the fight was unfolding — a dead-end cue
    // that contradicted the board. Name the wait instead.
    btn.textContent = "Fighting…";
    btn.disabled = true;
    btn.title = "The duel is unfolding — wait for the verdict to land";
  } else if (state.a && state.b && !$("fight-btn").disabled) {
    // Two ready warriors make resolve the next natural step; also name swap so
    // a reader who wants the order flipped knows how, without hunting for the
    // small button below the Resolve control.
    btn.textContent = "f Resolve · s Swap";
    btn.disabled = false;
    keys = "F S";
    btn.title = "Press F to focus Resolve, then Enter to fight; press S to swap sides";
  } else if (state.a && state.b) {
    // Both slots are filled but the pair is a mirror duel, so Resolve is
    // disabled: the board is full, not empty. Point to the search shortcut so
    // the next move reads as replacing a warrior instead of an empty board.
    // S (swap) is omitted: swapping two identical warriors is a no-op, so
    // advertising it would promise a visible change that never comes.
    // Both working doors, like the other branches: the "/" shortcut hands the
    // caret to a search box, and the document-level "f" handler resolves a
    // disabled (mirror) Resolve to side B's box — so F is a working replace
    // key here too, and advertising only "/" promised a key set that hid it.
    btn.textContent = "/ or f Replace";
    btn.disabled = false;
    keys = "/ F";
    btn.title = "A mirror duel can't resolve — press / or F to replace a warrior (F hands you the second slot)";
  } else if (state.a || state.b) {
    // One side is already named: point at the open slot so the next move
    // reads as filling a single box instead of restarting from a blank board.
    const open = state.a ? "B" : "A";
    // Both the "/" and "F" shortcuts hand the caret to the open slot, so the
    // visible label should name both — the same style the ready-state bar uses
    // ("f Resolve · s Swap") — instead of advertising only the one that
    // happens to be the primary door. A keyboard reader who knows F but not /
    // previously saw a label that hid their working key.
    btn.textContent = `/ or f Fill ${open}`;
    btn.disabled = false;
    keys = "/ F";
    btn.title = `Press / or F to name warrior ${open} and complete the duel`;
  } else {
    // A fresh board needs both sides: the search shortcut is most useful, but
    // the dice door ("r") is the fastest way to a finished lineup, so the
    // floater advertises it too. The digit doors ("1" warrior A, "2" warrior B)
    // are bound document-level as well and work on an empty board — the digits
    // are not in the label or the keyset, so a reader who knows them never hears
    // about them and a reader who sees "1 2" assumes a key that does nothing.
    // Both working doors are named now, matching what the branch can actually do.
    btn.textContent = "/ Search · r Roll · 1 A · 2 B";
    btn.disabled = false;
    keys = "/ F R 1 2";
    btn.title = "Press / to search for a fighter, F to start with warrior A, R to roll a random matchup, or 1/2 to jump straight to the A/B search box";
  }
  // Keep the advertised keyset in step with the label: a screen reader
  // announcing the button hears exactly the shortcuts its own branch offers,
  // and a resolving duel (keys "") drops the stale advertisement entirely.
  if (keys) btn.setAttribute("aria-keyshortcuts", keys);
  else btn.removeAttribute("aria-keyshortcuts");
}

export function toggleBoardVisibility(visible) {
  const btn = $("floater");
  if (btn) btn.hidden = !visible;
  syncFloater();
}

// "F" puts keyboard users one keystroke away from resolving: after both warriors
// are chosen the bar reads "f Resolve · s Swap", and pressing F now focuses the
// Resolve button without any tabbing — Enter or Space completes the fight.
// When only one side is filled the bar shows "/ Search" instead; F hands the
// caret to the empty slot so the user can finish the duel with one more keystroke.
document.addEventListener("keydown", (e) => {
  // Holding the key down must not re-fire the hand-off: OS key auto-repeat
  // would otherwise re-focus the target, re-scroll it into view and restart the
  // outline pulse several times a second, so the pulse never finishes and the
  // caret keeps being yanked around. Only the first press of a hold acts.
  if (e.repeat) return;
  if (e.key.toLowerCase() !== "f" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  // A focused <select> keeps "f" for its own type-ahead, as the Escape rule does.
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if (state.resolving) return;
  // A settled duel owns "f": with the verdict on the board the Resolve button
  // is dead (the pair is already fought), so focusing it would park the caret
  // on a hidden control. Hand the key to the rematch button instead — the same
  // "fight again" door Enter/Space and "m" open — with the same brief outline
  // pulse the setup hand-offs use, skipped under reduced motion.
  if ($("verdict") && !$("verdict").hidden) {
    const rematch = $("rematch-btn");
    if (rematch) {
      e.preventDefault();
      rematch.focus({ preventScroll: true });
      rematch.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      if (!REDUCED) {
        const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
        rematch.animate(
          [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
          { duration: 500, easing: "ease-out" },
        );
      }
    }
    return;
  }
  // Both warriors chosen: focus the Resolve button — but when the pair is a
  // mirror duel (Resolve button disabled), hand the caret to side B so the
  // reader can replace one warrior instead of focusing a dead control.
  if (state.a && state.b) {
    e.preventDefault();
    const btn = $("fight-btn");
    if (btn?.disabled) {
      const inputB = $("input-b");
      if (inputB) {
        inputB.focus({ preventScroll: true });
        inputB.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        inputB.select();
        // The same brief outline pulse the enabled branch gives the Resolve
        // button below: on a settled page the focus jump is invisible to a
        // mouse reader, so the pulse marks the hand-off to side B's box.
        // Skipped under reduced motion, the way the tape's locked-swap pulse is.
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          inputB.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
      }
      // The "/" shortcut names the mirror-duel fix on side B's status line; F
      // lands on the same dead Resolve button, so it should say the same thing
      // instead of leaving the reader to wonder why the fight never started.
      const statusB = document.getElementById("search-status-b");
      if (statusB) {
        statusB.textContent = "Both warriors are the same — pick a different one, then F starts the duel.";
        // The status line can sit just off-screen on a long, settled page
        // (both slots filled by a shared link or suggestions): bring the
        // message into view so the reader sees why the fight never started —
        // the same guard the picker's hand-off branches apply to their own
        // status lines, previously missing on this one.
        statusB.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    } else if (btn) {
      btn.focus({ preventScroll: true });
      btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      // A shared-link or settled page can leave the Resolve button already in
      // view, so the F press moves focus without moving the viewport — only the
      // focus ring marks the hand-off, and mouse readers get no signal at all.
      // The brief outline pulse draws their eye to the button, the same guard
      // prefill's focusResolve applies to its Resolve hand-off, and skipped
      // under reduced motion the way the tape's locked-swap pulse is.
      if (!REDUCED) {
        const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
        btn.animate(
          [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
          { duration: 500, easing: "ease-out" },
        );
      }
    }
    return;
  }
  // One warrior chosen: hand the caret to the open slot so the duel can be completed.
  if (state.a || state.b) {
    e.preventDefault();
    const missingSide = state.a ? "b" : "a";
    const missingInput = $(`input-${missingSide}`);
    if (missingInput) {
      // A lone "f" with one warrior chosen can land on a box below the fold
      // (a prefill or shared link already filled the other side): focus
      // without a jump, then bring the empty slot into view the same
      // "nearest" way the both-ready path scrolls the Resolve button, so
      // the finish line is visible instead of hunting for the hidden box.
      missingInput.focus({ preventScroll: true });
      missingInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      missingInput.select();
    }
    const missingStatus = document.getElementById(`search-status-${missingSide}`);
    if (missingStatus) {
      missingStatus.textContent = "Choose the other warrior, then F starts the duel.";
      // The status line can sit just off-screen on a long, settled page (a
      // prefill or shared link already filled the other side): bring the
      // message into view beside the box that just took the keys, the same
      // guard the mirror-duel branch above applies to its own status line, so
      // the reader sees the next step instead of only the empty field.
      missingStatus.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  } else {
    // An empty board: F previously did nothing, which read as a dead key.
    // Hand the caret to side A's search box (the first slot to fill) and name
    // the next step on its status line, the same way the one-warrior path
    // does, so F always lands somewhere useful instead of vanishing.
    const firstInput = $("input-a");
    if (firstInput) {
      firstInput.focus({ preventScroll: true });
      firstInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      firstInput.select();
    }
    const firstStatus = document.getElementById("search-status-a");
    if (firstStatus) {
      firstStatus.textContent = "Both sides are open — name a warrior, then F starts the duel.";
      // Same guard as the branches above: an F pressed from the chronicle or the
      // leaderboard far down a settled page would otherwise leave the hint off
      // screen, so scroll it into view next to the box holding the caret.
      firstStatus.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
});

// The "/" shortcut sends the caret to the slot that still needs a warrior
// instead of always back to the first one. It also updates the status so the
// UI reflects that resolving is the next step when both sides are filled.
// Ctrl/Cmd+K opens the same door, so a reader who learned that key on a guide
// page (or in any other search box) finds it waiting in the arena too.
document.addEventListener("keydown", (e) => {
  const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey;
  const searchKey = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k";
  // Keys pressed while an IME is composing text belong to the composition: "/"
  // or Ctrl+K mid-composition would yank the caret out of the field and drop
  // the half-built name on the floor. Leave them alone, the same way the
  // guide's header search guards its own shortcut.
  // A held "/" (or Ctrl+K) auto-repeats: without this guard each repeat re-runs
  // the focus/select/scroll hand-off several times a second, re-selecting the
  // slot's text and nudging the viewport long after the reader's intent was
  // served once. The "f" and "t" shortcuts guard the same way — only the first
  // press of a hold acts.
  if ((!slash && !searchKey) || e.defaultPrevented || e.isComposing || e.repeat) return;
  const target = e.target;
  const inField = target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
  // "/" pressed inside one of the arena's own search boxes used to be a silent
  // no-op: a reader mid-query had to reach for Ctrl+A to replace what they had
  // typed. Select that box's contents instead, so the next keystroke overwrites
  // it — the same hand-off the guide's search box already gives, and the one
  // Ctrl+K gives from anywhere on the page. Other fields (the feedback dialog's
  // textarea) keep swallowing "/" so a slash typed there is still a slash.
  if (slash && inField) {
    if (target.id === "input-a" || target.id === "input-b") {
      e.preventDefault();
      target.select();
    }
    return;
  }
  if (inField && !searchKey) return;
  e.preventDefault();
  // Continue the matchup where the user left off: once one fighter is chosen,
  // the slash shortcut takes them straight to the other slot.
  let targetInput = state.a && !state.b ? $("input-b") : $("input-a");
  if (state.a && state.b) {
    // Both sides filled — surface the shortcut rather than dropping focus into
    // a box with no query; also update the status so the hint line stays honest.
    // When Resolve is dead (mirror duel) the reader must replace a warrior,
    // so route to side B the same way the "f" shortcut does and say so plainly.
    if ($("fight-btn")?.disabled) targetInput = $("input-b") ?? targetInput;
    // The same "nearest" handoff the "f" shortcut gives: a bare focus() yanks
    // the viewport to the board on a long settled page; preventScroll keeps
    // the reader where they are unless the box is actually out of view.
    targetInput.focus({ preventScroll: true });
    targetInput.select();
    // The other branches of this handoff (and the "f" shortcut's) all use the
    // reduced-motion-aware scroll behavior; this one was a bare "nearest" scroll,
    // so a settled duel that sits below the fold gave the only lurch in the
    // board's keyboard handoffs. Same nearest-block, motion-aware behavior.
    targetInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    const side = targetInput.id.slice(-1);
    const mirror = $("fight-btn")?.disabled;
    const status = document.getElementById(`search-status-${side}`);
    if (status) {
      status.textContent = mirror
        ? "Both warriors are the same — pick a different one, then F starts the duel."
        : "Both warriors chosen — press F or Enter to start the duel.";
    }
    targetInput.title = mirror
      ? "A mirror duel can't resolve — press F or pick a replacement"
      : "Press F or Enter to resolve";
  } else {
    // The same "nearest" handoff the both-ready branch gives: a bare focus() yanks
    // the viewport to the board on a long settled page; preventScroll keeps the
    // reader where they are unless the open slot is out of view, and the
    // reduced-motion–aware scroll behavior matches the "f" shortcut's handoff.
    targetInput.focus({ preventScroll: true });
    targetInput.select();
    targetInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // The "f" shortcut names its next step on the status line; do the same
    // here so a reader who lands on the open slot with / sees the finish line
    // instead of a silent box.
    const status = document.getElementById(`search-status-${targetInput.id.slice(-1)}`);
    if (status) status.textContent = "Pick this warrior, then F starts the duel.";
  }
});

// T folds or unfolds the tale of the tape from anywhere on the page: a keyboard
// reader comparing two warriors can hide the rows without tabbing down to the
// toggle button, then bring them back with the same key. The shortcut only arms
// once both warriors stand (the toggle button is hidden until then) and never
// fires while typing, so a name containing a T is left alone.
document.addEventListener("keydown", (e) => {
  if (e.defaultPrevented || e.repeat) return;
  if (e.key.toLowerCase() !== "t" || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t instanceof HTMLElement && (t.matches("input, textarea, select") || t.isContentEditable)) return;
  const toggle = $("tape-toggle");
  // A hidden toggle means there is no tape to fold: leave the key alone rather
  // than swallowing it for a reader with only one warrior chosen.
  if (!toggle || toggle.hidden) return;
  e.preventDefault();
  // Ride the button's own click so the folded state, its label and its
  // aria-expanded all move through the one path that already owns them.
  toggle.click();
  // The toggle sits beside the tape, so a reader pressing T from the roster or
  // a search box may not see the change: bring the button into view the same
  // nearest-block, motion-aware way every other arena hand-off scrolls.
  toggle.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
});

/* ── Tools ── */

// On arrival, put the keyboard where the next action is: the Resolve button
// when both sides are already filled (prefill or ?a=&b= link), otherwise the
// first search box so the user can start typing a name right away.
document.addEventListener("DOMContentLoaded", () => {
  const inputA = document.getElementById("input-a");
  const inputB = document.getElementById("input-b");
  const fightBtn = document.getElementById("fight-btn");
  if (state.a && state.b && fightBtn) {
    // A shared ?a=&b= link lands the reader at the top of the page with the
    // Resolve button possibly off-screen; bring it into view first, the same
    // way a replayed or rolled matchup does, so the next Enter actually lands
    // on a visible control instead of an unseen one.
    if (fightBtn.disabled) {
      // A mirror-duel link leaves Resolve disabled: hand the keys to side B,
      // the same way the "f" shortcut does, so a shared link never lands on
      // a dead control. The side-B box can sit below the fold on a long page,
      // so bring it into view with the same "nearest" scroll the ready path
      // uses, instead of leaving the replacement target hidden.
      inputB.focus({ preventScroll: true });
      inputB.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      inputB.select();
    } else {
      // A shared link lands the reader on an armed Resolve button: a mouse reader
      // sees no focus ring on a plain button, so the brief outline pulse — the
      // same guard the "f" shortcut's hand-off applies — draws the eye to the
      // control that is ready to fire, and is skipped under reduced motion.
      fightBtn.focus({ preventScroll: true });
      fightBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      if (!REDUCED) {
        const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
        fightBtn.animate(
          [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
          { duration: 500, easing: "ease-out" },
        );
      }
    }
  } else if (inputA) {
    // On a fresh board, the most useful place for the hands is the first
    // empty search box — if side B is already filled (e.g. from a Back-button
    // journey), put the caret at side A so typing immediately starts a new
    // warrior instead of needing to click or tab somewhere else.
    // The first open slot, not the last: a fresh board (both empty) hands the
    // keys to side A — the top box — so typing starts where the eye lands, and
    // a Back-button journey with side B already filled still routes to side A.
    const targetInput = state.a ? inputB : inputA;
    if (targetInput) {
      targetInput.focus();
      targetInput.select();
      // Name the next step on the focused slot's status line the way the
      // "/" and "f" shortcuts already do: a reader handed the keys on arrival
      // should see the finish line immediately instead of a silent box.
      const st = document.getElementById(`search-status-${targetInput.id.slice(-1)}`);
      if (st) st.textContent = state.a
        ? "Choose the other warrior, then F starts the duel."
        : "Pick a warrior, then fill the other side.";
    }
  }
  // Wire the floating “next action” button once it enters the DOM.
  const floater = $("floater");
  if (floater) {
    // Defer sync until after boot/prefill complete and any async roster load settles.
    setTimeout(syncFloater, 0);
    document.addEventListener("visibilitychange", syncFloater);
  }
});


// A delegated listener fires the floating action for both mouse and keyboard.
document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target.closest("#floater") : null;
  if (!target) return;
  if (target.disabled) {
    // A tap on the not-yet-ready floater (the roster is still settling, so
    // syncFloater has not enabled it yet) used to die silently: route it to
    // the open search slot the idle label already names ("/ Search" or
    // "/ or f Fill B"), so the tap is never a no-op while the store arrives.
    const side = state.a ? "b" : "a";
    const input = $(`input-${side}`);
    if (input) {
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
    return;
  }
  // A settled duel: Rematch is the live next action — the same target the
  // Enter/Space verdict shortcuts fire, and the floater already advertises
  // "m Rematch · c Copy" — so a tap lands on it instead of the parked
  // Resolve button. When both slots are filled the Resolve control sits
  // disabled behind the verdict, so the verdict-visible branch is the only
  // one that reaches the parked-button path below.
  // A single $ yields the element itself; the old double $("verdict") ran the
  // boolean through document.getElementById and always read null, so this
  // branch fired on every floater tap and swallowed the Resolve/fill paths.
  if ($("verdict") && !$("verdict").hidden) {
    $("rematch-btn")?.click();
    return;
  }
  const btn = $("fight-btn");
  if (!btn || btn.disabled) {
    // No warriors picked yet, or the pair is a mirror duel and Resolve is dead
    // — route to whichever slot still needs a name (side B when the mirror
    // duel blocks the button, matching the "f" and "/" shortcuts that hand
    // keyboard readers to side B on the same board) and bring it into view
    // on a long page, so the tap never leaves the reader staring at the
    // floater with no feedback.
    const side = state.a ? "b" : "a";
    const input = $(`input-${side}`);
    if (input) {
      // preventScroll keeps the handoff to one smooth nearest-block scroll:
      // a bare focus() would first jump the page to the input, then the
      // scrollIntoView below would scroll it back — a visible double-jump on
      // a long, settled page (the same guard the picker's Escape clear gives).
      input.focus({ preventScroll: true }); input.select(); input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
    return;
  }
  btn.click();
});

const copyBtn = $("copy-btn");
copyBtn.setAttribute("aria-keyshortcuts", "c");
copyBtn.title = "Press C to copy the duel link";
// Announce the shortcut to screen readers too, not just on hover.
copyBtn.setAttribute("aria-keyshortcuts", "C");


// "f" puts keyboard users one keystroke away from resolving a ready duel.
const fightBtn = $("fight-btn");
fightBtn.setAttribute("aria-keyshortcuts", "f");
fightBtn.title = "Press F to focus, then Enter to resolve the duel";
// The "f" keydown listener lives in the first block above (near the top of
// the module) so a mirror-duel board (Resolve button disabled) hands the
// caret to side B instead of focusing a dead control.
// "Enter" fires a ready duel from anywhere outside the search boxes — the
// natural follow-up once both warriors are on the board. A focused button
// already activates on Enter natively, so it is left alone.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  // A focused link (leaderboard row, a famous-duel link) must keep its native
  // Enter-to-navigate: the fight button must not swallow it.
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || t.tagName === "BUTTON" || t.tagName === "A")) return;
  // A verdict on the board owns Enter: the Enter/Space rematch listener below
  // refights the settled pair, and without this guard this handler's mirror-duel
  // branch would also park the caret on side B in the very same keypress — one
  // key both refighting the duel and silently moving focus behind the reader.
  if ($("verdict") && !$("verdict").hidden) return;
  const btn = $("fight-btn");
  if (!btn) return;
  if (btn.disabled) {
    // One side is still empty (and no resolve is in flight): instead of
    // Enter doing nothing on a bare board, hand the caret to the slot that
    // still needs a warrior — the same handoff the "c" shortcut makes.
    if (!state.resolving && !(state.a && state.b)) {
      const side = !state.a ? "a" : "b";
      const input = $(`input-${side}`);
      if (input) {
        e.preventDefault();
        // The hand-off mirrors the "f" and "/" shortcuts: preventScroll keeps
        // the settled viewport from lurching, and "nearest" brings the open
        // slot into view when the reader is standing on the chronicle, so the
        // box the keys just landed on is visible instead of off-screen.
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        return;
      }
    }
    // Both sides stand but are the same warrior: Enter cannot resolve, so
    // hand the caret to side B to break the mirror duel with one keystroke.
    // The same preventScroll + "nearest" hand-off the "f" shortcut gives, so
    // a reader parked on the chronicle sees side B's box instead of keys
    // landing on an off-screen field.
    if (state.a && state.b) {
      e.preventDefault();
      const input = $("input-b");
      if (input) {
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // Name the next step on the slot's status line, the way the "f" and
        // "m" handoffs do: a reader sent here by Enter sees why the board
        // would not resolve instead of a silent box.
        const st = document.getElementById("search-status-b");
        if (st) st.textContent = "Both warriors are the same - pick a different one, then F starts the duel.";
        return;
      }
    }
    return;
  }
  e.preventDefault();
  btn.click();
});

// When a verdict sits on the board, letting Enter or Space resolve again from
// anywhere on the page gives keyboard users a direct "fight again" path — no
// need to hunt for the Resolve button first. The standalone Enter and Space
// handlers below each short-circuit when the verdict is visible so they don't
// double-fire; that way both buttons and shortcuts land on the same handler.
document.addEventListener("keydown", (e) => {
  if ((e.key !== "Enter" && e.key !== " ") || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  if ($("verdict").hidden) return;
  const t = e.target;
  // Don't steal keys inside search boxes, text areas, or from focused buttons / links (they handle themselves).
  if (!t || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable) return;
  if (t.tagName === "BUTTON" || t.tagName === "A") return;
  e.preventDefault();
  const btn = $("rematch-btn");
  if (!btn || btn.disabled) return;
  btn.click();
});

// Ctrl+Enter / Cmd+Enter starts the duel directly from anywhere on the page.
// The "both ready" hint in picker.js already names this shortcut, so making it
// actually work closes the gap between the message and the keyboard path.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || e.repeat) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (!state.a || !state.b || state.resolving) return;
  e.preventDefault();
  $("fight-btn").click();
});

// "Space" fires a ready duel the same way Enter does. The search-status lines
// already promise "press Space or Enter", but only Enter was wired.
document.addEventListener("keydown", (e) => {
  if (e.key !== " " || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable || t.tagName === "BUTTON" || t.tagName === "A")) return;
  // A verdict on the board owns Space: the shared Enter/Space rematch listener
  // refights the settled pair, so guard out here instead of letting this
  // handler's dead-Resolve branch park the caret on side B in the very same
  // keypress that refights the duel.
  if ($("verdict") && !$("verdict").hidden) return;
  const btn = $("fight-btn");
  if (!btn) return;
  if (!btn.disabled) {
    e.preventDefault();
    btn.click();
    return;
  }
  // Resolve is dead (bare board or mirror duel): hand Space off exactly the way
  // Enter does, so the key is never a no-op instead of moving the caret to the
  // slot that still needs a warrior.
  if (!state.resolving && !(state.a && state.b)) {
    const input = $(`input-${!state.a ? "a" : "b"}`);
    if (input) {
      // Same hand-off as the Enter and "f" paths: keep the viewport settled
      // with preventScroll and bring the open slot into view with "nearest",
      // so Space never leaves the keys on an off-screen box.
      e.preventDefault();
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
    return;
  }
  if (state.a && state.b) {
    e.preventDefault();
    const input = $("input-b");
    if (input) {
      // The mirror-duel hand-off brings side B into view with the same
      // preventScroll + "nearest" pattern the "f" shortcut uses, so Space
      // never parks the caret on a box the reader cannot see.
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
});

function randomMatchup() {
  if (!store.roster || store.roster.characters.length < 2) return;
  // Folk have a Red Book page but no duel record: only fighters roll.
  const fighters = store.roster.characters.filter((c) => c.duellable !== false);
  if (fighters.length < 2) return;
  clearResult();
  // A roll that lands on the very pair already standing on the board reads as
  // a dead key: pressing R twice in a row could hand back the same duel with
  // nothing visibly changed, and the reader has no way to tell the dice ran.
  // Re-draw a few times so a roll always moves the field on, and keep the last
  // draw so a two-fighter roster (whose only possible pair is the current one)
  // still rolls instead of looping.
  const curA = state.a?.slug, curB = state.b?.slug;
  let i = 0, j = 1;
  for (let attempt = 0; attempt < 6; attempt++) {
    i = Math.floor(Math.random() * fighters.length);
    j = Math.floor(Math.random() * (fighters.length - 1));
    if (j >= i) j++;
    const same = curA && curB &&
      ((fighters[i].slug === curA && fighters[j].slug === curB) ||
       (fighters[i].slug === curB && fighters[j].slug === curA));
    if (!same) break;
  }
  pick("a", fighters[i], { setInput: true, quiet: true });
  pick("b", fighters[j], { setInput: true, quiet: true });
  // A reader can be standing on the chronicle or leaderboard when they roll:
  // bring the fight button into view before focusing it, the same way a
  // replayed matchup does, so the next Enter actually lands on a visible control.
  // A trimmed build without a Resolve button keeps the roll working — the board
  // fills and the reader picks up the fight wherever the page offers it —
  // instead of the "r" shortcut throwing on a null control mid-keydown.
  const btn = $("fight-btn");
  if (btn) {
    btn.focus({ preventScroll: true });
    btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }
}

const randomBtn = $("random-btn");
randomBtn.setAttribute("aria-keyshortcuts", "r");
randomBtn.title = "Press R to roll a random matchup";
// "R" rolls a fresh matchup from anywhere on the page — mirrors the guide's
// / shortcut and keeps the keyboard path aligned with what the button declares.
// A verdict in flight is no obstacle: clear it first so "r" always starts
// fresh dice instead of silently doing nothing when the board looks ready.
document.addEventListener("keydown", (e) => {
  // A held R key auto-repeats, and every echo rolled another random matchup:
  // the board flickered through a burst of dice the reader never asked for,
  // each one resetting the duel in flight. One press must mean one roll — the
  // same repeat guard the S, N, F, "/" and T shortcuts already keep.
  if ((e.key !== "r" && e.key !== "R") || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (state.resolving) return;
  e.preventDefault();
  if (!$("verdict").hidden) reset();
  randomMatchup();
});


// The swap button turns the duel around: the same two warriors, read the
// other way round. One delegated listener serves the button, so the markup
// carries no inline handler and the control keeps working wherever it sits.
const swapBtn = $("swap-btn");
if (swapBtn) {
  swapBtn.setAttribute("aria-keyshortcuts", "s");
  // The arena's other shortcut buttons (Random duel, the verdict's Swap) name
  // their key in a hover title; the centre Swap button was the only one with no
  // standing cue, so the S shortcut stayed invisible to every mouse and touch
  // reader who had not already stumbled on it. Stamped here, beside the
  // accessible name it shares, so the two can never drift apart.
  swapBtn.title = "Press S to swap the two sides";
}
document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target.closest("#swap-btn") : null;
  if (!target) return;
  swapSides();
});

// "s" from anywhere is owned by tape.js ("S to swap, from anywhere"): its
// listener handles both the armed swap and the locked-state pulse, skips tape
// rows / text fields / native selects, and guards key auto-repeat. A second
// document-level "s" handler here double-fired on top of it — a plain S on
// a settled duel swapped twice and landed back on the same lineup, reading
// to the reader as a dead key — so the legacy copy was removed.
// After a verdict, "n" starts the next duel without hunting for the button.
const newBtn = $("new-btn");
newBtn.setAttribute("aria-keyshortcuts", "n");
newBtn.title = "Press N to start a new duel";
document.addEventListener("keydown", (e) => {
  // A held N auto-repeats: "n" with a verdict clears the board and re-arms
  // it on every echo, so one physical press must mean one new duel — the
  // same repeat guard "f", "/" and "t" already keep on their shortcuts.
  if (e.key.toLowerCase() !== "n" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if ($("verdict").hidden) {
    // No verdict on the board yet: "n" has nothing to clear, so instead of
    // dying as a no-op, hand the caret to the next open search slot (side A
    // when both stand) — the same never-a-no-op handoff the Space and Enter
    // shortcuts make when the board cannot resolve.
    const side = state.a && state.b ? "a" : state.a ? "b" : "a";
    const input = $(`input-${side}`);
    if (input) {
      e.preventDefault();
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      // Name the next step on the slot's status line, the way the "f" and "/"
      // handoffs do: a reader sent here by "n" should see the finish line
      // instead of a silent box.
      const st = document.getElementById(`search-status-${side}`);
      if (st) {
        st.textContent =
          state.a && state.b
            ? state.a.slug === state.b.slug
              ? "Both warriors are the same - pick a different one, then F starts the duel."
              : "Press F to resolve the current pair."
            : state.a
              ? "Choose the other warrior, then F starts the duel."
              : "Pick a warrior, then fill the other side.";
        // A settled page can sit long enough that the slot's status line is
        // just off-screen (a shared link or the "n" handoff both land readers
        // there): bring the message into view the same "nearest" way the "f"
        // shortcut's status update in this file does, so the cue actually shows.
        st.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
    return;
  }
  e.preventDefault();
  newBtn.click();
});

// "m" refights the last verdict: the same two warriors, a fresh resolve.
// It only makes sense once the verdict is on the board, so the guard mirrors
// the "n" shortcut and the resolve button's own in-flight protection.
const rematchBtn = $("rematch-btn");
if (rematchBtn) {
  rematchBtn.setAttribute("aria-keyshortcuts", "m");
  rematchBtn.title = "Press M to fight the same two warriors again";
}
document.addEventListener("keydown", (e) => {
  // A held M auto-repeats: the in-flight guard stops a second resolve, but the
  // echoes still hammer the rematch button and re-pulse it — one press, one
  // rematch, the same repeat guard the "n" shortcut above keeps.
  if (e.key.toLowerCase() !== "m" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  // A focused <select> owns "m" for its own type-ahead (jump to an option
  // starting with M), and a focused tape row owns its keys for its own
  // row-walk — the same guard tape.js's "s" swap applies to its own listener:
  // a double-fire there would swap and re-swap in one press.
  if (t instanceof Element && (t.closest(".tape-row") || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if (!$("verdict").hidden && !state.resolving) {
    e.preventDefault();
    $("rematch-btn").click();
    return;
  }
  // No verdict on the board yet: "m" has nothing to refight, so instead of
  // dying as a silent no-op, point at the one step that would produce one —
  // the same never-a-no-op handoff the "f" and "n" shortcuts make.
  e.preventDefault();
  if (state.a && state.b) {
    const btn = $("fight-btn");
    if (btn?.disabled) {
      // A mirror duel can't resolve: land the caret on side B the way the
      // "f" shortcut does and say why on its status line.
      const inputB = $("input-b");
      if (inputB) { inputB.focus({ preventScroll: true }); inputB.select(); inputB.scrollIntoView({ block: "nearest", behavior: scrollBehavior() }); }
      const st = document.getElementById("search-status-b");
      if (st) st.textContent = "Both warriors are the same — pick a different one, then F starts the duel.";
    } else if (btn) {
      btn.focus({ preventScroll: true });
      btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  } else {
    // One side still open: hand the caret to it so the next keystroke names
    // the missing warrior, like the "n" handoff.
    const side = state.a ? "b" : "a";
    const input = $(`input-${side}`);
    if (input) {
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
});

// "w" re-stages the settled duel with the sides reversed: Rematch refights the
// same order, New duel empties the board, and the pre-verdict "s" swap is inert
// once a verdict shows. The button's own swapSides path clears the verdict and
// lands the hands on the Resolve button, so the flipped duel is one Enter away.
const vswapBtn = $("vswap-btn");
if (vswapBtn) {
  vswapBtn.setAttribute("aria-keyshortcuts", "w");
  vswapBtn.title = "Press W to swap the two sides";
}
document.addEventListener("keydown", (e) => {
  // Swap is a toggle: a held W auto-repeats and flips the lineup back and
  // forth for as long as the key stays down — the same echo the "s" swap in
  // tape.js already guards against, so one press means one swap here too.
  if (e.key.toLowerCase() !== "w" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  // Same guard the "s" swap in tape.js applies: a focused tape row owns its
  // own keys (a double-fire would flip and re-flip the lineup in one press),
  // and a focused <select> keeps W for its type-ahead.
  if (t instanceof Element && (t.closest(".tape-row") || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if ($("verdict").hidden || state.resolving) return;
  e.preventDefault();
  vswapBtn?.click();
});

// "c" copies the shareable duel link: the Copy button already declares C in
// its aria-keyshortcuts and the floater advertises "c Copy" on a settled duel,
// but no listener ever bound the key, so a keyboard reader pressing C saw
// nothing happen. Mirror the delegated click's own copy-btn case: one side
// still open has no link to copy, so the key hands the caret to the slot
// that still needs a warrior and says why on its status line — the same
// never-a-no-op handoff the "n" and "m" shortcuts make.
document.addEventListener("keydown", (e) => {
  // A held C auto-repeats and re-runs the clipboard write on every echo: the
  // Copy button's own toast re-arms on repeats, so hold the key for a moment
  // and it flaps "Copy failed" / "Copied" — one press, one copy.
  if (e.key.toLowerCase() !== "c" || e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  // Same guard the "s" swap in tape.js applies: a focused tape row owns its
  // keys (a double-fire would copy the link while the row's own handler
  // thinks it's walking rows), and a focused <select> keeps C for type-ahead.
  if (t instanceof Element && (t.closest(".tape-row") || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if (!state.a || !state.b) {
    const openSide = state.a ? "b" : "a";
    const input = $(`input-${openSide}`);
    if (input) {
      e.preventDefault();
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
    const st = document.getElementById(`search-status-${openSide}`);
    if (st)
      st.textContent =
        openSide === "a"
          ? "Pick a first warrior before copying the duel link."
          : "Pick a second warrior before copying the duel link.";
    return;
  }
  e.preventDefault();
  copyPermalink($("copy-btn"));
});

function reset() {
  clearResult();
  for (const side of ["a", "b"]) {
    closeDrop(side);
    $(`input-${side}`).value = "";
    const clearBtn = $(`clear-${side}`);
    if (clearBtn) clearBtn.hidden = true;
    const searchbox = $(`input-${side}`).closest(".searchbox");
    if (searchbox) searchbox.classList.remove("has-text");
    const searchStatus = document.getElementById(`search-status-${side}`);
    if (searchStatus) searchStatus.textContent = "Enter a warrior's name to search.";
    state[side] = null;
    $(`card-${side}`).hidden = true;
    $(`hint-${side}`).hidden = false;
  }
  updateCenter();
  history.replaceState(null, "", "/arena");
  document.title = "Westmarch · The Arena";
  // After clearing, scroll to top so the search inputs are visible - the
  // reader was likely standing on the chronicle and does not know the verdict
  // vanished above them.
  if (window.scrollY > 0)
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  // A bare focus() would scroll the viewport to the input synchronously,
  // cancelling the smooth scroll-to-top that just started and landing the
  // reader with a jarring jump instead of a glide. The input sits at the top,
  // so preventScroll keeps the smooth hand-off and the ring still marks it
  // (the same guard the picker's Escape clear gives).
  $("input-a").focus({ preventScroll: true });
  // A cleared board is a new next action: re-sync the floater so it reads
  // "/ Search" instead of still advertising the resolve shortcut of the
  // lineup that just left the board.
  syncFloater();
}

// "c" copies the duel link - only when a verdict is on the board.
// Modifiers are excluded so Ctrl/Cmd+C keeps doing its native copy.
document.addEventListener("keydown", (e) => {
  if ((e.key !== "c" && e.key !== "C") || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (state.a && state.b) {
    e.preventDefault();
    copyPermalink($("copy-btn"));
  } else {
    // A half-picked duel cannot be linked yet: instead of silently doing
    // nothing, send the keyboard to the slot that still needs a warrior so
    // the user can finish the duel with one more keystroke.
    const side = !state.a ? "a" : "b";
    const input = $(`input-${side}`);
    if (input) {
      e.preventDefault();
      // Land the caret exactly where the missing name goes, like the "/" and
      // Enter handoffs: select any stale text and bring the box into view.
      // preventScroll keeps the jump smooth instead of an immediate focus
      // lurch, matching the "n" handoff and the reduced-motion guard.
      input.focus({ preventScroll: true });
      input.select();
      input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
});

// "/" focuses the search from anywhere on the board, matching the guide's
// shortcut. When one side is still open it lands on that slot — the next
// useful place to type — and only on a fresh or full board does it open the
// first box to start over. Typing inside a field keeps its literal "/".
document.addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  // One side still open: "/" lands on that slot instead of restarting on side A.
  const side = state.a && !state.b ? "b" : "a";
  const input = $(`input-${side}`);
  if (!input) return;
  e.preventDefault();
  input.focus({ preventScroll: true });
  input.select();
  // A verdict or a shared link can leave the search boxes above the fold while
  // the reader sits on the result; "/ -landed on the first box" should bring
  // that box into view the same nearest-block way the "f" and "n" handoffs do,
  // instead of focusing a box the reader cannot see.
  input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
});

// "Esc" dismisses the verdict and resets the board — consistent with the
// keyboard hint that already advertises it, and mirroring the guide search.

document.addEventListener("keydown", (e) => {
  // Ignore auto-repeat so holding Escape doesn't keep tearing down the board;
  // a deliberate second press still resets (same guard as fight.js).
  if (e.key !== "Escape" || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  // The search boxes own their Escape (cancel the search, close their
  // dropdown — see picker.js); without this guard the event would also
  // bubble here and reset the whole board behind the reader's back.
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  // An open dropdown is the innermost thing on screen: close it first, so a
  // verdict showing behind it survives the Escape and only the next one resets.
  for (const side of ["a", "b"]) {
    const drop = $(`drop-${side}`);
    if (drop && !drop.hidden) { e.preventDefault(); closeDrop(side); return; }
  }
  if (!$("verdict").hidden) {
    e.preventDefault();
    reset();
    return;
  }
});

/* ── Start ── */
// A history row reloads its matchup onto the board. Wired here to keep the
// module graph free of import cycles.
hooks.loadMatchup = (wa, lb) => {
  // A prior verdict sits between the search inputs and the rest of the page;
  // remove it before staging the new lineup so the reader sees the empty slots
  // and starts typing immediately instead of scrolling around the old result.
  if (!$("verdict").hidden) clearResult();
  const pa = store.bySlug.get(wa);
  const pb = store.bySlug.get(lb);
  if (!pa || !pb) {
    // A warrior has left the roster since this row was written: instead of
    // silently dropping the tap, name the missing side and hand the keys to
    // its slot so the reader can pick a replacement with one more keystroke.
    const side = !pa ? "a" : "b";
    const input = $(`input-${side}`);
    // Land the hands on the missing side's box AND bring that box into view:
    // a replay tapped from the chronicle down at the page's foot otherwise
    // focuses an input the reader cannot see, the same hand-off the settling
    // replay path below already gives.
    if (input) { input.focus({ preventScroll: true }); input.select(); input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() }); }
    const status = document.getElementById(`search-status-${side}`);
    if (status) status.textContent = `“${!pa ? wa : lb}” is no longer in the chronicle — pick that side to continue.`;
    return;
  }
  pick("a", pa, { setInput: true, quiet: true });
  pick("b", pb, { setInput: true, quiet: true });
  // A replayed duel is re-staged in the arena section above the chronicle:
  // bring the fight button back into view before focusing it, so the eye
  // follows the pointer instead of staying on the history list.
  const btn = $("fight-btn");
  btn.focus({ preventScroll: true });
  btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
};

wireSearchBoxes();
for (const id of ["input-a", "input-b"]) {
  const el = $(id);
  if (el) el.setAttribute("autocomplete", "off");
}
resolveMatchup();
boot();

document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target.closest("button") : null;
  if (!target) return;

  switch (target.id) {
    case "fight-btn":
      resolveMatchup();
      break;
    case "new-btn":
      reset();
      break;
    case "random-btn":
      // A resolve in flight must not be clobbered; a fresh verdict on the
      // board is no obstacle — clear it so the button always leads to fresh
      // dice, mirroring the "r" shortcut.
      if (state.resolving) return;
      if (!$("verdict").hidden) reset();
      randomMatchup();
      break;
    case "floater":
      // The floater names one primary next action; clicking it performs that
      // action instead of only advertising it, so a pointer user gets the same
      // handoff the keyboard shortcuts give. The branch conditions mirror
      // syncFloater's floater text one-to-one: verdict on the board rematches,
      // a ready pair resolves, a mirror duel and any open slot hand the caret
      // to the slot that still needs a warrior, exactly like the "/" key.
      if (state.a && state.b && !$("verdict").hidden) {
        resolveMatchup();
        break;
      }
      if (state.a && state.b) {
        if ($("fight-btn")?.disabled) {
          // A mirror duel can't resolve: route to side B's box the same way the
          // "/" shortcut does so the click promises a visible change.
          const inB = $("input-b");
          if (inB) {
            inB.focus({ preventScroll: true });
            inB.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            inB.select();
          }
        } else {
          resolveMatchup();
        }
        break;
      }
      const open = state.a ? "b" : "a";
      const inp = $(`input-${open}`);
      if (inp) {
        inp.focus({ preventScroll: true });
        inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        inp.select();
      }
      break;
    case "copy-btn":
      if (!state.a || !state.b) {
        // A copy click with an open slot used to be swallowed with no
        // feedback, reading as a dead button: say which side is missing on
        // that slot's status line and hand the keys to it, the same way the
        // "f" shortcut names the open warrior instead of staying silent.
        const openSide = state.a ? "b" : "a";
        const st = document.getElementById(`search-status-${openSide}`);
        if (st)
          st.textContent =
            openSide === "a"
              ? "Pick a first warrior before copying the duel link."
              : "Pick a second warrior before copying the duel link.";
        const openInput = $(`input-${openSide}`);
        openInput?.focus({ preventScroll: true });
        openInput?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        return;
      }
      copyPermalink($("copy-btn"));
      break;
    case "rematch-btn":
      // A verdict is on the board only when both warriors stand, so the
      // re-resolve's own guard is enough: it fights the same pair again.
      resolveMatchup();
      break;
    case "vswap-btn":
      // The verdict is on the board only when both warriors stand, so the swap's
      // own guard (both slots filled, not resolving) is enough: it clears the
      // verdict, re-stages the flipped lineup and hands the keys to Resolve.
      if (!state.resolving) swapSides();
      break;
    case "tape-toggle":
      toggleTape();
      break;
  }
  // A button that carries the "tape-toggle" id itself already fired the switch
  // case above: a second closest hit would toggle the tape twice and leave it
  // exactly where it started. Only a button nested inside a #tape-toggle
  // wrapper still needs the closest lookup — guard against double-toggling.
  const tapeToggleEl = target.id === "tape-toggle" ? null : target.closest("#tape-toggle");
  if (tapeToggleEl) { toggleTape(); return; }
});

/* ── Handle famous duel links & leaderboard rows ─────────────────── */
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  if (!(e.target instanceof Element)) return;
  const rankLink = e.target.closest("a.rank-link");
  if (rankLink) {
    // A leaderboard row replays in place: a full reload would drop the reader
    // back to the top of the page and re-paint the whole arena just to open
    // one duel, so stage the lineup like a history-row replay does, keep the
    // share URL in the address bar, and let the reader stay where they stood.
    const params = new URL(rankLink.href, location.origin).searchParams;
    const ra = params.get("a");
    const rb = params.get("b");
    if (ra && rb && store.bySlug.has(ra) && store.bySlug.has(rb)) {
      e.preventDefault();
      hooks.loadMatchup(ra, rb);
      history.replaceState(null, "", rankLink.pathname + rankLink.search);
    }
    // Both slugs come from the live roster, so the guard fails only while the
    // board is still settling: let the native navigation cover that edge.
    return;
  }
  const link = e.target.closest("a.famous-link");
  if (!link) return;
  
  e.preventDefault();
  // Parse the href as a real URL: a link without a query string used to feed
  // `undefined` into the search params, so its slugs were silently dropped.
  const params = new URL(link.href, location.origin).searchParams;
  const pa = params.get("a");
  const pb = params.get("b");
  
  if (pa && store.bySlug.has(pa)) {
    pick("a", store.bySlug.get(pa), { setInput: true, quiet: true });
  }
  if (pb && store.bySlug.has(pb)) {
    pick("b", store.bySlug.get(pb), { setInput: true, quiet: true });
  }
  // The board was staged in place, so the address bar has to follow it: the
  // leaderboard replay above already rewrites the URL for the same reason, and
  // without this a famous duel that opened in place left the bar showing the
  // previous matchup — a bookmark or a copy straight out of the address bar
  // then shared a duel nobody was looking at. Only rewrite once something
  // actually landed, so a link naming no known warrior still reports its miss
  // against the page the reader is on. The chronicle's own view params ride
  // along untouched, so a reload after a famous duel resumes the same depth
  // and order instead of snapping back to the top.
  if ((pa && store.bySlug.has(pa)) || (pb && store.bySlug.has(pb))) {
    const staged = new URL(link.href, location.origin);
    const here = new URLSearchParams(location.search);
    for (const k of ["hist-offset", "hist-asc"]) {
      const v = here.get(k);
      if (v !== null) staged.searchParams.set(k, v);
    }
    history.replaceState(null, "", staged.pathname + staged.search);
  }
  // A famous-duel link that names a warrior no longer in the roster would
  // otherwise stall on an empty side of the board: name the missing side so
  // the user knows to pick a replacement instead of waiting on the Resolve
  // button, which will not open until both sides stand.
  const missingA = pa && !store.bySlug.has(pa);
  const missingB = pb && !store.bySlug.has(pb);
  const missing = missingA || missingB;
  updateCenter();
  // updateFightButton hides the error line whenever the two sides are not an
  // identical pair, so the missing-warrior note must land after it.
  if (missing) {
    const msg = missingA && missingB
      ? `“${pa}” and “${pb}” are no longer in the chronicle — pick both sides of the duel to continue.`
      : `“${missingA ? pa : pb}” is no longer in the chronicle — pick that side of the duel to continue.`;
    showError(msg);
    // The missing warrior leaves one side of the board dead: hand the reader's
    // hands to that side's search box so the fix is one keystroke away — the
    // same handoff every rejected-pick path gives instead of stranding focus
    // on the dead link that brought the reader here.
    const openSide = missingA ? "a" : "b";
    const openInput = $(`input-${openSide}`);
    if (openInput) {
      openInput.focus({ preventScroll: true });
      openInput.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      openInput.select();
    }
  }
  // A fully staged famous duel used to leave the reader's hands parked on the
  // link they had just activated: the board changed under them with no
  // hand-off, so a keyboard reader had to tab back up to Resolve to fight the
  // duel the link opened. Hand the keys to the Resolve button - the same
  // focus + scroll + pulse hand-off the "f" shortcut gives - so one Enter
  // starts the fight. Skipped while a duel is resolving, and when the pair is
  // a mirror duel (Resolve is dead there, and the missing-side branch above
  // owns the repair); the pulse is skipped under reduced motion like every
  // other hand-off in the arena.
  if (!missing && !state.resolving) {
    const resolveBtn = $("fight-btn");
    if (resolveBtn && !resolveBtn.disabled) {
      resolveBtn.focus({ preventScroll: true });
      resolveBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      if (!REDUCED) {
        const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
        resolveBtn.animate(
          [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
          { duration: 500, easing: "ease-out" },
        );
      }
    }
  }
});

// Ctrl/Cmd+Enter fights the staged duel from anywhere on the page — including
// from inside a search box, where bare Enter keeps its own meaning (picking
// the top result). A reader who arrived on a shared link, or just finished
// naming both warriors, shouldn't have to hunt for the Resolve control first:
// one chord starts the duel. The chord routes through the button's own click
// path, so every guard the button owns — the resolving state, the mirror
// lock, the half-staged board — still applies, and the focus + nearest-scroll
// hand-off is the same one the "f" shortcut and the famous-link path give.
document.addEventListener("keydown", (e) => {
  // Key auto-repeat must not queue a second resolve behind the first.
  if (e.repeat) return;
  // Bare Enter keeps its per-context meanings (input: pick the top result;
  // focused control: activate it) — only the modifier chord is ours. Alt is
  // excluded so OS and screen-reader chords keep working untouched.
  if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || e.altKey || e.defaultPrevented) return;
  // The same gates the floater's branches apply: never interrupt a duel
  // mid-resolve, and leave a settled verdict to its own rematch keys (M,
  // Enter on the focused rematch button).
  if (state.resolving) return;
  const verdict = $("verdict");
  if (verdict && !verdict.hidden) return;
  const btn = $("fight-btn");
  // A disabled Resolve covers both the half-staged board and the mirror lock.
  if (!btn || btn.disabled) return;
  // Already parked on Resolve: let the browser's native Enter activation fire
  // the button exactly once — calling click() here as well would race a
  // second resolve behind the native one.
  if (e.target === btn) return;
  // Cancel the focused control's own Enter activation (a reader sitting on a
  // link or the floater) so the duel fires once, through the click path.
  e.preventDefault();
  btn.focus({ preventScroll: true });
  btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  btn.click();
});

// "1" and "2" name a side outright: "/" hands the caret to the first slot that
// still needs a warrior, so a keyboard reader who wants to replace the side
// that is ALREADY filled has to tab there by hand. The digits jump straight to
// that side's search box — 1 for warrior A, 2 for warrior B — with the current
// name selected, so the next keystroke replaces it instead of appending, the
// same hand-off the backfill and rejected-pick paths give. Bare digits only: a
// focused field keeps them for its own typing and type-ahead, and the modifier
// chords belong to the browser and the screen reader. The shortcut is
// advertised on the boxes themselves, so assistive tech can discover it.
document.addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  if (e.key !== "1" && e.key !== "2") return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  const input = $(e.key === "1" ? "input-a" : "input-b");
  if (!input) return;
  e.preventDefault();
  input.focus({ preventScroll: true });
  input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  input.select();
  // The same brief outline pulse every other hand-off in the arena gives ("f",
  // the staged-duel link): a digit press moves the caret to a box that may sit
  // at the very edge of the viewport, and without the pulse a sighted reader
  // gets no confirmation that the keystroke landed on the slot they asked for.
  // Skipped under reduced motion, like every other hand-off here.
  if (!REDUCED) {
    const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
    input.animate(
      [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
      { duration: 500, easing: "ease-out" },
    );
  }
});

for (const [key, id] of [["1", "input-a"], ["2", "input-b"]]) {
  const input = $(id);
  if (input && !input.hasAttribute("aria-keyshortcuts")) input.setAttribute("aria-keyshortcuts", key);
}

// "/" hands the caret to whichever slot still needs a warrior: the first box
// that is empty or no longer holding its picked name, selected so the next
// keystroke starts a fresh query instead of appending. "1"/"2" name a side
// outright; this one just finds the side that needs a name, which is what a
// reader staging a first duel usually wants. Bare "/" only - a focused field
// keeps it for typing, and the modifier chords stay with the browser. One
// delegated listener on the document, so there is no per-input handler and no
// inline attribute to trip the strict CSP.
document.addEventListener("keydown", (e) => {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
  if (e.key !== "/") return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  const slot = (id) => $(id);
  const needsName = (input, side) => {
    const picked = state[side];
    return !picked || input.value !== picked.name;
  };
  const target = [["input-a", "a"], ["input-b", "b"]].find(([id, side]) => needsName(slot(id), side));
  // A full board left "/" a dead key: both slots held their picked names, the
  // find came up empty and the keystroke fell through in silence — even though
  // the mirror branch of the floater advertises "/ or f Replace" and its title
  // promises the shortcut works there. Fall back to side A with its name
  // selected so the next keystroke replaces warrior A — the same hand-off "f"
  // gives side B when a mirror duel locks the Resolve button. On a settled
  // board the same fallback hands the caret to the first box, so "/" opens the
  // staging of the next duel instead of doing nothing.
  const input = slot(target ? target[0] : "input-a");
  if (!input) return;
  e.preventDefault();
  input.focus({ preventScroll: true });
  input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  input.select();
  // The same brief outline pulse every other hand-off in the arena gives ("f",
  // "1"/"2", the prefill and swap paths): "/" can land the caret on a box that
  // sits at the very edge of the viewport — or below the floater the reader was
  // just reading — and without the pulse a sighted reader gets no confirmation
  // the keystroke landed on the slot it named. The target is never already
  // focused (a focused field bails above), so the pulse always marks a real
  // move. Skipped under reduced motion, like every other hand-off here, and it
  // rides the shared --focus-width token so a focus-width refresh re-tunes it
  // beside every other ring.
  if (!REDUCED) {
    const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
    input.animate(
      [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
      { duration: 500, easing: "ease-out" },
    );
  }
});

// A search box that already holds a picked warrior's name is replaceable:
// focusing it (Tab or click) selects the name so the next keystroke starts a
// fresh query instead of appending — the same "next keystroke replaces"
// hand-off the "1"/"2" and "/" shortcuts already give. One delegated focusin
// listener covers both boxes, no per-input handler, no inline attribute, so
// the strict CSP holds.
document.addEventListener("focusin", (e) => {
  const input = e.target;
  if (!input || !input.matches || !input.matches("input[id^='input-']")) return;
  const side = input.id === "input-a" ? "a" : "b";
  const picked = state[side];
  if (!picked || input.value !== picked.name) return;
  input.select();
});