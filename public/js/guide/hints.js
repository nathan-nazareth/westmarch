// Hover hints: every word of Tolkien — a name, a place, a term — lights up
// under the reader's cursor and lifts its meaning out of the dictionary.
// One flat map from the server, one regex, one tooltip. Shows on hover only.
import { content, getJson, dictLocal, dictNorm } from "./core.js";

let map = null; // word -> gloss
let re = null; // longest phrases first, word-bounded, case-insensitive

const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const SKIP = "script, style, textarea, input, select, button, code, pre, .hint-word, .hint-tip";

export function loadHints() {
  if (map) return Promise.resolve(map);
  const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn) : setTimeout(fn, 300));
  return new Promise((resolve) => {
    idle(() => {
      getJson("/api/guide/hints")
        .then((server) => {
          map = server;
          // The reader's own dictionary entries hint like the rest of the book.
          for (const w of dictLocal()) {
            if (w.word && w.gloss && map[w.word] === undefined) map[w.word] = w.gloss;
          }
          const keys = Object.keys(map).sort((a, b) => b.length - a.length);
          if (keys.length) {
            re = new RegExp(
              `(?<![\\p{L}\\p{N}_])(${keys.map(escRe).join("|")})(?![\\p{L}\\p{N}_])`,
              "giu",
            );
          }
          resolve(map);
        })
        .catch(() => resolve(null)); // hints are a garnish; a dead route paints nothing
    });
  });
}

function decorate(root) {
  if (!re || !map) return;
  // The decoration below replaces text nodes with fragments, so the cached
  // hop list is stale the moment it starts: drop it and let the next
  // keypress re-collect the fresh set of words.
  hintWords = null;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = node.parentElement;
      return p && p.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue;
    re.lastIndex = 0;
    if (!re.test(text)) continue;
    const frag = document.createDocumentFragment();
    let last = 0;
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(text))) {
      frag.append(text.slice(last, m.index));
      const span = document.createElement("span");
      span.className = "hint-word";
      // A keyboard reader has no pointer to hover or leave: make the word a
      // tab stop so the gloss lifts on focus exactly as it does on hover.
      // Roving tabindex: a densely glossed chapter would otherwise add
      // one tab stop per word, so a keyboard reader had to Tab through
      // hundreds of terms to reach a link further down the page. Only
      // the current term holds tabindex 0; the arrow and Home and End
      // hoppers below move that stop along with the focus.
      const tabbable = !(rovingWord && rovingWord.isConnected);
      span.tabIndex = tabbable ? 0 : -1;
      if (tabbable) rovingWord = span;
      span.dataset.key = map[m[0]] !== undefined ? m[0] : findKey(m[0]);
      span.textContent = m[0];
      frag.append(span);
      last = m.index + m[0].length;
    }
    frag.append(text.slice(last));
    node.parentNode.replaceChild(frag, node);
  }
}

// The match may differ in case from the canonical key ("númenor" vs "Númenor").
// Chapter pages paint dozens of case-variant matches, so a linear scan of every
// key per occurrence made each page paint crawl. One lazy normalized map makes
// the lookup O(1) and the decoration instant.
let keyNorm = null;
function findKey(matched) {
  keyNorm ??= new Map(Object.keys(map).map((k) => [dictNorm(k), k]));
  return keyNorm.get(dictNorm(matched)) ?? matched;
}

// Roving tabindex helpers: one tab stop stands for the whole term set.
// decorate() seeds the first word of a freshly painted page; every later
// focus move (arrows, Home and End, a click or a tap) hands the stop over
// to the word the reader is actually on.
let rovingWord = null;
// One shared list of the page's glossed terms for the arrow/Home/End
// hoppers: a densely glossed chapter carries hundreds of terms, and
// re-querying the whole content tree on every keypress repaid that walk
// on each hop. The list is rebuilt after each decorate() pass (the only
// moment the set of terms changes), so a hop between repaints reads it
// from memory.
let hintWords = null;
function wordsOf() {
  hintWords ??= [...content().querySelectorAll(".hint-word")];
  return hintWords;
}
function claimRoving(word) {
  if (rovingWord && rovingWord !== word) rovingWord.tabIndex = -1;
  rovingWord = word;
  word.tabIndex = 0;
}
function focusWord(word) {
  if (!word) return;
  claimRoving(word);
  word.focus();
}

// ── The one tooltip ──

let tip = null;
// The word the tip is currently describing, so hideTip() can take the
// reference back off the very element showTip() put it on.
let tipFor = null;

