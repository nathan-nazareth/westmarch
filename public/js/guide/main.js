// ── The router, the header search, and the app entry point ────────────────
// The guide is a single-page app: every /guide path renders into the same
// shell, and links inside the book are intercepted rather than reloaded.
import { $, esc, getJson, paintGate, paintToggle, scrollBehavior } from "./core.js";
// Every page of the book but one is a single route: the contents, a
// character, a place, an article, the glossary, the verse, a reading guide,
// the timeline, a word, the request form. Each of those modules is loaded
// only when its route is opened. A static import would make every reader —
// even one opening one character page — download and parse the code for
// every page of the book before the page they asked for could paint:
// ~100 KB of module source on every one of the thousand character pages, for
// code that renders nothing there. A dynamic import fetches the one module
// the route needs and nothing else, exactly as the watching pages below have
// always done. The hints are the one exception: they run on every page the
// book paints, so they stay a static import.
import { startHints } from "./hints.js";

// The book swaps its pages without a reload, so the browser's own scroll
// restoration gets in the way: on Back it would drop the reader at the
// scroll offset of a page that no longer exists. The book restores its own
// scroll position instead — every page opens at its top, whether it was
// reached by a link or by the Back button.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

// A shared duel link (?a=…&b=…) belongs to the arena, not the book. Older
// links point at the front door, so a guide that is handed one hands it on.
function redirectArenaParams() {
  const params = new URLSearchParams(location.search);
  const a = params.get("a"), b = params.get("b");
  if (!a && !b) return false;
  const q = new URLSearchParams();
  if (a) q.set("a", a);
  if (b) q.set("b", b);
  location.replace(`/arena?${q.toString()}`);
  return true;
}

// A malformed #anchor (a stray "%") must not throw and strand the reader on
// the old page: fall back to the raw text, which simply finds no element.
function safeDecode(text) {
  try { return decodeURIComponent(text); } catch { return text; }
}

// Put the focus on the anchor a link named, so a reader who followed a
// contents link (or any in-page #section link) continues from that section
// instead of from the top of the page. A heading or a section is not focusable
// on its own, so give it a programmatic tab stop — but never touch a control
// that is already in the tab order, or tabindex="-1" would silently drop it
// out of it. Returns false when the focus did not land (an anchor inside a
// closed spoiler gate, say), so the caller can fall back to the page heading.
function focusAnchor(target) {
  if (!target) return false;
  if (!target.matches("a[href], button, input, select, textarea, summary, [tabindex]")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
  return document.activeElement === target;
}

/** Go to a path inside the book, without a page load. */
function navigate(href) {
  const main = document.getElementById("content");
  const before = main ? main.querySelector("h1") : null; // the heading we leave
  // Re-clicking the page you are already on must not stack a duplicate Back entry.
  if (href !== location.pathname + location.search + location.hash) history.pushState(null, "", href);
  route();
  // A link that names an anchor (#section) opens at that anchor; any other
  // link opens a fresh page at its top, not mid-scroll.
  const hash = href.includes("#") ? safeDecode(href.slice(href.indexOf("#") + 1)) : "";
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ block: "start" });
  else window.scrollTo(0, 0);
  // A link that names an anchor opens at that anchor, so the reader's hands
  // belong there too: focus the section itself rather than the page heading
  // above it (or the contents link that was clicked, which now sits off-screen).
  if (focusAnchor(target)) return;
  focusThePage(main, before); // ...and the reader follows it to the page that opened
}

// Moving between pages inside the book swaps the content in place, so the
// browser's own "a new page has loaded" cues never fire: the focus stays on
// the link that was clicked and a screen reader announces nothing about what
// has just opened. Put the focus on the heading of the page that landed, so
// keyboard and screen-reader users begin at the top of the page they asked
// for instead of tabbing on from a link that is no longer there.
function focusThePage(main, before) {
  if (!main) return;
  const settle = () => {
    const heading = main.querySelector("h1");
    if (!heading) return false;
    // Navigating to the page you are already on, or clicking a link that names
    // a section this page does not have, leaves the very same heading in
    // place: focusing it would put the reader back on the page they just left,
    // with their old link still in the tab order. Park the focus on the
    // content region itself instead - it is the one thing that has changed.
    if (before && heading === before) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
      return true;
    }
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    return true;
  };
  if (settle()) return; // the page was rendered at once
  const observer = new MutationObserver(() => {
    if (settle()) observer.disconnect();
  });
  observer.observe(main, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 5000); // a page with no heading at all
}

// Guide pages for fighters that were later split into two forms. The old
// links are still in the wild, so they resolve to the nearer of the two.
const LEGACY_CHARACTER_SLUGS = {
  morgoth: "morgoth-diminished",
  ungoliant: "ungoliant-hungry",
};

