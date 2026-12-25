// ── Featured matchup when arriving without ?a=&b= — the classic on the bridge.
import { REDUCED, esc, isEldest, resolveFighter, scrollBehavior, state, store, UNKNOWN } from "./core.js";
import { pick } from "./picker.js";
import { searchRoster, topScore } from "./search.js";
import { updateCenter } from "./tape.js";

// A link that left one side unnamed — or named both sides the same — arrives
// with a suggested stand-in: hand keyboard readers to the Resolve button the
// way a bare arrival does, so they start the suggested duel instead of
// hunting for it in the tab.
function focusResolve(side = "a") {
  const btn = document.getElementById("fight-btn");
  if (btn && !btn.disabled) {
    // Bring the status lines (the "why" explanations: stand-in, welcome, named-duel
    // confirmation) into view BEFORE the button so that scrolling the button into
    // view does not push the lines out of sight: the search-area status slots sit
    // above the center section in the DOM, so scrolling the button down first
    // would scroll the status lines up out of the viewport, then the status
    // scroll would pull the button back out. Reversing the order keeps both
    // visible when they are close enough, and ends on the button — the
    // primary target — when they are not.
    for (const s of ["a", "b"])
      document.getElementById(`search-status-${s}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // A shared link that names the duel hands the reader to Resolve — but the
    // button can sit below the fold, and a focus with preventScroll alone is
    // invisible to mouse users. "nearest" brings it into view only when it is
    // not already on screen, so a settled viewport never jumps.
    btn.focus({ preventScroll: true });
    btn.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // A brief outline pulse draws a mouse user's eye to the button — keyboard
    // readers already see the focus ring; this makes the hand-off visible on a
    // settled page where the button did not move into a new scroll position.
    // Skipped under reduced motion, the way the tape's locked-swap pulse is,
    // so a motion-sensitive reader still gets the focus hand-off without the
    // animation.
    if (!REDUCED) {
      // The pulse rides the shared --focus-width token instead of a free 2px,
      // so a focus-width refresh re-tunes this hand-off pulse beside every
      // other ring in the arena, one source — the same guard the suggestion
      // hand-off in picker.js applies to its Resolve pulse.
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      btn.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
    return;
  }
  // The moment prefill runs the Resolve button can still be settling (disabled):
  // a focus on it would be swallowed as a no-op and leave keyboard and
  // screen-reader readers stranded. Hand the keys to the backfilled side's
  // search box instead — the side the reader did not choose — one keystroke
  // from overriding the suggestion; the same fallback chronicle replays use.
  const fallback = document.getElementById(`input-${side}`);
  if (fallback) {
    fallback.focus({ preventScroll: true });
    fallback.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
    // Select the backfilled name so the next keystroke replaces it instead of
    // appending — one character from overriding the stand-in, the same
    // hand-off a rejected pick or a fresh input already gives the reader.
    fallback.select();
    // A brief outline pulse draws a mouse user's eye to the focused input, the
    // same hand-off the main path gives the Resolve button and the picker's
    // suggestion link gives its Resolve pulse: skipped under reduced motion.
    if (!REDUCED) {
      const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
      fallback.animate(
        [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
        { duration: 500, easing: "ease-out" },
      );
    }
    // The stand-in message ("X stands in…") can sit just off-screen on a long
    // settled page: bring it into view too, the same guard the rejected-pick
    // path in the picker applies next to its input focus — the reader sees
    // the why, not just the backfilled field.
    document.getElementById(`search-status-${side}`)?.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  }
}

export function prefill() {
  const params = new URLSearchParams(location.search);
  const pa = params.get("a"), pb = params.get("b");
  // Every line prefill writes into a search-status slot — the stand-in notice,
  // the named-duel confirmation, the "did you mean" doors — lands in a slot
  // the search inputs already point at with aria-describedby, but a slot
  // filled in after load is silent to a screen reader unless it is a live
  // region. Promote both slots up front, before the first write below, and
  // only when nothing has claimed the role already, so a screen reader hears
  // the arrival message the moment it lands instead of the slot going quiet
  // again — the picker's own messages keep whatever politeness they were
  // built with. A slot that does not exist yet is left alone: the arena's
  // own writers own its creation.
  for (const side of ["a", "b"]) {
    const st = document.getElementById(`search-status-${side}`);
    if (!st) continue;
    if (!st.hasAttribute("role")) st.setAttribute("role", "status");
    if (!st.hasAttribute("aria-live")) st.setAttribute("aria-live", "polite");
  }
  const featA = store.bySlug.get("gandalf") ?? store.roster.characters[0];
  const featB = store.bySlug.get("durins-bane") ?? store.roster.characters[1];
  // A shared link may carry a slug, a name or an alias — all three name a
  // fighter, the way the search box and the API do.
  const a = pa && resolveFighter(pa);
  const b = pb && resolveFighter(pb);
  if (a || b) {
    if (a) pick("a", a, { setInput: true });
    if (b) pick("b", b, { setInput: true });
    // A link that named and resolved both sides: hand keyboard readers to
    // Resolve the way the backfill and bare-arrival paths do, so a single
    // Enter starts the named duel instead of hunting for the button.
    if (a && b) {
      // The hand-off to Resolve runs at the END of this block, after the ready
      // line below has been written: focusResolve measures both status slots
      // before it scrolls them and the button into view, so a line appended
      // after the call would grow a slot that was already measured and could
      // push the button it just focused back below the fold.
      // A link that named both sides the same warrior is reworked by the
      // mirror-swap below, whose own line explains what happened; confirm the
      // matchup as a named duel only when the two sides are distinct, so the
      // status never reads "your duel, ready" for a duel the arena just
      // corrected.
      // Confirm only when both picks actually stood: a link that names a folk
      // of the Red Book (no strength record) is rejected by pick, which left
      // its own honest "read their page" line in that side's status — the
      // ready line must not claim a duel on a side the arena just refused.
      if (a.slug !== b.slug && state.a?.slug === a.slug && state.b?.slug === b.slug) {
      // A link that named both sides resolved cleanly: confirm the matchup on
      // each side's status so the arrival reads as "your duel, ready", not a
      // blank field — and name Resolve as the next keypress, the way the bare
      // arrival and backfill lines already do. Append (not overwrite) so a
      // ready hint the pick left behind survives, mirroring the mirror-swap
      // line below. The URL rewrite at the end means a refresh re-shows the
      // same line, which is correct: the link still names the duel.
      const msg = `The link named this duel — ${a.name} vs ${b.name}. Press Resolve (or just press Enter) to start it, or pick another warrior to change the field.`;
      // One copy, in side A's slot. Writing it into both slots announced the
      // same sentence twice: prefill promotes both status slots to polite live
      // regions up front, so a screen reader read the whole line once per side
      // the moment it landed — and a sighted reader saw the identical sentence
      // printed under both boxes. The line already names both warriors, so a
      // single copy says everything the pair did. Append (not overwrite) so a
      // ready hint the pick left behind survives; fall back to side B's slot
      // only when A's is missing (a trimmed build), so the arrival is never
      // silent.
      const readySlot = document.getElementById("search-status-a") || document.getElementById("search-status-b");
      // Append as HTML (with the ready line itself escaped), not textContent:
      // a pick can leave its own one-click doors in this slot, and a text
      // write read them back as flat text and wrote that back — the reader
      // kept the words of the suggestion but lost the link, silently. The
      // same reason the stand-in line below appends as HTML.
      if (readySlot) readySlot.innerHTML = readySlot.innerHTML ? `${readySlot.innerHTML} ${esc(msg)}` : esc(msg);
      }
      // The ready line is in place, so the hand-off can measure the slots it
      // scrolls: keyboard readers land on Resolve with the confirmation still
      // on screen beside it, and a mouse reader gets a button that is actually
      // in view.
      focusResolve();
    }
    // One side arrived with an unknown or missing slug: quietly backfill it
    // with a featured warrior that isn't the filled side, so the duel is
    // never left half-dead even when the filled side is itself a featured
    // warrior (e.g. arriving with ?a=durins-bane).
    if (!state.b && state.a) {
      // Backfill the empty side with a featured warrior; if neither is
      // available or both mirror the filled side, fall back to the first
      // roster entry that isn't the filled side so the duel is never
      // left half-dead.
      let cand = (featB && featB.slug !== state.a.slug && featB.duellable !== false) ? featB : (featA && featA.slug !== state.a.slug && featA.duellable !== false ? featA : null);
      // Prefer a duellable stand-in: a folk of the Red Book (no strength record) cannot open a duel, and a half-filled field with a non-duellable side reads as a bug, not a suggestion.
      if (!cand) cand = store.roster.characters?.find(c => c.slug !== state.a.slug && c.duellable !== false);
      if (cand) {
        pick("b", cand, { setInput: true, quiet: true });
        // A link that did not deliver a resolvable side B was backfilled
        // quietly — say plainly on side B who stands in so the duel reads as
        // a suggestion, not a pick. Two cases: the link omitted side B, or it
        // named one that could not be resolved. The latter must be said
        // honestly — otherwise a stand-in silently replaces a name the user
        // asked for, and the slot stays blank about a name the link carried.
        if (!pb || resolveFighter(pb) === null) {
          const st = document.getElementById("search-status-b");
          // Append, not overwrite — the way every other prefill message in this
          // file does: the quiet backfill pick above can leave its own ready
          // hint in the slot, and clobbering it would lose that affordance.
          const msg = pb
            ? `The link's side B (${pb}) could not be found — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`
            : `No side B in the link — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
          if (st) st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        // Side B stands in for a link that never validly named it: point a
        // keyboard reader at Resolve so Enter starts the suggested duel; when
        // the button is still settling, fall back to side B's input — the
        // stand-in the reader did not choose, one keystroke from being overridden.
        focusResolve("b");
      }
    }
    if (!state.a && state.b) {
      let cand = (featA && featA.slug !== state.b.slug && featA.duellable !== false) ? featA : (featB && featB.slug !== state.b.slug && featB.duellable !== false ? featB : null);
      // Prefer a duellable stand-in — see side B's fallback above: a folk of the Red Book cannot open a duel.
      if (!cand) cand = store.roster.characters?.find(c => c.slug !== state.b.slug && c.duellable !== false);
      if (cand) {
        pick("a", cand, { setInput: true, quiet: true });
        // A link that did not deliver a resolvable side A was backfilled
        // quietly — say plainly on side A who stands in so the duel reads as
        // a suggestion, not a pick; the same honest case for a named-but-
        // unresolvable side A as the side B backfill above.
        if (!pa || resolveFighter(pa) === null) {
          const st = document.getElementById("search-status-a");
          // Append, not overwrite — consistent with the sibling backfill and
          // mirror-swap lines: a ready hint the quiet pick left in the slot
          // survives instead of being clobbered by the stand-in message.
          const msg = pa
            ? `The link's side A (${pa}) could not be found — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`
            : `No side A in the link — ${cand.name} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
          if (st) st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        // Side A stands in for a link that never validly named it: point a
        // keyboard reader at Resolve so Enter starts the suggested duel.
        focusResolve();
      }
    }
    // A shared link can carry the same slug on both sides — quietly swap
    // side B for a featured warrior (or, when the featured one is missing or
    // mirrors side A, the first roster entry that isn't) so no one ends up
    // in a mirror duel.
    if (state.b?.slug && state.b.slug === state.a?.slug) {
      // The same duellable guard the backfill paths apply: a featured stand-in that has
      // no strength record would open a corrected field the Resolve button refuses to
      // fight — read as a bug, not a suggestion — so fall through to a duellable entry.
      const cand = (featB && featB.slug !== state.a.slug && featB.duellable !== false) ? featB : store.roster.characters?.find((c) => c.slug !== state.a.slug && c.duellable !== false);
      if (cand) {
        pick("b", cand, { setInput: true, quiet: true });
        const st = document.getElementById("search-status-b");
        if (st) {
          const msg = `Both sides named ${state.a.name} — side B now shows ${cand.name}. Press Resolve to start the duel, or pick another warrior to change the field.`;
          st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
        }
        // A reader parked on side A (still showing the original warrior) gets
        // the same explanation of the swap: without it, side A's status reads
        // as a clean named pick with no hint that the link's mirror was
        // corrected and a stand-in now fills side B.
        const stA = document.getElementById("search-status-a");
        if (stA) {
          const msgA = `Both sides named ${state.a.name} — ${cand.name} now stands on side B. Press Resolve, or pick another warrior to change the field.`;
          stA.textContent = stA.textContent ? `${stA.textContent} ${msgA}` : msgA;
        }
        // The mirror swap just replaced side B: point the reader at Resolve so
        // the corrected duel starts with one keypress. When the button is still
        // settling, the fallback must land on side B's input — the stand-in the
        // reader did not choose — not side A's, which the link already named.
        focusResolve("b");
      }
    }
  } else {
    // A bare arrival never leaves side A empty: use the featured warrior, or
    // the first roster entry when the featured slug is missing from the store.
    // A non-duellable stand-in (folk of the Red Book, no strength record)
    // would leave a half-dead featured duel — the same guard the side-B
    // fallback below applies — so prefer a duellable entry instead.
    const aPick = featA && featA.duellable !== false
      ? featA
      : store.roster.characters?.find((c) => c.duellable !== false);
    if (aPick) pick("a", aPick, { setInput: true, quiet: true });
    // Ensure side B is always filled on a bare arrival: use featB if it is
    // distinct from A, otherwise fall back to the first roster entry that
    // isn't A so the duel is never left half-empty.
    // The same duellable guard the aPick path and every backfill path above
    // apply: a featB with no strength record would open a half-dead featured
    // duel — the exact trap this branch's aPick comment warns about.
    const bPick = (featB && featB.slug !== aPick?.slug && featB.duellable !== false)
      ? featB
      : store.roster.characters?.find(c => c.slug !== aPick?.slug && c.duellable !== false);
    if (bPick) pick("b", bPick, { setInput: true, quiet: true });
    // A bare arrival was quietly backfilled on both sides: say so on each
    // side's status so the featured duel reads as a suggestion, not the
    // reader's own choice — a reader parked on side B gets the hint just as
    // one parked on side A does. The hint rides the same status slot the
    // bad-slug and mirror-swap messages already use, and the URL rewrite
    // below means it never reappears on a refresh or shared link.
    if (state.a && state.b) {
      const msg = `Welcome to the arena — ${state.a.name} and ${state.b.name} stand in for you. Press Resolve to start the duel, or pick another warrior to change the field.`;
      // Append, not overwrite: a pick can leave its own ready hint in the
      // status slot, and every other prefill message (named-duel, backfill,
      // mirror-swap, bad-slug) preserves it — the welcome line clobbered it.
      for (const side of ["a", "b"]) {
        const st = document.getElementById(`search-status-${side}`);
        if (st) st.textContent = st.textContent ? `${st.textContent} ${msg}` : msg;
      }
      // The welcome line names the Resolve button as the next action: hand a
      // keyboard or screen-reader reader to it the same way a settled pick
      // does, so they start the suggested duel instead of hunting for it —
      // including scrolling it into view when it sits below the fold.
      focusResolve();
    }
  }
  // A shared link may name a warrior the roster no longer knows: the silent
  // backfill would otherwise read as the link just working. Say plainly on
  // the side whose link was bad who stands in instead, keeping any ready
  // hint the pick already left there.
  let badSide = null;
  for (const [side, slug] of [["a", pa], ["b", pb]]) {
    if (!slug || resolveFighter(slug)) continue;
    badSide = side;
    let msg = `“${esc(slug)}” isn’t in the roster — ${state[side]?.name ?? "a featured warrior"} stands in; press Resolve to start the duel, or pick anyone to change the field.`;
    // A bad slug often means a typo, not a different warrior: offer the same
    // near-miss candidates the search box would, so the reader can fix the
    // link instead of starting over. Open the doors whenever the slug fails
    // to resolve yet the search box still fuzzy-matched real names below the
    // whole-word tier (topScore < 80): a typoed link like "gandalfs" or
    // "gandal" scores in the substring/Levenshtein tiers (70/60) but today
    // offers no one-click fix, forcing the reader to retype what the box
    // already knows. The candidate filter below drops the stand-in and the
    // settled opponent, so the doors never point back at the field the
    // arena just built. At the strong tiers (whole-word 80, prefix 85, exact
    // 100) the slug genuinely matched a name that failed to resolve — a Red
    // Book folk with no arena record, not a typo — and a "did you mean" for
    // the same name would just mislead, so the doors stay closed there.
    // Keep it to the closest few names; a wall of warriors reads as noise
    // next to the stand-in line.
    if (topScore(slug) < 80) {
      const otherSide = side === "a" ? "b" : "a";
      const otherSlug = state[otherSide]?.slug;
      // Make each candidate a one-click, in-place suggestion the way the
      // picker's miss line does: the same delegated .sug door the picker
      // wired (data-slug + data-side, href as the no-JS door) picks the
      // warrior without retyping the link, and the other side's slug rides
      // along so a settled opponent is never clobbered by the fix.
      // The stand-in already on this side is not a "did you mean" candidate:
      // a typo that nearly spells the warrior standing in would suggest the
      // exact same duel the arena just built — the miss line reads as a
      // loop, not a fix. Keep only candidates that change the field.
      const standInSlug = state[side]?.slug;
      // A candidate that spells the settled opponent's name does not change
      // the field either: the link carries the other side, so a pick identical
      // to the opponent would just land back on the mirror-swap rework the
      // arena performs on a same-warrior duel. (otherSlug is undefined when
      // the other side never settled; the comparison then matches nothing.)
      const near = searchRoster(slug, standInSlug ?? null)
        .filter((c) => c.duellable !== false && c.slug !== standInSlug && c.slug !== otherSlug)
        .slice(0, 3);
      if (near.length) {
        // A shared link may carry the sharer's chronicle view (?hist-offset /
        // ?hist-asc); the URL rewrite at the end of prefill keeps both through
        // every link it writes. The one-click doors must keep them too, or a
        // tap on "did you mean" fixes the side but silently snaps the
        // reader's chronicle back to the top in the default order.
        const extra = ["hist-offset", "hist-asc"]
          .map((k) => (params.get(k) !== null ? `&${k}=${esc(params.get(k))}` : ""))
          .filter(Boolean)
          .join("");
        msg += ` Did you mean ${near
          .map(
            (c) =>
              `<a class="sug" data-slug="${esc(c.slug)}" data-side="${side}" href="?${side}=${esc(c.slug)}${otherSlug ? `&${otherSide}=${esc(otherSlug)}` : ""}${extra}${location.hash}">${esc(c.name)}${isEldest(c) ? ` ⚡${UNKNOWN}` : ` ⚡${c.power}`}</a>`,
          )
          .join(" · ")}?`;
      }
      // The search box applies its paste fixes to typed and pasted queries, so
      // the box already knows what "gandalf's" (possessive glued into an
      // unmatchable token) or "the white council" (bare stopword dragging the
      // multi-word average down) meant. A link carrying the same habits fails
      // to resolve, and the near-miss doors above only open at topScore < 80
      // — those slugs score in the strong tiers against the stand-in's own
      // spelling, so the reader sees the stand-in line with no one-click fix
      // for the shape of the name they actually typed. Offer the same fixed
      // form the search box would have reached: drop the possessive, drop a
      // leading article, and when the fixed form finds clean hits at the
      // whole-word tier (80, exactly the tier the box's own near-miss ceiling
      // is built around — prefix 85 means a shorter spelling, exact 100 means
      // nothing was misspelled, so both stay closed) one click puts the duel
      // the reader meant into the field through the shared .sug listener,
      // with the settled opponent and the sharer's chronicle view riding
      // through the door's own href the way the near-miss doors do.
      const fixSlug = (() => {
        const standIn = state[side]?.slug;
        const otherSl = state[side === "a" ? "b" : "a"]?.slug;
        const fixed = String(slug)
          .replace(/['\u2019]s(?=\s|$)/g, "")
          .replace(/s['\u2019](?=\s|$)/g, "")
          .replace(/^(?:the|an|a)(?=\s)/i, "")
          .trim();
        if (!fixed || fixed === String(slug).trim()) return null;
        const hits = searchRoster(fixed, standIn ?? null).filter(
          (c) => c.duellable !== false && c.slug !== standIn && c.slug !== otherSl,
        );
        if (!hits.length) return null;
        const whole = hits.every(
          (c) => c.ctokens.some((t) => t && t === clean(fixed)) || c.cwords.some((w) => w.includes(clean(fixed))),
        );
        return whole ? hits[0] : null;
      })();
      if (fixSlug) {
        const extra = ["hist-offset", "hist-asc"]
          .map((k) => (params.get(k) !== null ? `&${k}=${esc(params.get(k))}` : ""))
          .filter(Boolean)
          .join("");
        const oside = side === "a" ? "b" : "a";
        const oslug = state[oside]?.slug;
        msg += ` Or perhaps ${fixSlug.name}? Tap <a class="sug" data-slug="${esc(fixSlug.slug)}" data-side="${side}" href="?${side}=${esc(fixSlug.slug)}${oslug ? `&${oside}=${esc(oslug)}` : ""}${extra}${location.hash}">${esc(fixSlug.name)}${isEldest(fixSlug) ? ` ⚡${UNKNOWN}` : ` ⚡${fixSlug.power}`}</a> to fix it.`;
      }
    }
    const status = document.getElementById(`search-status-${side}`);
    // Append as HTML, not textContent: the picker's miss line can already
    // carry its own suggestion links, and a text write would flatten them to
    // inert markup — the stand-in message must not bury the one-click doors.
    if (status) status.innerHTML = status.innerHTML ? `${status.innerHTML} ${msg}` : msg;
  }
  // A link that carried a typoed slug stands a warrior in for a side the reader
  // did not choose: hand them to Resolve the way a clean arrival or a backfill
  // does, so Enter starts the suggested duel instead of hunting for the button
  // in a settled, full-looking field.
  if (badSide) focusResolve(badSide);
  // Reflect the resolved pair in the URL so a refresh or shared link keeps the same matchup.
  if (state.a?.slug || state.b?.slug) {
    const sp = new URLSearchParams();
    if (state.a?.slug) sp.set("a", state.a.slug);
    if (state.b?.slug) sp.set("b", state.b.slug);
    // Keep the chronicle view a shared link carried (?hist-offset / ?hist-asc).
    // The rewrite used to keep only a and b, so a reader who arrived on a
    // shared link lost the sharer's page depth and sort order the moment they
    // refreshed — or copied the address bar — and the chronicle silently
    // snapped back to the top in the default order. Every other param is still
    // dropped: the rewritten link's job is the duel, not the whole query.
    for (const k of ["hist-offset", "hist-asc"]) {
      const v = params.get(k);
      if (v !== null) sp.set(k, v);
    }
    // Preserve any in-page hash (e.g. #results) so a deep-link survives the rewrite.
    history.replaceState(null, "", `${location.pathname}?${sp}${location.hash}`);
  }
  // A shared-link arrival would otherwise leave the tab title stuck on the
  // default. Derive it from the tape's single source of truth, the same path
  // every pick, clear and error already takes: a multi-tab session or a
  // returned-to tab then reads the same "… — Westmarch Arena" shape (with the
  // power figures, and the one-sided "choose the challenger/rival" phrasing)
  // the arena maintains everywhere else, instead of a hand-built string that
  // can drift — a missing side still reads named, not a bare "Arena".
  if (state.a?.slug || state.b?.slug) updateCenter();
}
