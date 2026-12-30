// Reading guides: chapter-by-chapter companions to the three great books.
// Index page lists the books; a book page lists its parts and chapters,
// each chapter folded open into a short, spoiler-gentle summary.

import { content, esc, setTitle, setDescription, getJson, errorPanel, saveHub, scrollBehavior } from "./core.js";

/** How many folds this session still remembers for a book, as a short shelf
 *  suffix (" · 3 left open") — empty when there are none. readOpenChapters is
 *  declared further down the module and already swallows a blocked or absent
 *  sessionStorage, so a reader with no storage simply sees no hint. */
function openLeft(slug) {
  const n = readOpenChapters(slug).length;
  return n ? ` · ${n} left open` : "";
}

function bookCard(b) {
  const state = b.ready ? `${b.chapters} chapters` : `summaries on the way`;
  // A book whose folds this tab still remembers resumes where the reader left
  // it — restoreOpenChapters re-opens them and scrolls to the first one on
  // arrival — but the shelf itself said nothing about that, so a returning
  // reader could not tell which book still held their place. Naming the count
  // on the card lets the shelf answer "where was I?" at a glance, reusing the
  // state line that is already there: no new markup, no new class.
  const resume = openLeft(b.slug);
  return `
    <a class="reading-book${b.ready ? "" : " reading-book-soon"}" href="/guide/reading/${b.slug}">
      <span class="reading-book-title">${esc(b.title)}</span>
      <span class="reading-book-tag">${esc(b.tagline)}</span>
      <span class="reading-book-state">${esc(state + resume)}</span>
    </a>`;
}

