// ── The three page kinds: a person, a place, an article ───────────────────
import { content, esc, setTitle, setDescription, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub } from "./core.js";

// Convert a URL slug from a missing guide route into a readable search query,
// decoding percent-encoding (spaces, accents) before turning separators into spaces.
function slugToQuery(slug) {
  let decoded = slug;
  try { decoded = decodeURIComponent(slug); } catch { /* keep raw slug on malformed escapes */ }
  return decoded.replace(/[-_]+/g, " ").trim();
}

// Each page kind ends with a foot link back to the contents, so a reader who
// finishes a long article or profile can leave it without scrolling to the top.
export async function renderCharacter(slug) {
  const d = await getJson(`/api/guide/character/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) {
    // A dead deep link is not a dead end: the glossary's index covers
    // people, places and words, so offer a pre-filled search door as well
    // as the contents page.
    const q = slugToQuery(slug);
    content().innerHTML = `<p class="quiet">No such character. <a href="/guide">Contents</a> · <a href="/guide/glossary?q=${encodeURIComponent(q)}">search the glossary</a>.</p>`;
    // A dead deep link is a navigation, not a stop: hand the reader the header
    // search pre-filled with the name they wanted, so the suggestions are one
    // keystroke away instead of a second click on a link.
    const _rescue = document.getElementById("search-input");
    if (_rescue) { _rescue.value = q; _rescue.dispatchEvent(new Event("input", { bubbles: true })); _rescue.focus(); }
    return;
  }
  setTitle(d.name);
  setDescription(d.desc_html);
  const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
  const disp = (a) => /\p{Lu}/u.test(a);
  // Every name he answers to, up to the eight the books give Aragorn; anyone
  // with fewer simply shows fewer. When a longer list is hidden, say so in
  // words rather than trailing the line in a silent ellipsis: a reader who
  // knows more names would otherwise assume the guide lost them.
  const allAka = (d.aliases || []).filter(disp);
  const akas = allAka.slice(0, 8);
  const moreAka = allAka.length - akas.length;
  const akasLine = akas.length
    ? `<p class="akas">also called <span>${akas.map(esc).join(" · ")}</span></p>` +
      // The names past the eighth used to hide behind a hover title on a
      // focusable span: a touch reader has no hover at all, and a keyboard or
      // screen-reader reader is not guaranteed to be read the title. A native
      // <details> disclosure opens for every input method and needs no
      // listener, which the strict CSP would otherwise demand. It sits beside
      // the line rather than inside it because <details> is flow content and
      // may not nest in <p>.
      (moreAka
        ? `<details class="more-aka"><summary class="quiet">and ${moreAka} more</summary>` +
          `<p class="akas"><span>${allAka.slice(8).map(esc).join(" · ")}</span></p></details>`
        : "")
    : "";
  const grouped = REL_GROUPS.map(([title, kinds]) => {
    let rows = (d.relations || []).filter((r) => kinds.includes(r.relation));
    // A spouse the books record only by implication — a named child, no named
    // wife or husband — still gets its section, saying so.
    if (!rows.length && title === "Spouse" && d.spouse_unknown) {
      rows = [{ other: "", name: "unknown", relation: "spouse", note_html: "" }];
    }
    if (!rows.length) return "";
    return `<h2>${title}</h2>` + rows.map((r) =>
      r.other
        ? `<div class="rel-row"><span class="rel">${relLabel(r.relation)}</span>` +
          `<span><a href="/guide/character/${r.other}">${esc(r.name)}</a>${r.note_html ? ` <span class="note">— ${r.note_html}</span>` : ""}</span></div>`
        : `<div class="rel-row"><span class="rel">${relLabel(r.relation)}</span><span>${esc(r.name)}</span></div>`
    ).join("");
  }).join("");
  // The bane — how this person died — only when the books record a death.
  const bane = d.bane_html
    ? `<h2>Bane</h2><div class="rel-row"><span class="rel">died</span><span>${d.bane_html}</span></div>`
    : "";

  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    ${hubBackLink()}
    <div class="profile">
      <div class="plate">
        <!-- The plate is the first thing a reader sees on a profile, so it must
             not wait for lazy-load scheduling: "lazy" let the browser defer
             the hero image until after layout, leaving a blank plate that
             popped in a moment later. Eager + high priority fetches it with
             the page itself. -->
        <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" loading="eager" fetchpriority="high" />
        <div class="caption">${esc(d.kind ?? d.species)}</div>
      </div>
      <div>
        <h1>${esc(d.name)}</h1>
        ${d.home
          ? `<p class="meta">of <a href="/guide/place/${d.home.slug}">${esc(d.home.name)}</a></p>`
          : `<p class="meta">${esc(d.faction)}</p>`}
        <div class="badges">${badges}</div>
        <div class="desc">${paragraphs(d.desc_html || "")}</div>
        ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
        ${d.duellable === false
        ? `<p class="hint">No duel record — the books never showed their strength, so the arena offers no verdict. <a href="/arena">Pick two fighters in the arena</a>.</p>`
        : `<a class="arena-cta" href="/arena?a=${d.slug}">⚔️ settle who would win, in the arena</a>`}
        ${akasLine}
        ${grouped || bane ? `<div class="rels">${grouped}${bane}</div>` : ""}
      </div>
    </div>
    <!-- The hub door repeats at the foot: a reader who finishes a long profile
         has scrolled the head link out of sight, and without it the only road
         back the way they came is a scroll to the top or the browser's Back. -->
    <p class="foot-back quiet"><a class="backlink" href="/guide">← back to contents</a>${hubBackLink() ? ` · ${hubBackLink()}` : ""}</p>`;
}

export async function renderPlace(slug) {
  const d = await getJson(`/api/guide/place/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) {
    const q = slugToQuery(slug);
    content().innerHTML = `<p class="quiet">No such place. <a href="/guide">Contents</a> · <a href="/guide/glossary?q=${encodeURIComponent(q)}">search the glossary</a>.</p>`;
    // Same rescue as the character dead end: pre-fill the header search so the
    // reader gets live suggestions for the place they meant.
    const _rescuePlace = document.getElementById("search-input");
    if (_rescuePlace) { _rescuePlace.value = q; _rescuePlace.dispatchEvent(new Event("input", { bubbles: true })); _rescuePlace.focus(); }
    return;
  }
  setTitle(d.name);
  setDescription(d.desc_html);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    ${hubBackLink()}
    <div class="place-page article">
      <p class="kicker">${esc(d.region || "")}</p>
      <h1>${esc(d.name)}</h1>
      <p class="meta">${esc(d.type || "")}</p>
      <div class="badges">${(d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("")}</div>
      <div class="desc">${paragraphs(d.desc_html || "")}</div>
      ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
      ${(d.notables && d.notables.length)
        ? `<div class="notables"><h2>In the arena</h2><p class="chips">${d.notables.map((n) => {
          // The chip's power mark printed the roster's raw value: an unrounded
          // float read "⚡87.23456" beside the name, and a row whose power is
          // missing or non-numeric read "⚡NaN" — a broken label next to the
          // warrior it names. Print one decimal, the shape the arena's ladder
          // already shows, and drop the mark entirely when there is no usable
          // number so the chip stays a clean name.
          const pwNum = n.power == null || n.power === "" ? NaN : Number(n.power);
          const pw = Number.isFinite(pwNum) ? pwNum.toFixed(1) : "";
          return `<a href="/guide/character/${n.slug}">${esc(n.name)}${pw ? ` <span class="pw">⚡${pw}</span>` : ""}</a>`;
        }).join("")}</p></div>`
        : ""}
      <a class="arena-cta" href="${(d.notables && d.notables.length) ? `/arena?a=${d.notables[0].slug}` : "/arena"}">⚔️ settle a duel in the arena${(d.notables && d.notables.length) ? ` — ${esc(d.notables[0].name)} is waiting in the first corner` : ""}</a><!-- A place with two or more locals sent the reader to the arena with one corner filled and the other to be retyped by hand. Offer the obvious pairing as a second door: the two strongest notables, both named and both pre-filled, so a reader who came to see who would win at this place gets a verdict in one tap. -->${(d.notables && d.notables.length > 1 && d.notables[1].slug !== d.notables[0].slug) ? `<a class="arena-cta" href="/arena?a=${d.notables[0].slug}&amp;b=${d.notables[1].slug}">⚔️ or pit ${esc(d.notables[0].name)} against ${esc(d.notables[1].name)} — both already in their corners</a>` : ""}
    </div>
    <!-- Same foot door as the profile pages: a place page can be long, so the
         head's "back to ..." link is out of sight by the time the reader
         reaches the bottom. -->
    <p class="foot-back quiet"><a class="backlink" href="/guide">← back to contents</a>${hubBackLink() ? ` · ${hubBackLink()}` : ""}</p>`;
}

export async function renderArticle(slug) {
  const d = await getJson(`/api/guide/article/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.title) {
    const q = slugToQuery(slug);
    content().innerHTML = `<p class="quiet">No such article. <a href="/guide">Contents</a> · <a href="/guide/glossary?q=${encodeURIComponent(q)}">search the glossary</a>.</p>`;
    // Same rescue as the character and place dead ends: pre-fill the header
    // search so the reader gets live suggestions for the article they meant.
    const _rescueArticle = document.getElementById("search-input");
    if (_rescueArticle) { _rescueArticle.value = q; _rescueArticle.dispatchEvent(new Event("input", { bubbles: true })); _rescueArticle.focus(); }
    return;
  }
  setTitle(d.title);
  setDescription(d.html);
  // An article reached from a hub (the Glossary, the contents page) owes its
  // reader the same "back to ..." door the person and place pages already
  // give: without it, the only road back from an article is the browser's own
  // Back button or the contents page. Read the incoming hub BEFORE this page
  // writes itself over it - calling hubBackLink() after saveHub() would print
  // a link back to the very page it sits on.
  const back = hubBackLink();
  saveHub(`/guide/article/${slug}`, d.title);
  content().innerHTML = `
    <a class="backlink" href="/guide">← contents</a>
    ${back}
    <div class="article">
      <p class="kicker">${esc(d.kicker || "")}</p>
      <h1>${esc(d.title)}</h1>
      <div class="body">${d.html}</div>
    </div>
    <!-- The hub door the head already prints, repeated at the foot for the
         reader who finished the article: back is the hub read BEFORE this
         page saved itself over it, so the foot points where they came from
         and never back to the article they are reading. -->
    <p class="foot-back quiet"><a class="backlink" href="/guide">← back to contents</a>${back ? ` · ${back}` : ""}</p>`;
}
