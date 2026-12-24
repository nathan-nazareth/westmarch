// ── Fuzzy search — the same scoring as the server (src/domain/matcher.ts) ──
// Exact > prefix > whole word > substring > Levenshtein similarity.
import { clean, normalize, store } from "./core.js";

const WORD_SPLIT_RE = /[^a-z0-9]+/;
/** The multi-word path's stopword list is a module constant, not
 *  literals written inside scoreTokens: an ES regex literal is re-created every
 *  time it is evaluated, and the scorer runs once per fighter (and once more
 *  per word of a multi-word query) on every keystroke — so a burst of typing
 *  rebuilt the same two patterns a few hundred times per character. Building
 *  them once at load keeps the box's keystroke-to-list latency flat. The
 *  stopword list itself is documented at its use site below. */
// "v" is the bare-letter joiner ("Gandalf v Sauron", the recap or
// chess-notation style): unlike "vs" it is not scoreless — a one-letter word
// still rides the prefix tier, so kept, it hands Varda, Vairë and every other
// V-name an 85 and pushes them into the results of a paste whose intended
// fighters are only the two names around it. Dropped with the other joiners at
// the use site below.
const STOP_RE = /^(the|a|an|v|de|la|les|van|el|los|of|and|or|vs|versus|against)$/;
/** Shared scratch rows for Levenshtein distance; one pair avoids O(n²) per-row
 *  heap allocation during every keystroke so a burst of typing pays only the
 *  growth cost once and reuses the backing buffer after that. */
let levPrev = null;
let levCur = null;

function lev(a, b, limit = Infinity) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  // Grow the scratch rows only when they first become too small, never shrink.
  // A single pair shared across all calls is safe here because the arena runs
  // on one JS thread and never inspects a prior result after overwriting it.
  if (!levPrev || levPrev.length < n + 1) {
    levPrev = new Int32Array(Math.max(n + 2, 64));
    levCur = new Int32Array(Math.max(n + 2, 64));
  }
  for (let i = 0; i <= n; i++) levPrev[i] = i;
  for (let i = 1; i <= m; i++) {
    levCur[0] = i;
    const ai = a.charCodeAt(i - 1);
    let rowMin = i;
    for (let j = 1; j <= n; j++) {
      const v = Math.min(
        levPrev[j] + 1,
        levCur[j - 1] + 1,
        levPrev[j - 1] + (ai === b.charCodeAt(j - 1) ? 0 : 1),
      );
      levCur[j] = v;
      if (v < rowMin) rowMin = v;
    }
    // Exact cutoff. dp[i][j] >= dp[i-1][j] for every j, so a row minimum can
    // never decrease as i grows: once a whole row is past limit the final
    // distance is guaranteed to be past it too and the remaining rows are pure
    // waste. limit + 1 keeps every caller that thresholds on the distance
    // byte-identical while a keystroke burst stops paying the full O(m*n) fill
    // for the distant pairs that make up most of the roster.
    if (rowMin > limit) return limit + 1;
    // Swap references — zero allocation, no memcpy.
    const t = levPrev; levPrev = levCur; levCur = t;
  }
  return levPrev[n];
}

// Per-fighter token shape: { tokens, ctokens, cwords } — see buildFighterTokens.

/** Per-fighter tokens cached at boot so a keystroke only walks maps/arrays.
 * The arena scores every visible name on every typo; rebuilding split words and
 * running clean/replace per fighter per event would otherwise dominate the
 * time between paint frames. A WeakMap keeps the entries tied to roster object
 * identity and auto-collects when a reseed replaces the old snapshot. */
const fighterTokenCache = new WeakMap();

