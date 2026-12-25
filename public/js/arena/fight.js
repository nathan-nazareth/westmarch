// ── Resolving a matchup, and the verdict it produces ──────────────────────
import { $, REDUCED, esc, hooks, isEldest, state, wait, scrollBehavior, scrollBlock } from "./core.js";
import { markTapeLeads, hideError, showError, updateCenter, updateFightButton } from "./tape.js";
import { loadHistory, recordMatchup, refreshFooter, chronicleShareParams } from "./history.js";

// The 900px mobile/desktop split and the reduced-motion preference both live
// behind the shared live readers in scroll-behavior.js (re-exported from
// core.js): one MediaQueryList each, one 'change' event on resize or setting
// flip, and a plain boolean read on the hot path instead of the old
// per-call matchMedia() probes that built a fresh object every scroll hop.
const _isNarrow = () => scrollBlock() === "start";

// One retained headers object for the duel POST: the arena re-POSTs the same
// pair constantly, so hoisting the content-type header keeps the hot resolve
// path off the fresh object-literal allocation on every duel.
const FIGHT_HEADERS = { "content-type": "application/json" };
// One retained body object for the duel POST, mirroring the retained headers
// above: the arena re-POSTs the same pair constantly, and the old literal
// `{ a: …, b: … }` allocated a fresh two-field object on every duel. The two
// slug fields hold the same strings the arena already holds, so the
// serialized body is byte-identical with one fewer allocation per duel.
const FIGHT_BODY = { a: "", b: "" };

/* Brief outline pulse that shares its width with every other focus ring in
   the arena: it reads the same --focus-width token the suggestion-pick
   hand-off in picker.js uses, so a focus-width refresh re-tunes these
   hand-off pulses beside every other ring in the arena, one source. */