function route() {
  if (redirectArenaParams()) return;
  const p = location.pathname;
  if (p === "/guide" || p === "/guide/")
    return import("./home.js").then((mod) => mod.renderHome(navigate));
  if (p === "/guide/glossary" || p === "/guide/glossary/")
    return import("./glossary.js").then((mod) =>
      mod.renderGlossary(new URLSearchParams(location.search).get("q") || ""));
  if (p === "/guide/reading" || p === "/guide/reading/")
    return import("./reading.js").then((mod) => mod.renderReading());
  const rb = p.match(/^\/guide\/reading\/([a-z0-9-]+)\/?$/);
  if (rb) return import("./reading.js").then((mod) => mod.renderReadingBook(rb[1]));
  if (p === "/guide/watching" || p === "/guide/watching/")
    return import("./watching.js").then((m) => m.renderWatching());
  if (p === "/guide/watching-2" || p === "/guide/watching-2/")
    return import("./watching-2.js").then((m) => m.renderWatching2());
  if (p === "/guide/watching-3" || p === "/guide/watching-3/")
    return import("./watching-3.js").then((m) => m.renderWatching3());
  if (p === "/guide/watching-lotr" || p === "/guide/watching-lotr/")
    return import("./watching-lotr.js").then((m) => m.renderWatchingLotr());
  if (p === "/guide/watching-lotr-2" || p === "/guide/watching-lotr-2/")
    return import("./watching-lotr-2.js").then((m) => m.renderWatchingLotr2());
  if (p === "/guide/watching-lotr-3" || p === "/guide/watching-lotr-3/")
    return import("./watching-lotr-3.js").then((m) => m.renderWatchingLotr3());
  if (p === "/guide/verse" || p === "/guide/verse/")
    return import("./verse.js").then((mod) => mod.renderVerse());
  if (p === "/guide/timeline" || p === "/guide/timeline/")
    return import("./timeline.js").then((mod) => mod.renderTimeline());
  if (p === "/guide/dictionary" || p === "/guide/dictionary/")
    return import("./dictionary.js").then((mod) =>
      mod.renderDictionary(new URLSearchParams(location.search).get("q") || ""));
  if (p === "/guide/request" || p === "/guide/request/") {
    const sp = new URLSearchParams(location.search);
    return import("./request.js").then((mod) =>
      mod.renderRequest(sp.get("q") || "", sp.get("type") || "other"));
  }
  const m = p.match(/^\/guide\/(character|place|article)\/([a-z0-9-]+)\/?$/);
  if (!m) return import("./home.js").then((mod) => mod.renderHome(navigate));
  if (m[1] === "character") {
    const moved = LEGACY_CHARACTER_SLUGS[m[2]];
    if (moved) {
      // Replace the legacy URL so Back does not bounce through it again.
      history.replaceState(null, "", `/guide/character/${moved}`);
      return import("./pages.js").then((mod) => mod.renderCharacter(moved));
    }
    return import("./pages.js").then((mod) => mod.renderCharacter(m[2]));
  }
  if (m[1] === "place") return import("./pages.js").then((mod) => mod.renderPlace(m[2]));
  return import("./pages.js").then((mod) => mod.renderArticle(m[2]));
}
window.route = route; // the retry button uses it