/** Build and cache the token shape for one roster entry in one pass. */
function buildFighterTokens(c) {
  const raw = [c.name_norm, ...(c.aliases_norm || "").split(",")]
    .map((t) => t.trim())
    .filter(Boolean);
  // One pass each for clean and split: no double scan, no wasted allocation.
  const tokens = raw.map((t) => clean(t));
  // Lowercase the pre-split word list so the whole-word tier (score 80) fires
  // case-insensitively: queries arrive normalized while raw names carry case
  // ("Gandalf the Grey"), and without this the 80-point tier silently skipped
  // every camel/initial-cased word and demoted whole-word hits to substring.
  const cwords = raw.map((t) => clean(t).split(WORD_SPLIT_RE));
  return { tokens, ctokens: tokens, cwords };
}

function scoreTokens(tokens, ctokens, cwords, qn, query = qn) {
  const qc = clean(qn);
  if (!qc) return 0;
  let best = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tc = ctokens[i];
    if (!tc) continue;
    let s = 0;
    if (tc === qc) {
      s = 100;
    } else if (tc.startsWith(qc)) {
      s = 85;
    } else if (cwords[i].includes(qc)) {
      // Pre-split word list avoids recompiling the regex on every match attempt.
      // Compare against the cleaned query rather than the raw normalised one:
      // the word list is built from cleaned, split tokens, so a query still
      // carrying stray punctuation ("Gandalf," / "Gandalf?") could never equal
      // a word and silently fell from the whole-word tier to the weaker
      // substring tier — letting a name that merely contains the string
      // outrank the warrior whose name is that word.
      s = 80;
    } else if (qc.length >= 2 && tc.includes(qc)) {
      s = 70;
    } else if (qc.length >= 3) {
      // Length-diff prune mirrors the server-side scorer so distant pairs skip
      // the O(m·n) edit-work entirely and fall through without paying it.
      const maxLen = Math.max(qc.length, tc.length);
      if (Math.abs(qc.length - tc.length) <= maxLen * 0.45) {
        const sim = 1 - lev(qc, tc, Math.floor(maxLen * 0.45)) / maxLen;
        if (sim >= 0.55) s = Math.round(sim * 60);
      }
    }
    if (s > best) best = s;
    // Perfect exact hit dominates any other token and any multi-word average,
    // so stop scanning immediately instead of visiting the remaining entries.
    if (best === 100) break;
  }

  // Multi-word queries score each word independently against the same token set
  // and keep the strongest signal: an average when every word matches, or the
  // peak score when only some do (so e.g. "sauron m" still returns Sauron).
  // A stopword article rides in with pasted or typed names ("gandalf the
  // grey"): "the" matches dozens of unrelated tokens and drags the
  // every-word average down, demoting the real name. Drop stopword words and
  // score on the name-bearing words alone; only real words (length >= 2) are
  // kept, so a stopword-only query still degrades to the single-word tier.
  // "of" is dropped too: many roster aliases carry it as a link ("Feanor of the Noldor"),
  // and as a bare word it matches no name, only dragging a multi-word average down. "vs" and "and" are pasted-in joiners ("Gandalf vs Sauron" or "Sauron and Mordor" copied out of a recap): no roster name or alias spells itself as one of these, so they score nothing but dilute the every-word average of the names that match.
  // "versus" is the spelled-out form of the same pasted-in joiner ("Gandalf
  // versus Sauron" copied out of a recap or a forum post): no roster name or
  // alias uses it as a word, so keeping it would only drag the every-word
  // average of the names that do match down toward nothing.
  // Stopwords live in the module-level STOP_RE (built once at load).
      // Split on every run of non-alphanumerics, not on whitespace alone: a pasted
    // “Gandalf,Sauron” or “Gandalf-the-Grey” arrives as ONE whitespace-word
    // with the joiner glued on, so the single-word tiers above compare
    // “gandalfsauron” against every token and find nothing — the names the
    // reader actually pasted fall into the near-miss list instead of the
    // results. Splitting with the same WORD_SPLIT_RE that built the token
    // word list hands each pasted fragment to the per-word scoring below,
    // so a glued-together paste ranks like the spaced one. This can only
    // raise a score: the unsplit query already scored its own tier into
    // best above and the multi-word path merges through Math.max, so
    // nothing that matched before can rank lower now. A client-side
    // convenience over the server matcher, which keeps its own copy.
  const frags = String(query)
    .split(WORD_SPLIT_RE)
    .map(clean)
    .filter(Boolean);
  const words = frags.filter((w) => !STOP_RE.test(w));
  // A query holding one real name plus only joiners ("gandalf v", "the
  // gandalf", "vs sauron" - the finished half of a "name vs name" paste,
  // or a stopword typed ahead of the name) used to lose the word-by-word
  // scoring entirely: the stopword pass left a single word, the gate below
  // stayed false, and the whole glued string scored at best a weak
  // similarity on the single-word tiers - so a fighter the reader had
  // completely typed surfaced only through the near-miss fallback, below
  // the cut. When a stopword was dropped but a real word survives, score
  // that surviving word through the same machinery so the name lands as a
  // direct hit. The merge is Math.max, so nothing that already matched can
  // rank lower, and the surviving-word call cannot recurse: its own query
  // is one clean word with nothing left to drop.
  if (words.length > 1 || (words.length === 1 && frags.length > words.length)) {
    const scores = words.map((word) => scoreTokens(tokens, ctokens, cwords, word));
    if (scores.every((sc) => sc > 0)) {
      const avg = scores.reduce((sum, sc) => sum + sc, 0) / scores.length;
      best = Math.max(best, Math.round(avg));
    } else {
      // Spread stays inside a small fixed-size array; no heap allocation per call.
      let mx = 0;
      for (let k = 0; k < scores.length; k++) if (scores[k] > mx) mx = scores[k];
      best = Math.max(best, mx);
    }
  }
  return best;
}