function showTip(word) {
  const gloss = map[word.dataset.key];
  if (!gloss) return;
  tip ??= (() => {
    const el = document.createElement("div");
    el.className = "hint-tip";
    // The tip carried role="tooltip" but nothing tied it to the word it
    // describes, so a screen-reader reader who points at a word (low-vision
    // readers navigate a page with the pointer) saw the gloss lift off the
    // page and heard nothing. Give the tip an id and point the word at it
    // while it shows; hideTip() removes the reference again.
    el.id = "hint-tip";
    el.setAttribute("role", "tooltip");
    document.body.append(el);
    return el;
  })();
  tip.textContent = gloss;
  if (tipFor && tipFor !== word) tipFor.removeAttribute("aria-describedby");
  tipFor = word;
  // A word the reader pointed at, tapped or focused becomes the current
  // stop, so the next Tab run leaves from there instead of from a stale
  // term near the top of the page.
  claimRoving(word);
  word.setAttribute("aria-describedby", tip.id);
  const r = word.getBoundingClientRect();
  tip.hidden = false;
  let x = r.left + r.width / 2 - tip.offsetWidth / 2;
  x = Math.max(8, Math.min(x, window.innerWidth - tip.offsetWidth - 8));
  let y = r.top - tip.offsetHeight - 8;
  if (y < 8) y = r.bottom + 8;
  tip.style.left = `${x + window.scrollX}px`;
  tip.style.top = `${y + window.scrollY}px`;
}

function hideTip() {
  // A stale word (a page repaint replaced the span) is harmless here: the
  // attribute is removed from a detached node and nothing is left behind.
  if (tipFor) {
    tipFor.removeAttribute("aria-describedby");
    tipFor = null;
  }
  if (tip) tip.hidden = true;
}

document.addEventListener("mouseover", (e) => {
  const word = e.target.closest?.(".hint-word");
  if (word) showTip(word);
});
document.addEventListener("mouseout", (e) => {
  // The tip sits just above the word, so a reader who slides the pointer
  // up onto it (to read a longer gloss) would otherwise lose it the
  // instant the word leaves the pointer. Treat a move into the tip as a
  // stay; a move away from both word and tip still dismisses.
  const fromTip = e.target.closest?.(".hint-tip");
  if (fromTip) {
    if (!e.relatedTarget?.closest?.(".hint-word")) hideTip();
    return;
  }
  const intoTip = e.relatedTarget?.closest?.(".hint-tip");
  if (e.target.closest?.(".hint-word") && !intoTip) hideTip();
});
window.addEventListener("scroll", hideTip, { passive: true });
window.addEventListener("blur", hideTip);
// The tip is placed in page coordinates taken from the word's box, so a window
// resize or a phone rotating leaves it floating over the wrong sentence. Scroll
// already dismisses it; a resize re-anchors the gloss to its word while that
// word is still on the page, and dismisses it when a repaint has taken the
// word away.
window.addEventListener(
  "resize",
  () => {
    if (!tip || tip.hidden) return;
    if (tipFor && tipFor.isConnected) showTip(tipFor);
    else hideTip();
  },
  { passive: true },
);
// The tip sits on top of the sentence the reader is trying to read, and until
// now the only way to clear it was to move the pointer off the word — which a
// touch reader, who has no hover to leave, cannot do at all. Escape, or a
// press anywhere that is not a hint word, dismisses it.
document.addEventListener("keydown", (e) => {
  // An Escape that cancels an IME composition belongs to the composition, not
  // to the tip: dismissing the gloss mid-composition would hide it under a
  // reader who is still typing.
  if (e.key === "Escape" && !e.isComposing) hideTip();
});
document.addEventListener("pointerdown", (e) => {
  // Tapping the word itself keeps the tip: hideTip() takes it off, then the
  // focusin hookup below re-anchors it to the tapped word (re-centered on its
  // box), so a touch reader who re-taps the term they are on reads the gloss
  // again instead of losing it — only a press on anything else dismisses.
  const word = e.target.closest?.(".hint-word");
  if (!word || tip?.hidden || tipFor !== word) hideTip();
});
// Hover alone never reaches a keyboard reader: focus in now shows the
// gloss on the word the pointer would have rested on, and focus out takes
// it back - delegated on the document, so every decorated page gets both
// without touching its own markup.
document.addEventListener("focusin", (e) => {
  const word = e.target.closest?.(".hint-word");
  if (word) showTip(word);
});
document.addEventListener("focusout", (e) => {
  if (e.target.closest?.(".hint-word")) hideTip();
});
// A keyboard reader with a hint word focused has no pointer to travel with:
// ArrowRight / ArrowLeft now hop to the next / previous glossed term in
// document order (the same order a Tab run takes), and the existing focus
// hookup lifts each new word's gloss along the way. Only intercepted while
// a hint word actually has focus, so arrows in real inputs never change
// hands.
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const word = e.target.closest?.(".hint-word");
  if (!word) return;
  const words = wordsOf();
  const i = words.indexOf(word);
  if (i === -1) return;
  // Wrap at either end: on the last word, ArrowRight circles back to the
  // first, and on the first word, ArrowLeft jumps to the last. A keyboard
  // reader running through a densely glossed chapter can keep cycling the
  // terms without re-Tabbing from the top of the page; the existing focus
  // hookup lifts each new word's gloss along the way.
  const next = words[e.key === "ArrowRight" ? (i + 1) % words.length : (i - 1 + words.length) % words.length];
  e.preventDefault();
  focusWord(next);
  // A densely glossed chapter can run terms well past the fold: hopping to one
  // that is off-screen lifts its gloss into empty air and the reader's hands
  // are on a word they cannot see. Bring the landed word into view so the tip
  // (re-anchored to the word's box by the focusin hookup that follows) stays
  // readable — a live matchMedia read costs one boolean, no resize listener.
  next.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// Home / End hop straight to the first / last glossed term of the page -
