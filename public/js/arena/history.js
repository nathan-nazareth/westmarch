// ── History, footer and the leaderboard ───────────────────────────────────
// On serverless (the Worker, readonly roster) matchups live in this browser's
// localStorage; on the Bun server the chronicle is authoritative.
import { $, REDUCED, esc, hooks, isEldest, normName, scrollBehavior, state, store, UNKNOWN } from "./core.js";
import { prefill } from "./prefill.js";

const localMatches = () => {
  try { return JSON.parse(localStorage.getItem("matchups") || "[]"); } catch { return []; }
};

// localStorage can refuse: a reader in Safari's private mode has no room,
// and a reader who blocks site data has none at all. The duel is the
// point and the local chronicle is a convenience, so a refusal is
// swallowed rather than thrown at the fight that was just fought.
const remember = (list) => {
  try { localStorage.setItem("matchups", JSON.stringify(list)); } catch { /* no room for it */ }
};
const forget = () => {
  try { localStorage.removeItem("matchups"); } catch { /* nothing to remove */ }
};

let historyClickWired = false;
// Arming the destructive "Clear" button: the first click asks, the second
// confirms — a stray tap can no longer wipe the whole chronicle.
let clearConfirmTimer;
// A long-open page keeps reading its history: remember whether the one-minute
// clock that re-stamps the "… ago" labels is already running.
let historyClockStarted = false;
// Track how many rows the user has scrolled through via "Show more";
// reset whenever the list refreshes after a clear or stale-row dismiss.
// A shared "Copy link" carries the reader's depth into the chronicle; read
// it back so a shared link reopens the page its sharer was looking at
// instead of silently snapping to the top of the list.
const _sp0 = new URLSearchParams(location.search);
// The shared toast the verdict's "Copy link" button already owns: a rapid
// re-copy on a row's copy door must extend its confirmation instead of racing
// the verdict-side timer, so the row path keeps its own handle.
let historyCopyToastTimer = null;
let historyOffset = Math.max(0, parseInt(_sp0.get("hist-offset") || "0", 10) || 0);
// A second "Show more" tap before the first append settles would page the
// offset twice in one burst: hold a pending flag until the re-render lands.
let pagingPending = false;
// The reader's chosen order is remembered in this browser so a revisited or
// reloaded arena resumes where they left off instead of silently snapping
// back to newest-first. The same guards as the matchup list: a reader who
// blocks site data simply loses the preference, never the page.
const readOrder = () => {
  try { return localStorage.getItem("hist-asc") === "1"; } catch { return false; }
};
const writeOrder = (asc) => {
  try { localStorage.setItem("hist-asc", asc ? "1" : "0"); } catch { /* no room for it */ }
};
// A shared link's explicit order (the ?hist-asc= param a "Copy link" wrote)
// beats this browser's remembered preference: the reader who opened the
// share lands on the order the sharer was looking at, and the visit writes
// it back, so their next unlinked load follows suit.
const _qsOrder = _sp0.get("hist-asc");
let historyAsc = _qsOrder === null ? readOrder() : _qsOrder === "1";
// The shared "Copy link" door writes the reader's CURRENT chronicle view —
// the live depth and order the "Show more" and order-toggle handlers have
// already moved — so a shared duel link reopens the chronicle where its
// sharer was looking instead of snapping to the top of the list. The default
// view (top, newest-first) writes nothing, keeping ordinary links as slim
// as before.
export const chronicleShareParams = () => {
  const q = new URLSearchParams();
  if (historyOffset) q.set("hist-offset", String(historyOffset));
  if (historyAsc) q.set("hist-asc", "1");
  return q;
};
const PAGE_SIZE = 8;
// The leaderboard's sort is the arena's only O(n log n) pass over the full
// roster, and it runs on every refresh of the chronicle. Roster powers are
// boot data — /api/roster's payload carries each fighter's precomputed power,
// and the duel engine's memo writes only ever re-store that same
// deterministic value — so the sort order depends only on the roster
// reference itself. Cache the sorted array per roster and rebuild only when
// the roster changes, so repeated history refreshes stop copying and sorting
// all 284 fighters over and over.
let _lbRoster = null;
let _lbSorted = null;

/* "3 days ago" beats "MM-DD HH:MM"; fall back to the date for far-past fights */
function relTime(foughtAt) {
  // A row without a usable stamp should read as absent, not as a garbled
  // slice of "undefined": fall back to the raw value (or nothing at all).
  if (!foughtAt || foughtAt === "undefined" || foughtAt === "null") return "—";
  const s = String(foughtAt).slice(0, 16).replace(" ", "T");
  const t = new Date(s);
  if (isNaN(t)) return String(foughtAt);
  // Floor, not round: rounding labelled a duel fought 31 seconds ago "1 min
  // ago" the instant it landed, so the chronicle's newest row claimed a minute
  // that had not passed yet and the "just now" band below only ever covered
  // the first 29 seconds. Flooring keeps "just now" for the whole first minute
  // and prints "1 min ago" only once a full minute has elapsed. The hour/day
  // bands below round on their own, so their labels are unchanged, and a
  // slightly-future stamp still floors into the -1 … 0 window the guard below
  // already answers with "just now".
  const mins = Math.floor((Date.now() - t.getTime()) / 60000);
  // A negative reading means the stamp sits in the future (clock skew or a
  // mis-dated row): "just now" is wrong for a far-future fight, and the raw
  // "2026-12-11T03:15" stamp reads as a bug, so name the gap conversationally
  // with the same units the past-side labels already use — "in 3 hr", not a
  // garbled timestamp.
  if (mins < 1) {
    if (mins >= -1) return "just now";
    const ahead = -mins;
    if (ahead < 60) return `in ${ahead} min${ahead === 1 ? "" : "s"}`;
    const hrsA = Math.round(ahead / 60);
    if (hrsA < 24) return `in ${hrsA} hr${hrsA === 1 ? "" : "s"}`;
    const daysA = Math.round(hrsA / 24);
    // A stamp weeks or more in the future is almost always a mis-dated row or a
    // bad clock skew, not an upcoming fight: "in 90 days" reads as a countdown
    // to nothing, so hand back the raw stamp for the far-future band and keep
    // the conversational label only for the genuinely near band. Same far-past
    // date-label shape the function already prints for ancient rows — including
    // the year when the row belongs to another one: a bare "12-11 03:15" for a
    // stamp dated a year out would otherwise read as a fight in this year, the
    // very confusion the far-past branch below already guards against.
    if (daysA > 14) {
      const label = s.slice(5, 16).replace("T", " ");
      return t.getFullYear() === new Date().getFullYear() ? label : `${s.slice(0, 4)}-${label}`;
    }
    // Math.round can land the future band on 0 days (a fight hours out,
    // e.g. ~20 hours from now): "in 0 days" reads as a broken label, so
    // keep the day conversational with "today" the way the past side does.
    return daysA === 1 ? "tomorrow" : daysA === 0 ? "today" : `in ${daysA} days`;
  }
  if (mins < 60) return `${mins} min${mins === 1 ? "" : "s"} ago`;
  // Floor the hour and day bands for the same reason the minute band above
  // floors: a label must never claim that more time has passed than actually
  // has. Rounding labelled a duel fought 90 minutes ago "2 hr ago" and a duel
  // fought 23 and a half hours ago "yesterday", so the chronicle overstated
  // the age of its own rows the moment they crossed a band. Flooring keeps a
  // row in the smaller unit until a whole hour (or day) has genuinely elapsed.
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs === 1 ? "" : "s"} ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  // "3 weeks ago" reads far better than "21 days ago" for the older rows:
  // the week is the natural unit once a fight is more than a few days back.
  // Floor the week band for the same reason the minute, hour and day bands
  // above floor: a label must never claim that more time has passed than
  // actually has. Rounding labelled a duel fought 25 days ago "4 weeks ago",
  // overstating the row's age by three days the moment it crossed the band.
  // Flooring keeps a row in the smaller unit until a whole week has genuinely
  // elapsed, and a row leaving the day band at 7 days still reads "1 week ago".
  if (days < 30) { const w = Math.floor(days / 7); return w === 1 ? "1 week ago" : `${w} weeks ago`; }
  // "2 months ago" beats a raw "MM-DD HH:MM" for the ~30–365-day band: the
  // month is the natural unit once a fight is weeks back but still under a
  // year, so the labels stay conversational until a row is truly ancient.
  // Only the oldest rows (> ~1 year) fall through to the date label below.
  if (days < 365) {
    // Floored for the same reason every band above floors: rounding labelled a
    // duel fought 45 days ago "2 months ago", claiming a full extra month that
    // had not elapsed. Math.max(1, …) still keeps the first month conversational
    // for a row that has just left the week band.
    const mo = Math.max(1, Math.floor(days / 30));
    return mo === 1 ? "1 month ago" : `${mo} months ago`;
  }
  // "YYYY-MM-DDTHH:MM" → "MM-DD HH:MM": the hour was stitched on with a T,
  // so the far-past label would otherwise read "12-01T01:23". When the row
  // is from another year, keep that year in front — a bare "03-14 09:12"
  // would otherwise read as this year's fight.
  const label = s.slice(5, 16).replace("T", " ");
  return t.getFullYear() === new Date().getFullYear() ? label : `${s.slice(0, 4)}-${label}`;
}

