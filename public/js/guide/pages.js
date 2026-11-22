// ── The three page kinds: a person, a place, an article ───────────────────
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub, breadcrumb } from "./core.js";
||||||| c80437b
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub } from "./core.js";
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, breadcrumb, saveHub } from "./core.js";
||||||| c06022e
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub } from "./core.js";
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub, breadcrumb } from "./core.js";
||||||| c06022e
import { catOf } from "./home.js";

// A breadcrumb trail — the contents page remembers where we are, so a reader
// never has to guess how to get back out. "Contents > Elves & the Half-elven > Lúthien".
let indexCache = null;
async function getIndex() {
  if (indexCache) return indexCache;
  const d = await getJson("/api/guide/index");
  if (!d || failed(d)) return null;
  indexCache = d;
  return d;
}

export async function breadcrumbForCharacter(slug) {
  const idx = await getIndex();
  if (!idx) return "";
  const c = (idx.characters || []).find((x) => x.slug === slug);
  if (!c) return "";
  const cat = catOf(c.species);
  return `<nav class="breadcrumb" aria-label="You are here"><a href="/guide">contents</a> <span class="bc-sep">/</span> <a href="/guide#g=${encodeURIComponent(cat)}">${esc(cat)}</a> <span class="bc-sep">/</span> <span class="bc-current">${esc(c.name)}</span></nav>`;
}
||||||| 883dc17
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub } from "./core.js";
import { content, esc, setTitle, getJson, failed, notFound, errorPanel, paragraphs, deepBlock, REL_GROUPS, relLabel, hubBackLink, saveHub, breadcrumb } from "./core.js";

