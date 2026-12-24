import type { Entry } from "./archive";

/** Lower case, with accents and punctuation dropped, so "pokemol" finds PokéMol. */
export const plain = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f’']/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const FILLER = new Set("a an the of on in for to and or by from with about is are was do does did can could you your we our us i me my it this that what whats which who how why where when show find search look looking tell give see go read any anything all some please".split(" "));

/** The words that carry meaning. "show me raid guild" becomes ["raid", "guild"]. */
export const termsOf = (query: string) => plain(query).split(" ").filter((w) => w && !FILLER.has(w));

/** 3 at the start of the text, 2 at the start of a word, 1 inside a longer word, 0 for no match. */
function hit(text: string, term: string) {
  const at = ` ${text}`.indexOf(` ${term}`);
  if (at === 0) return 3;
  if (at > 0) return 2;
  return term.length > 3 && text.includes(term) ? 1 : 0;
}

const cache = new WeakMap<Entry, { title: string; rest: string }>();
function indexed(e: Entry) {
  let found = cache.get(e);
  if (!found) {
    found = { title: plain(e.title), rest: plain([e.type, e.by, e.text, e.keywords, e.kind, e.date?.slice(0, 4), e.underway && "underway current now"].join(" ")) };
    cache.set(e, found);
  }
  return found;
}

/** True when the title alone contains every word. */
export const inTitle = (e: Entry, terms: string[]) => terms.length > 0 && terms.every((t) => hit(indexed(e).title, t) > 1);

/** Entries that contain every word, best match first. Ties keep the order they came in. */
export function search(entries: Entry[], query: string): Entry[] {
  const terms = termsOf(query);
  if (!terms.length) return plain(query) ? [] : entries;
  const found = match(entries, terms);
  // "open raid guild" is a request, but "open machine" is a name.
  return found.length || terms[0] !== "open" || terms.length < 2 ? found : match(entries, terms.slice(1));
}

function match(entries: Entry[], terms: string[]) {
  return entries
    .map((entry) => {
      const { title, rest } = indexed(entry);
      let score = 0;
      for (const t of terms) {
        const s = hit(title, t) * 10 || hit(rest, t);
        if (!s) return { entry, score: 0 };
        score += s;
      }
      return { entry, score };
    })
    .filter((r) => r.score)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.entry);
}
