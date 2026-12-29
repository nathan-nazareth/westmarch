// ── Riddles & Chronicles ───────────────────────────────────────────────────
// The book's growing pages: riddles with their answers hidden, the arena's
// chronicled duels, place portraits, the anthology and the almanac. One fetch
// of /api/guide/verse; the tabs are drawn from the files themselves.
import { $, content, esc, setTitle, setDescription, getJson, errorPanel, saveHub, scrollBehavior } from "./core.js";

let verseCache = null;

// The riddle run: one riddle at a time, the next taking its place. Kept
// outside the page so switching tabs does not lose the run.
const riddleRun = { chunks: [], idx: 0, solved: new Set(), guesses: new Map() };

// The tab list: every page with its entry count, and no bodies. The bodies
// together weigh three quarters of a megabyte, and the page shows one
// document at a time — so the list comes first and the body follows.
async function getVerseIndex() {
  if (verseCache) return verseCache;
  const d = await getJson("/api/guide/verse");
  if (!Array.isArray(d)) return null;
  verseCache = d;
  return verseCache;
}

// One document, body and all — fetched once, then kept for the tab.
const docCache = new Map();
async function loadDoc(slug) {
  if (docCache.has(slug)) return docCache.get(slug);
  const d = await getJson(`/api/guide/verse/${encodeURIComponent(slug)}`);
  if (!d || typeof d.body !== "string") return null;
  docCache.set(slug, d);
  return d;
}

// Inline markdown: bold, then italic. Everything else is escaped first.
const mdInline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>");

// One block of the file: a heading, a quote, a rule, a lone italic note, or
// a paragraph of prose.
function mdBlock(block) {
  const flat = block.trim();
  if (!flat) return "";
  if (flat === "---") return `<hr class="verse-hr" />`;
  if (flat.startsWith("### ")) return `<h4 class="verse-h">${mdInline(flat.slice(4))}</h4>`;
  if (flat.startsWith("## ")) return `<h3 class="verse-h">${mdInline(flat.slice(3))}</h3>`;
  if (flat.startsWith("# ")) return "";
  if (flat.startsWith("> ")) return `<blockquote class="verse-quote">${mdInline(flat.slice(2))}</blockquote>`;
  const one = flat.replace(/\n/g, " ");
  if (/^\*[^*]+\*$/.test(one)) return `<p class="verse-note">${mdInline(one)}</p>`;
  return `<p>${one.split(/\s{2,}/).map(mdInline).join(" ")}</p>`;
}