/* The exact stamp behind a "… ago" label, spelled for a reader: the raw row
   value is a machine string ("2026-12-11T03:15") that reads as debug output
   when it is hovered. Formats in the reader's own locale when the stamp
   parses, and hands the raw value back untouched when it does not, so a
   mis-stamped row still shows whatever it carries instead of "Invalid Date". */
function absTime(foughtAt) {
  if (!foughtAt || foughtAt === "undefined" || foughtAt === "null") return "";
  const raw = String(foughtAt);
  const t = new Date(raw.slice(0, 16).replace(" ", "T"));
  if (isNaN(t)) return raw;
  try {
    return t.toLocaleString(undefined, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      // The raw row stamp is a machine string with no zone; naming the zone on
      // hover tells a reader comparing fights across days which zone a stamp
      // belongs to instead of reading it as a bare wall-clock time.
      timeZoneName: "short",
    });
  } catch {
    // A runtime without locale data falls back to the raw stamp: a hover that
    // shows less than it did before is better than a hover that shows nothing.
    return raw;
  }
}

function wireHistoryList(ul) {
  if (historyClickWired) return;
  historyClickWired = true;
  // The two-step Clear confirmation is mouse-only by default: a keyboard
  // reader who arms it (Enter on the Clear button) has to wait out the
  // four-second disarm timer or click through to actually wipe the chronicle.
  // Escape now cancels a pending "Clear all?" the same way the timer does,
  // so a stray keyboard confirmation is undone with one well-known key.
  const disarmClear = (clearBtn) => {
    clearTimeout(clearConfirmTimer);
    delete clearBtn.dataset.armed;
    clearBtn.textContent = "Clear";
    clearBtn.removeAttribute("aria-label");
    clearBtn.removeAttribute("aria-describedby");
    document.getElementById("clear-esc-tip")?.remove();
  };
  (ul.closest("section") ?? ul).addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const clearBtn = document.querySelector("[data-history-clear]");
    if (clearBtn?.dataset.armed) {
      e.preventDefault();
      e.stopPropagation();
      disarmClear(clearBtn);
      // Keep the hands on the control they just escaped from so the next
      // keystroke re-arms or moves on deliberately, not by accident.
      clearBtn.focus({ preventScroll: true });
    }
  });
  (ul.closest("section") ?? ul).addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    // The empty chronicle's "start the featured duel" door used to reload the whole arena just to run prefill: a full repaint, a jump back to the top of the page, and the reader dropped out of the foot of the chronicle where they were standing. Prefill now stages the classic duel in place and hands the keys to Resolve, so the empty list below stays exactly where it is; without JS the handler never fires and the native /arena navigation covers the door.
    const featured = target ? target.closest("a[data-featured-duel]") : null;
    if (featured) {
      e.preventDefault();
      prefill();
      return;
    }
    // The empty chronicle's "Choose two warriors" door jumps to the search box
    // with a native fragment, but a fragment navigation never focuses an input,
    // so the reader lands scrolled to the box without their hands on it. Hand
    // the keys over the same way the replay fallback does — focus side A's box,
    // bring it into view, and select any backfilled name so the next keystroke
    // replaces it — so one tap on the empty state is one keystroke from typing.
    const choose = target ? target.closest('a[href="#input-a"]') : null;
    if (choose) {
      e.preventDefault();
      const inputA = $("input-a");
      if (inputA) {
        inputA.focus({ preventScroll: true });
        // The shared live reduced-motion reader, not a hand-rolled ternary:
        // the setting can flip live while the page sits open, the way every
        // other hand-off scroll in the arena does.
        inputA.scrollIntoView({ block: "center", behavior: scrollBehavior() });
        inputA.select();
        // The same hand-off pulse every other focus hand-off in the arena
        // uses (prefill, the picker's suggestion door, the replay fallback
        // door below): a brief outline glow makes the key hand-off visible to
        // a mouse reader who tapped the empty-chronicle door, without stealing
        // the focus a keyboard reader already owns. Skipped under reduced
        // motion, and riding the shared --focus-width token like the rest.
        if (!REDUCED) {
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          inputA.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
      }
      return;
    }
    const clearBtn = target?.closest("[data-history-clear]");
    if (clearBtn) {
      // Two-step guard: the first tap asks, the second confirms; the
      // button disarms itself after four quiet seconds.
      if (clearBtn.dataset.armed) {
        disarmClear(clearBtn);
        forget();
        // The chronicle just emptied: start the next read back at the top of
        // the list, not wherever the reader had paged to before.
        historyOffset = 0;
        loadHistory();
        setFooter();
        // The confirm emptied the chronicle, so loadHistory hid the Clear
        // button: a keyboard user would be stranded on a removed control.
        // Hand focus back to the section that owns the list instead.
        const section = ul.closest("section");
        if (section) {
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        }
      } else {
        clearBtn.dataset.armed = "";
        clearBtn.textContent = "Clear all?";
        clearBtn.setAttribute("aria-label", "Confirm clearing all history");
        // Screen-reader hint: pressing Escape cancels this confirmation.
        let escTip = document.getElementById("clear-esc-tip");
        if (!escTip) {
          escTip = document.createElement("span");
          escTip.id = "clear-esc-tip";
          escTip.className = "visually-hidden";
          escTip.textContent = "Press Escape to cancel.";
          clearBtn.parentNode.insertBefore(escTip, clearBtn.nextSibling);
        }
        clearBtn.setAttribute("aria-describedby", "clear-esc-tip");
        // A brief outline pulse marks the transition to the armed state, so a
        // reader who just clicked "Clear" sees the button confirm the arming
        // instead of only the label quietly changing — the same visible
        // hand-off the picker's suggestion link gives Resolve. Skipped under
        // reduced motion, where the changed label and aria state already carry
        // the cue.
        if (!REDUCED) {
          // The pulse rides the shared --focus-width token instead of a free
          // 2px, the way every other hand-off pulse in the arena does: a
          // focus-width refresh re-tunes this cue beside every other ring,
          // one source.
          const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
          clearBtn.animate(
            [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
        }
        clearTimeout(clearConfirmTimer);
        clearConfirmTimer = setTimeout(() => {
          disarmClear(clearBtn);
        }, 4000);
      }
      return;
    }
    const stale = target ? target.closest("button[data-stale-winner]") : null;
    if (stale) {
      // A stale row's warriors have left the roster; drop just this entry
      // from the local chronicle and re-render.
      const li = stale.closest("li");
      const slot = li ? Array.from(li.parentElement.children).indexOf(li) : -1;
      const list = localMatches().filter(
        (m) => !((m.winner === stale.dataset.staleWinner && m.loser === stale.dataset.staleLoser) ||
                 (m.winner === stale.dataset.staleLoser && m.loser === stale.dataset.staleWinner))
      );
      remember(list);
      // The module-level contract (see historyOffset's declaration): the list
      // refreshes after a stale-row dismissal back to the top of whichever
      // order was in effect. Reset before the re-render or a paged reader
      // keeps slicing from their old offset against a shorter list.
      historyOffset = 0;
      loadHistory();
      setFooter();
      // Dismissing a row rebuilds the list, so keyboard focus would be
      // stranded on a removed element: hand it to whatever now sits in
      // that slot; when the dismissed row was the last visible one, fall
      // back to the owning section so focus is not lost.
      const after = $("history-list")?.children[slot];
      if (after) {
        (after.querySelector("button") ?? after).focus({ preventScroll: true });
      } else {
        const section = ul.closest("section");
        if (section) { section.setAttribute("tabindex", "-1"); section.focus({ preventScroll: true }); }
      }
      return;
    }
    // A row's "⧉ Copy link" button copies a shareable permalink for THAT past
    // matchup — the row's own slugs, not the duel currently on the board — so a
    // reader can share a fight from deep in the chronicle without first
    // replaying it. One delegated door rides the section listener, no inline
    // handlers. Confirmation rides the same brief label swap + toast the
    // verdict's Copy button uses, and the reader's chronicle view params
    // (hist-asc / hist-offset) carry through so the recipient reopens where
    // the sharer was looking.
    const copyRow = target ? target.closest("button[data-copy-a]") : null;
    if (copyRow) {
      if (copyRow.dataset.origText) return;
      const sp = new URLSearchParams();
      sp.set("a", copyRow.dataset.copyA);
      sp.set("b", copyRow.dataset.copyB);
      for (const [k, v] of chronicleShareParams()) sp.set(k, v);
      const url = `${location.origin}${location.pathname}?${sp}${location.hash}`;
      const flash = (ok) => {
        const orig = copyRow.dataset.origText ?? (copyRow.dataset.origText = copyRow.textContent);
        copyRow.textContent = ok ? "✓ Copied" : "✕";
        // Use aria-disabled instead of native disabled so keyboard focus stays
        // on the row's Copy button rather than dropping back to <body> mid-flash.
        if (ok) copyRow.setAttribute("aria-disabled", "true");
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
          copyRow.removeAttribute("aria-disabled");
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
      else fallback();
      return;
    }
    const button = target ? target.closest("button[data-winner-slug]") : null;
    if (!button) return;
    const winner = button.dataset.winnerSlug;
    const loser = button.dataset.loserSlug;
    if (winner && loser) {
      // Immediate visual confirmation: the replayed row's button briefly
      // reads "Replayed ✓" so a tap deep in a long chronicle is unmistakable.
      // Keep the row's hoverable "… ago" stamp alive through the momentary
      // label change: without re-embedding the timestamp span, the whole row
      // would read as a bare "Replayed ✓" for the 1.5s lockout and a reader
      // mid-chronicle loses their visual anchor to when the fight happened.
      const prevHtml = button.innerHTML;
      const whenSpan = button.querySelector(".when");
      button.innerHTML = "Replayed ✓" + (whenSpan ? whenSpan.outerHTML : "");
      // Lock the row out for the confirmation window: a rapid second tap on
      // an enabled button would re-fire loadMatchup and re-swap the label,
      // flickering the row. Disabled also reads as "handled — wait".
      button.disabled = true;
      setTimeout(() => { button.innerHTML = prevHtml; button.disabled = false; }, 1500);
      hooks.loadMatchup?.(winner, loser);
      // Reflect the replayed matchup in the URL so a refresh or share keeps it.
      // Use the row's own slugs, not state: loadMatchup may still be settling,
      // and a refight can have the winner on either side — the URL must record
      // exactly the two warriors this row just chose, in the slots it passed.
      // Start from the reader's current query so a shared link's page depth
      // (hist-asc / hist-offset) survives the replay instead of snapping the
      // chronicle back to its top; only the a/b slots are overwritten.
      const sp = new URLSearchParams(location.search);
      sp.set("a", winner);
      sp.set("b", loser);
      // Preserve any in-page hash (e.g. #results, #history) so a refresh
      // or shared link keeps the same anchor, matching the prefill door.
      history.replaceState(null, "", `${location.pathname}?${sp}${location.hash}`);
      // A replay begins up at the fight board: when the tap came from the
      // chronicle down at the page's foot, bring the Resolve button into view
      // so the user lands exactly on the next action rather than a generic
      // page top that may be a header far above the duel area.
      const board = document.getElementById("fight-btn");
      // Reduced motion: a replay still lands the reader on the board, but without the
      // smooth travel — "auto" is an instant jump, "smooth" animates it.
      board?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      // A replay re-arms both sides, so the Resolve button is now enabled: focus
      // it (not just scroll it) so keyboard users land exactly on the next
      // action instead of having to hunt for the button at the top. When the
      // button is not enabled yet (loadMatchup still settling, or a mirror
      // lineup), focus would be swallowed as a no-op: hand the keys to side A's
      // search box instead so the reader lands one keystroke from the next real
      // action rather than stranded at the chronicle.
      if (board && !board.disabled) {
        board.focus({ preventScroll: true });
        // A replay tapped from the chronicle at the page's foot still leaves a
        // mouse reader staring at the old scroll position: the same outline
        // pulse prefill.js's focusResolve gives the Resolve hand-off makes the
        // focus visible without scrolling a settled viewport. Skipped under
        // reduced motion, where the focus ring already carries the cue.
        if (!REDUCED)
          board.animate(
            // The pulse rides the shared --focus-width token the way every
            // other hand-off pulse in the arena does: var() resolves in the
            // element's computed style, so a focus-width refresh re-tunes this
            // cue beside the picker, prefill and clear pulses, one source.
            [{ outline: "var(--focus-width, 2px) solid currentColor", outlineOffset: "var(--focus-width, 2px)" }, { outline: "none" }],
            { duration: 500, easing: "ease-out" },
          );
      } else {
        // A disabled Resolve button (mirror lineup still settling, or a
        // replay the store refuses) swallows focus: hand the keys to side
        // A's box AND bring that box into view, so a reader tapping a replay
        // from the chronicle at the page's foot still sees where the hands
        // landed instead of a focus they cannot find on screen. Select the
        // backfilled name so the next keystroke replaces it rather than
        // appending — one character from overriding the stand-in, the same
        // hand-off prefill.js's fallback already gives the reader.
        const fallback = $("input-a");
        if (fallback) {
          fallback.focus({ preventScroll: true });
          fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          fallback.select();
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            fallback.animate(
              [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
              { duration: 500, easing: "ease-out" },
            );
          }
        }
      }
    }
  });
  // A "Clear all?" armed with the mouse can outlive the pointer's focus: the
  // four-second fuse keeps burning after the reader clicks away (and Safari
  // never focuses a clicked button at all), so the section listener above —
  // which only hears keys pressed inside the chronicle — leaves no key that
  // cancels it. Escape anywhere on the page now disarms the fuse too. The
  // hands stay exactly where they are: only the in-section listener walks
  // focus back to the button, so an Escape that belongs to another control
  // (clearing a search box, closing a dropdown) is never turned into a focus
  // jump, and no preventDefault here competes with that control's own key.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const section = ul.closest("section");
    if (section && section.contains(e.target)) return; // the listener above owns it
    const clearBtn = document.querySelector("[data-history-clear]");
    if (!clearBtn?.dataset.armed) return;
    clearTimeout(clearConfirmTimer);
    delete clearBtn.dataset.armed;
    clearBtn.textContent = "Clear";
    clearBtn.removeAttribute("aria-label");
  });
}