export async function renderCharacter(slug) {
  const d = await getJson(`/api/guide/character/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) { content().innerHTML = `<p class="quiet">No such character. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  saveHub(`/guide/character/${d.slug}`, d.name);
  const badges = (d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("");
  const disp = (a) => /\p{Lu}/u.test(a);
  // Every name he answers to, up to the eight the books give Aragorn; anyone
  // with fewer simply shows fewer.
  const akas = (d.aliases || []).filter(disp).slice(0, 8);
  const akasLine = akas.length ? `<p class="akas">also called <span>${akas.map(esc).join(" · ")}</span></p>` : "";
  const grouped = REL_GROUPS.map(([title, kinds]) => {
    const rows = (d.relations || []).filter((r) => kinds.includes(r.relation));
    if (!rows.length) return "";
    return `<h3>${title}</h3>` + rows.map((r) =>
      `<div class="rel-row"><span class="rel">${relLabel(r.relation)}</span>` +
      `<span><a href="/guide/character/${r.other}">${esc(r.name)}</a>${r.note ? ` <span class="note">— ${esc(r.note)}</span>` : ""}</span></div>`
    ).join("");
  }).join("");

  // Book-settled duels this character is in
  let bookDuelsHtml = [];
  if (d.bookDuels && d.bookDuels.length) {
    const chips = await Promise.all((d.bookDuels || []).map(async (bd) => {
      const isWinner = bd.winner === d.slug;
      const opponentData = await getJson(`/api/guide/character/${bd.opponent}`);
      const opponentName = opponentData?.name ?? bd.opponent;
      return `<a class="book-duel-chip" href="/arena?a=${d.slug}&b=${bd.opponent}" title="${esc(bd.how)}">
        <span class="book-duel-result ${isWinner ? 'winner' : 'loser'}">${isWinner ? 'won' : 'lost'}</span>
        <span class="book-duel-opponent">${esc(opponentName)}</span>
        <span class="book-duel-src">${esc(bd.src.toUpperCase())}</span>
      </a>`;
    }));
    bookDuelsHtml = chips;
  }

  content().innerHTML = `
    ${breadcrumb("character", d.slug, d.name)}
||||||| 923b40a
||||||| c06022e
    ${await breadcrumbForCharacter(d.slug)}
    <a class="backlink" href="/guide">← contents</a>
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.name)}
    ${hubBackLink()}
    ${breadcrumb(d.name)}
    ${hubBackLink()}
||||||| c80437b
||||||| c80437b
    ${breadcrumb(d.name)}
    <a class="backlink" href="/guide">← contents</a>
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.name)}
    ${hubBackLink()}
    ${breadcrumb("character", d.slug, d.name)}
||||||| 883dc17
    <a class="backlink" href="/guide">← contents</a>
    ${hubBackLink()}
    ${breadcrumb("character", d.slug, d.name)}
    <div class="profile">
||||||| e2331f5
    <div class="profile">
    <main class="profile">
      <div class="plate">
        <img class="portrait" src="/api/portrait/${d.slug}" alt="Portrait of ${esc(d.name)}" loading="lazy" />
        <div class="caption">${esc(d.kind ?? d.species)}</div>
      </div>
      <div>
        <h1>${esc(d.name)} <span class="power-chip" title="effective power in the arena">⚡${Math.round(d.power)}</span></h1>
        ${d.home
          ? `<p class="meta">of <a href="/guide/place/${d.home.slug}">${esc(d.home.name)}</a></p>`
          : `<p class="meta">${esc(d.faction)}</p>`}
        <div class="badges">${badges}</div>
        <div class="desc">${paragraphs(d.desc_html || "")}</div>
        ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
        ${d.bookDuels && d.bookDuels.length ? `<div class="book-duels"><h3>In the books</h3><div class="book-duel-chips">${bookDuelsHtml}</div></div>` : ""}
        <a class="arena-cta" href="/arena?a=${d.slug}">⚔️ settle who would win, in the arena</a>
        ${akasLine}
        ${grouped ? `<div class="rels">${grouped}</div>` : ""}
      </div>
    </main>`;
}

export async function renderPlace(slug) {
  const d = await getJson(`/api/guide/place/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.name) { content().innerHTML = `<p class="quiet">No such place. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.name);
  saveHub(`/guide/place/${slug}`, d.name);
  content().innerHTML = `
    ${breadcrumb("place", slug, d.name)}
||||||| 923b40a
    <a class="backlink" href="/guide">← contents</a>
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.name)}
    ${hubBackLink()}
    ${breadcrumb(d.name)}
    ${hubBackLink()}
||||||| c80437b
||||||| c80437b
    ${breadcrumb(d.name)}
    <a class="backlink" href="/guide">← contents</a>
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.name)}
    ${hubBackLink()}
    ${breadcrumb("place", slug, d.name)}
||||||| 883dc17
    <a class="backlink" href="/guide">← contents</a>
    ${hubBackLink()}
    ${breadcrumb("place", slug, d.name)}
    <div class="place-page article">
||||||| e2331f5
    <div class="place-page article">
    <main class="place-page article">
      <p class="kicker">${esc(d.region || "")}</p>
      <h1>${esc(d.name)}</h1>
      <p class="meta">${esc(d.type || "")}</p>
      <div class="badges">${(d.books || []).map((b) => `<span class="badge book">${esc(b)}</span>`).join("")}</div>
      <div class="desc">${paragraphs(d.desc_html || "")}</div>
      ${deepBlock(d.deep_html ? `<div class="desc">${paragraphs(d.deep_html)}</div>` : "")}
      ${(d.notables && d.notables.length)
        ? `<div class="notables"><h3>In the arena</h3><p class="chips">${d.notables.map((n) => `<a href="/guide/character/${n.slug}">${esc(n.name)} <span class="pw">⚡${n.power}</span></a>`).join("")}</p></div>`
        : ""}
      <a class="arena-cta" href="/arena">⚔️ settle a duel in the arena</a>
    </main>`;
}

export async function renderArticle(slug) {
  const d = await getJson(`/api/guide/article/${slug}`);
  if (failed(d)) return errorPanel("This page");
  if (notFound(d) || !d || !d.title) { content().innerHTML = `<p class="quiet">No such article. <a href="/guide">Contents.</a></p>`; return; }
  setTitle(d.title);
  saveHub(`/guide/article/${slug}`, d.title);
  content().innerHTML = `
    ${breadcrumb("article", slug, d.title)}
    ${hubBackLink()}
||||||| 923b40a
||||||| c80437b
    ${breadcrumb(d.title)}
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.title)}
    ${hubBackLink()}
||||||| c80437b
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb("article", slug, d.title)}
    ${hubBackLink()}
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.title)}
    ${hubBackLink()}
||||||| c06022e
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb(d.title)}
||||||| 883dc17
    <a class="backlink" href="/guide">← contents</a>
    ${breadcrumb("article", slug, d.title)}
    ${hubBackLink()}
    <div class="article">
||||||| e2331f5
    <div class="article">
    <main class="article">
      <p class="kicker">${esc(d.kicker || "")}</p>
      <h1>${esc(d.title)}</h1>
      <div class="body">${d.html}</div>
    </div>`;
}
||||||| e2331f5
    </div>`;
}
    </main>`;
}
