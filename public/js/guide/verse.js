// ── Riddles & Chronicles ───────────────────────────────────────────────────
// The book's growing pages: riddles with their answers hidden, the arena's
// chronicled duels, place portraits, the anthology and the almanac. One fetch
// of /api/guide/verse; the tabs are drawn from the files themselves.
import { $, content, esc, setTitle, getJson, errorPanel, saveHub } from "./core.js";

let verseCache = null;
async function getVerse() {
  if (verseCache) return verseCache;
  const d = await getJson("/api/guide/verse");
  if (!Array.isArray(d)) return null;
  verseCache = d;
  return verseCache;
}

// Per-tab HTML cache so we only render each tab once
const verseHtmlCache = new Map();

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

// A riddle: interactive game card with guessing box and Gollum-style reveals.
function riddleHtml(chunk, idx) {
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
  return `<div class="riddle-card" data-answer="${esc(answer)}" data-idx="${idx}">
    <div class="riddle-card-head">
      <h4 class="verse-h">${mdInline(head)}</h4>
      <span class="riddle-badge">Unsolved</span>
    </div>
    <p class="riddle-verse">${stanzas}</p>
    <form class="riddle-guess-form">
      <div class="riddle-input-group">
        <input type="text" class="riddle-input" placeholder="What is it, precious? Type your guess..." autocomplete="off" spellcheck="false" />
        <button type="submit" class="riddle-check-btn">Guess</button>
        <button type="button" class="riddle-gate" aria-label="Reveal the answer">🕯️ Reveal</button>
      </div>
      <div class="riddle-feedback"></div>
    </form>
    <div class="riddle-answer"><span>Answer: ${mdInline(answer)}</span></div>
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
          <div class="riddle-score-pill">
            <span class="score-num" id="riddles-score">0 / ${chunks.length}</span>
            <span class="score-lbl">solved</span>
          </div>
        </div>
        <div class="riddle-disclaimer">
          <strong>📜 Note on origins:</strong> These riddles are modern fan-composed verses written in the manner of Bilbo and Gollum’s contest beneath the Misty Mountains, grounded strictly in Tolkien’s books. They are not original verses by J.R.R. Tolkien.
        </div>
      </div>`;
    return caveHeader + `<div class="riddles-list">${chunks.map((c, i) => riddleHtml(c, i)).join("")}</div>`;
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
  content().innerHTML = `<p class="center quiet">Opening the chronicles…</p>`;
  const docs = await getVerse();
  if (!docs) return errorPanel("The chronicles");
  saveHub("/guide/verse", "Riddles & Chronicles");

  const counts = {};
  for (const d of docs) {
    counts[d.slug] = d.slug === "riddles"
      ? d.body.split(/^### /m).length - 1
      : d.body.split(/^## /m).length - 1;
  }

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    <main class="article verse-page">
      <p class="kicker">pages the keepers add to over time</p>
      <h1>Riddles &amp; Chronicles</h1>
      <p class="desc intro">The Red Book keeps a few pages that grow of their own accord — riddles in the old manner, the bouts the arena has witnessed, portraits of the lands, the curator's chosen chapters, poems kept from the books, and an almanac of remembered deeds. All from the books alone.</p>
      <div class="verse-tabs" role="group" aria-label="Choose a page">
        ${docs.map((d, i) => `<button type="button" class="verse-tab${i === 0 ? " on" : ""}" data-slug="${d.slug}">${esc(d.title)} <span class="n">${counts[d.slug]}</span></button>`).join("")}
      </div>
      <p id="verse-kicker" class="verse-kicker"></p>
      <div id="verse-body"></div>
    </main>`;

  const bodyEl = $("verse-body");
  const kickerEl = $("verse-kicker");

  function show(slug) {
    const doc = docs.find((d) => d.slug === slug) || docs[0];
    kickerEl.textContent = doc.kicker;
    
    // Use cached HTML if available, otherwise render and cache
    if (verseHtmlCache.has(slug)) {
      bodyEl.innerHTML = verseHtmlCache.get(slug);
    } else {
      const html = verseDocHtml(doc);
      verseHtmlCache.set(slug, html);
      bodyEl.innerHTML = html;
    }
    bodyEl.scrollIntoView({ block: "nearest" });
  }

  for (const btn of document.querySelectorAll(".verse-tab")) {
    btn.addEventListener("click", () => {
      for (const b of document.querySelectorAll(".verse-tab")) b.classList.toggle("on", b === btn);
      show(btn.dataset.slug);
    });
  }

  function updateRiddleScore() {
    const scoreEl = $("riddles-score");
    if (!scoreEl) return;
    const cards = bodyEl.querySelectorAll(".riddle-card");
    const solved = bodyEl.querySelectorAll(".riddle-card.solved").length;
    scoreEl.textContent = `${solved} / ${cards.length}`;
  }

  // The reveal gate: one click, one answer.
  bodyEl.addEventListener("click", (e) => {
    const gate = e.target.closest(".riddle-gate");
    if (!gate) return;
    const card = gate.closest(".riddle-card");
    const answer = card ? card.querySelector(".riddle-answer") : gate.nextElementSibling;
    if (!answer) return;
    const open = answer.classList.toggle("open");
    gate.textContent = open ? "🕯️ Hide" : "🕯️ Reveal";
    gate.setAttribute("aria-label", open ? "Hide the answer" : "Reveal the answer");
    gate.classList.toggle("on", open);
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
    const badge = card.querySelector(".riddle-badge");
    const guess = input.value.trim();

    if (!guess) return;

    if (checkRiddleGuess(guess, answer)) {
      card.classList.add("solved");
      if (badge) {
        badge.textContent = "✓ Solved";
      }
      if (feedback) {
        feedback.className = "riddle-feedback correct";
        feedback.innerHTML = `✨ Correct, my preciousss! It is <strong>${esc(answer)}</strong>.`;
      }
      const ansDiv = card.querySelector(".riddle-answer");
      if (ansDiv) ansDiv.classList.add("open");
      const gate = form.querySelector(".riddle-gate");
      if (gate) {
        gate.textContent = "🕯️ Hide";
        gate.setAttribute("aria-label", "Hide the answer");
        gate.classList.add("on");
      }
      updateRiddleScore();
    } else {
      if (feedback) {
        feedback.className = "riddle-feedback incorrect";
        feedback.textContent = "❌ Not what's in our pocketses... try another guess or click Reveal!";
      }
    }
  });

  show(docs[0]?.slug || "riddles");
}