function pulseOutline(el) {
  const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
  el.animate(
    [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
    { duration: 500, easing: "ease-out" },
  );
}

/* One-key duel start from anywhere: when the Resolve button is armed and the
   reader is not typing, Enter kicks off the verdict the way a click does, so
   a settled pairing is one keystroke from its outcome instead of a hunt for
   the button. Enter only — Space still scrolls the page, and a focused tape
   row or the button itself keep their native Enter handling so nothing
   double-fires. */
function wireDuelKey() {
  document.addEventListener("keydown", (e) => {
    const isEnter = e.key === "Enter";
    // A mnemonic rematch key: "r" joins Enter as a one-key rematch when a
    // verdict is on the board — mouse readers find it under the Rematch
    // button's label, and it never re-resolves a staged duel (below).
    const isRematchKey = !isEnter && (e.key === "r" || e.key === "R");
    if (!isEnter && !isRematchKey) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    // A focused <select> owns its letters natively: its type-ahead jumps to
    // the option starting with the typed character, so a bare "r" there is a
    // lookup, not a rematch request. Firing the shortcut would swap the
    // reader's choice out from under them mid-type, so hand the key back to
    // the control the same way a search box already gets its letters back.
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    // A focused control owns Enter natively: the rematch, share and replay
    // buttons (and the clickable "closest match" suggestion links) each
    // activate on Enter, and letting the global shortcut fire the Resolve
    // button on top would double-trigger — Enter on Rematch would both stage
    // the next duel and re-resolve the old one. Only a focus that is not on
    // an interactive control may take the one-key shortcut.
    if (t instanceof Element && t.closest("button, a")) return;
    const btn = $("fight-btn");
    if (!btn || t === btn) return;
    // A focused tape row owns Enter (it may also fire an S-swap) — guard here,
    // before either the rematch or the resolve branch, so pressing Enter on a
    // selected chronicle row never silently rematches a settled verdict or
    // re-resolves the old one instead of doing what the row intends.
    if (t && t.closest && t.closest(".tape-row")) return;
    // With a verdict on the board the natural next action is a rematch, not a
    // re-resolve: a bare Enter (the one-key pattern this handler exists for)
    // should kick off the rematch exactly like a click on its button would,
    // so a settled pairing is one keystroke from the next duel instead of a
    // Tab hunt across the "again" strip. A focused Rematch button still keeps
    // its native Enter (the closest("button, a") check above), so no double-fire.
    const verdict = $("verdict");
    if (verdict && !verdict.hidden) {
      const rematch = $("rematch-btn");
      if (rematch) {
        e.preventDefault();
        rematch.click();
      }
      return;
    }
    // "r" only rematches a finished duel: without a verdict on the board it
    // must not stage a resolve (a typed "r" in a settled matchup would
    // otherwise fire the fight the reader never asked for).
    if (!isEnter) return;
    if (btn.disabled) {
      // A disabled Resolve means the board is not ready: either a slot is
      // open, or a mirror duel is staged. When a slot is open, a bare Enter
      // would otherwise be a silent no-op and strand the reader — hand the
      // keys to the open slot's input exactly the way the Space handler in
      // main.js does, one keystroke from a pick. A mirror duel has no empty
      // slot: swapping the sides is the real next action, so leave it be.
      if (!state.resolving) {
        const emptySide = !state.a ? "a" : !state.b ? "b" : null;
        if (emptySide) {
          const input = $(`input-${emptySide}`);
          if (input) {
            e.preventDefault();
            input.focus({ preventScroll: true });
            input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            // Select so the next keystroke types a name instead of appending
            // to a stand-in the backfill may have left behind.
            input.select();
            // A mouse user pressing Enter on a not-ready board got only a
            // silent focus shift: flash the input's outline the same brief
            // way the dismissed-verdict and backfill hand-offs do, so the
            // keystroke's landing spot is visible even when the input sat
            // above the fold. Skipped under reduced motion.
            if (!REDUCED) pulseOutline(input);
            return;
          }
        } else {
          // Mirror duel (both slots hold the same warrior): Enter with no
          // empty slot was a silent no-op that stranded the reader on the
          // settled board with no visible next action. Focus side A's input
          // — matching the floater's "/ Replace" hint — so starting the
          // replacement is one keystroke from here.
          e.preventDefault();
          const input = $("input-a");
          if (input) {
            input.focus({ preventScroll: true });
            // The mirror-duel branch previously scrolled with the browser's
            // unpinned smooth scroll-behavior: under prefers-reduced-motion a
            // focus hop would glide instead of landing. Honour the reader's
            // motion preference here too — the same scrollBehavior() hand-off
            // the empty-slot branch above gives.
            input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
            input.select();
            // A mouse user pressing Enter on a mirror-staged board got only a
            // silent focus shift: flash the input's outline the same brief way
            // the empty-slot hand-off above does, so the replacement's landing
            // spot is visible even when the input sat above the fold. Skipped
            // under reduced motion, like every other pulse in the file.
            if (!REDUCED) pulseOutline(input);
          }
        }
      } else {
        // While a resolve is in flight Enter was a silent no-op: the reader
        // had no feedback that the key registered and no cue for where the
        // outcome would land. Bring the busy board into view instead — the
        // "Resolving…" button and the verdict area are exactly where the
        // attention should go next.
        e.preventDefault();
        btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
      return;
    }
    // A focused tape row owns Enter (it may also fire an S-swap) — don't race it.
    if (t && t.closest && t.closest(".tape-row")) return;
    e.preventDefault();
    btn.click();
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireDuelKey, { once: true });
else wireDuelKey();

/* Escape dismisses the verdict: a keyboard reader who has just read the
   outcome can press Escape to clear it and return to the pick stage without
   hunting for the "Clear" control in the "again" strip, which is easy to
   miss on a short screen. The handler ignores inputs and contenteditable
   targets so an active search box keeps its native Escape-to-blur behaviour. */
function wireEscapeDismiss() {
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target;
    // A focused <select> uses Escape to close its own open list; leave that alone.
    // An empty search box has nothing for Escape to blur or clear, so it may
    // still dismiss a visible verdict; a box holding text keeps its own Escape.
    const emptyBox = t && t.tagName === "INPUT" && t.value === "";
    if (t && !emptyBox && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    const verdict = $("verdict");
    if (verdict && !verdict.hidden) {
      clearResult();
      // The dismissal strands the reader's cursor on the first slot with the
      // dismissed warrior's name still in it: select it, the same way the
      // Enter hand-offs above do, so the next keystroke types a fresh name
      // instead of appending to the one that was just cleared.
      const inp = $("input-a");
      if (inp) {
        inp.focus({ preventScroll: true });
        // The just-cleared verdict can sit in the viewport while side A's
        // search box is above the fold (a phone, a settled long page): bring
        // it into view the same way the clearResult hand-off does, so a
        // reader who dismissed the verdict sees where the next pick happens
        // instead of hunting up the board.
        inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        inp.select();
      }
    }
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireEscapeDismiss, { once: true });
else wireEscapeDismiss();

export async function resolveMatchup() {
  if (!state.a || !state.b || state.resolving) return;
  state.resolving = true;
  updateFightButton();
  clearResult();
  const btn = $("fight-btn");
  btn.textContent = "Resolving…";
  btn.classList.add("is-resolving");
  btn.setAttribute("aria-busy", "true");

  try {
    FIGHT_BODY.a = state.a.slug;
    FIGHT_BODY.b = state.b.slug;
    const [result] = await Promise.all([
      fetch("/api/fight", {
        method: "POST",
        headers: FIGHT_HEADERS,
        body: JSON.stringify(FIGHT_BODY),
      }).then(async (r) => {
        if (!r.ok) {
          const e = await r.json().catch(() => null);
          throw new Error((e && e.error) || `The duel could not be resolved (${r.status}).`);
        }
        return r.json();
      }),
      wait(REDUCED ? 0 : 400),
    ]);
    // The Eldest cannot be weighed: the arena glitches for a breath, and his
    // song takes the verdict's place. See showSong.
    if (isEldest(state.a) || isEldest(state.b)) {
      if (!REDUCED) {
        document.documentElement.classList.add("is-glitching");
        await wait(1200);
        document.documentElement.classList.remove("is-glitching");
      }
      showSong();
    } else {
      showVerdict(result);
    }
  } catch (e) {
    showError(e.message || "Could not resolve the matchup.");
    // A failed re-resolution should not leave the tab still claiming a
    // winner — let updateCenter restore the title from its single source of
    // truth, the same path every pick and clear already takes, instead of
    // a hand-built string that can drift from the rest of the arena.
    updateCenter();
    // A failed resolve leaves the board's state unchanged (slots still open, or
    // the full lineup ready to retry), but the floater may still advertise
    // the pre-fight actions — re-sync it the way showVerdict and clearResult
    // do, so it points at the next real action: search for an open slot,
    // retry the Resolve on a full one, not the stale labels of the miss.
    hooks.syncFloater?.();
    // Hand focus to the next action that can undo the miss instead of
    // stranding it: an open slot needs a warrior, so the empty search box
    // gets the keys; a full lineup gets the Resolve button — the one
    // control that retries the duel. preventScroll keeps the error message
    // (just painted above the board) in view.
    const emptySide = !state.a ? "a" : !state.b ? "b" : null;
    const emptyInput = emptySide ? $(`input-${emptySide}`) : null;
    const focusTarget = emptyInput || btn;
    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
      if (emptyInput) {
        // Select any backfill placeholder text so the next keystroke types a
        // name instead of appending to the stand-in — mirrors the Enter-key
        // handler above, which does the same on its focus hand-off.
        emptyInput.select();
      }
      // A failed resolve leaves the reader's eye on the error, not the control
      // that can undo it: pulse the focused control's outline the way
      // clearResult does on its hand-off, so the next action is visible
      // without hunting for it.
      pulseOutline(focusTarget);
    }
  } finally {
    state.resolving = false;
    btn.textContent = "Resolve the duel";
    btn.classList.remove("is-resolving");
    btn.setAttribute("aria-busy", "false");
    updateFightButton();
  }
}

export function showVerdict(result) {
  const winnerSide = state.a.slug === result.winner.slug ? "a" : "b";
  const loserSide = winnerSide === "a" ? "b" : "a";

  // Keep keyboard and screen-reader users oriented after the duel resolves.
  // Focus the rematch button, not the resolve button far above or the static
  // title — the rematch button sits inside the verdict panel that just scrolled
  // into view, so focus and viewport stay together and the most likely next
  // action (fight again) is one Enter key away. Leave it in the native button
  // tab order instead of forcing tabindex="-1", which permanently dropped
  // Rematch from keyboard Tab navigation after the first verdict.
  const rematchBtn = $("rematch-btn");
  if (rematchBtn) {
    rematchBtn.focus({ preventScroll: true });
    // The verdict can open below the fold on a short screen: preventScroll keeps
    // the focus hand-off from jumping a settled viewport, but it can also strand
    // the reader out of sight. "nearest" brings the panel into view only when it
    // is not already on screen, so a short viewport is never left stranded.
    rematchBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  } else {
    const verdictTitle = $("verdict-title");
    verdictTitle.setAttribute("tabindex", "-1");
    verdictTitle.focus({ preventScroll: true });
    verdictTitle.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }

  const wCard = $(`card-${winnerSide}`), lCard = $(`card-${loserSide}`);
  wCard.classList.add("victorious");
  lCard.classList.add("defeated");
  const wBadge = $(`badge-${winnerSide}`), lBadge = $(`badge-${loserSide}`);
  wBadge.textContent = "Victor";
  wBadge.className = "badge win";
  lBadge.textContent = "Vanquished";
  lBadge.className = "badge loss";
  wBadge.hidden = false;
  lBadge.hidden = false;

  markTapeLeads();

  const wp = result.winner.power, lp = result.loser.power;
  const gap = wp - lp;
  const margin =
    gap < 2 ? "A duel decided by a hair's breadth" :
    gap < 5 ? "A narrow verdict" :
    gap < 12 ? "A clear verdict" :
    gap < 25 ? "A decisive victory" :
    "No contest";

  $("verdict-title").textContent = `${result.winner.name} prevails`;
  // The open tab should say what just happened on the board — and reset()
  // restores "Westmarch · The Arena" when the duel is cleared.
  document.title = `${result.winner.name} defeats ${result.loser.name} · Westmarch · The Arena`;
  $("verdict-scores").innerHTML =
    `<span class="sw">${esc(result.winner.name)} ⚡${wp}</span><span class="sl">⚡${lp} ${esc(result.loser.name)}</span>`;
  $("verdict-margin").textContent = `${margin} — margin ${(Math.round(gap * 10) / 10).toFixed(1)}.`;
  $("verdict-why").textContent = result.why;

  // The book's own account, when the books record this duel.
  const canon = result.canon;
  const canonWrap = $("verdict-canon-wrap");
  if (canonWrap) {
    if (canon) {
      $("verdict-canon").textContent = `📖 ${canon.note}`;
      $("verdict-canon-src").textContent = "— " + ({ h: "The Hobbit", l: "The Lord of the Rings", s: "The Silmarillion" })[canon.src];
      canonWrap.hidden = false;
    } else canonWrap.hidden = true;
  }
  $("verdict").hidden = false;
  $("again-buttons").hidden = false;

  // The power bar settles to the winner's share of total strength.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  wFill.setAttribute("width", "50");
  lFill.setAttribute("width", "50");
  lFill.setAttribute("x", "50");
  const wShare = (wp / (wp + lp)) * 100;
  requestAnimationFrame(() => setTimeout(() => {
    // The verdict may have been cleared (or replaced by a new resolve) before
    // the bar settled; a stale animation would repaint the old winner's split
    // over the neutral 50/50 that clearResult just restored.
    if ($("verdict").hidden) return;
    wFill.setAttribute("width", String(wShare));
    lFill.setAttribute("x", String(wShare));
    lFill.setAttribute("width", String(100 - wShare));
  }, 10));

  recordMatchup(result.winner.name, result.loser.name);
  loadHistory();
  refreshFooter();

  // The verdict can land below the fold — bring it into view wherever the
  // reader sits. On a phone the panel is taller than the viewport, so
  // "nearest" would only slide its bottom sliver into view and leave the
  // title and scores out of reach: land on the panel's top edge instead,
  // the same mobile target clearResult uses. Desktop keeps "nearest", a
  // no-op when the verdict is already on screen.
  $("verdict").scrollIntoView({
    block: scrollBlock(),
    behavior: scrollBehavior(),
  });
  // The board just settled on a verdict: the floating next-action button may
  // still be showing "f Resolve · s Swap" from before the fight, so re-sync
  // it so a reader's eye lands on "m Rematch" — the action that now follows.
  hooks.syncFloater?.();
}

/* ── Tom's song: the verdict when the Eldest is drawn ─────────────────────
   No victor is named, no badge, no share of power — the panel gives his
   verse instead. Canon: Fellowship Book I, "In the House of Tom Bombadil". */
const SONG = [
  "Old Tom Bombadil is a merry fellow,",
  "Bright blue his jacket is, and his boots are yellow.",
  "None has ever caught him yet, for Tom, he is the master:",
  "His songs are stronger songs, and his feet are faster.",
  "Hey dol! merry dol! ring a dong dillo!",
  "Ring a dong dillo! hop hop hop!",
];

function showSong() {
  document.title = `Old Tom Bombadil is a merry fellow · Westmarch · The Arena`;
  $("verdict-title").textContent = "Hey dol! merry dol! — the duel dissolves in song";
  // Neither power prints: the reader gets two names and two question marks.
  $("verdict-scores").innerHTML =
    `<span class="sw">${esc(state.a.name)} ⚡?</span><span class="sl">⚡? ${esc(state.b.name)}</span>`;
  $("verdict-margin").textContent = "No victor — none has ever caught him yet.";
  $("verdict-why").innerHTML = SONG.map(esc).join("<br>");

  const canonWrap = $("verdict-canon-wrap");
  if (canonWrap) canonWrap.hidden = true;

  $("verdict").hidden = false;
  $("again-buttons").hidden = false;

  // The bar cannot settle on a fighter nobody can weigh: it stays 50/50.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  if (wFill && lFill) {
    wFill.setAttribute("width", "50");
    lFill.setAttribute("width", "50");
    lFill.setAttribute("x", "50");
  }

  // Keep keyboard and screen-reader users oriented after the duel resolves.
  // Leave the native button in the tab order instead of setting tabindex="-1".
  const rematchBtn = $("rematch-btn");
  if (rematchBtn) {
    rematchBtn.focus({ preventScroll: true });
    // The same nearest-block hop showVerdict gives its focused rematch button:
    // a short screen can hold the song panel below the fold, and the bare
    // preventScroll focus would strand the reader out of sight of the panel
    // that just opened. "nearest" is a no-op when the panel is already on
    // screen, and it honours the reduced-motion preference like every other
    // hand-off scroll in the arena.
    rematchBtn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }

  markTapeLeads();

  // The chronicle never learns who fell: the song takes it, whatever the
  // engine's numbers whispered.
  const tomIsA = isEldest(state.a);
  recordMatchup(tomIsA ? state.a.name : state.b.name, tomIsA ? state.b.name : state.a.name);
  loadHistory();
  refreshFooter();

  // The song verdict can land below the fold too — land on its top edge on a
  // phone (the panel is taller than the viewport, so "nearest" would only
  // slide its bottom sliver into view, the same gap showVerdict's scroll
  // already closes), keeping "nearest" on desktop where it is a no-op when
  // the panel is on screen.
  $("verdict").scrollIntoView({
    block: scrollBlock(),
    behavior: scrollBehavior(),
  });
  // The song verdict is a settled outcome too: re-sync the floater so it
  // points at "Rematch" instead of the stale "Resolve · Swap" labels.
  hooks.syncFloater?.();
}

/* ── Copy the duel's permalink to the clipboard, with a toast ── */
// One shared label timer so a rapid re-copy extends the "Copied!" confirmation
// instead of letting the first press's timer snap the label back early.
let copyLabelTimer = null;
// The toast's own hide timer: without a shared handle a rapid re-copy inside
// the 1.8s window gets its "Copied!" confirmation cut short by the first
// copy's pending hide — the same double-hiding the shared label timer already
// prevents for the button face.
let toastHideTimer = null;
export function copyPermalink(btn) {
  const p = new URLSearchParams();
  if (state.a?.slug) p.set("a", state.a.slug);
  if (state.b?.slug) p.set("b", state.b.slug);
  // A shared link reopens the chronicle where the sharer was looking: a reader
  // who paged deep or flipped to oldest-first hands that view to the recipient
  // instead of silently snapping them back to the top of the list. The default
  // view writes nothing, so an ordinary link stays exactly as slim as before.
  for (const [k, v] of chronicleShareParams()) p.set(k, v);
  const qs = p.toString();
  // Preserve the in-page hash the reader arrived with (e.g. #verdict), the
  // same way prefill's URL rewrite and the chronicle's replay links do: a
  // shared link should land its recipient on the same anchor, not the top.
  const hash = location.hash || "";
  const url = qs ? `${location.origin}${location.pathname}?${qs}${hash}` : `${location.origin}${location.pathname}${hash}`;
  const toast = document.getElementById("copy-toast");
  const show = () => {
    // The button itself says "Copied!" as well as the toast, so a reader
    // whose toast is missed still gets the confirmation (and the existing
    // [aria-label="Copied!"] rule paints it green).
    if (btn) {
      // The originals ride the dataset so a rapid re-copy still restores the
      // label it started from instead of freezing "Copied!" in place.
      if (btn.dataset.origText === undefined) {
        btn.dataset.origText = btn.textContent;
        btn.dataset.origLabel = btn.getAttribute("aria-label") ?? "";
      }
      btn.textContent = "Copied!";
      btn.setAttribute("aria-label", "Copied!");
      clearTimeout(copyLabelTimer);
      copyLabelTimer = setTimeout(() => {
        btn.textContent = btn.dataset.origText;
        if (btn.dataset.origLabel) btn.setAttribute("aria-label", btn.dataset.origLabel);
        else btn.removeAttribute("aria-label");
        delete btn.dataset.origText;
        delete btn.dataset.origLabel;
      }, 1800);
    }
    if (!toast) return;
    toast.classList.add("show");
    toast.removeAttribute("hidden");
    clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.setAttribute("hidden", "");
    }, 1800);
  };
  // A failed clipboard hand-off (private mode, a blocked site, an engine
  // without execCommand) must not read as a silent no-op: flip the button
  // to "Copy failed" for a moment, the same brief hand-off the success
  // path gives, so the reader knows the link is not on the clipboard and
  // can grab it another way instead of assuming the share worked.
  const fail = () => {
    if (!btn) return;
    if (btn.dataset.origText === undefined) {
      btn.dataset.origText = btn.textContent;
      btn.dataset.origLabel = btn.getAttribute("aria-label") ?? "";
    }
    btn.textContent = "Copy failed";
    btn.setAttribute("aria-label", "Copy failed");
    clearTimeout(copyLabelTimer);
    copyLabelTimer = setTimeout(() => {
      btn.textContent = btn.dataset.origText;
      if (btn.dataset.origLabel) btn.setAttribute("aria-label", btn.dataset.origLabel);
      else btn.removeAttribute("aria-label");
      delete btn.dataset.origText;
      delete btn.dataset.origLabel;
    }, 1800);
  };
  // The clipboard API needs a gesture; fall back to a hidden textarea.
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(show).catch(() => fallbackCopy(url, show, fail));
  } else fallbackCopy(url, show, fail);
}