// Deduplicate a result list by display name: some fighters occupy more than
// one roster row (or two near-miss candidates can share a spelling), and
// showing the same name twice reads as a bug. Keep the first (highest-ranked)
// occurrence of each name. No-op when every name is already unique. The key is
// lowercased so case-variant rows of one name (e.g. a "Melkor" alias row vs.
// the canonical one) collapse together instead of crowding out a distinct
// warrior from the top-20.
function dedupeByName(rows) {
  const out = [];
  const idxByName = new Map();
  for (const c of rows) {
    const key = c.name.toLowerCase();
    const idx = idxByName.get(key);
    if (idx === undefined) {
      idxByName.set(key, out.length);
      out.push(c);
      continue;
    }
    // Two roster rows can share one display name (a prime vs. a diminished
    // form, or an alias row for a non-duellable Vala): keep the first
    // position, but swap in the duellable twin so a non-duellable entry
    // never crowds out a warrior who can actually step into the arena.
    if (out[idx].duellable === false && c.duellable !== false) out[idx] = c;
  }
  return out;
}

// A warrior with no duel record (folk of the Red Book) carries no power:
// rank them at -Infinity so every sort that ties on power falls through to
// the name tiebreak instead of comparing `undefined` (NaN — an inconsistent,
// near-random order). The browse list then shows record-bearing warriors by
// strength, with the unrecorded sinking to the bottom in name order.
const rankPower = (c) => (c.duellable === false ? -Infinity : c.power || 0);