// The file split into its entries: everything before the first "## " is the
// preamble, each "## " starts an entry. Newest first for the chronicles.
function verseEntries(body, reverse) {
  const parts = body.split(/^## /m);
  const preamble = parts[0];
  let entries = parts.slice(1).map((p) => "## " + p);
  if (reverse) entries = entries.reverse();
  return { preamble, entries };
}

// Clean text for guessing riddles
function cleanRiddleToken(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function checkRiddleGuess(rawGuess, rawAnswer) {
  const g = cleanRiddleToken(rawGuess);
  const a = cleanRiddleToken(rawAnswer);
  if (!g || !a) return false;
  if (g === a) return true;

  const stopWords = new Set(["the", "a", "an", "of", "lord", "king", "queen", "lady"]);
  const gWords = g.split(" ").filter((w) => !stopWords.has(w) && w.length > 1);
  const aWords = a.split(" ").filter((w) => !stopWords.has(w) && w.length > 1);

  if (gWords.length === 0 || aWords.length === 0) return false;

  const aSet = new Set(aWords);
  const matchesAllG = gWords.every((w) => aSet.has(w) || aWords.some((aw) => aw.includes(w) || w.includes(aw)));
  if (matchesAllG && gWords.length >= Math.min(1, aWords.length - 1)) return true;

  if (aWords.length === 1 && gWords.length === 1 && (aWords[0].includes(gWords[0]) || gWords[0].includes(aWords[0]))) {
    if (gWords[0].length >= 3) return true;
  }
  return false;
}

// The riddles file, split into playable riddles: a heading, the verse, and
// the answer in italics at the end.
function parseRiddles(body) {
  return body.split(/^### /m).slice(1).map((chunk) => {
    const nl = chunk.indexOf("\n");
    const head = chunk.slice(0, nl).trim();
    const rest = chunk.slice(nl + 1).trim();
    const m = rest.match(/\n\n\*([^*]+)\*\s*$/);
    const answer = m ? m[1].trim() : "";
    const verse = (m ? rest.slice(0, m.index) : rest).trim();
    const stanzas = verse.split(/\n{2,}/)
      .map((s) => s.split(/\n/).map(mdInline).join("<br />"))
      .map((s) => `<span class="riddle-stanza">${s}</span>`)
      .join("");
    return { head, answer, stanzas };
  });
}

// A riddle: one card, with a guessing box and a Gollum-style lamp.
function riddleHtml(riddle, idx) {
  return `<div class="riddle-card" data-answer="${esc(riddle.answer)}" data-idx="${idx}">
    <div class="riddle-card-head">
      <h3 class="verse-h">${mdInline(riddle.head)}</h3>
      <span class="riddle-badge">Unsolved</span>
    </div>
    <p class="riddle-verse">${riddle.stanzas}</p>
    <form class="riddle-guess-form">
      <div class="riddle-input-group">
        <input type="text" class="riddle-input" enterkeyhint="send" aria-label="Your guess at the riddle" maxlength="120" placeholder="What is it, precious? Type your guess..." autocomplete="off" spellcheck="false" />
        <button type="submit" class="riddle-check-btn">Guess</button>
        <button type="button" class="riddle-gate">🕯️ Reveal</button>
      </div>
      <div class="riddle-feedback" role="status" aria-live="polite" aria-atomic="true"></div>
    </form>
    <div class="riddle-answer">
      <span class="riddle-answer-you"></span>
      <span class="riddle-answer-right">Answer: ${mdInline(riddle.answer)}</span>
    </div>
  </div>`;
}

function verseDocHtml(doc) {
  if (!doc.body.trim()) {
    return `<p class="quiet">Nothing written here yet — the keepers are still at work.</p>`;
  }
  if (doc.slug === "riddles") {
    const chunks = doc.body.split(/^### /m).slice(1);
    if (!chunks.length) return `<p class="quiet">No riddles yet.</p>`;
    const caveHeader = `
      <div class="riddle-cave-banner">
        <div class="riddle-cave-top">
          <span class="cave-icon">👁️‍🗨️</span>
          <div class="cave-headings">
            <h2>Riddles in the Dark</h2>
            <p class="cave-quote">“What has it got in its pocketses? Ask us, yes, ask us!”</p>
          </div>
          <div class="riddle-score-pill" role="status" aria-live="polite" aria-atomic="true">
            <span class="score-num" id="riddles-score">0 / ${chunks.length}</span>
            <span class="score-lbl">solved</span>
          </div>
        </div>
        <div class="riddle-disclaimer">
          <strong>📜 Note on origins:</strong> These riddles are modern fan-composed verses written in the manner of Bilbo and Gollum’s contest beneath the Misty Mountains, grounded strictly in Tolkien’s books. They are not original verses by J.R.R. Tolkien.
        </div>
      </div>`;
    return caveHeader + `<div class="riddle-stage" id="riddle-stage"></div>
      <div class="riddle-nav">
        <button type="button" class="riddle-next" id="riddle-next" disabled>Next riddle →</button>
      </div>`;
  }
  const { preamble, entries } = verseEntries(doc.body, doc.slug === "duels" || doc.slug === "anthology");
  const intro = preamble.split(/\n{2,}/).map(mdBlock).join("");
  const body = entries.map((e) => {
    const blocks = e.split(/\n{2,}/);
    return `<div class="verse-entry">${blocks.map(mdBlock).join("")}</div>`;
  }).join("");
  return intro + body;
}

export async function renderVerse() {
  setTitle("Riddles & Chronicles");
  setDescription("Riddles and chronicles of Middle-earth — the verses, the guesses and the answers.");
  content().innerHTML = `<p class="center quiet">Opening the chronicles…</p>`;
  const docs = await getVerseIndex();
  if (!docs) return errorPanel("The chronicles");
  saveHub("/guide/verse", "Riddles & Chronicles");

  // The tab counts come with the list: the server counts the entries the
  // same way this page's own parser does.
  const counts = {};
  for (const d of docs) counts[d.slug] = d.entries;

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <div class="article verse-page">
      <p class="kicker">pages the keepers add to over time</p>
      <h1>Riddles &amp; Chronicles</h1>
      <p class="desc intro">The Red Book keeps a few pages that grow of their own accord — riddles in the old manner, the bouts the arena has witnessed, portraits of the lands, the curator's chosen chapters, poems kept from the books, and an almanac of remembered deeds. All from the books alone.</p>
      <div class="verse-tabs" role="group" aria-label="Choose a page">
        ${docs.map((d, i) => `<button type="button" class="verse-tab${i === 0 ? " on" : ""}" data-slug="${d.slug}"${i === 0 ? ' aria-current="page"' : ""}>${esc(d.title)} <span class="n">${counts[d.slug]}</span></button>`).join("")}
      </div>
      <p id="verse-kicker" class="verse-kicker"></p>
      <div id="verse-body"></div>
    </div>`;

  const bodyEl = $("verse-body");
  const kickerEl = $("verse-kicker");

  async function show(slug) {
    const meta = docs.find((d) => d.slug === slug) || docs[0];
    kickerEl.textContent = meta.kicker;
    bodyEl.innerHTML = `<p class="center quiet">Opening ${esc(meta.title)}…</p>`;
    const doc = await loadDoc(meta.slug);
    if (!doc) {
      bodyEl.innerHTML = `<p class="center quiet">${esc(meta.title)} is empty for now.</p>`;
      return;
    }
    if (doc.slug === "riddles" && !riddleRun.chunks.length) {
      riddleRun.chunks = parseRiddles(doc.body);
    }
    bodyEl.innerHTML = verseDocHtml(doc);
    if (doc.slug === "riddles") renderStage();
    bodyEl.scrollIntoView({ block: "nearest" });
  }

  const tabsEl = document.querySelector(".verse-tabs");
  const setTab = (btn) => {
    for (const b of document.querySelectorAll(".verse-tab")) {
      const on = b === btn;
      b.classList.toggle("on", on);
      if (on) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    }
    show(btn.dataset.slug);
  };
  for (const btn of document.querySelectorAll(".verse-tab")) {
    btn.addEventListener("click", () => setTab(btn));
  }
  // Left/Right (and Home/End) step the page the way a row of tabs does: a
  // keyboard reader should not have to Tab across every page to reach the one
  // they want. One delegated listener scoped to the tab row, inert elsewhere.
  // The arrow both moves the focus and opens the page, so one keystroke does
  // what a double click does — the reader lands on and sees the new page.
  tabsEl?.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const list = [...tabsEl.querySelectorAll(".verse-tab")];
    const i = list.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    let n = i;
    if (e.key === "ArrowLeft") n = (i - 1 + list.length) % list.length;
    else if (e.key === "ArrowRight") n = (i + 1) % list.length;
    else if (e.key === "Home") n = 0;
    else n = list.length - 1;
    list[n].focus();
    setTab(list[n]);
  });

  function updateRiddleScore() {
    const scoreEl = $("riddles-score");
    if (!scoreEl) return;
    scoreEl.textContent = `${riddleRun.solved.size} / ${riddleRun.chunks.length}`;
  }

  // One riddle on the stage at a time; the next one takes its place.
  function renderStage() {
    const stage = $("riddle-stage");
    if (!stage) return;
    const total = riddleRun.chunks.length;
    if (!total) {
      stage.innerHTML = `<p class="quiet">No riddles yet.</p>`;
      return;
    }
    if (riddleRun.idx >= total) riddleRun.idx = 0;
    const idx = riddleRun.idx;
    stage.innerHTML = riddleHtml(riddleRun.chunks[idx], idx);
    const card = stage.querySelector(".riddle-card");
    const guess = riddleRun.guesses.get(idx);
    if (guess && card) {
      const youEl = card.querySelector(".riddle-answer-you");
      if (youEl) youEl.textContent = `Your answer: ${guess}`;
    }
    const next = $("riddle-next");
    if (next) {
      next.disabled = true;
      next.textContent = "Next riddle →";
    }
    if (riddleRun.solved.has(idx)) markSolved(card);
    updateRiddleScore();
  }

  // The answer is out, so the next riddle may be called in.
  function unlockNext(card) {
    const next = $("riddle-next");
    if (!next) return;
    const idx = card ? Number(card.dataset.idx) : riddleRun.idx;
    next.disabled = false;
    next.textContent = idx === riddleRun.chunks.length - 1 ? "Start again ↺" : "Next riddle →";
  }

  // A riddle answered: solved badge, answer under the lamp, next unlocked.
  function markSolved(card) {
    if (!card) return;
    card.classList.add("solved");
    const badge = card.querySelector(".riddle-badge");
    if (badge) badge.textContent = "✓ Solved";
    const ansDiv = card.querySelector(".riddle-answer");
    if (ansDiv) ansDiv.classList.add("open");
    const gate = card.querySelector(".riddle-gate");
    if (gate) {
      gate.textContent = "🕯️ Hide";
      gate.classList.add("on");
    }
    const feedback = card.querySelector(".riddle-feedback");
    if (feedback) {
      feedback.className = "riddle-feedback correct";
      feedback.innerHTML = `✨ Correct, my preciousss! It is <strong>${esc(card.dataset.answer || "")}</strong>.`;
    }
    unlockNext(card);
  }

  // The next riddle takes the current one's place.
  function advance() {
    const total = riddleRun.chunks.length;
    if (!total) return;
    if (riddleRun.idx + 1 >= total) {
      riddleRun.idx = 0;
      riddleRun.solved.clear();
      riddleRun.guesses.clear();
    } else {
      riddleRun.idx += 1;
    }
    renderStage();
    const input = bodyEl.querySelector(".riddle-input");
    if (input) input.focus();
  }

  // The reveal gate: one click, one answer.
  bodyEl.addEventListener("click", (e) => {
    const gate = e.target.closest(".riddle-gate");
    if (gate) {
      const card = gate.closest(".riddle-card");
      const answer = card ? card.querySelector(".riddle-answer") : gate.nextElementSibling;
      if (!answer) return;
      const open = answer.classList.toggle("open");
      gate.textContent = open ? "🕯️ Hide" : "🕯️ Reveal";
      gate.classList.toggle("on", open);
      if (open) unlockNext(card);
      return;
    }
    const next = e.target.closest(".riddle-next");
    if (next) advance();
  });

  // The guess gate: type a name, hit Guess, and see if it matches the verse.
  bodyEl.addEventListener("submit", (e) => {
    const form = e.target.closest(".riddle-guess-form");
    if (!form) return;
    e.preventDefault();
    const card = form.closest(".riddle-card");
    if (!card) return;
    const answer = card.dataset.answer || "";
    const input = form.querySelector(".riddle-input");
    const feedback = form.querySelector(".riddle-feedback");
    const guess = input.value.trim();

    if (!guess) {
      // An empty submit used to do nothing at all; say what is wanted and put the cursor back.
      if (feedback) {
        feedback.className = "riddle-feedback";
        feedback.textContent = "Type a guess first, precious — then press Guess.";
      }
      input.focus();
      return;
    }

    const idx = Number(card.dataset.idx);
    riddleRun.guesses.set(idx, guess);
    const youEl = card.querySelector(".riddle-answer-you");
    if (youEl) youEl.textContent = `Your answer: ${guess}`;

    if (checkRiddleGuess(guess, answer)) {
      markSolved(card);
      riddleRun.solved.add(idx);
      updateRiddleScore();
      // The riddle is answered, so the reader's next step is the one the stage
      // just unlocked: their hands are still in the guess input of a solved
      // card, and the only thing left to type there is a wrong guess. Hand the
      // focus to "Next riddle" (on the last card, "Start again") so one Enter
      // advances instead of a mouse trip down to the nav — the same hand-off
      // advance() gives the new card's input when the button does fire.
      // The answer stays open on screen either way; a reader who wants to
      // linger simply does not press the key.
      const next = $("riddle-next");
      if (next && !next.disabled) {
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    } else {
      if (feedback) {
        feedback.className = "riddle-feedback incorrect";
        feedback.textContent = "❌ Not what's in our pocketses... try another guess or click Reveal!";
      }
    }
  });

  show(docs[0]?.slug || "riddles");
}