// Links inside the book are handled in place, not by reloading the page.
document.body.addEventListener("click", (e) => {
  // The retry button on a failed page.
  // Retrying a failed page re-renders it in place: move focus to the page's
  // heading once it lands, so keyboard readers are not left on a vanished button.
  if (e.target.closest("[data-retry]")) {
    const main = document.getElementById("content");
    // Every page opens at its top, so a retried page does too, not mid-scroll.
    window.scrollTo(0, 0);
    route();
    focusThePage(main, null);
    return;
  }
  // The spoiler gate: one click, one ending.
  const gate = e.target.closest(".deep-gate");
  if (gate) {
    const body = gate.nextElementSibling;
    if (body) {
      body.classList.toggle("open");
      paintGate(gate);
    }
    return;
  }
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  // An in-page anchor link (#section — a contents row, a footnote, a "skip to"
  // door) is left to the browser, which scrolls to the section and records the
  // Back entry. But the reader's hands stay on the link they clicked, so the
  // next Tab carries on from wherever that link sat in the page — often far
  // above the section that just opened — and a screen reader announces nothing
  // about where they landed. Hand the focus to the named section, the same
  // welcome a /guide link gets, without preventing the default: the browser
  // keeps its own scroll and history, and a link that opens in a new tab or
  // window (or a modified click) is left entirely alone.
  if (href && href.startsWith("#")) {
    if ((a.target && a.target !== "_self") || a.hasAttribute("download") || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(safeDecode(href.slice(1)));
    // A named section that is not on this page (or one hidden inside a closed
    // gate) simply keeps the browser's own behaviour; focusAnchor reports the
    // miss so nothing is focused that the reader cannot see.
    if (target) focusAnchor(target);
    return;
  }
  if (!href || !href.startsWith("/guide")) return;
  // Preserve native browser actions for new tabs, downloads, and modifier-clicks.
  if ((a.target && a.target !== "_self") || a.hasAttribute("download") || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  navigate(href);
});
// The browser's own Back and Forward buttons swap the page without a reload,
// exactly like a link inside the book. Left alone, the reader lands part way
// down a page they never chose, the focus stays on the link they came from,
// and nothing is announced. Give Back and Forward the same welcome as an
// in-book link: start at the top of the page that opened, and put the focus
// on its heading.
window.addEventListener("popstate", () => {
  const main = document.getElementById("content");
  const before = main ? main.querySelector("h1") : null; // the heading we leave
  route();
  // A suggestion list left open over the page we came from is stale after Back
  // or Forward: clear it, so the new page is not covered by the old results.
  if (drop && drop.innerHTML) closeDrop();
  // Back or Forward to an anchor (#section) opens at that anchor, as a link would.
  const hash = location.hash ? safeDecode(location.hash.slice(1)) : "";
  const target = hash ? document.getElementById(hash) : null;
  if (target) target.scrollIntoView({ block: "start" });
  else window.scrollTo(0, 0);
  focusThePage(main, before);
});

// The header search form must never submit — it searches as you type.
document.getElementById("search-form")?.addEventListener("submit", (e) => e.preventDefault());

// Escape in the header search backs out one step at a time: first it closes
// the suggestion list, then it clears the query, and with an empty box it
// hands focus back to the page — the reader never tabs away to leave the
// search. One delegated listener, no inline handler.
document.addEventListener("keydown", (e) => {
  // The box's own Escape handler (below) has already cleared the query or
  // closed the list and called preventDefault; skip it here so one Escape
  // does not also hand focus away from the box that was just cleared.
  if (e.key !== "Escape" || e.defaultPrevented || e.target?.id !== "search-input") return;
  const list = document.getElementById("search-drop");
  if (list && !list.hidden && list.innerHTML) {
    e.preventDefault();
    closeDrop();
  } else if (e.target.value) {
    // With the suggestions already closed, a second Escape clears the query too.
    e.preventDefault();
    e.target.value = "";
    // Re-assert focus after the clear: a keyboard reader who cleared the box
    // to start over wants to type immediately, not retab to the field. The
    // native Escape can leave focus ambiguous on some platforms, so hand the
    // caret back to the empty box (preventScroll: the reader is already here).
    e.target.focus({ preventScroll: true });
  } else {
    // Empty box, closed list: there is nothing left to back out of, so a
    // third Escape hands focus back to the page — the same ending the
    // glossary and contents filters already give ("with nothing typed,
    // Escape hands focus back to the page") — instead of the key
    // dead-ending in the field — and dropping focus to <body> would leave a
    // screen reader with nothing announced at all. Hand the focus to the page
    // heading instead, the same landing the book gives after a navigation, so
    // the reader's next Tab carries on from where they are. A reader who wants
    // the box again presses "/" or Ctrl+K, the shortcut the box's own tooltip
    // already names.
    e.preventDefault();
    focusThePage(document.getElementById("content"), null);
  }
});

// ── Header search ─────────────────────────────────────────────────────────
const input = $("search-input"), drop = $("search-drop");
// The guide's own suggestion list is the search answer; the browser's autofill
// history would open a second, unrelated dropdown over it. Turn it off.
if (input && input.getAttribute("autocomplete") !== "off") input.setAttribute("autocomplete", "off");
// Clicking away from the suggestion list closes it, so a stale list never
// covers the next thing the reader picks. One delegated listener, no inline
// handler; a click inside the box or the list is left to whatever it is.
document.addEventListener("click", (e) => {
  if (!drop || !drop.innerHTML || drop.hidden) return;
  if (drop.contains(e.target) || input?.contains(e.target)) return;
  closeDrop();
});
// The header search box is a bare placeholder-only field; screen-reader users
// need an accessible name, so give it one when the markup does not.
if (input && !input.getAttribute("aria-label")) input.setAttribute("aria-label", "Search the guide");
// Hint for keyboard users: reveal the shortcut once the page has loaded,
// naming the keys the reader's own keyboard carries (/ as the simplest
// key, ⌘K on a Mac, Ctrl K everywhere else) instead of a mac-only glyph
// on every desk.
setTimeout(() => {
  if (!input) return;
  const mac = /Mac/i.test(navigator.userAgent);
  const hint = `/  ·  ${mac ? "⌘" : "Ctrl"}K`;
  // Only add the shortcut hint once, and never leave a dangling separator
  // on a box that has no placeholder of its own.
  if (!input.placeholder.includes(hint)) {
    input.placeholder = input.placeholder ? `${input.placeholder}  ${hint}` : hint;
  }
}, 500);
input.setAttribute("role", "combobox");
// The box offers a suggestion list as you type: say so, so screen readers
// announce the results as a list to step through rather than plain text.
input.setAttribute("aria-autocomplete", "list");
// Screen readers announce the box by name; the placeholder alone is not a label.
if (!input.getAttribute("aria-label")) input.setAttribute("aria-label", "Search the guide");
input.setAttribute("aria-haspopup", "listbox");
input.setAttribute("aria-autocomplete", "list");
// The browser's own history dropdown would stack on top of the guide's
// suggestion list, so the native autofill is switched off for this box.
input.setAttribute("autocomplete", "off");
// The book is full of invented names (Gil-galad, Ungoliant...). Stop the browser
// underlining every one of them with a spelling squiggle while the reader types.
input.setAttribute("spellcheck", "false");
// A keyboard reader who tabs back into the search box finds the last query
// still there; select it so the next keystroke replaces it instead of being
// appended to it. Mouse focus is left alone, so a click still places the caret.
input.addEventListener("focus", () => {
  if (input.value && input.matches(":focus-visible")) input.select();
});
drop.id = drop.id || "search-drop";
input.setAttribute("aria-controls", drop.id);
input.setAttribute("aria-expanded", "false");
drop.setAttribute("role", "listbox");
let token = 0;
let shownFor = -1; // the query whose results are on screen
let warmed = false;
let enterPending = false; // Enter pressed while results for the query were still loading
let highlight = -1;
// Only actionable rows belong in keyboard navigation and the listbox options;
// static status rows (.opt.none) should never be highlighted or announced as selectable.
const opts = () => [...drop.querySelectorAll(".opt[data-guide-href]")];
function paintHighlight() {
  const list = opts();
  list.forEach((el, i) => {
    const active = i === highlight;
    el.setAttribute("role", "option");
    el.setAttribute("aria-selected", String(active));
    if (!el.id) el.id = `guide-search-option-${i}`;
    el.classList.toggle("active", active);
    if (active) el.scrollIntoView({ block: "nearest" });
  });
  const active = list[highlight];
  if (active) input.setAttribute("aria-activedescendant", active.id);
  else input.removeAttribute("aria-activedescendant");
  drop.setAttribute("aria-expanded", "true");
  // The combobox itself must carry the open state: a listbox cannot
  // announce it, so a screen reader heard nothing when the suggestions
  // appeared under the search box.
  input.setAttribute("aria-expanded", "true");
}
function pickOpt(el) {
  if (el) el.click();
}
function closeDrop() {
  drop.innerHTML = "";
  drop.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-expanded", "false");
  input.removeAttribute("aria-activedescendant");
  highlight = -1;
}

// One delegated listener handles suggestions on both mouse and touch devices.
// Keep focus in the box while a suggestion is pressed: otherwise the blur
// closes the list before the click lands (a press lasts longer than the blur timer).
drop.addEventListener("mousedown", (e) => { if (e.target.closest(".opt")) e.preventDefault(); });
// Hovering a row moves the same highlight the arrow keys drive, so a reader
// who steers with the mouse and then presses Enter opens the row under their
// pointer instead of whichever row the keyboard last lit. Without this the two
// cursors disagreed: the list showed one row marked active while the pointer
// sat on another, and Enter followed the invisible keyboard one. mousemove (not
// mouseover) keeps the two in step as the pointer travels down the list, and
// the `i === highlight` guard makes a stationary pointer cost nothing.
drop.addEventListener("mousemove", (e) => {
  const option = e.target.closest(".opt");
  if (!option) return;
  const i = opts().indexOf(option);
  if (i < 0 || i === highlight) return;
  highlight = i;
  paintHighlight();
});
drop.addEventListener("click", (e) => {
  const option = e.target.closest(".opt[data-guide-href]");
  if (!option) return;
  e.preventDefault();
  input.value = "";
  closeDrop();
  navigate(option.dataset.guideHref);
});

input.addEventListener("input", () => {
  const q = input.value.trim();
  const t = ++token;
  highlight = -1;
  enterPending = false;
  if (!q) { closeDrop(); return; }
  setTimeout(async () => {
    if (token !== t) return;
    const res = await getJson(`/api/guide/search?q=${encodeURIComponent(q)}`);
    if (token !== t) return;
    closeDrop();
    shownFor = t;
    if (!Array.isArray(res)) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = '<span class="sub">search is unavailable — try again</span>';
      drop.appendChild(div);
      drop.setAttribute("aria-expanded", "true");
      input.setAttribute("aria-expanded", "true");
      return;
    }
    if (!res.length) {
      const div = document.createElement("div");
      div.className = "opt none";
      div.innerHTML = `<span class="sub">no such name in the book: “${esc(q)}”</span>`;
      drop.appendChild(div);
      // Offer a way forward instead of a dead end: the glossary searches the
      // same words, so a reader who typed a term can look it up from here.
      const glossary = document.createElement("div");
      glossary.className = "opt";
      glossary.dataset.guideHref = `/guide/glossary?q=${encodeURIComponent(q)}`;
      glossary.innerHTML = `<span class="sub">search the glossary for “${esc(q)}”</span>`;
      drop.appendChild(glossary);
      // The dictionary holds the book's own words (Quenya, Sindarin, and so
      // on), so a reader who typed one of those is offered it here too.
      const dictionary = document.createElement("div");
      dictionary.className = "opt";
      dictionary.dataset.guideHref = `/guide/dictionary?q=${encodeURIComponent(q)}`;
      dictionary.innerHTML = `<span class="sub">search the dictionary for “${esc(q)}”</span>`;
      drop.appendChild(dictionary);
      // And a reader who finds nothing can ask for it to be added to the book.
      const request = document.createElement("div");
      request.className = "opt";
      request.dataset.guideHref = `/guide/request?q=${encodeURIComponent(q)}`;
      request.innerHTML = `<span class="sub">ask for “${esc(q)}” to be added</span>`;
      drop.appendChild(request);
    }
    for (const r of res) {
      const div = document.createElement("div");
      div.className = "opt";
      const kindLabel = ({ character: "person", place: "place", article: "article", dictionary: "word" })[r.kind] || "page";
      div.innerHTML = `<span>${esc(r.name)} <span class="sub">${esc(r.sub || "")}</span></span><span class="kind">${kindLabel}</span>`;
      div.dataset.guideHref = r.kind === "dictionary"
        ? `/guide/dictionary?q=${encodeURIComponent(r.name)}`
        : `/guide/${r.kind}/${r.slug}`;
      drop.appendChild(div);
    }
    // …then the full index, for anything the short list missed. Shown only
    // when the short list actually found something: with zero hits the
    // "no such name" line already says so, and a "See all 1+ matches" row
    // beneath it would read as a lie.
    if (res.length) {
      const all = document.createElement("div");
      all.className = "opt request";
      // "all" only when there is more than one: a single hit reads as a
      // door to that one result ("the match"), not a list the reader must
      // still filter through — "See all 1 matches" reads as a plural for
      // one.
      all.innerHTML = `<span class="sub">See ${res.length === 1 ? "the match" : `all ${res.length} matches`} in the glossary</span><span class="kind">📖</span>`;
      all.dataset.guideHref = `/guide/glossary?q=${encodeURIComponent(q)}`;
      drop.appendChild(all);
    }
    // …and on a result list, at the bottom, the open door. The no-result
    // list already carries its own "ask for X to be added" request door, so
    // the generic feedback door would repeat the same request twice beneath
    // it — keep it only when results are on screen.
    if (res.length) {
      const req = document.createElement("div");
      req.className = "opt request";
      req.innerHTML = `<span class="sub">Can't find what you want? Give feedback</span><span class="kind">✉️</span>`;
      req.dataset.guideHref = `/guide/request?q=${encodeURIComponent(q)}&type=other`;
      drop.appendChild(req);
    }
    // Highlight the first real result by default when the dropdown opens,
    // so a keyboard reader sees which row Enter will act on without having
    // to press ArrowDown first. The "no such name" hint row carries no
    // data-guideHref, so it stays unselected and the highlight lands on the
    // first actionable row (a result, the glossary door, or the feedback
    // row) in the order they are rendered.
    if (res.length) highlight = 0;
    paintHighlight();
    // Enter pressed while loading: replay it through the same handler now.
    if (enterPending) { enterPending = false; input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" })); }
  }, 80);
});
input.addEventListener("keydown", (e) => {
  // Keys pressed while an IME is composing text belong to the composition, not
  // to the list: Enter commits a candidate, Escape cancels the candidate bar
  // and the arrows walk it. Acting on them here opened the highlighted
  // suggestion (or wiped the query) in the middle of a name the reader was
  // still typing — the same guard the document-level shortcuts keep.
  if (e.isComposing) return;
  const list = opts();
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    if (!list.length) {
      // The suggestion fetch may still be in flight (or the box just regained
      // focus with a query whose results were dismissed by a stray blur): a
      // first arrow press would be a swallowed dead key. Re-run the input
      // event to kick off the search now, so the arrow lands on a live list —
      // the same "do not swallow the first arrow keypress" door the arena
      // picker gives its boxes.
      if (input.value.trim()) input.dispatchEvent(new Event("input"));
      return;
    }
    e.preventDefault();
    // The arrow moves the highlight through the list, and paintHighlight()
    // below is what tells the reader — and the screen reader, through
    // aria-activedescendant — which row Enter will open.
    // (An earlier version of this handler also set an `explicitNav` flag
    // here. Nothing ever read that flag, and because this module is an ES
    // module it runs in strict mode, so the assignment to an undeclared
    // name threw a ReferenceError on every arrow press — after the key
    // had been swallowed and before the list was repainted. The caret could
    // not move and no row was ever highlighted, so the box looked dead to
    // anyone steering it with the keyboard.)
    // With nothing highlighted yet (-1), ArrowUp should land on the last
    // row, not on the second-to-last one that the modular formula gave.
    highlight = e.key === "ArrowDown"
      ? (highlight + 1) % list.length
      : highlight < 0 ? list.length - 1 : (highlight - 1 + list.length) % list.length;
    paintHighlight();
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (shownFor !== token && input.value.trim()) { enterPending = true; return; }
    const selected = list[highlight] || list[0];
    if (selected?.dataset.guideHref) {
      pickOpt(selected);
    } else {
      // A non-selectable result was hit with Enter (e.g. the "no such name"
      // hint). Instead of swallowing the key, hand it to the first selectable
      // door beneath — the prefilled feedback form — so Enter never reads as
      // dead while a door is one row away.
      const fallback = list.find((o) => o.dataset.guideHref);
      if (fallback) pickOpt(fallback);
      else if (input.value.trim())
        // The box still holds a query but no row is clickable (the list was
        // dismissed on blur, or the search is unavailable): Enter opens the
        // glossary results for the whole query instead of reading as dead.
        navigate(`/guide/glossary?q=${encodeURIComponent(input.value.trim())}`);
    }
  } else if (e.key === "Escape") {
    e.preventDefault();
    // With nothing typed and no list open, Escape hands focus back to the
    // page, so a keyboard reader is never trapped in the search box.
    if (!input.value && !drop.innerHTML) { input.blur(); return; }
    // Escape dismisses the whole query, not only the list of suggestions:
    // a stale name left in the box would otherwise sit waiting for the next
    // Enter, which would send the reader off to a glossary page they thought
    // they had dismissed.
    input.value = "";
    closeDrop();
    input.focus();
    input.select();
  }
});
// Screen readers and keyboard users are told the search's shortcuts up front:
// "/" and Ctrl+K both jump into the box (see the document keydown below).
input.setAttribute("aria-keyshortcuts", "/ Control+K");
  // Tell mobile keyboards to present a dedicated Search key instead of the
  // default Go/return key, so the header box submits with one tap rather than
  // requiring an extra tap on an on-screen "search" button. Purely a hint to
  // the OS; desktop keyboards and screen readers are unaffected.
  input.setAttribute("enterkeyhint", "search");
// ...and sighted readers are told in the box itself: aria-keyshortcuts is
// announced only by assistive tech, so a reader reaching for the mouse had no
// way to learn that "/" jumps into the box from anywhere in the book. The
// placeholder is the one surface every reader sees before typing, so carry
// the hint there — appended once, guarded so a placeholder that already
// names the key (a future template edit) is never doubled.
{
  const ph = input.getAttribute("placeholder") || "";
  if (!ph.includes("/")) input.setAttribute("placeholder", `${ph ? `${ph} — ` : ""}press / to search`);
}
// Sighted readers get the same hint as a tooltip, so the shortcut is discoverable
// without a screen reader. Only fills in a title the markup does not already set.
if (!input.title) input.title = "Search the book (press / or Ctrl+K; Esc clears)";
// A box with a placeholder but no label leaves a screen reader announcing a
// bare "edit text". Name it, unless the markup already does.
if (!input.getAttribute("aria-label") && !input.labels?.length) input.setAttribute("aria-label", "Search the book");
// The browser's own autofill history would open over the suggestion list the
// search draws itself, so the two dropdowns collide. Turn autofill off here.
input.setAttribute("autocomplete", "off");
// Mobile keyboards show a "search" return key instead of "Enter", so a reader
// on a phone can see that the box searches as they type.
input.setAttribute("enterkeyhint", "search");
// Tolkien names (Glorfindel, Thingol, Ungoliant) are not in any dictionary, so
// the browser's spellchecker underlines every one of them as a typo. Switch it
// off for the search box, where the reader is typing a name.
input.setAttribute("spellcheck", "false");
// Tie the box to the suggestion list it drives, so a screen reader announces
// the list as the box's own results and says it is a list-style autocomplete.
input.setAttribute("aria-controls", "search-drop");
input.setAttribute("aria-autocomplete", "list");
input.addEventListener("blur", () => setTimeout(() => closeDrop(), 80));
// Returning to a box that still holds a query reopens its suggestions: a
// click away closes the list but keeps the query, so the reader should not
// have to retype it to see the same results again.
// The server builds the glossary on its first search (about 1.5 s cold). Warm it
// once, when the reader first comes to the box, so their first real query is fast.
input.addEventListener("focus", () => {
  if (!warmed) { warmed = true; fetch("/api/guide/search?q=a").catch(() => {}); }
  if (input.value.trim() && !drop.innerHTML) input.dispatchEvent(new Event("input"));
});
// A mousedown outside the box that is not on a suggestion leaves the list
// open over whatever the reader is now reading - the blur fired when focus
// moved to the clicked element, and that element is not the input, so the
// list has no reason to stay. Close it (keeping the query for the keyboard
// path above: a click that moved focus elsewhere is not a keystroke, so
// Escape/ArrowDown still see the box as it was), the same dismissal the
// pick and the "no such name" row already give the reader.
document.addEventListener("mousedown", (e) => {
  if (e.target === input || drop.contains(e.target)) return;
  if (drop.innerHTML) closeDrop();
});

// Screen readers announce a field's shortcuts only when it advertises them, so
// the header search says which keys jump to it (the same hint the arena toast
// gives). Set once, and only if the markup has not already supplied one.
if (input && !input.hasAttribute("aria-keyshortcuts")) input.setAttribute("aria-keyshortcuts", "/ Control+K");

// "/" focuses the search from anywhere.
document.addEventListener("keydown", (e) => {
  const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey;
  const searchKey = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k";
  if ((!slash && !searchKey) || e.defaultPrevented) return;
  // Keys pressed while an IME is composing text belong to the composition:
  // a "/" typed mid-composition must not jump the reader out of their words.
  if (e.isComposing) return;
  const t = e.target;
  // "/" pressed inside the guide's own search box used to be a silent no-op:
  // a reader mid-query had to reach for Ctrl+A to replace it. Select the
  // contents instead, so the next keystroke overwrites — the same hand-off
  // the Ctrl+K path gives from anywhere on the page.
  if (t === input && slash) {
    e.preventDefault();
    input.select();
    return;
  }
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable) && !searchKey) return;
  // On a page that paints its own filter box (the glossary, the dictionary,
  // the contents), a bare "/" belongs to THAT box - the page-aware listener
  // further down focuses it. This listener used to grab the key first and
  // focus the header search, so the reader saw the page jump to the header
  // and then snap back to the filter they asked for. Defer instead: close any
  // stale suggestion list (a keystroke is not a mousedown, so nothing else
  // would drop it) and leave the key to the page filter. Ctrl/Cmd+K still
  // always means the site-wide search, which is the wider thing to ask for.
  if (slash && !searchKey) {
    const pageBox = [...document.querySelectorAll(
      'input[type="search"], #dict-filter, #gloss-filter, #home-filter, #toc-filter, input[placeholder*="Search" i], input[placeholder*="Filter" i]',
    )].find((el) => el !== input && (el.offsetParent !== null || el === document.activeElement));
    if (pageBox) {
      if (typeof closeDrop === "function") closeDrop();
      return;
    }
  }
  // A list drawn for the previous query would sit over the box the reader is
  // about to type into, and it could still be navigated with the arrows, so
  // drop it: the new session starts clean. The query itself is kept, so the
  // reader does not have to retype what they already had.
  if (typeof closeDrop === "function") closeDrop();
  e.preventDefault();
  input.focus();
  // Selecting existing text lets the user start typing over it instead of
  // appending to whatever was left in the box — matching what every other
  // modern search field does.
  input.select();
});