// excludeSlug drops the warrior already standing on the other side of the
// duel — a fighter cannot be matched against themselves.
// One query normaliser shared by searchRoster and topScore, so the browse list
// and the auto-pick gate always read the same query the same way. Tolerates an
// unset query (e.g. an empty input restored from history). Trims stray spaces
// (common after pasting a name), strips wrapping quotes, and strips sentence
// punctuation at either end: "Gandalf?" or a comma-led paste like ", Gandalf"
// both find Gandalf instead of dropping to the near-miss list.
// Pasted text sometimes arrives with its HTML entities still encoded — a name
// copied out of a page source, a raw forum quote or a plain-text digest spells
// the fighter "F&euml;anor" or pads it with "&#160;" instead of the real
// characters. clean() has no notion of entities: the "&euml;" rides through as
// token glue, "f&euml;anor" never reaches the exact or prefix tiers, and the
// paste surfaces only as one 85-point "f" prefix hit among every other F-name.
// Decode entities up front through a detached textarea — the browser's own
// entity table, so named (&euml;), decimal (&#235;) and hex (&#xEB;) forms all
// resolve — and the paste then flows through the rest of the pipeline shaped
// exactly like a typed name. The box is created once, off-document: innerHTML
// on a detached textarea never executes anything, only well-formed "&…;" runs
// decode, and a bare "&" in "Gandalf & Sauron" passes through untouched.
// Skipped entirely when the query holds no "&" (or when no document exists,
// e.g. the module imported outside the page), so an ordinary keystroke never
// pays the round-trip.
let entityBox = null;
function decodeEntities(s) {
  if (!s.includes("&") || typeof document === "undefined") return s;
  if (!entityBox) entityBox = document.createElement("textarea");
  entityBox.innerHTML = s;
  return entityBox.value;
}