export async function renderReading() {
  setTitle("Reading guides");
  setDescription("Chapter-by-chapter companions to The Hobbit, The Lord of the Rings and The Silmarillion — short, plain summaries for the reader.");
  saveHub("/guide/reading", "Reading guides");
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article reading-page">
      <p class="kicker">the books, taken a chapter at a time</p>
      <h1>Reading guides</h1>
      <p class="desc intro">Three great books, each opened chapter by chapter: what happens, who is who, and a hand for the chapters that read hardest. Nothing here spoils beyond the chapter it describes.</p>
      <p class="center quiet">Opening the shelf…</p>
    </div>`;
  let books;
  try {
    books = await getJson("/api/guide/reading");
  } catch {
    return errorPanel("Could not open the reading guides.");
  }
  content().querySelector(".center.quiet")?.remove();
  content().querySelector(".reading-page").insertAdjacentHTML("beforeend",
    `<div class="reading-shelf">${books.map(bookCard).join("")}</div>`);
}

function chapterHtml(ch, n) {
  const num = n != null ? `<span class="reading-ch-num">${n}</span>` : "";
  const paras = ch.paras.length
    ? ch.paras.map((p) => `<p>${esc(p)}</p>`).join("")
    : `<p class="quiet">No summary for this chapter yet. The analysis, if present, is below.</p>`;
  const analysis = ch.analysis?.length
    ? `<div class="reading-analysis"><span class="reading-analysis-tag">what it means</span>${ch.analysis.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`
    : "";
  const help = ch.help ? `<div class="reading-help"><span class="reading-help-tag">if this chapter reads hard</span><p>${esc(ch.help)}</p></div>` : "";
  return `
    <details class="reading-chapter">
      <summary>${num}<span class="reading-ch-title">${esc(ch.title)}</span></summary>
      <div class="reading-ch-body">${paras}${analysis}${help}</div>
    </details>`;
}

function partHtml(part, numbered) {
  const lede = part.lede ? `<p class="reading-part-lede">${esc(part.lede)}</p>` : "";
  const chapters = part.chapters
    .map((ch, i) => chapterHtml(ch, part.chapters.length > 1 && numbered ? i + 1 : null))
    .join("");
  // A book page with its chapters open runs for many screens: by the end of a
  // part the backlink and the Open/Close-all toggles at the top are far out of
  // reach, and the only way back is a long scroll or a Home keypress. One
  // quiet button at the foot of each part returns the reader to the top in a
  // single click — or Enter/Space when the button has focus. It carries
  // data-reading-top (not data-action) so the fold listeners never claim it.
  const top = `<p class="reading-part-top"><button class="details-toggle" type="button" data-reading-top aria-keyshortcuts="Home" title="Back to the top of this book (or press Home)">↑ back to the top</button></p>`;
  return `<section class="reading-part"><h2>${esc(part.title)}</h2>${lede}${chapters}${top}</section>`;
}

/** Open or close every chapter detail inside root, then restore the button text. */
function toggleAll(root, open) {
  for (const el of root.querySelectorAll(".reading-chapter")) {
    if (open) el.setAttribute("open", ""); else el.removeAttribute("open");
  }
  syncToggleState(root);
}

// Folding every chapter used to be a silent act for a screen-reader reader:
// pressing O or X (or clicking "Open all chapters") moved a dozen details that
// are not the focused element, so nothing was announced and the reader could
// not tell whether the keypress had landed. Mirror the aggregate state back
// onto both toggle buttons as aria-expanded, so the control the reader is
// standing on announces what the page now looks like — no extra markup, no
// change to the layout, and the value stays honest when only some chapters
// are open.
function syncToggleState(root) {
  if (!root) return;
  const chapters = root.querySelectorAll(".reading-chapter");
  if (!chapters.length) return;
  const allOpen = [...chapters].every((el) => el.hasAttribute("open"));
  for (const btn of root.querySelectorAll("button[data-action]")) {
    btn.setAttribute("aria-expanded", allOpen ? "true" : "false");
  }
}

export async function renderReadingBook(slug) {
  content().innerHTML = `<a class="backlink" href="/guide/reading">← reading guides</a>
    <p class="center quiet">Opening the book…</p>`;
  let book;
  try {
    book = await getJson(`/api/guide/reading/${slug}`);
  } catch {
    return errorPanel("Could not open that book.");
  }
  setTitle(`${book.title} — reading guide`);
  setDescription(`${book.tagline} Chapter-by-chapter reading guide.`);
  saveHub(`/guide/reading/${slug}`, book.title);
  const soon = book.ready ? "" :
    `<p class="reading-soon">The summaries for ${esc(book.title)} are still being written — the chapter list is here, the words are coming.</p>`;
  const numbered = book.slug !== "the-silmarillion";
  // Render the page, then insert the controls after the header section so the
  // user gets here first while the chapters load below. A delegated click
  // listener takes care of both buttons after every page switch.
  content().innerHTML = `
    <a class="backlink" href="/guide/reading">← reading guides</a>
    <div class="article reading-page" data-book="${esc(slug)}">
      <p class="kicker">reading guide</p>
      <h1>${esc(book.title)}</h1>
      <p class="desc intro">${esc(book.tagline)}</p>
      ${soon}
      <nav class="reading-toggles" aria-label="chapter visibility">
        <button class="details-toggle" data-action="open-all" type="button" aria-keyshortcuts="O" title="Press O to open all chapters">Open all chapters</button>
        <button class="details-toggle" data-action="close-all" type="button" aria-keyshortcuts="X" title="Press X to close all chapters">Close all chapters</button>
      </nav>
      <p class="desc reading-fold-status" role="status" aria-live="polite"></p>
      ${book.parts.map((p) => partHtml(p, numbered)).join("")}
    </div>`;
  // Hand the freshly painted page back its own folds: whichever chapters this
  // reader left open the last time they were on this book open again now.
  const page = content().querySelector(".reading-page");
  restoreOpenChapters(slug, page);
  updateFoldStatus(page);
  syncToggleState(page);
}

/** Write the receipt for a fold into the status line under the two toggle
 *  buttons. Pressing O or X (or either button) folds a whole book in one go
 *  and otherwise changes nothing but a wall of headings, so the count says
 *  what just happened — for a sighted reader and, through the line's polite
 *  live region, for a screen reader as well. */
function updateFoldStatus(page) {
  if (!page) return;
  const status = page.querySelector(".reading-fold-status");
  if (!status) return;
  const chapters = page.querySelectorAll(".reading-chapter");
  if (!chapters.length) { status.textContent = ""; return; }
  let open = 0;
  chapters.forEach((d) => { if (d.open) open++; });
  status.textContent = `${open} of ${chapters.length} chapters open.`;
}

// A single delegated listener handles the two toggle buttons on every reading
// book page without re-wiring anything on navigation — Back lands back on the
// same handlers automatically.
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const root = btn.closest(".reading-page");
  if (!root) return;
  const open = btn.dataset.action === "open-all";
  toggleAll(root, open);
  // Move the button that performs the current action to the front so it
  // visually announces the change by swapping next to its opposite — even
  // a screen reader scanning left-to-right hears the fresh command first.
  const sibling = root.querySelector(`button[data-action="${open ? "close-all" : "open-all"}"]`);
  if (sibling) { btn.parentElement.insertBefore(btn, sibling.nextSibling); }
});

// The control the "back to the top" hand-off parks the keys on: the first fold
// toggle the reader can actually see. The plain first match can sit inside a
// part that is folded away or otherwise not drawn, and focus landing on an
// invisible control reads as the press having done nothing at all — so take
// the first toggle that is really on the page, falling back to the plain first
// match when the page offers nothing visible.
const firstVisibleToggle = (page) => {
  const all = [...page.querySelectorAll("button[data-action]")];
  const drawn = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return all.find(drawn) ?? all[0] ?? null;
};

// One delegated listener covers the "back to the top" button at the foot of
// every part, on any book page, and survives navigation the same way the fold
// listeners do. It matches data-reading-top rather than data-action, so the
// fold handler above never claims it.
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-reading-top]");
  if (!btn) return;
  const page = btn.closest(".reading-page");
  if (!page) return;
  const behavior = scrollBehavior();
  // Park the keys on the top toggles first, with preventScroll so the focus
  // move does not cancel the scroll below; a keyboard reader is then one
  // Enter from folding the book instead of stranded at the foot of a part.
  // The toggle chosen is one the reader can see, so the ring the hand-off
  // leaves behind is always somewhere they can act on.
  firstVisibleToggle(page)?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior });
  // If the page turns out to live inside a scrolling container rather than the
  // window, the scroll above moves nothing: fall back to scrolling the page
  // itself to the top so the button always does what its label promises.
  if (page.getBoundingClientRect().top > window.innerHeight * 0.5) page.scrollIntoView({ block: "start", behavior });
});

// Keyboard mirror of that same button: Home, when the reader is not typing,
// jumps back to the top of the part and parks the keys on the fold toggles.
// The native Home only moves the scroll — and moves nothing at all when the
// page scrolls inside a container — so a keyboard reader who has run to the
// foot of a long part was left there with no way back to the controls. It
// carries the same guards as the "o"/"x" mirrors below and stays inert unless
// the page actually offers the button, so native Home survives everywhere else.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Home" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const page = document.querySelector(".reading-page");
  if (!page || !page.querySelector("button[data-reading-top]")) return;
  e.preventDefault();
  const behavior = scrollBehavior();
  firstVisibleToggle(page)?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior });
  if (page.getBoundingClientRect().top > window.innerHeight * 0.5) page.scrollIntoView({ block: "start", behavior });
});

// Keyboard mirror of that same button in the other direction: End jumps to the
// foot of the part and parks the keys on the "back to the top" button itself.
// Home (above) already carries a reader from the foot back to the controls at
// the top, but there was no key for the trip down, so a keyboard reader could
// not round-trip a long part without tabbing or scrolling by hand. Same guards
// as Home — inert while typing, inert unless the page actually offers the
// button — plus one more: hints.js walks the glossed words on a line with
// Home/End, so a reader standing on a hint word keeps that key.
document.addEventListener("keydown", (e) => {
  if (e.key !== "End" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  if (t && t.closest?.(".hint-word")) return;
  const page = document.querySelector(".reading-page");
  if (!page) return;
  // Every part carries its own button at its foot, so the last one is the one
  // at the bottom of the page — the end of the book rather than its start.
  const tops = [...page.querySelectorAll("button[data-reading-top]")];
  const foot = tops[tops.length - 1];
  if (!foot) return;
  e.preventDefault();
  const behavior = scrollBehavior();
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
  // Park the keys on the button without letting the focus move cancel the
  // scroll above; a keyboard reader is then one Enter from the top again.
  foot.focus({ preventScroll: true });
  // If the page turns out to live inside a scrolling container rather than the
  // window, the scroll above moves nothing: fall back to bringing the button
  // itself on screen so the key always does what it promises.
  const box = foot.getBoundingClientRect();
  if (box.top < 0 || box.bottom > window.innerHeight) foot.scrollIntoView({ block: "end", behavior });
});

// Keyboard mirrors of the two toggle buttons, scoped to a reading book page:
// when the reader is not typing, "o" opens every chapter and "x" closes them,
// so the whole book folds in one keypress without hunting for the buttons in
// the header. A delegated listener on the document covers every book page
// without rewiring on navigation — the same way the click handler works, and
// typing in any field never triggers it.
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const page = document.querySelector(".reading-page");
  // Only a book page carries collapsible chapters; the shelf and every other
  // guide page would fold nothing, so stay inert outside one.
  if (!page || !page.querySelector(".reading-chapter")) return;
  const key = e.key.toLowerCase();
  const open = key === "o" ? true : key === "x" ? false : null;
  if (open === null) return;
  e.preventDefault();
  toggleAll(page, open);
});

// Keyboard chapter stepping: "j" walks down to the next chapter, "k" back up
// to the previous one, so a reader on a long book page moves heading to
// heading without tabbing through every link in between. Same shape as the
// "o"/"x" mirrors above — delegated, scoped to a book page, inert while typing
// — and it only moves focus and scroll, never folding or unfolding anything,
// so the folds a reader left open stay exactly as they were.
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.defaultPrevented) return;
  const t = e.target;
  if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
  const page = document.querySelector(".reading-page");
  if (!page) return;
  const chapters = [...page.querySelectorAll(".reading-chapter")];
  if (!chapters.length) return;
  const key = e.key.toLowerCase();
  const isDown = key === "j" || key === "arrowdown";
  const isUp = key === "k" || key === "arrowup";
  if (!isDown && !isUp) return;
  // The chapter the reader is "on" is the last one whose top has already
  // passed the upper third of the viewport. A reader still standing above the
  // first chapter has none yet, so both keys land on the first one — "j" from
  // the top of the page opens at chapter one instead of skipping it.
  const line = window.innerHeight * 0.35;
  let at = -1;
  chapters.forEach((d, i) => { if (d.getBoundingClientRect().top <= line) at = i; });
  // At the foot of the book there is nowhere to step to, so "j" hands the key
  // back to the browser instead of swallowing it on a no-op jump to the
  // chapter the reader is already on.
  if (isDown && at === chapters.length - 1) return;
  const target = isDown
    ? chapters[at + 1]
    : chapters[at <= 0 ? 0 : at - 1];
  // A chapter is a <details>; its <summary> is the focusable heading. Falling
  // back to the chapter itself keeps the jump honest on markup that carries no
  // summary — focus() on a non-focusable node is a harmless no-op.
  const heading = target.querySelector("summary") || target;
  e.preventDefault();
  // Focus without the browser's own jump, then scroll deliberately, so the
  // heading lands at the top of the viewport in both a window-scrolled page
  // and one that scrolls inside a container. Reduced motion is honoured the
  // same way the rest of the guide honours it.
  const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  heading.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start", behavior });
});

// ── Remembering the folds a reader left open ────────────────────────────────
// Opening three chapters, following a glossary link and coming Back used to
// land on a freshly rendered page with every chapter shut again — the place
// the reader had reached was simply gone. The open set is kept per book in
// sessionStorage (this tab only, so a later visit still starts clean) and
// re-applied the moment a book page paints, so Back and any re-render return
// the reader to their own folds. Chapters are keyed by their position on the
// page, which is stable for a given book and needs no ids on the markup.

const openStoreKey = (slug) => `westmarch:reading-open:${slug}`;

function readOpenChapters(slug) {
  try {
    const raw = sessionStorage.getItem(openStoreKey(slug));
    const list = raw ? JSON.parse(raw) : null;
    return Array.isArray(list) ? list.filter((n) => Number.isInteger(n) && n >= 0) : [];
  } catch {
    // Storage can be unavailable (private mode, blocked storage): the page
    // simply starts with every chapter folded, exactly as it did before.
    return [];
  }
}

/** Re-open the chapters remembered for this book, if any. Hoisted, so the
 *  render above can call it. Also lands the reader where they were: the
 *  reader's reading position is the first open chapter — chapters open top to
 *  bottom, so after returning from a glossary link (or re-opening the book)
 *  scrolling to the first open fold resumes the read instead of stranding the
 *  reader at the book's head, far above the place they had reached. A fresh
 *  visit with no remembered folds (the common case) is left untouched: the
 *  page simply stays where the navigation put it.
 *
 *  The scroll runs before the browser's own default "jump to top" settles,
 *  using an instant scroll so it never fights a reduced-motion setting, and
 *  is clamped to the book page itself so a shell that scrolls in a container
 *  (rather than the window) still lands on the fold, the same guard the
 *  "back to the top" button at the foot of a part applies.
 */
function restoreOpenChapters(slug, page) {
  if (!page) return;
  const open = new Set(readOpenChapters(slug));
  if (!open.size) return;
  const chapters = [...page.querySelectorAll(".reading-chapter")];
  let firstOpen = -1;
  chapters.forEach((el, i) => {
    if (open.has(i)) {
      el.setAttribute("open", "");
      if (firstOpen < 0) firstOpen = i;
    }
  });
  // The folds were re-opened by script, so the status line under the two
  // toggles — and the aggregate buttons' aria-expanded — still describe the
  // page as it painted: every chapter shut. Sync both here instead of waiting
  // on a queued toggle event (which not every engine fires for a scripted
  // attribute change), so a reader coming Back from a glossary link lands on
  // an honest "n of N chapters open" the moment the book paints.
  updateFoldStatus(page);
  syncToggleState(page);
  if (firstOpen < 0) return;
  const target = chapters[firstOpen];
  if (!target) return;
  target.scrollIntoView({ block: "start", behavior: "auto" });
  if (target.getBoundingClientRect().top > window.innerHeight * 0.5) {
    page.scrollIntoView({ block: "start", behavior: "auto" });
  }
}

// `toggle` does not bubble, so this delegated listener runs in the capture
// phase to see every fold on the page — including the ones the Open/Close-all
// buttons flip in one go, each of which fires its own event. The shelf page
// carries no data-book, so it is never touched.
document.addEventListener("toggle", (e) => {
  const el = e.target;
  if (!(el instanceof HTMLElement) || !el.classList.contains("reading-chapter")) return;
  const page = el.closest(".reading-page");
  const slug = page?.dataset.book;
  if (!slug) return;
  const open = [];
  page.querySelectorAll(".reading-chapter").forEach((d, i) => { if (d.open) open.push(i); });
  updateFoldStatus(page);
  // A single fold from a summary click leaves the aggregate Open/Close-all
  // buttons' aria-expanded stale: every caller of toggleAll keeps it honest,
  // but this path (a native details toggle) previously did not, so a screen
  // reader standing on "Open all chapters" would still announce the book as
  // fully open after a fold just closed. syncToggleState walks the same
  // element set updateFoldStatus just took — one pass, no second scan.
  syncToggleState(page);
  try {
    sessionStorage.setItem(openStoreKey(slug), JSON.stringify(open));
  } catch {
    // Nothing to do: the folds simply are not remembered this session.
  }
}, true);