// Escape clears the guide search box and closes its dropdown, so a reader
// who opened the box by accident (or finished a query) can drop it with one
// keystroke instead of reaching for Backspace or Ctrl+A. Only acts while the
// box holds focus, so Escape keeps its normal meaning everywhere else.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented) return;
  // An Escape pressed mid-composition (IME) cancels the composition, not the
  // query: clearing the box there would drop what the reader was typing.
  if (e.isComposing) return;
  const box = document.getElementById("search-input");
  if (!box || document.activeElement !== box) return;
  if (box.value !== "") { box.value = ""; box.dispatchEvent(new Event("input")); }
  if (typeof closeDrop === "function") closeDrop();
  box.blur();
});

// ── Back to top ───────────────────────────────────────────────────────────
// The book's long pages — a reading guide, a character with a whole life —
// leave a reader who has scrolled far below the header with nothing but a
// long scroll (or the Home key, if they happen to know it) to get back to
// the search box and the contents. One fixed door appears a screen or so
// down and glides them home. It is built here rather than in the markup so
// every page the SPA paints gets it without touching a template.
const TOP_AT = 600; // px scrolled before the door appears
let topDoor = null;
let topSyncQueued = false;

function ensureTopDoor() {
  if (topDoor || !document.body) return topDoor;
  topDoor = document.createElement("button");
  topDoor.type = "button";
  topDoor.id = "back-to-top";
  topDoor.className = "back-to-top";
  // Sighted readers on a mouse get the same label as screen readers do.
  if (!topDoor.title) topDoor.title = "Back to top";
  topDoor.textContent = "↑ Top";
  // The visible "↑ Top" is enough for a sighted reader; a screen reader would
  // otherwise announce a bare arrow character, so name the action in full.
  topDoor.setAttribute("aria-label", "Back to top of the page");
  topDoor.hidden = true;
  document.body.appendChild(topDoor);
  return topDoor;
}

