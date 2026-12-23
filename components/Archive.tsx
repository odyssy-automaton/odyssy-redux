"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type Entry, whenOf } from "@/lib/archive";
import { search } from "@/lib/search";

const SHOW = {
  all: { label: "Everything", test: () => true },
  underway: { label: "Underway", test: (e: Entry) => !!e.underway },
  projects: { label: "Projects", test: (e: Entry) => e.kind === "project" },
  research: { label: "Research", test: (e: Entry) => e.kind === "research" },
};
type Show = keyof typeof SHOW;

function Row({ entry: e }: { entry: Entry }) {
  const main = e.links?.[0]?.href;
  return (
    <li className={`row is-${e.kind}`} id={e.id}>
      <p className="when">{whenOf(e)}</p>
      <div>
        <h2>{main ? <Link href={main}>{e.title}</Link> : e.title}</h2>
        <p>{e.text}</p>
        {e.by && <p className="by">By {e.by}</p>}
        {!!e.links?.length && (
          <p className="links">{e.links.map((l) => <Link key={l.href} href={l.href} aria-label={`${l.label}: ${e.title}`}>{l.label}</Link>)}</p>
        )}
      </div>
      <p className="tags">
        <span>{e.type}</span>
        {e.underway && <span className="now">Underway</span>}
        {e.sample && <span className="sample">Sample</span>}
      </p>
    </li>
  );
}

function Listing({ entries, q, show, onQuery, onShow }: { entries: Entry[]; q: string; show: Show; onQuery?: (q: string) => void; onShow?: (s: Show) => void }) {
  const found = search(entries, q);
  const rows = found.filter(SHOW[show].test);
  return (
    <div className="pane archive">
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="archive-search"><span aria-hidden="true">search ▸</span><span className="sr-only">Search projects and research</span></label>
        <input id="archive-search" type="search" value={q} onChange={(e) => onQuery?.(e.target.value)} placeholder="Try “guild”" autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search" />
        {q && <button type="button" onClick={() => onQuery?.("")}>Clear</button>}
      </form>
      <div className="filters" role="group" aria-label="Show">
        {(Object.keys(SHOW) as Show[]).map((s) => (
          <button key={s} type="button" aria-pressed={s === show} onClick={() => onShow?.(s)}>
            {SHOW[s].label} <span>{found.filter(SHOW[s].test).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{rows.length === 1 ? "1 entry" : `${rows.length} entries`}</p>
      {rows.length ? (
        <ol className="rows">{rows.map((e) => <Row key={e.id} entry={e} />)}</ol>
      ) : (
        <div className="none">
          <p>Nothing here matches{q && ` “${q}”`}{show !== "all" && ` under ${SHOW[show].label}`}.</p>
          <button type="button" className="pill" onClick={() => { onQuery?.(""); onShow?.("all"); }}>Show everything</button>
        </div>
      )}
    </div>
  );
}

/** The full list without search, which is what the page contains before scripts load. */
export const ArchiveStill = ({ entries }: { entries: Entry[] }) => <Listing entries={entries} q="" show="all" />;

/** The search and filter live in the address, so a filtered view can be shared and the command bar can open one. */
export default function Archive({ entries }: { entries: Entry[] }) {
  const params = useSearchParams();
  const address = params.toString();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [show, setShow] = useState<Show>(() => readShow(params.get("show")));
  const written = useRef(address);

  // The command bar or the back button changed the address.
  useEffect(() => {
    if (address === written.current) return;
    written.current = address;
    const next = new URLSearchParams(address);
    setQ(next.get("q") ?? "");
    setShow(readShow(next.get("show")));
  }, [address]);

  // Our own changes go to the address once typing pauses.
  useEffect(() => {
    const next = new URLSearchParams();
    if (q.trim()) next.set("q", q.trim());
    if (show !== "all") next.set("show", show);
    if (next.toString() === written.current) return;
    const timer = setTimeout(() => {
      written.current = next.toString();
      history.replaceState(null, "", written.current ? `?${written.current}` : location.pathname);
    }, 300);
    return () => clearTimeout(timer);
  }, [q, show]);

  return <Listing entries={entries} q={q} show={show} onQuery={setQ} onShow={setShow} />;
}

const readShow = (value: string | null): Show => (value && Object.hasOwn(SHOW, value) ? (value as Show) : "all");
