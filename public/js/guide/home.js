// ── The contents page ──────────────────────────────────────────────────────
// One fetch of /api/guide/index builds the whole book's table of contents:
// every person grouped by kind, every place grouped by region.
import { $, content, esc, setTitle, setDescription, getJson, failed, errorPanel, saveHub } from "./core.js";

const SPECIES_CATS = [
  ["Powers, Maiar & spirits", ["Vala", "Maia", "Spirit"]],
  ["Elves & the Half-elven", ["Elf", "Halfelf", "HalfMaia"]],
  ["Men & Women", ["Man", "Woman", "Dúnedan", "Númenórean", "Drúedain"]],
  ["Hobbits", ["Hobbit"]],
  ["Dwarves", ["Dwarf", "Pettydwarf"]],
  ["Orcs & goblins", ["Orc", "Uruk"]],
  ["Trolls", ["Troll", "Olog"]],
  ["Dragons", ["Dragon"]],
  ["Ents", ["Ent", "Huorn"]],
  ["Wraiths & the undead", ["Nazgûl", "Undead"]],
  ["Beasts & wild things", ["Spider", "Wolf", "Warg", "Hound", "Eagle", "Creature", "Raven", "Mearas", "Pony", "Fellbeast", "Skinchanger"]],
];
const normWord = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z]/g, "");
const catOf = (species) => {
  const n = normWord(species || "");
  // keys carry the roster's accented spelling (Nazgûl, Dúnedan…); compare normalized
  for (const [cat, list] of SPECIES_CATS) if (list.some((k) => normWord(k) === n)) return cat;
  return "Beasts & wild things";
};

let indexCache = null;
async function getIndex() {
  if (indexCache) return indexCache;
  const d = await getJson("/api/guide/index");
  if (!d || failed(d)) return null;
  indexCache = d;
  return d;
}

const tocRow = (href, name, sub) =>
  `<a class="toc-row" href="${href}" title="${esc(name)}${sub ? ` · ${esc(sub)}` : ""}" aria-label="Open ${esc(name)}"><span class="toc-name">${esc(name)}</span><span class="leader"></span><span class="toc-sub">${esc(sub || "")}</span></a>`;