function syncTopDoor() {
  topSyncQueued = false;
  const door = ensureTopDoor();
  if (!door) return;
  const hide = window.scrollY < TOP_AT;
  // A keyboard reader can land on the door and then travel home with Home /
  // PageUp / a trackpad flick instead of pressing it: the door hides, and a
  // hidden button drops focus to <body>, stranding them at the top of the
  // document with nothing announced. Hand the focus to the page heading — the
  // same courtesy the click door below gives. preventScroll keeps this from
  // fighting the scroll that hid the door.
  if (hide && document.activeElement === door) {
    const heading = document.querySelector("#content h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    } else {
      door.blur();
    }
  }
  door.hidden = hide;
}

// Scroll fires far more often than the door's state changes: coalesce the
// reads into one per frame so a fast flick does not queue a layout read per
// event. Passive, because nothing here ever needs to cancel the scroll.
window.addEventListener("scroll", () => {
  if (topSyncQueued) return;
  topSyncQueued = true;
  requestAnimationFrame(syncTopDoor);
}, { passive: true });

// One delegated click door, no inline handler. The page under the reader may
// have been swapped since the door appeared, so read the heading at click time.
document.addEventListener("click", (e) => {
  const door = e.target instanceof Element ? e.target.closest("#back-to-top") : null;
  if (!door) return;
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
  // The door hides the moment the scroll lands, so a reader who reached it
  // with the keyboard would be left focused on a vanished button. Hand the
  // focus to the top of the page instead — the same courtesy every in-book
  // navigation gives (see focusThePage above). preventScroll keeps the glide
  // from being cancelled by the focus that follows it.
  const heading = document.querySelector("#content h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  } else {
    door.blur();
  }
});