// A keyboard reader parked on a replay row otherwise has to Tab the whole way
// back up the page for the next fight: let ArrowUp/ArrowDown walk the replay
// rows the way the tape rows do, wrapping at the ends so cycling through the
// chronicle needs no re-Tab. A single delegated listener on the list survives
// loadHistory's innerHTML rewrites, exactly like the tape's keydown handlers.
const histUl = $("history-list");
if (histUl) {
  // Screen-reader readers: the list is rewritten wholesale on paging, clearing
  // and stale-row dismissal, so without a live region those re-renders go
  // silent; marking it a polite log announces the new contents instead.
  histUl.setAttribute("role", "log");
  histUl.setAttribute("aria-live", "polite");
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "Home" && e.key !== "End") return;
    // Ctrl/Cmd/Alt combos stay with the browser (Ctrl+Home scrolls the page to
    // the top): only the bare Home/End keys walk the chronicle's rows, so a
    // reader's browser-level shortcut is never swallowed by the list.
    if ((e.key === "Home" || e.key === "End") && (e.ctrlKey || e.metaKey || e.altKey)) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    // Focus is on a row's button (replay or stale-dismiss): step to the next
    // or previous row. A keyboard reader cycling the chronicle would otherwise
    // be stranded on a stale row sitting between two replay rows, since the
    // dismiss button previously ignored the arrows that its neighbours obey.
    const rowBtn = target.closest("li button");
    if (rowBtn) {
      const li = rowBtn.closest("li");
      // Wrap at the ends so cycling the visible page needs no re-Tab: the
      // last row's ArrowDown returns to the first, the first row's ArrowUp
      // returns to the last — the same cycling the tape rows get. A lone
      // visible row would wrap onto itself: skip it and leave the keys be.
      const sibs = Array.from(li.parentElement.children);
      const idx = sibs.indexOf(li);
      // The visible page's last row has no next row to step onto: instead of
      // wrapping back to the top of the list, page the chronicle forward the
      // way a tap on "Show more" would. The delegated click handler carries the
      // same settle, scroll and focus-restore path a real tap gets, so a
      // keyboard reader cycling down the chronicle never has to Tab back up
      // to the control just to reveal the next rows. Hidden on the final page
      // (no rows left to reveal), so there the wrap below still cycles.
      if (e.key === "ArrowDown" && idx === sibs.length - 1) {
        const moreBtn = $("history-show-more");
        if (moreBtn && !moreBtn.hidden && !moreBtn.disabled) {
          e.preventDefault();
          moreBtn.click();
          return;
        }
      }
      // Home/End jump straight to the ends of the visible page, the way a
      // listbox does: a keyboard reader who has paged deep no longer has to
      // arrow through every revealed row just to get back to the first (or on
      // to the last) fight on screen. They ride the same focus-and-centre path
      // the arrow steps use, so the hand-off looks and behaves identically.
      // End deliberately stops at the last visible row — revealing the next
      // page stays ArrowDown's job, so a key never moves focus onto a row the
      // reader cannot see yet.
      const next = e.key === "Home"
        ? sibs[0]
        : e.key === "End"
          ? sibs[sibs.length - 1]
          : e.key === "ArrowDown"
            ? sibs[(idx + 1) % sibs.length]
            : sibs[(idx - 1 + sibs.length) % sibs.length];
      if (next === li) return;
      e.preventDefault();
      const stepBtn = next.querySelector("button");
      // The default focus() scrolls only minimally; center the stepped-to row so
      // a keyboard reader cycling a paged chronicle always sees their new position.
      stepBtn?.focus();
      stepBtn?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      return;
    }
    // Focus is on the list itself: no arrow nav.
  });
  // Keyboard readers who Tab into the chronicle land on the list, not on the
  // "Show more" button: with a paged list they would have to Tab past every
  // visible row just to reach the paging control. Pressing Enter on the list
  // pages it the same way a tap on "Show more" does — one delegated listener
  // rides the exact same settle, scroll and focus-restore path a real click
  // gets, so no per-control handler and no inline markup (the strict CSP still
  // holds). A row or control that owns Enter (a replay, or the clear, copy or
  // sort buttons) is left to its own default action instead of paging.
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest("button")) return; // a row or chronicle control owns Enter
    // The stale row's text block is itself focusable: when a dismiss button
    // sits in that row, Enter on the block dismisses the row instead of
    // paging the list, so the key always does the focused row's own job.
    // A stale row without a dismiss button (the server chronicle) falls
    // through to the paging path, exactly as before.
    const dismiss = target?.closest("li")?.querySelector("button[data-stale-winner]");
    if (dismiss) { e.preventDefault(); dismiss.click(); return; }
    const moreBtn = $("history-show-more");
    if (!moreBtn || moreBtn.hidden || moreBtn.disabled || pagingPending) return;
    e.preventDefault();
    moreBtn.click();
  });
  // The natural "next page" key is PageDown: a keyboard reader paging a long
  // chronicle reaches for it reflexively and previously found it inert - the
  // Enter-on-list path above was the only key that paged. Ride the same
  // delegated click so a PageDown tap gets the exact settle, scroll and
  // focus-restore path a real "Show more" tap gets; hidden or in-flight
  // (pagingPending) buttons fall through to the browser's own page scroll.
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "PageDown" || e.ctrlKey || e.metaKey || e.altKey) return;
    const moreBtn = $("history-show-more");
    if (!moreBtn || moreBtn.hidden || moreBtn.disabled || pagingPending) return;
    e.preventDefault();
    moreBtn.click();
  });
  // PageUp is PageDown's mirror: a keyboard reader who pages forward through a
  // long chronicle has no paging key to come back the way down — the top of
  // the section (clear, copy and the sort control) is one Tab back up the whole
  // page. Bringing the chronicle's top into view on PageUp puts those controls
  // back under the hands instead; the browser's one-screen page scroll is
  // prevented so the press reads as "back to the controls", symmetric with the
  // PageDown "forward a page" the reader just learned from this list.
  histUl.addEventListener("keydown", (e) => {
    if (e.key !== "PageUp" || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    (histUl.closest("section") ?? histUl).scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" });
  });
}