function normaliseQuery(q) {
  return normalize(
    decodeEntities(String(q ?? ""))
      .trim()
      // A name copied out of a wiki page, a slug-style source or a filename
      // arrives with underscores standing in for spaces — "Gandalf_the_Grey".
      // No roster name spells itself with an underscore, so the scorer's
      // clean() glued the words into one unmatchable token and the paste fell
      // through to the near-miss list. Restore the spaces up front so an
      // underscored paste searches exactly like the typed name.
      // A slug copied out of a URL uses hyphens for spaces too —
      // "gandalf-the-grey". No roster name spells itself with a hyphen, so
      // the underscore fix above is widened to hyphens: a hyphenated paste
      // now searches exactly like the typed name.
      .replace(/[_-]+/g, " ")
      // A name copied out of a markdown source, a chat message or a wiki edit
      // box arrives wrapped in emphasis markers — "*Gandalf*", "**Sauron**",
      // "`Gandalf the Grey`" or "~~Gandalf~~". No roster name or alias spells
      // itself with an asterisk, backtick or tilde, so the marker rode into the
      // scorer as token glue and the paste fell through to the near-miss list.
      // Turn a run of them into a space — never delete, so "Gandalf*the*Grey"
      // stays three words instead of gluing into one unmatchable token — and
      // trim the space an edge marker leaves behind, so an emphasised paste
      // searches exactly like the typed name. It only removes characters no
      // fighter carries, so nothing that matched before can rank lower now.
      .replace(/[*`~]+/g, " ")
      .trim()
      // A name copied out of a markdown source arrives wrapped in link syntax —
      // "[Gandalf](/guide/gandalf)" or a bare "[Gandalf]" — which the wrapper
      // edge-strips below would mangle into a glued, unmatchable token ("gandalf](…").
      // Unwrap any link to its label text up front so the paste reaches the scorer
      // shaped exactly like a typed name. Interior text is kept, so a genuine
      // bracketed spelling is never harmed.
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      // A name copied out of a sentence drags its possessive along — "Gandalf's"
      // or the typographic "Gandalf’s". No fighter name or alias ends in "'s",
      // so without this the query reaches the scorer as one garbled token and
      // falls through to the near-miss list. Strip a trailing possessive here
      // (straight and curly apostrophe alike) so a possessive paste finds its
      // fighter exactly like a typed name does.
      .replace(/['’]s$/i, "")
      // Pasted text (PDFs, rich editors, copy from web pages) smuggles in
      // zero-width characters — ZWSP, ZWNJ, ZWJ, BOM — that are invisible in
      // the input box yet sit between letters and shred the query into
      // unmatchable fragments. The scorer's clean() only strips them at token
      // boundaries, so "gan\u200Bdalf" still reaches the scorer garbled.
      // Remove them here so pasted names match exactly like typed ones.
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      // Pasted names copied out of wiki or glossary pages can carry soft
      // hyphens ("\u00AD") at the editor's word-break points: an invisible
      // character the input box never shows, but the scorer's clean() keeps
      // inside tokens, so "Gandalf\u00AD" would fall out of the exact and
      // prefix tiers into the near-miss list. Strip it with the other
      // invisible smugglers so a pasted name matches exactly like a typed one.
      .replace(/\u00AD/g, "")
      // Pasted names sometimes arrive wrapped in parentheses — "(Gandalf)" or
      // "Gandalf (the Grey)" — a wiki or citation artifact. No roster name
      // spells itself with parentheses, so unwrap a leading or trailing
      // wrapper and let the enclosed name reach the scorer shaped exactly
      // like a typed name, instead of falling to the near-miss list.
      .replace(/^\(+/g, "").replace(/\)+$/g, "")
      // Pasted text from the reading guides (or any formatted source) wraps
      // names in typographic quotes — “Gandalf” — which the ASCII strip above
      // never matches: the whole quoted string then falls through to the
      // near-miss path as one garbled token. Strip the curly family too, on
      // either end, so a quoted paste finds its fighter like a typed one.
      // Pasted names sometimes arrive wrapped in parentheses, brackets or
      // braces — "(Gandalf)", "[Sauron]" — straight from a glossary, a
      // footnote, or a copied list entry. The quote strips above never
      // matched them, so the wrapper chars rode into the scorer as token
      // glue and demoted the hit to the near-miss path. Strip the same
      // wrapper family on either end so a wrapped paste finds its fighter
      // exactly like a typed name does; interior wrappers stay, so no
      // legitimate spelling is harmed.
      // Pasted names copied from a list, bullet or footnote arrive wrapped in
      // dashes — "- Gandalf", "—Sauron—" (en- and em-dash alike) — which none
      // of the wrapper strips above matched: the bullet character rode into
      // the scorer as token glue and demoted the clean hit to the near-miss
      // list. Strip the dash family on either end too, so a bulleted paste
      // finds its fighter exactly like a typed name; no fighter name begins
      // or ends in a dash, so interior hyphens (if any ever exist) are safe.
      .replace(/^[\u0022\u0027`()\[\]{}<>\u002D\u2013\u2014]+|[\u0022\u0027`()\[\]{}<>\u002D\u2013\u2014]+$/g, "")
      .replace(/^[\u201C\u201D\u2018\u2019\u201E\u201F\u00AB\u00BB]+|[\u201C\u201D\u2018\u2019\u201E\u201F\u00AB\u00BB]+$/g, "")
      // Pasted names copied from markdown or rich-text sources can arrive wrapped
      // in emphasis markers — "*Gandalf*", "**Gandalf**", "_Gandalf_", `Gandalf` —
      // which none of the wrapper strips above matched: the markers rode into the
      // scorer as stray leading/trailing characters and demoted a clean hit to
      // the near-miss list. Strip the same marker family on either end, interior
      // markers kept, so an emphasized paste finds its fighter like a typed one.
      .replace(/^[*_`~]+|[*_`~]+$/g, "")
      // Pasted names shared from chat-style sources can lead or trail an
      // "@" mention marker ("@gandalf") that no fighter spelling starts or
      // ends with: strip it on either end, interior kept, so a mention paste
      // finds its fighter like a typed one does.
      .replace(/^[?!.,;:@\-–—_]+/, "")
      .replace(/[?!.,;:@\-–—_]+$/, "")
       // Pasted names copied from a numbered list carry the enumerator
       // along - "3. Gandalf" out of a reading-guide bullet, "2) Sauron"
       // from a copied glossary entry. No roster name begins with a
       // numeral, so strip a leading number plus its list separator
       // (a dot or closing paren, with any spaces after it). Interior
       // numerals stay, so a "Gandalf II" paste keeps its own spelling,
       // and a bare leading digit with no separator is left alone.
       .replace(/^\d+\s*[.)]\s*/, "")
      // Pasted and shared names often carry joining hyphens or dashes
      // ("gandalf-the-grey", a dash-trailing "Fëanor—"): strip them on
      // either end so the query reaches the scorer as a clean word run,
      // like a typed one. Interior hyphens stay — a hyphenated alias still
      // matches on its own exact spelling.
      // Ellipses are stray punctuation no fighter name ever contains — a
      // trailing "gandalf…", a leading "…gandalf", or a mid-name truncation
      // paste like "gandalf… the grey" all shred the query into unmatchable
      // fragments if the "…" survives as a real token. Strip every run, not
      // just the ends, so a truncated name pasted from a sentence still finds
      // its fighter instead of falling through to the near-miss path.
      .replace(/\u2026+/g, "")
      // Pasted names copied out of a two-line caption, a table cell or a
      // rich-text card can carry a line break in the middle of the name —
      // "Gandalf\nthe Grey" or "Gandalf \n the Grey". The whitespace-collapse
      // below joins the half-tokens into one multi-word query, and the
      // multi-word scorer's every-word-must-match average then demotes a
      // clean hit: the bare "the" matches nothing and drags the mean down
      // while the stray space survives as a token. A newline (or other
      // non-space whitespace) is a join, not a word, so it glues the run
      // together instead — the space-collapse step still tidies the result.
      .replace(/[\u00A0\u2000-\u200A\u2028\u2029\u3000]+/g, "")
      // Stripping ellipses and edge punctuation can leave doubled or ragged
      // spaces inside a pasted name ("gandalf  the grey"); collapse all runs
      // of whitespace to single spaces so a pasted query reaches the scorer
      // shaped exactly like a typed one.
      .replace(/\s+/g, " ")
      // Pasted duel lines ("Gandalf vs Sauron") drag the opponent's name
      // across the joiner; cut everything from a "vs" on so the first
      // fighter reaches the scorer on its own instead of as one garbled
      // multi-word query that scores both halves weakly.
      .replace(/\s+vs\b.*$/i, "")
     // A pasted duel line can join the two names with a bare "v", "against",
     // or "and" instead of "vs" — the same joiner habit; cut from that
     // joiner on so the first fighter reaches the scorer on its own exactly
     // like the "vs" case. No fighter name carries a standalone v/against/and
     // word, so a legitimate multi-word query is never cut.
     .replace(/\s+(?:v|versus|against|and|or)\b.*$/i, "")
     // Names copied out of numbered or bulleted lists ("1. Gandalf", "• Sauron",
     // "– Aragorn") carry the list marker, and no fighter spelling starts with a
     // digit or bullet, so strip the marker and its following space: a list-item
     // paste then reaches the scorer shaped exactly like a typed name.
     .replace(/^\d+\s*[.)]\s+/, "")
     .replace(/^[\u2022\u25CF\u2013\u2014]+\s+/, "")
    // A possessive is the commonest way a plain name arrives garbled — typed
    // ("Gandalf's") or pasted from the guides ("Húrin’s"). The scorer's clean()
    // keeps the bare "s", so the query token becomes "gandalfs" and drops out
    // of the exact and prefix tiers into a weak ~53-point fuzzy hit, which is
    // exactly the sort of near miss the auto-pick gate refuses to adopt. Strip a
    // trailing possessive on every word (singular "'s" and plural "s'", straight
    // or typographic) so the name matches as if it had been typed without it.
    // A fighter whose own name ended in "'s" would only fall from exact to a
    // prefix hit (85), so nothing can disappear from the results.
    .replace(/['\u2019]s(?=\s|$)/g, "")
    .replace(/s['\u2019](?=\s|$)/g, "")
    // A pasted or dictated name sometimes arrives wearing an article —
    // “the White Council”, “a Balrog” — and the bare article word scores
    // nothing against any fighter, dragging the whole query down the
    // near-miss path. Drop a leading “the ” / “a ” / “an ” (word boundary:
    // the next character must be whitespace, so “Amon” and “Anar” are
    // untouched) so an article-wrapped paste matches exactly like the bare
    // name. Only position 0 is stripped, so an interior article — “the Grey”
    // in “Gandalf the Grey” — is never touched.
    .replace(/^(?:the|an|a)(?=\s)/i, "")
  );
}

export function searchRoster(q, excludeSlug) {
  const qn = normaliseQuery(q);
  if (!store.searchIndex) return [];
  // An empty query is the top-powers browse. A lone character falls through
  // to the scoring path instead: the prefix tier (85) surfaces every name
  // starting with that letter, so typing "g" lists the G-fighters rather than
  // the whole top-20 board. The substring and Levenshtein tiers are length-
  // gated (>= 2 / >= 3) so a 1-char query can never adopt a near-miss here —
  // and topScore keeps its <= 1 gate, so an auto-pick still treats a lone
  // character as a browse, not a name lookup.
  if (!qn) {
    // The arena's browse list only holds warriors who can actually step into
    // the duel: non-duellable Red Book folk sink to the bottom of this sort
    // (rankPower -Infinity) yet still occupy top-20 slots, crowding out
    // pickable fighters. Drop them so all 20 slots are actionable picks.
    // The no-hit near-miss paths below keep them: their "Red Book" links are
    // a feature of the miss line, not of the browse result.
    // Dedupe first, cap after: slicing to 20 before dedupe lets two rows that
    // share one display name crowd out a warrior the user would otherwise see.
    return dedupeByName(
      store.searchIndex
        .filter((c) => c.slug !== excludeSlug && c.duellable !== false)
        .sort(
          (a, b) =>
            rankPower(b) - rankPower(a) ||
            a.name.localeCompare(b.name) ||
            a.slug.localeCompare(b.slug),
        ),
    ).slice(0, 20);
  }
  const hits = dedupeByName(
    store.searchIndex
      .filter((c) => c.slug !== excludeSlug)
      .map((c) => ({ c, score: scoreTokens(c.tokens, c.ctokens, c.cwords, qn) }))
      .filter((x) => x.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          rankPower(b.c) - rankPower(a.c) ||
          a.c.name.localeCompare(b.c.name) ||
          a.c.slug.localeCompare(b.c.slug),
      )
      .map((x) => x.c),
  ).slice(0, 20);
  if (hits.length) return hits;
  // No match: surface near-miss candidates (stray typos) so the box never
  // reads blank. A query with no plausible near miss (e.g. pure gibberish)
  // falls back to the closest few names rather than showing far-off ones.
  // Short queries (2–3 chars) only allow a single-edit near miss: two edits on
  // such a short string reaches almost any name, so a loose cap floods the box
  // with wrong fighters instead of a tight, plausible suggestion list. From 4
  // chars on, a two-edit cap lets prefix truncations ("goll" → Gollum, "saur"
  // → Sauron) surface as near misses instead of falling through to the generic
  // "closest few" fallback.
  const cap = qn.length >= 4 ? Math.max(2, Math.round(qn.length * 0.5)) : 1;
  const candidates = store.searchIndex
    .filter((c) => c.slug !== excludeSlug)
    .map((c) => {
      const ts = c.ctokens.filter(Boolean);
      // Walk the tokens in-place instead of map+spread: avoids an intermediate
      // array allocation per fighter and the spread-argument call that would
      // overflow the stack for a fighter carrying many aliases.
      let d = qn.length;
      if (ts.length) {
        let min = Infinity;
        for (const t of ts) {
          // Edit distance between two strings is at least the difference of
          // their lengths: a token that far out of reach of the cap can never
          // enter the near-miss list, so skip its O(m·n) edit work entirely
          // and the box stays snappy through a burst of typos.
          if (Math.abs(t.length - qn.length) > cap) continue;
          const v = lev(t, qn);
          if (v < min) min = v;
        }
        // Every token was length-pruned: the fighter cannot reach the
        // near-miss list, and the sentinel places it just past the cut for
        // the "closest few" fallback's sort tiebreakers.
        d = min === Infinity ? cap + 1 : min;
      }
      return { c, d };
    });
  // Dedupe the candidate set by display name before slicing so two roster rows
  // that share one name cannot crowd out a distinct warrior from the top-10 —
  // the same guard the browse path applies (dedupe first, cap after). Keep the
  // lower-distance occurrence when a name has two forms.
  const uniqueCands = [];
  {
    // seenName maps a display name to its position in uniqueCands so a later,
    // closer row for the same name can replace the earlier one in place instead
    // of appending a second entry. Case-insensitive key mirrors dedupeByName:
    // two case-variant rows of one name cannot both survive the near-miss
    // slice and crowd out a distinct warrior.
    const seenName = new Map();
    for (const x of candidates) {
      const key = x.c.name.toLowerCase();
      const idx = seenName.get(key);
      if (idx === undefined) {
        seenName.set(key, uniqueCands.length);
        uniqueCands.push(x);
        continue;
      }
      // A later row of the same display name sits closer in edit distance:
      // replace the earlier, farther entry in place so the "closest few" slice
      // keeps only the single nearest form of each name — the same guard
      // dedupeByName applies to the main results list, previously missing here.
      // On a tie, prefer the duellable twin: an equally-close non-duellable
      // row (a folk of the Red Book, or a non-duellable alias) crowding out a
      // warrior who can actually step into the arena reads as a dead end in
      // the near-miss list — the same swap dedupeByName makes on the main path.
      if (
        x.d < uniqueCands[idx].d ||
        (x.d === uniqueCands[idx].d &&
          x.c.duellable !== false &&
          uniqueCands[idx].c.duellable === false)
      )
        uniqueCands[idx] = x;
    }
  }
  const near = uniqueCands
    .filter((x) => x.d <= cap)
    .sort((a, b) => a.d - b.d || rankPower(b.c) - rankPower(a.c) || a.c.name.localeCompare(b.c.name))
    .slice(0, 10);
  // No plausible near miss (pure gibberish): surface only the three closest names
  // so the box reads "no match" instead of a wall of far-off suggestions. Three
  // is enough to hint at what was meant without a sprawl of irrelevant warriors
  // muddying the "no exact hit" signal for a longer, stranger query.
  // The "closest few" fallback dedupes before slicing too: slicing the raw
  // candidate list first lets two rows that share one display name occupy two
  // of the few slots and crowd out a distinct warrior — the same guard the
  // near-miss path already applies via uniqueCands.
  const picked = near.length
    ? near
    : [...uniqueCands].sort((a, b) => a.d - b.d || (b.c.duellable !== false) - (a.c.duellable !== false) || rankPower(b.c) - rankPower(a.c) || a.c.name.localeCompare(b.c.name))
      .slice(0, qn.length >= 4 ? 5 : 3);
  return dedupeByName(picked.map((x) => x.c));
}

/** Highest real match score for a query (the no-hit near-miss surface does not
 *  count). Callers use it to tell a genuine hit from searchRoster's
 *  "closest few" fallback, so auto-picks never adopt a near-miss. */
export function topScore(q, excludeSlug) {
  const qn = normaliseQuery(q);
  // A 1-char query is treated as a top-powers browse, not a name lookup, by
  // searchRoster — keep the auto-pick gate aligned so a lone character's
  // prefix score (85) can never trigger an auto-pick over the browse list.
  if (!qn || qn.length <= 1 || !store.searchIndex) return 0;
  let best = 0;
  for (const c of store.searchIndex) {
    if (c.slug === excludeSlug) continue;
    // A non-duellable fighter (e.g. a Vala) can match a name query at full
    // score yet cannot actually step into the arena. Skipping it here keeps
    // the auto-pick gate honest: it will never adopt a fighter who cannot duel.
    if (c.duellable === false) continue;
    const s = scoreTokens(c.tokens, c.ctokens, c.cwords, qn);
    if (s > best) { best = s; if (best === 100) break; }
  }
  return best;
}