// ── "/" jumps into the search box on whatever page is open ──────────────────
// The arena and the dictionary agree on one thing: a bare "/" jumps into the
// filter instead of making the reader tab through the page to find it. The
// guide has the same boxes — the dictionary and glossary filters and the
// contents filter on the home page — but no way to reach them by key. One
// delegated listener, armed on every page the SPA paints, does it: it prefers
// the box that already carries a query, then the first filter on the page,
// and selects the text so a re-pick overtypes instead of appending. It stays
// out of the way while a field has focus (so "/" still types inside one), while
// a link or button owns the key, with any modifier held, and on key repeat.
// No inline handler, so the strict CSP still holds.
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd+K is accepted too, matching the arena's shortcut, so a reader who
  // learned it there gets the same jump in the book.
  const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey;
  const ctrlK = e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey;
  if (!(slash || ctrlK) || e.repeat) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  if (t && t.closest && t.closest("button, a")) return;
  const boxes = [...document.querySelectorAll(
    'input[type="search"], #dict-filter, #gloss-filter, #home-filter, input[placeholder*="Search" i], input[placeholder*="Filter" i]',
  )].filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!boxes.length) return;
  const box = boxes.find((el) => el.value.trim()) || boxes[0];
  e.preventDefault();
  box.focus();
  box.select();
  // Bring the box into view when "/" reaches it from a scrolled-down page — a
  // focus on an off-screen field is invisible, so a sighted keyboard reader
  // presses "/" and sees nothing move. "nearest" leaves a settled viewport
  // alone, the way the other hand-offs in the guide do.
  box.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  // The same brief outline pulse the arena gives its "/" hand-off: the caret
  // can land in a search box at the far edge of the viewport, and without a
  // sign a sighted keyboard reader presses "/" and sees nothing move. Skipped
  // under reduced motion, and it rides the shared --focus-width token (with a
  // fallback) so a focus-ring refresh re-tunes it beside every other ring.
  // Web Animations only — no inline style, so the strict CSP still holds.
  if (!box.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const fw = getComputedStyle(document.documentElement).getPropertyValue("--focus-width").trim() || "2px";
  box.animate(
    [{ outline: `${fw} solid currentColor`, outlineOffset: fw }, { outline: "none" }],
    { duration: 500, easing: "ease-out" },
  );
});