// the keyboard reader's equivalent of jumping to the edge, but they keep
// their hands on the term set instead of re-Tabbing through every word in
// between. Intercepted only while a hint word actually has focus (the
// e.target check), so Home / End in real inputs and on the page body keep
// their native behaviour; the existing focus hookup lifts the landed
// word's gloss along the way.
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key !== "Home" && e.key !== "End") return;
  const word = e.target.closest?.(".hint-word");
  if (!word) return;
  const words = wordsOf();
  if (words.indexOf(word) === -1) return;
  e.preventDefault();
  const landed = e.key === "Home" ? words[0] : words[words.length - 1];
  focusWord(landed);
  // Home / End are the longest hops of all: on a densely glossed chapter the
  // first or last term is almost always past the fold, so without this the
  // focus lands on a word the reader cannot see and the gloss (anchored to
  // that word's box by the focusin hookup) lifts into empty air off-screen.
  // The arrow hopper above already reveals the word it lands on; give the
  // edge hops the same hand-off so every keyboard hop ends on a readable tip.
  landed.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// ArrowDown / ArrowUp hop by visual line. A densely glossed paragraph is
// several lines tall, and the horizontal hopper alone walks every term on the
// current line to reach the one sitting just below it — the reader's eye
// drops a line and their hands are still pressing Right. Down lands on the
// nearest term of the next line (closest line first, then the term nearest the
// column the reader is leaving), Up on the nearest term of the line above.
// Words that overlap the current one vertically are the horizontal arrows'
// business and are skipped. Intercepted only while a hint word has focus, so
// arrows in real inputs never change hands, and left alone when there is no
// line to land on, so a reader at the last line still scrolls the page.
document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const word = e.target.closest?.(".hint-word");
  if (!word) return;
  const words = wordsOf();
  if (words.indexOf(word) === -1) return;
  const down = e.key === "ArrowDown";
  const from = word.getBoundingClientRect();
  const mid = from.left + from.width / 2;
  let best = null;
  let bestScore = Infinity;
  for (const w of words) {
    if (w === word) continue;
    const r = w.getBoundingClientRect();
    // A term that is not painted (a collapsed section, a detached span) has an
    // empty box that would read as sitting at the page origin: skip it.
    if (!r.width && !r.height) continue;
    // Vertical gap to the line above or below; <= 0 means the term shares the
    // current line, which the left/right hopper already walks.
    const gap = down ? r.top - from.bottom : from.top - r.bottom;
    if (gap <= 0) continue;
    // Closest line wins outright (the ×1000 outweighs any horizontal reach),
    // and within that line the term nearest the reader's column is the one
    // their eye falls on.
    const score = gap * 1000 + Math.abs(r.left + r.width / 2 - mid);
    if (score < bestScore) {
      bestScore = score;
      best = w;
    }
  }
  if (!best) return;
  e.preventDefault();
  focusWord(best);
  // Same hand-off the arrow and edge hoppers give: the landed term is almost
  // always off-screen on a densely glossed chapter, so reveal it and let the
  // focusin hookup re-anchor the gloss to a word the reader can actually see.
  best.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// ── Page hookup ──

// Every page paints #content — watch it once, decorate whatever lands there.
let decorating = false;
let queued = false;
const mo = new MutationObserver(() => {
  if (decorating || queued) return;
  queued = true;
  queueMicrotask(() => {
    queued = false;
    if (decorating) return;
    decorating = true;
    try {
      decorate(content());
    } finally {
      decorating = false;
    }
  });
});

export function startHints() {
  loadHints().then((m) => {
    if (!m) return;
    mo.observe(content(), { childList: true, subtree: true });
    decorating = true;
    try {
      decorate(content());
    } finally {
      decorating = false;
    }
  });
}