export async function renderHome(navigate) {
  setTitle(null);
  setDescription("");
  content().innerHTML = `<p class="center quiet">Opening the book…</p>`;
  const idx = await getIndex();
  if (!idx) return errorPanel("The contents");
  setTitle(null);
  saveHub("/guide", "Contents");

  const peopleGroups = new Map();
  for (const c of idx.characters) {
    const cat = catOf(c.species);
    if (!peopleGroups.has(cat)) peopleGroups.set(cat, []);
    peopleGroups.get(cat).push(c);
  }
  const placeGroups = new Map();
  for (const p of idx.places) {
    const reg = p.region || "Other lands";
    if (!placeGroups.has(reg)) placeGroups.set(reg, []);
    placeGroups.get(reg).push(p);
  }

  const livingBanner = `
    <div class="living-banner">
      <a class="living-card" href="/guide/verse">
        <div class="living-icon">🔮</div>
        <div class="living-body">
          <div class="living-badge-row">
            <span class="living-tag">🔮 Riddles Game</span>
            <span class="living-tag live">📜 Living Chronicles</span>
          </div>
          <span class="living-title">Riddles in the Dark & The Living Chronicles</span>
          <p class="living-desc">Play Bilbo & Gollum's riddle game, read chronicled war duels, and explore living histories.</p>
        </div>
        <span class="living-arrow">→</span>
      </a>
    </div>`;

  const arenaBanner = `
    <div class="living-banner">
      <a class="living-card" href="/arena">
        <div class="living-icon">⚔️</div>
        <div class="living-body">
          <span class="living-tag">⚔️ The Arena</span>
          <span class="living-title">Who would win?</span>
          <p class="living-desc">Pick any two champions of Middle-earth and settle the argument — fairly, every time.</p>
        </div>
        <span class="living-arrow">→</span>
      </a>
    </div>`;

const watchingBanner = `
  <div class="living-banner">
    <a class="living-card" href="/guide/watching">
      <div class="living-icon">🎬</div>
      <div class="living-body">
        <span class="living-tag">🎬 Watching Guide</span>
        <span class="living-title">The Hobbit on screen</span>
        <p class="living-desc">All three films, scene by scene against the book — what happens, and what the film changed.</p>
      </div>
      <span class="living-arrow">→</span>
    </a>
    <a class="living-card" href="/guide/watching-lotr">
      <div class="living-icon">🎬</div>
      <div class="living-body">
        <span class="living-tag">🎬 Watching Guide</span>
        <span class="living-title">The Lord of the Rings on screen</span>
        <p class="living-desc">All three films, scene by scene against the book — what happens, and what the film changed.</p>
      </div>
      <span class="living-arrow">→</span>
    </a>
  </div>`;

const timelineBanner = `
    <div class="living-banner">
      <a class="living-card" href="/guide/timeline">
        <div class="living-icon">🕰️</div>
        <div class="living-body">
          <span class="living-tag">🕰️ The Timeline</span>
          <span class="living-title">The Ages of the World</span>
          <p class="living-desc">From the Years of the Lamps to the Age of Men — every age in order, and every name in it a page of the Red Book.</p>
        </div>
        <span class="living-arrow">→</span>
      </a>
    </div>`;

const readingBanner = `
    <div class="living-banner">
      <a class="living-card" href="/guide/reading">
        <div class="living-icon">📖</div>
        <div class="living-body">
          <span class="living-tag">📖 Reading guides</span>
          <span class="living-title">The books, a chapter at a time</span>
          <p class="living-desc">Short summaries of every chapter of The Hobbit, The Lord of the Rings and The Silmarillion — and a hand for the chapters that read hardest.</p>
        </div>
        <span class="living-arrow">→</span>
      </a>
    </div>`;

  const featured = [
    tocRow("/guide/article/start-here", "Where to begin reading", "two minutes"),
    tocRow("/guide/article/the-three-ages", "The Three Ages of the world", "one page"),
    tocRow("/guide/article/how-to-say-the-names", "How to say the names", "one minute"),
    tocRow("/guide/glossary", "Glossary of Middle-earth", "every name, place and word"),
    tocRow("/guide/dictionary", "Dictionary of Middle-earth", `every word Tolkien made`),
    tocRow("/guide/article/the-rings-of-power", "The Rings of Power, briefly", "one page"),
    tocRow("/guide/character/bilbo-baggins", "Bilbo Baggins", "where it starts"),
    tocRow("/guide/character/luthien", "Lúthien Tinúviel", "the greatest tale"),
    tocRow("/guide/place/gondolin", "Gondolin", "the hidden city"),
  ].join("");

  const peopleHtml = [...peopleGroups.entries()].map(([cat, list]) => `
    <section class="toc-group">
      <h3>${esc(cat)} <span class="count">${list.length}</span></h3>
      <div class="toc-links">${list.map((c) => `<a href="/guide/character/${esc(c.slug)}"><img class="toc-thumb" src="/api/portrait/${esc(c.slug)}" alt="" loading="lazy" decoding="async" /><span>${esc(c.name)}</span></a>`).join("")}</div>
    </section>`).join("");

  const placesHtml = [...placeGroups.entries()].map(([reg, list]) => `
    <section class="toc-group">
      <h3>${esc(reg)} <span class="count">${list.length}</span></h3>
      <div class="toc-links">${list.map((p) => `<a href="/guide/place/${esc(p.slug)}">${esc(p.name)}</a>`).join("")}</div>
    </section>`).join("");

  content().innerHTML = `
    <div class="toc">
      <h1>The Red Book of Westmarch</h1>
      <p class="subtitle">Being a guide to the persons, peoples and places of Middle-earth — written plainly, and correct.</p>
      ${livingBanner}
      ${arenaBanner}
      ${readingBanner}
      ${watchingBanner}
      ${timelineBanner}
      ${featured}
      <div class="home-try" role="search" aria-label="Search the book">
        <h2>…or search for anyone, from Gandalf to Golfimbul —</h2>
      <input id="toc-filter" type="search" class="toc-filter" autocorrect="off" autocapitalize="none" enterkeyhint="search" title="Press / to jump here; Esc clears the filter; ArrowUp/ArrowDown walk the matches; Enter opens the first" aria-keyshortcuts="/ Escape ArrowDown ArrowUp Enter" placeholder="Filter the book — type a name, place or article" aria-label="Filter the book's entries by name" autocomplete="off" spellcheck="false" />
        <p id="toc-filter-status" class="quiet quiet-small" hidden>Nothing in the grouped entries answers that — try a shorter or better-spelled name.</p>
        <p>
          <a href="/guide/character/turin">Túrin</a> ·
          <a href="/guide/character/eowyn">Éowyn</a> ·
          <a href="/guide/character/galadriel">Galadriel</a> ·
          <a href="/guide/character/gollum">Gollum</a> ·
          <a href="/guide/place/moria-gate">the West-gate of Moria</a> ·
          <a href="/guide/place/minas-tirith">Minas Tirith</a> ·
          <a href="/guide/place/lothlorien">Lothlórien</a>
        </p>
        <p><button id="random-btn" class="retry-btn random-btn">📖 Open the book at random</button></p>
        <p class="quiet quiet-small">Spoilers and fates sit behind the lamp above — off until you light it, so nothing is spoiled before its page.</p>
      </div>
      <section class="toc-group">
        <h3>Articles & aids <span class="count">${idx.articles.length}</span></h3>
        <div class="toc-links">${idx.articles.map((a) => `<a href="/guide/article/${esc(a.slug)}">${esc(a.title)}</a>`).join("")}</div>
      </section>
      <div class="index-head"><h2>The whole book, page by page</h2></div>
      ${peopleHtml}
      <div class="index-head"><h2>The lands & the places</h2></div>
      ${placesHtml}
    </div>`;

  $("random-btn").addEventListener("click", async () => {
    const d = await getIndex();
    if (!d) {
      // A failed index fetch used to leave the button a silent no-op: the reader
      // tapped, nothing happened, and the board read as broken. Surface an
      // honest retry cue next to the button instead — created lazily, announced
      // to screen readers, and cleared the moment a pick does land.
      let cue = document.getElementById("random-error");
      if (!cue) {
        cue = document.createElement("p");
        cue.id = "random-error";
        cue.className = "quiet quiet-small";
        cue.setAttribute("role", "status");
        $("random-btn").insertAdjacentElement("afterend", cue);
      }
      cue.hidden = false;
      cue.textContent = "The book's index could not be reached just now — check the connection and open the book again.";
      return;
    }
    const pool = [
      ...d.characters.map((c) => `/guide/character/${c.slug}`),
      ...d.places.map((p) => `/guide/place/${p.slug}`),
      ...d.articles.map((a) => `/guide/article/${a.slug}`),
      "/guide/reading",
      "/guide/watching",
      "/guide/watching-lotr",
      // The same two doors the page's own banners offer (the Timeline and the
      // Riddles/Living Chronicles): the random pick is a stand-in for the
      // reader's own choice, so it should be able to land anywhere the page
      // itself says to go — not only on the three lists above.
      "/guide/verse",
      "/guide/timeline",
    ];
    // The fetch recovered on a retry: the failed-index cue earned its keep
    // and goes away so the board reads clean again.
    const cue = document.getElementById("random-error");
    if (cue) cue.hidden = true;
    const href = pool[Math.floor(Math.random() * pool.length)];
    navigate(href);
  });

  // A live filter over the whole book: the contents page already carries every
  // name in its DOM, so one input (plain addEventListener — no inline handlers,
  // the strict CSP still holds) hides the rows and groups that don't match as
  // the user types, instead of scrolling through hundreds of names. The
  // curated featured rows live outside the .toc-group sections and stay
  // visible, so the filter never buries the start-here doors.
  // Names in the book carry their accented spellings (Túrin, Lothlórien…); a
  // reader who types the unaccented form ("turin") would otherwise find
  // nothing, so the query and each name are both stripped of their diacritics
  // before comparing — the same folding the category keys already do.
  const fold = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // "Did you mean" for a filter miss: a miss on a decent-length query is
  // usually a typo, so score the query against every entry name the book
  // carries (the same diacritic-folded strings the filter compares with) and
  // offer the closest few. Only short queries (≤ 3) skip the doors — there a
  // single letter off is not a typo, just a search.
  // One walk of the entries builds both the names to score and their links:
  // dedupe by folded name so a name carried in two groups keeps one door, and
  // keep the first (topmost) link so the doors open where the reader saw it.
  const entryNames = [];
  const hrefFor = new Map();
  for (const a of content().querySelectorAll(".toc-group .toc-links a")) {
    const n = a.textContent.trim();
    if (!n || hrefFor.has(fold(n))) continue;
    hrefFor.set(fold(n), a.getAttribute("href"));
    entryNames.push(n);
  }
  const lev = (a, b) => {
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  };
  const suggestFor = (q, limit = 3) => {
    const cap = Math.max(2, Math.floor(q.length / 3));
    return [...new Set(
      entryNames
        .map((n) => [lev(q, fold(n)), n])
        .filter(([d]) => d && d <= cap)
        .sort((x, y) => x[0] - y[0])
        .map(([, n]) => n),
    )].slice(0, limit);
  };
  $("toc-filter")?.addEventListener("input", (e) => {
    // Remember the raw query in the tab's own session store so a return to the
    // contents page can restore the narrowed book (see the restore at the end
    // of renderHome): a reader who filtered, opened a page and came back used
    // to find the whole book again and had to retype the name. The raw,
    // un-folded text is kept — the fold is a comparison artefact, not the
    // reader's spelling — and an emptied box clears the key, so a deliberate
    // reset stays reset. Guarded the way the reading guide's open-state store
    // is: a context with no session storage simply filters without
    // remembering, exactly as before.
    try {
      if (e.target.value) sessionStorage.setItem("toc-filter", e.target.value);
      else sessionStorage.removeItem("toc-filter");
    } catch { /* no session storage: filter live, remember nothing */ }
    const q = fold(
       e.target.value
         .replace(/[\u200B-\u200D\uFEFF]/g, "")
         .replace(/^[\u0022\u0027`()[\]{}<>«»“”’]+|[\u0022\u0027`()[\]{}<>«»“”’]+$/g, "")
         .trim()
     );
    let anyVisible = 0;
    for (const sec of content().querySelectorAll(".toc-group")) {
      let visible = 0;
      for (const a of sec.querySelectorAll(".toc-links a")) {
        const show = !q || fold(a.textContent).includes(q);
        a.hidden = !show;
        if (show) visible++;
      }
      sec.hidden = Boolean(q) && visible === 0;
      anyVisible += visible;
    }
    // A filter that hides everything reads as a broken book; say plainly that
    // no entry matched instead of leaving a wall of empty groups. A filter that
    // keeps some rows says nothing at all today: the rows simply vanish and
    // the reader is left guessing whether the book holds one Túrin or twenty.
    // Give the count in the same live region the miss notice uses, so a
    // screen-reader reader hears the book narrowing as well.
    const status = $("toc-filter-status");
    if (status) {
      if (q && anyVisible === 0) {
        status.hidden = false;
        // A miss on a decent-length query is often a typo: offer the closest
        // entries as one-click doors instead of leaving the reader to retype
        // what the book already carries. Every name in the DOM is scored
        // (folded, like the filter itself), so a hit shows even when it sits
        // in a group the filter just hid.
        const doors = suggestFor(q)
          .map((n) => {
            const href = hrefFor.get(fold(n));
            return href ? ` <a href="${esc(href)}">${esc(n)}</a>` : "";
          })
          .join("");
        status.innerHTML =
          "Nothing in the grouped entries answers that — try a shorter or better-spelled name." +
          (doors ? ` Did you mean ${doors}?` : "");
      } else if (q) {
        // The count names the query as the reader typed it — folded queries
        // match unaccented spellings, so the raw text is the one the reader
        // recognises. textContent (not innerHTML) writes it in, so a pasted
        // name carrying markup cannot become part of the page.
        status.hidden = false;
        status.textContent = `${anyVisible} ${anyVisible === 1 ? "entry" : "entries"} match “${e.target.value.trim()}”.`;
      } else {
        status.hidden = true;
        // Clear the line as it goes: the next miss writes its "did you mean"
        // doors into the same slot, and a stale count left behind would sit
        // above them.
        status.textContent = "";
      }
    }
  });
  // The filter's status line — the miss notice and its one-click "did you mean"
  // doors — is written into the DOM after the page has painted, and a slot
  // filled in after load is silent to a screen reader unless it is a live
  // region: a keyboard reader who types a miss or a typo hears nothing and has
  // no cue that doors appeared. Promote the line the same way the arena's
  // prefill promotes its search-status slots (role + aria-live, only when
  // nothing has claimed them), so a miss and its suggestions are heard the
  // moment they land instead of the line going quiet again.
  const tocStatus = $("toc-filter-status");
  if (tocStatus) {
    if (!tocStatus.hasAttribute("role")) tocStatus.setAttribute("role", "status");
    if (!tocStatus.hasAttribute("aria-live")) tocStatus.setAttribute("aria-live", "polite");
  }
  // A reader parked on the filter who typed a miss or a too-narrow query can
  // back out with one well-known key: Escape clears the text and re-shows every
  // row — the same quick-exit shape the night-shift board's narrowed views carry.
  // Clearing the value and dispatching "input" rides the listener above, so the
  // row, group and status-line restore logic runs exactly once, no duplication.
  $("toc-filter")?.addEventListener("keydown", (e) => {
    // ArrowUp/ArrowDown walk the matching rows in place: a keyboard reader who
    // has narrowed the book can step through the visible hits one at a time
    // and open the one they want, without reaching for the mouse. From the
    // filter box itself the walk starts at the first row (or the last on
    // ArrowUp); from a row it moves to the neighbour, wrapping at the ends
    // the way the arena's tape and history rows do. Focus lands on the
    // anchor, so the browser's own Enter opens it.
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const rows = [...content().querySelectorAll(".toc-group:not([hidden]) .toc-links a:not([hidden])")];
      if (!rows.length) return;
      e.preventDefault();
      const idx = rows.indexOf(document.activeElement);
      const next =
        e.key === "ArrowDown"
          ? rows[idx < 0 ? 0 : (idx + 1) % rows.length]
          : rows[idx <= 0 ? rows.length - 1 : idx - 1];
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "nearest" });
      return;
    }
    // Enter opens the first match: a reader who has narrowed the book to a name
    // can go straight to its page from the keyboard instead of hunting for the
    // row with the mouse. With nothing typed, or nothing matching, Enter does
    // nothing — the status line above already says a miss is a miss.
    // An IME composition confirms with Enter too: Enter mid-composition must
    // finish the candidate, not jump the reader to the first page.
    if (e.key === "Enter" && !e.isComposing) {
      // Pasted names smuggle in the same wrapper junk the arena's query
     // normaliser already handles — zero-width spaces, wrapping quotes, parens,
     // brackets or emphasis marks ("`Gandalf`", "(Minas Tirith)") — which would
     // ride into the fold as literal characters and miss every entry. Strip
     // that family on both ends (interior kept, so no legitimate spelling is
     // harmed) before the diacritic fold, so a pasted name filters the book
     // exactly like a typed one.
     const q = fold(
       e.target.value
         .replace(/[\u200B-\u200D\uFEFF]/g, "")
         .replace(/^[\u0022\u0027`()[\]{}<>«»“”‘’]+|[\u0022\u0027`()[\]{}<>«»“”‘’]+$/g, "")
         .trim()
     );
      if (!q) return;
      const first = content().querySelector(".toc-group:not([hidden]) .toc-links a:not([hidden])");
      if (!first) {
        // A miss leaves Enter a dead key: the status line carries "did you
        // mean" doors right where the reader is looking, but Enter never
        // took them. Open the first door instead — the same rescue the
        // header search's Enter gives when the highlighted row is not
        // itself clickable.
        const door = $("toc-filter-status")?.querySelector("a[href^='/guide/']");
        if (door) { e.preventDefault(); navigate(door.getAttribute("href")); }
        return;
      }
      e.preventDefault();
      navigate(first.getAttribute("href"));
      return;
    }
    if (e.key !== "Escape") return;
    e.preventDefault();
    // With nothing typed, Escape hands focus back to the page (as the header
    // search does) so a keyboard reader is never trapped in the filter.
    if (!e.target.value) { e.target.blur(); return; }
    e.target.value = "";
    e.target.dispatchEvent(new Event("input"));
  });
  // That walk is bound to the box itself, so the arrows stop walking the moment
  // focus lands on a row: a keyboard reader's second press falls back to
  // scrolling the page, and the "from a row it moves to the neighbour" promise
  // above never holds. One delegated listener on the contents region carries
  // the same walk from row to row — rows only, so the box keeps its own
  // Enter/Escape and a focused link keeps its native Enter.
  content()?.addEventListener("keydown", (e) => {
    // Escape from a row hands focus back to the filter box: a reader who walked
    // down into the results with the arrows would otherwise have to Shift+Tab
    // back past every visible row to refine the query. The box keeps its own
    // Escape (clear, then blur), so this only answers while focus sits on a
    // row — and a row's own Enter still opens the page as the browser intends.
    if (e.key === "Escape") {
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      const onRow = e.target instanceof Element ? e.target.closest(".toc-links a") : null;
      if (!onRow) return;
      const box = $("toc-filter");
      if (!box) return;
      e.preventDefault();
      box.focus();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const t = e.target instanceof Element ? e.target.closest(".toc-links a") : null;
    if (!t) return;
    const rows = [...content().querySelectorAll(".toc-group:not([hidden]) .toc-links a:not([hidden])")];
    if (!rows.length) return;
    e.preventDefault();
    const idx = rows.indexOf(t);
    const next =
      e.key === "ArrowDown"
        ? rows[idx < 0 ? 0 : (idx + 1) % rows.length]
        : rows[idx <= 0 ? rows.length - 1 : idx - 1];
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest" });
  });
  // The contents page is the book's front door, and the filter is how it is
  // used: narrow hundreds of names to the one being hunted, open its page —
  // and the back button used to hand back the whole book again, query gone,
  // to be retyped from memory. renderHome rebuilds the contents from scratch
  // on every arrival, so restore the query the reader left behind (kept in
  // the tab's own session store by the input listener above) and re-run it
  // through that same listener: the book comes back narrowed, with the
  // live-region count line in step. Focus is deliberately left alone — a
  // back-arrival must never steal the keys — and an empty or missing key
  // arrives exactly as before, the full book. Guarded the way the write is:
  // no session storage, no restore, no error.
  // "/" jumps into the filter from anywhere on the contents page — the one-key
  // way in — without stealing a keystroke from a control the reader is already
  // typing in or interacting with (input, textarea, select, link or button).
  // A ctrl/meta/alt modifier, Shift or a key repeat is left alone so browser and
  // OS shortcuts still win. Delegated, so it survives re-renders.
  content()?.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat) return;
    if (e.target instanceof Element && e.target.closest("input, textarea, select, a, button")) return;
    const box = $("toc-filter");
    if (!box) return;
    e.preventDefault();
    box.focus();
    box.select();
  });

  try {
    const saved = sessionStorage.getItem("toc-filter");
    const box = $("toc-filter");
    if (saved && box) {
      box.value = saved;
      box.dispatchEvent(new Event("input"));
    }
  } catch { /* no session storage: arrive with the full book, as before */ }
}