function fallbackCopy(text, show, fail) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("aria-hidden", "true");
  ta.className = "copy-ghost"; // off-screen, invisible — see .copy-ghost in style.css
  document.body.appendChild(ta);
  ta.select();
  // execCommand can fail silently (focus quirks on some engines): the
  // confirmation must say "Copied!" only when the link really is on the
  // clipboard, so a reader who shares the button's promise gets an honest
  // "not copied" state instead of a false success.
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { /* no clipboard access */ }
  document.body.removeChild(ta);
  if (ok) show();
  else fail?.();
}
export function clearResult() {
  // Remember whether a verdict was just on the board: only that hand-off
  // (Escape dismiss or the "Clear" in the "again" strip) benefits from the
  // Resolve pulse below — a fresh resolve's opening clear should stay quiet.
  const hadVerdict = !$("verdict").hidden;
  $("verdict").hidden = true;
  $("again-buttons").hidden = true;
  // On a phone the vanished verdict panel leaves the viewport stranded on
  // empty space. Land on the first search box, not the cards: after a verdict
  // is cleared the next action is picking a new warrior, and the search area
  // sits above the cards — scrolling card-a to "start" pushes the search
  // boxes off the top of a small screen, forcing the reader to scroll back
  // up one more time before they can type a name.
  // A cleared verdict leaves the page stranded on empty space wherever the
  // reader sat. Land on the next real control instead: on a phone, scroll to
  // the slot that still needs a warrior (scrolling past a filled box to the
  // empty one saves a manual scroll); on a desktop, the same target with
  // "nearest" — a no-op when the control is already in view, and a short
  // hop back to the board when the reader sat down on the just-hidden verdict.
  {
    const target = !state.a ? "input-a" : !state.b ? "input-b" : "fight-btn";
    if (_isNarrow()) {
      $(target)?.scrollIntoView({ block: "start", behavior: scrollBehavior() });
    } else {
      $(target)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    }
  }
  const cw = $("verdict-canon-wrap");
  if (cw) cw.hidden = true;
  // Reset the power bar to a neutral split so the next duel's animation
  // starts clean instead of flashing the previous winner's settled share.
  const wFill = $("vfill-w"), lFill = $("vfill-l");
  if (wFill) wFill.setAttribute("width", "50");
  if (lFill) { lFill.setAttribute("x", "50"); lFill.setAttribute("width", "50"); }
  hideError();
  document.querySelectorAll(".card").forEach((el) => el.classList.remove("victorious", "defeated", "selected"));
  document.querySelectorAll(".badge").forEach((el) => (el.hidden = true));
  $("tape").querySelectorAll(".tape-row").forEach((el) => el.classList.remove("lead-a", "lead-b"));
  // Restore the tab title to reflect the current lineup, not the last verdict,
  // from the same single source updateCenter uses on every pick, so the
  // handoff, the error path and the live tab can never disagree.
  updateCenter();
  // The verdict is gone: re-sync the floater so it points back at the next
  // natural action (resolve or search) rather than the stale "m Rematch".
  hooks.syncFloater?.();
  // The verdict's own buttons just vanished with the hidden panel: a keyboard
  // user focused on "Rematch" would be stranded on a removed control. Hand
  // focus to the Resolve button — the one action that still makes sense
  // from the board (a disabled target makes the focus a harmless no-op).
  const btn = $("fight-btn");
  if (btn && !btn.disabled) {
    btn.focus({ preventScroll: true });
    // A just-cleared verdict leaves the reader's eye on the vanished panel:
    // pulse the Resolve button's outline, the same brief hand-off the
    // suggestion-pick path gives, so the next action is visible without
    // hunting for it. Skipped on a fresh resolve's opening clear, where no
    // panel was ever shown and the pulse would read as a random flash.
    if (hadVerdict && !REDUCED) {
      pulseOutline(btn);
    }
  } else {
    // The Resolve button is disabled while a slot is open (or a mirror duel is
    // staged): hand focus to the first empty search slot so a keyboard user
    // lands where the next pick happens, instead of stranded on a disabled
    // control. A dismissed mirror duel has no empty slot — that case hands
    // off below instead.
    const emptySide = !state.a ? "a" : !state.b ? "b" : null;
    if (emptySide) {
      const inp = $(`input-${emptySide}`);
      if (inp) {
        inp.focus({ preventScroll: true });
        inp.select();
        // The empty slot can sit above the fold on a settled desktop page
        // (the reader was stranded on the just-hidden verdict below it): the
        // narrow path above already hops to it, so mirror that on desktop
        // with "nearest" — a no-op when the slot is already in view.
        inp.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        // Match the outline pulse the Resolve-button hand-off gets above: a
        // just-cleared verdict leaves the reader's eye on the vanished panel,
        // so flash the focused input's outline the same brief way, marking
        // where the next pick happens without hunting for it. Skipped under
        // reduced motion, like every other hand-off pulse in the file.
        if (!REDUCED) pulseOutline(inp);
      }
    } else if (hadVerdict && state.a && state.b && state.a.slug === state.b.slug) {
      // A dismissed mirror duel leaves both slots filled and the Resolve
      // button disabled: the dismissal strands the reader on the just-hidden
      // panel with no empty slot to focus and no armed control to land on.
      // Hand off to side A's input — the same hand-off the Enter handler in
      // wireDuelKey gives a mirror-staged board — so starting the swap is
      // one keystroke away instead of a hunt across the "again" strip.
      // Gated on hadVerdict: a fresh resolve's opening clear of a settled
      // (non-mirror) board stays quiet, and a mid-resolve clear never
      // grabs the side-A box out from under a verdict in flight.
      const input = $("input-a");
      if (input) {
        input.focus({ preventScroll: true });
        input.select();
        input.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
        if (!REDUCED) pulseOutline(input);
      }
    }
  }
}