// ── Escape clears a filter box ───────────────────────────────────────────
// The contents, dictionary and glossary filters narrow their lists as the
// reader types, but clearing one meant selecting the text and deleting it.
// Escape inside one of those boxes now empties it and fires the same "input"
// event a keystroke would, so the list resets with it. Boxes that are already
// empty keep Escape for the browser. One delegated listener, no inline handler.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.isComposing) return;
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  // Same boxes the "/" shortcut reaches, so anything "/" can focus, Escape can clear.
  if (!t.matches('#dict-filter, #gloss-filter, #home-filter, input[type="search"], input[placeholder*="Search" i], input[placeholder*="Filter" i], input[aria-keyshortcuts="Escape"]')) return;
  e.preventDefault();
  // An empty box has nothing to clear, so Escape hands focus back to the page
  // instead of leaving a keyboard reader stranded in the field.
  if (!t.value) { t.blur(); return; }
  t.value = "";
  t.dispatchEvent(new Event("input", { bubbles: true }));
});

// ── Start ─────────────────────────────────────────────────────────────────
route();
paintToggle();
startHints(); // hover hints on every Tolkien word, on every page the SPA paints
syncTopDoor(); // a page opened on a #anchor can start already scrolled down

// ── Escape re-hides an open ending ───────────────────────────────────────
// A spoiler gate opens on one click, but closing it again means finding the
// small toggle a second time — and a reader who opened one by accident (a
// stray click, a tap on a narrow phone) wants the ending hidden again at
// once. Escape, pressed anywhere outside a text field, closes every open
// gate on the page and hands the focus to the last one it closed, so the
// keyboard reader lands on the control that owns what just happened — the
// same courtesy the back-to-top door and the focus hand-offs give. One
// delegated listener, no inline handler, so the strict CSP still holds.
document.addEventListener("keydown", (e) => {
  // Mid-composition Escape (an IME cancelling its own candidate bar) must
  // not count: the reader is still typing.
  if (e.key !== "Escape" || e.isComposing) return;
  // A reader typing in a field (the search box, the request form) owns the
  // Escape key: the browser uses it to leave or clear the field, and
  // stealing it to close gates would strand their half-typed query.
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
  // Close every open gate, in page order, so the focus hand-off lands on
  // the gate nearest the end of what the reader was reading.
  let lastGate = null;
  for (const gate of document.querySelectorAll(".deep-gate")) {
    const body = gate.nextElementSibling;
    if (!body || !body.classList.contains("open")) continue;
    body.classList.remove("open");
    paintGate(gate);
    lastGate = gate;
  }
  if (!lastGate) return;
  // Bring the closed gate into view and hand the focus to it — the reader's
  // hands stay with the control that just acted, not dropped to <body>.
  lastGate.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
  focusAnchor(lastGate);
});