export const recordMatchup = (winner, loser) => {
  if (!store.roster?.readonly) return; // the Bun server records it in the fights table
  const list = localMatches();
    // a refight refreshes its row instead of piling up duplicate entries
  // The verdict is symmetric, so the same matchup recorded in the reverse
  // direction is refreshed the same way rather than stacked beside it.
  const dup = list.findIndex(
    (m) => (m.winner === winner && m.loser === loser) || (m.winner === loser && m.loser === winner)
  );
  if (dup !== -1) list.splice(dup, 1);
  // Stamp the local clock, not UTC: relTime parses the string back as local
  // time, so a UTC stamp skews the "… ago" label by the reader's offset and
  // the hover title shows a time the user never saw.
  const p2 = (n) => String(n).padStart(2, "0");
  const now = new Date();
  list.unshift({ winner, loser, fought_at: `${now.getFullYear()}-${p2(now.getMonth() + 1)}-${p2(now.getDate())} ${p2(now.getHours())}:${p2(now.getMinutes())}` });
  remember(list.slice(0, 32));
};

export async function loadHistory() {
  let list = [];
  let fromLocal = !!store.roster?.readonly;
  if (store.roster && !store.roster.readonly) {
    try { list = await (await fetch("/api/fights")).json(); } catch { fromLocal = true; }
  }
  if (!Array.isArray(list) || !list.length) { list = localMatches(); fromLocal = true; }
  // Stale rows can only be dismissed when they live in this browser's
  // localStorage; the server chronicle is the authoritative record.
  const canDismiss = fromLocal && store.roster?.readonly;
  const ul = $("history-list");
  wireHistoryList(ul);
  // Paging ("Show more") pre-advances historyOffset and expects loadHistory to
  // preserve it; only the clear, stale-dismiss and server-reload paths reset it
  // to zero before calling in, so a refresh after one of those starts back at
  // the top of whichever order was in effect. The chosen order (historyAsc) is
  // always preserved, so a refresh never silently reverts it.
  if (!list.length) {
    // The empty state names the door out, not just the void: an anchor to the
    // first search box so a first-time reader is one tap from typing a name,
    // and the fragment jump natively focuses the input.
    // Two doors out of the void: type a name yourself (focus the search box)
    // or one-click the featured duel, which prefills both sides and lands you
    // ready to press Space.
    ul.innerHTML = '<li class="quiet">No matchups yet. <a href="#input-a" title="Jump to the fighter pickers to choose two warriors">Choose two warriors</a> to begin the chronicle, or <a href="/arena" data-featured-duel title="Prefill both sides of the featured duel, then press Space to fight" aria-label="Start the featured duel at the arena">start the featured duel</a>.</li>';
    const clearBtn = document.querySelector("[data-history-clear]");
    if (clearBtn) {
      // A chronicle that empties disarms the two-step clear: the button must
      // not linger as "Clear all?" armed for a confirming second tap that
      // would now have nothing left to clear.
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
  // Page through the chronicle. Default is newest-first (oldest at the bottom,
  // "Show more" walks backward); toggling to oldest-first reverses the slice
  // so the earliest fights land at the top and "Show more" walks forward.
  const totalRows = list.length;
  // A shared link can carry a page depth deeper than the chronicle now is
  // (a friend's copy had more rows, or rows were dismissed since the link
  // was copied): clamp the offset to the deepest page that still holds rows,
  // so the reader lands on that page instead of an empty list with a live
  // Clear button sitting over nothing.
  historyOffset = Math.min(historyOffset, Math.max(0, totalRows - PAGE_SIZE));
  const startIdx = historyAsc ? historyOffset : Math.max(0, totalRows - PAGE_SIZE - historyOffset);
  // The page fills from its own start, not from the shared offset: in the
  // newest-first (default) order the start index already walks backward from
  // the foot of the list, so a count measured from historyOffset would drop
  // the newest rows of every paged view and show fewer than PAGE_SIZE rows.
  const count = Math.min(PAGE_SIZE, totalRows - startIdx);
  const page = historyAsc ? list.slice(startIdx, startIdx + count) : list.slice(startIdx, startIdx + count).reverse();
  let html = "";
  for (const f of page) {
    const wa = store.nameToSlug.get(normName(f.winner));
    const lb = store.nameToSlug.get(normName(f.loser));
    // Stamp the row with its fought_at so a light one-minute clock can refresh
    // the "… ago" labels without rebuilding the list.
    // The relative label re-stamps every minute; the title keeps the exact
    // moment hoverable in a reader's own date format, so a user can pin down
    // when a fight actually happened without reading a raw machine stamp.
    const when = `<span class="when" data-when="${esc(f.fought_at)}" title="${esc(absTime(f.fought_at))}">${esc(relTime(f.fought_at))}</span>`;
    if (wa && lb && store.bySlug.has(wa) && store.bySlug.has(lb)) {
      html += `<li><button class="hist-row" type="button" title="Replay this matchup in the arena" data-winner-slug="${wa}" data-loser-slug="${lb}"><span>↻ Replay: <span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span></span>${when}</button><button class="hist-copy" type="button" title="Copy a shareable link to this matchup" aria-label="Copy link: ${esc(f.winner)} vs ${esc(f.loser)}" data-copy-a="${wa}" data-copy-b="${lb}">⧉</button></li>`;
    } else {
      const dismiss = canDismiss ? `<button class="hist-dismiss" type="button" data-stale-winner="${esc(f.winner)}" data-stale-loser="${esc(f.loser)}" title="Dismiss this stale entry" aria-label="Dismiss stale entry: ${esc(f.winner)} bested ${esc(f.loser)}">✕</button>` : "";
      html += `<li class="quiet"><span class="stale" tabindex="0" title="This warrior is no longer in the roster, so this old matchup cannot be replayed" aria-label="Cannot be replayed: a warrior in this matchup is no longer in the roster"><span class="w">${esc(f.winner)}</span> bested <span class="l">${esc(f.loser)}</span> <span class="stale-why">(no longer in the roster)</span></span>${when}${dismiss}</li>`;
    }
  }
  ul.innerHTML = html; // one write instead of per-row appendChild + innerHTML reflows
  // Cache the re-stamp targets so the one-minute clock iterates the list it
  // just rendered instead of re-running the attribute-selector walk
  // (#history-list .when[data-when]) on every 60s tick.
  loadHistory.__wmClockNodes = Array.from(ul.querySelectorAll(".when[data-when]"));
  const clearBtn = document.querySelector("[data-history-clear]");
  if (clearBtn) {
    // A chronicle with rows arms the clear button for action; disarm it any-
    // way — a remembered armed state would fire on a second tap after the list
    // was rebuilt and no longer matched what the user asked to clear.
    clearTimeout(clearConfirmTimer);
    delete clearBtn.dataset.armed;
    clearBtn.textContent = "Clear";
    clearBtn.removeAttribute("aria-label");
    clearBtn.removeAttribute("hidden");
  }
  // Keep the "… ago" labels honest on a long-open page: re-stamp every minute,
  // no re-render, and never more than one clock.
  if (!historyClockStarted) {
    historyClockStarted = true;
    setInterval(() => {
      // A hidden tab cannot show the ticking labels, so the tick would only
      // rewrite textContent on nodes nobody can read — and browsers throttle
      // background timers anyway, so a hidden tab's ticks are already sparse.
      // Skip them outright: the next tick after the tab is visible again
      // re-stamps every label, exactly as a visible tab's tick always did.
      if (document.hidden) return;
      // Walk the render-cached node list instead of re-querying the DOM on
      // each tick; empty after a list that had no .when rows.
      const nodes = loadHistory.__wmClockNodes;
      if (nodes && nodes.length) {
        for (const el of nodes) el.textContent = relTime(el.dataset.when);
      }
    }, 60000);
  }
  // The sort toggle only makes sense when there are multiple pages to traverse.
  if (totalRows > PAGE_SIZE) {
    showSortToggle();
    showCopyLinkButton();
  } else {
    hideSortToggle();
    hideCopyLinkButton();
  }
  if (historyAsc) {
    // Ascending mode pages from the front of the array — cap it at the list size.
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

let moreWired = false;
// "Copy link" rides the same show/hide rhythm as the sort toggle: it only
// makes sense when a reader has paged deep into the chronicle, and it shares
// the delegated click path so the markup stays free of inline handlers.
function showCopyLinkButton() {
  const btn = $("history-copy-link");
  if (!btn) return;
  btn.hidden = false;
  btn.setAttribute("aria-pressed", "false");
}
function hideCopyLinkButton() {
  const btn = $("history-copy-link");
  if (!btn) return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
}
function showMoreButton(remaining) {
  const btn = $("history-show-more");
  if (!btn) return;
  btn.hidden = false;
  // The click always appends one page, not everything left: a bare count
  // misread as "show all remaining" when more rows sit beyond this page.
  // Name the paging direction in the visible label, not just the hover title:
  // in newest-first order (the default) "Show more" reveals the OLDER fights,
  // in oldest-first order the NEWER ones, so a reader tapping through a long
  // chronicle knows which way they are moving without hovering.
  const dir = historyAsc ? "newer" : "older";
  btn.textContent = remaining <= PAGE_SIZE
    ? `Show last ${remaining} ${dir} matchup${remaining === 1 ? "" : "s"}`
    : `Show more ${dir} matchups (${remaining} remaining)`;
  // A hover/assistive hint names the page rhythm the button already uses but
  // never announces: each tap reveals exactly PAGE_SIZE rows, not everything
  // left, so a reader paging down a long chronicle knows what to expect.
  // In newest-first order (the default) the revealed rows are the *older*
  // ones, so the hint names the direction — a bare "next 8 rows" there would
  // read as newer fights and mislead the reader about which way they paged.
  // Name the actual batch size: the final page can hold fewer than PAGE_SIZE
  // rows, and a hover title claiming "the 8 rows" for a 4-row batch would
  // overstate what the tap will reveal.
  const batch = Math.min(PAGE_SIZE, remaining);
  btn.title = historyAsc
    ? `Reveals the ${batch} row${batch === 1 ? "" : "s"} newer than those shown`
    : `Reveals the ${batch} row${batch === 1 ? "" : "s"} older than those shown`;
}
function hideMoreButton() {
  const btn = $("history-show-more");
  if (!btn) return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
}
function showSortToggle() {
  const btn = $("history-sort-toggle");
  if (!btn) return;
  btn.hidden = false;
  // The old label always announced the order the click would switch *to*,
  // so a reader glancing at the list couldn't tell which order was in effect.
  // Label the order currently in effect and mark the toggle state instead.
  btn.textContent = historyAsc ? "Oldest first" : "Newest first";
  btn.setAttribute("aria-pressed", historyAsc ? "true" : "false");
  // A hover hint tells the reader what the click will do without having to
  // discover the ordering on the list itself; keep it in sync with the label.
  btn.title = historyAsc ? "Switch to newest first" : "Switch to oldest first";
}
function hideSortToggle() {
  const btn = $("history-sort-toggle");
  if (!btn) return;
  btn.hidden = true;
  btn.setAttribute("hidden", "");
  // A hidden toggle must not keep shouting its last state: a reader who
  // armed "newest first" (aria-pressed true) and then cleared the chronicle
  // would otherwise hear a still-pressed control that no longer exists. Rest
  // the attribute the way the resting label reads.
  btn.setAttribute("aria-pressed", "false");
  btn.textContent = "Newest first";
}
// One delegated listener keeps the markup free of inline handlers — both the
// "Show more" and the new sort toggle ride the same click path.
document.addEventListener("click", (e) => {
  const target = e.target instanceof Element ? e.target : null;
  const moreBtn = target?.closest("#history-show-more");
  if (moreBtn && !moreBtn.disabled && !moreBtn.hidden && !pagingPending) {
    pagingPending = true;
    historyOffset += PAGE_SIZE;
    // A keyboard reader who paged while focused inside the chronicle would
    // otherwise sit on a rebuilt list with focus dropped to the body: capture
    // whether the list (or one of its rows) held focus so it can be restored
    // after the re-render lands.
    const active = document.activeElement;
    const focusRestored = active instanceof Element
      && active.closest("#history-list, #history-show-more") !== null;
    // On the Bun server loadHistory awaits /api/fights before re-rendering, so
    // a same-tick scroll would target the pre-repaint layout: hand the scroll
    // to the settled state instead. (On the readonly Worker the await never
    // fires, so this just defers by one microtask — still lands on the new rows.)
    // A second "Show more" tap while the first re-render is still settling would
    // page the offset twice; the pending flag holds repeats until it lands.
    loadHistory().then(() => {
      pagingPending = false;
      const b = $("history-show-more");
      // The freshly appended rows push the button below the fold on a long
      // page; bring it back into view so paging continues without hunting.
      // (A hidden button after the last page is a no-op scroll.)
      // Respect reduced motion like the replay scroll above: "auto" is an instant jump.
      if (b && !b.hidden) b.scrollIntoView({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
      // Hand the keyboard reader back where the paged re-render took them.
      if (focusRestored) {
        const ul = $("history-list");
        // "Show more" appends the next page to the FOOT of the list in both
        // orders, so the freshly revealed rows sit at the bottom: hand focus
        // to the last visible row's control (the newest revealed row), not the
        // first (the top of the list), which would fling the reader back to
        // the rows they just paged past. A stale quiet row carries no
        // enabled control (or only the dismiss button), so fall through to
        // the page button exactly as the first-row fallback did.
        const lastRow = ul?.lastElementChild;
        const focusable = lastRow?.querySelector("button:not([disabled])");
        (focusable ?? b ?? ul)?.focus({ preventScroll: true });
      }
    });
    return;
  }
  const copyBtn = target?.closest("#history-copy-link");
  if (copyBtn && !copyBtn.hidden) {
    // A paged reader shares the view, not just the page: encode the current
    // sort order and page depth into the link so a shared chronicle reopens
    // exactly where the sharer was looking. The order rides a query param
    // (hist-asc), not localStorage, because a friend's browser holds its own.
    const sp = new URLSearchParams(location.search);
    sp.set("hist-asc", historyAsc ? "1" : "0");
    if (historyOffset > 0) sp.set("hist-offset", String(historyOffset));
    else sp.delete("hist-offset");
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
    // A clipboard API the page cannot reach (an insecure context, a blocked
    // permission) — or one that exists but refuses the write — falls back to a
    // transient selection the reader can grab, so a refused clipboard never
    // dead-ends on "Copy failed" with no link in hand.
    const grab = () => {
      const ta = document.createElement("textarea");
      ta.value = href;
      ta.setAttribute("readonly", "");
      ta.setAttribute("aria-label", "Share link");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      // execCommand("copy") reports its verdict as a boolean — an old engine
      // or a reader who blocks site data can refuse it. Claiming "Link copied"
      // on a failed grab reads as a bug: say the link is selected instead, so
      // the reader knows a manual Ctrl+C will take it, and let the label rest.
      const grabbed = (() => { try { return document.execCommand("copy"); } catch { return false; } })();
      if (grabbed) {
        ta.remove();
        done();
        return;
      }
      // The grab failed, so the field has to stay: removing it here would drop
      // the selection and leave "press Ctrl+C" with nothing to copy. Focus it
      // (so the keys land on the selected text) and clear it once the label
      // rests, handing focus back only if the reader never left the field.
      ta.focus({ preventScroll: true });
      ta.select();
      copyBtn.textContent = "Link selected — press Ctrl+C";
      copyBtn.setAttribute("aria-pressed", "false");
      clearTimeout(copyBtn._copyT);
      copyBtn._copyT = setTimeout(() => {
        if (document.activeElement === ta) copyBtn.focus({ preventScroll: true });
        ta.remove();
        copyBtn.textContent = "Copy link";
      }, 6000);
    };
    if (navigator.clipboard?.writeText) {
      // A denied or failed write must not announce success — and must not
      // strand the reader either: hand them the same selection fallback the
      // no-API branch uses, so a refused clipboard still leaves a link to copy.
      try { navigator.clipboard.writeText(href).then(done, grab); } catch { grab(); }
    } else {
      grab();
    }
    return;
  }
  const sortBtn = target?.closest("#history-sort-toggle");
  if (sortBtn && !sortBtn.disabled && !sortBtn.hidden) {
    // A keyboard reader who armed the toggle holds it focused; disabling it
    // for the settle window drops focus to the body, so remember whether the
    // toggle owned the keys and hand them back when it re-arms — otherwise a
    // keyboard-only order flip strands the reader hunting for the button.
    const toggleHeldFocus = document.activeElement === sortBtn;
    // Disable the toggle for the settle window so a rapid second tap cannot
    // flip the order and fire a second loadHistory() mid-render, which would
    // race the first re-render and leave the list in a torn state (the same
    // guard "Show more" uses via pagingPending).
    sortBtn.disabled = true;
    historyAsc = !historyAsc;
    writeOrder(historyAsc);
    historyOffset = 0;
    // Same settle-then-scroll as paging: a server-side chronicle re-render
    // lands a tick later, so scrolling the old layout would miss the new top.
    loadHistory().then(() => {
      sortBtn.disabled = false;
      if (toggleHeldFocus) sortBtn.focus({ preventScroll: true });
      // Flipping the order rewrites the whole visible page: bring the first
      // chronicle row back into view so the reader sees the effect of the
      // toggle instead of landing on unchanged surrounding content. A
      // block:"nearest" scroll is a no-op when the row is already in view.
      $("history-list")?.firstElementChild?.scrollIntoView?.({ block: "nearest", behavior: REDUCED ? "auto" : "smooth" });
      // Refresh the button label and aria-pressed so they always reflect the
      // order now in effect, even when loadHistory takes an early-return path
      // that does not call showSortToggle itself.
      showSortToggle();
    });
  }
});

export function setFooter() {
  if (!store.roster) return;
  const el = $("roster-count");
  if (!el) return;
  // A status role lets screen readers announce count changes without stealing focus
  el.setAttribute("role", "status");
  const fights = (store.roster.fights_total ?? 0) + (store.roster.readonly ? localMatches().length : 0);
  el.textContent = `${store.roster.characters.length} warriors in the chronicle · ${fights} matchups resolved`;
}

export async function refreshFooter() {
  if (store.roster && !store.roster.readonly) {
    try {
      const s = await (await fetch("/api/stats")).json();
      if (typeof s.fights === "number") store.roster.fights_total = s.fights;
    } catch {}
  }
  setFooter();
}

/* ── The leaderboard: the roster's strongest and humblest, by its own measure ── */
export function renderRanks() {
  if (!store.roster) return;
  const top = $("rank-top"), bottom = $("rank-bottom");
  if (!top || !bottom) return;
  // Leaderboard rows share the chronicle rows' client-side replay flow: a
  // full page load for a ranked duel would drop tape state and the reader's
  // scroll position. The uls themselves survive the innerHTML re-renders,
  // so each listener wires exactly once and then delegates.
  for (const ul of [top, bottom]) {
    if (ul.dataset.wired) continue;
    ul.dataset.wired = "";
    ul.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest(".rank-link") : null;
      if (!link) return;
      const qs = new URL(link.getAttribute("href"), location.origin).searchParams;
      const a = qs.get("a"), b = qs.get("b");
      if (!a || !b) return; // A lone ranked duel cannot be replayed in place; let the link navigate.
      e.preventDefault();
      hooks.loadMatchup?.(a, b);
      // Reflect the replayed matchup in the URL so a refresh or share keeps it,
      // exactly as the chronicle replays do. Preserve any in-page hash the
      // reader arrived with (e.g. #history) so a refresh lands on the same
      // anchor instead of silently snapping back to the page top.
      history.replaceState(null, "", `${link.getAttribute("href")}${location.hash}`);
      const board = $("fight-btn");
      // Reduced motion: the replay still lands on the board, but instantly.
      board?.scrollIntoView({ block: "center", behavior: REDUCED ? "auto" : "smooth" });
      // Focus the Resolve button when it is armed; when it is not yet
      // (a replay the store is still settling), hand the keys to side A's
      // search box, the same fallback the chronicle replays use.
      if (board && !board.disabled) board.focus({ preventScroll: true });
      else {
        const fallback = $("input-a");
        if (fallback) {
          fallback.focus({ preventScroll: true });
          // Honor the reader's motion setting the way every other focus
          // hand-off in the arena does: a reduced-motion reader gets an
          // instant scrollIntoView instead of a smooth glide.
          fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
          // The same hand-off pulse every other focus hand-off in the arena
          // uses (prefill, clear, picker): skipped under reduced motion.
          if (!REDUCED) {
            const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
            fallback.animate(
              [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
              { duration: 500, easing: "ease-out" },
            );
          }
        }
      }
    });
  }
  // The Eldest cannot be weighed, so he holds no rank — printing his real
  // power here would answer the question the arena refuses.
  // Non-duellable fighters (folk of the Red Book) carry no power record:
  // including them would sort to NaN and render "⚡undefined" in a row.
  if (_lbSorted === null || _lbRoster !== store.roster) {
    _lbRoster = store.roster;
    _lbSorted = [...store.roster.characters]
      .filter((c) => !isEldest(c) && c.duellable !== false)
      .sort((a, b) => b.power - a.power);
  }
  const sorted = _lbSorted;
  // A rank row links to a full duel, not just the winner's side: the top of
  // the ladder stands against its humblest rival and the bottom against its
  // strongest, so a replay opens complete instead of backfilling the far
  // slot with a stranger.
  const strongest = sorted[0];
  const humblest = sorted[sorted.length - 1];
  const row = (c, rank, partner) => {
    // A warrior is never their own opponent: when the ladder is short enough
    // that the ranked row's partner would be the very warrior being ranked
    // (a single-warrior roster, or a two-warrior roster split half-and-half
    // into the same slot), drop the partner instead of printing a
    // self-duel that the arena's own rules would refuse to resolve.
    if (partner && partner.slug === c.slug) partner = undefined;
    const q = new URLSearchParams();
    if (c) q.set("a", c.slug);
    if (partner) q.set("b", partner.slug);
    // A ladder replay is a full navigation, so the chronicle it lands on would
    // otherwise snap back to the top in the default order: a reader who had
    // paged deep or flipped to oldest-first loses their place for tapping a
    // rank row. Carry the reader's CURRENT view — the live depth and order the
    // "Show more" and order-toggle handlers have already moved — not the
    // page-load snapshot the module captured on boot: a reader who paged deep
    // since load would otherwise land back where they started, not where they
    // are standing. Prefill keeps both params through its own URL rewrite, so
    // the arrival resumes in place instead of resetting the chronicle.
    if (historyOffset) q.set("hist-offset", String(historyOffset));
    if (historyAsc) q.set("hist-asc", "1");
    const li = document.createElement("li");
    const linkLabel = partner
      ? `replay ${esc(c.name)} vs ${esc(partner.name)} (ranked ${rank}) — opens the full duel`
      : `replay ${esc(c.name)} (ranked ${rank})`;
    // The species/power detail renders in the `.p` span *outside* the rank
    // link, so it is visible but not part of the link's accessible name: a
    // keyboard or screen-reader reader tabbing onto the link would hear only
    // the warrior and rank. Fold the kind and power into the aria-label so the
    // row is fully self-describing without changing the visible layout.
    const kind = esc(c.kind ?? c.species);
    // The ladder's power reads through the same guard the dropdown's
    // powerLabel applies: a row whose power is missing or non-numeric (a
    // trimmed dev build, a stale cached roster) shows the shared unknown mark
    // instead of printing "⚡NaN" into the rank row — and into the accessible
    // name a screen reader announces for it.
    const pwNum = c.power == null || c.power === "" ? NaN : Number(c.power);
    const pw = Number.isFinite(pwNum) ? pwNum.toFixed(1) : UNKNOWN;
    // The partner a rank replay opens — the humblest rival on the top board,
    // the strongest on the bottom — was named only in the hover title and the
    // accessible name, so a touch reader, who has no hover and no focus ring
    // before the tap, committed to a duel they never saw named. Show the
    // partner in the visible row too: the `.p` detail span already renders
    // beside the link, and the aria-label above still leads the accessible
    // name, so a screen reader's announcement is unchanged while a glance —
    // the only channel a touch reader has — now says which duel the tap opens.
    li.innerHTML = `<a class="rank-link" href="/arena?${q}" title="${linkLabel}" aria-label="${esc(c.name)}, ranked ${rank} · ${kind}, power ${pw}${partner ? `, versus ${esc(partner.name)}` : ""}"><span class="rk">${rank}.</span> ${esc(c.name)}</a> <span class="p" aria-hidden="true">${kind} · ⚡${pw}${partner ? ` · vs ${esc(partner.name)}` : ""}</span>`;
    return li;
  };
  top.innerHTML = bottom.innerHTML = "";
  // A ladder too short to fill two boards of five would list the same
  // warriors on both: when the roster is under ten (a trimmed dev build or a
  // fresh seed), split it in half so every warrior is ranked on exactly one
  // board. The full roster keeps its two boards of five.
  const bottomN = sorted.length < 10 ? Math.floor(sorted.length / 2) : 5;
  const topN = sorted.length < 10 ? Math.ceil(sorted.length / 2) : 5;
  // Slice instead of copy-then-reverse: the top board takes the strongest
  // entries straight off the sorted list and the bottom board takes the same
  // weakest entries in ascending order — no O(n) full-roster copy and no O(n)
  // reverse pass on every leaderboard refresh.
  if (topN > 0) sorted.slice(0, topN).forEach((c, i) => top.appendChild(row(c, i + 1, humblest)));
  // Each entry of slice(-k) sits at index L-k+i in the full sort, so its true
  // rank is L-k+1+i: the top list's "1…n" convention carried onto the bottom
  // (ranks ascend toward the humblest warrior, matching the slice order).
  if (bottomN > 0) sorted.slice(-bottomN).forEach((c, i) => bottom.appendChild(row(c, sorted.length - bottomN + 1 + i, strongest)));

}

// "Choose two warriors" in the empty chronicle jumps to the fighter pickers.
// A plain #input-a fragment scrolls there but does not reliably move focus, so
// a reader who clicked it had to Tab to the box. Delegated on document because
// the empty-state <li> is rebuilt by innerHTML on every render.
document.addEventListener("click", (e) => {
  if (e.defaultPrevented) return;
  const link = e.target instanceof Element ? e.target.closest('.quiet a[href="#input-a"]') : null;
  if (!link) return;
  // The link says "choose two warriors", but a reader who has already picked
  // one can click it with side A standing full: landing them back on the
  // filled box would .select() the name they chose, and the next keystroke
  // would silently overwrite it. Land on the OPEN slot instead — side B when
  // only A is picked, side A in every other state — so the jump starts the
  // second pick instead of putting the first under threat. Same truthiness
  // read the Enter hand-off in fight.js uses, one shared state object.
  const openSide = !state.a && !state.b ? "a" : !state.b ? "b" : "a";
  const input = document.getElementById(`input-${openSide}`);
  if (!input) return;
  e.preventDefault();
  input.scrollIntoView({ block: "center", behavior: scrollBehavior() });
  input.focus({ preventScroll: true });
  input.select();
});
