"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ARCHIVE, type Entry, whenOf } from "@/lib/archive";
import { inTitle, plain, search, termsOf } from "@/lib/search";
import { toggleTheme } from "@/lib/theme";

type Reply = { text: string; tries?: string[] };
type Action = { words: RegExp; run: () => Reply };
type Suggestion = { id: string; label: string; note: string; run: () => void };

const HELP = ["archive", "journal", "projects", "history", "process", "team", "contact", "latest", "light or dark"];

/** An optional shortcut on every page: it finds projects and research as you type, and understands plain words. Everything it does can also be reached by clicking. */
export default function CommandBar({ latest, posts }: { latest?: { slug: string; title: string }; posts: Entry[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [reply, setReply] = useState<Reply | null>(null);
  const [browsing, setBrowsing] = useState(false);
  const [picked, setPicked] = useState(-1);
  const entries = useMemo(() => [...posts, ...ARCHIVE], [posts]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Simple confirmations clear themselves so they don't cover the page. Lists of choices stay.
  useEffect(() => {
    if (!reply || reply.tries) return;
    const timer = setTimeout(() => setReply(null), 6000);
    return () => clearTimeout(timer);
  }, [reply]);

  const goto = (hash: string) => {
    if (pathname !== "/") return router.push(`/#${hash}`);
    document.getElementById(hash)?.scrollIntoView();
    history.replaceState(null, "", `/#${hash}`);
  };

  const actions: Action[] = [
    { words: /\bhow\b.*\b(you|odyssy)\b.*\bwork\b/i, run: () => (goto("process"), { text: "Diverge, converge, publish, repeat." }) },
    { words: /\b(archive|work|everything)\b/i, run: () => (router.push("/archive"), { text: "Everything we’ve made and written." }) },
    { words: /\b(research|articles?|essays?|papers?)\b/i, run: () => (router.push("/archive?show=research"), { text: "Here’s all our research and writing." }) },
    { words: /\b(light|dark|theme|mode)\b/i, run: () => ({ text: `Switched to ${toggleTheme()} mode.` }) },
    { words: /\b(latest|newest|recent|read)\b/i, run: () => {
      if (!latest) return router.push("/journal"), { text: "Opening the journal." };
      router.push(`/journal/${latest.slug}`);
      return { text: `Opening “${latest.title}”.` };
    } },
    { words: /\b(journal|posts?|blog|writing|digests?|publish\w*)\b/i, run: () => (router.push("/journal"), { text: "Opening the research journal." }) },
    { words: /\b(contact|email|hire|fund\w*|invest\w*|donate|message|talk|support|grants?)\b/i, run: () => (goto("contact"), { text: "Send us a note with the form." }) },
    { words: /\b(projects?|products?|tools?|building|now)\b/i, run: () => (goto("projects"), { text: "Here’s what we’re working on now." }) },
    { words: /\b(history|past|timeline|founded|started?)\b/i, run: () => (goto("history"), { text: "More than ten years of work, stop by stop. Use the arrows or swipe." }) },
    { words: /\b(process|method|how)\b/i, run: () => (goto("process"), { text: "Diverge, converge, publish, repeat." }) },
    { words: /\b(team|people|who|dekan|sam|ven|brown|kuhlmann|gist)\b/i, run: () => (goto("team"), { text: "Meet Dekan Brown, Sam Kuhlmann and Ven Gist." }) },
    { words: /\b(about|what|why|odyssy)\b/i, run: () => (goto("about"), { text: "Odyssy is Dekan Brown, Sam Kuhlmann and Ven Gist. We research and build systems for self-organizing networks." }) },
    { words: /\b(home|top|start)\b/i, run: () => (router.push("/"), scrollTo({ top: 0 }), { text: "Back to the top." }) },
    { words: /\b(hi|hello|hey|yo)\b/i, run: () => ({ text: "Hello! Nice to meet you. What would you like to see?", tries: ["about", "projects", "history"] }) },
    { words: /\bsudo\b/i, run: () => ({ text: "No need. Nobody’s in charge here." }) },
  ];

  function find(query: string): Reply {
    const count = search(entries, query).length;
    if (!count) return { text: `Nothing matches “${query.slice(0, 40)}” yet. Try one of these:`, tries: HELP };
    router.push(`/archive?q=${encodeURIComponent(query)}`);
    return { text: `${count} ${count === 1 ? "match" : "matches"} for “${query.slice(0, 40)}” in the archive.` };
  }

  function answer(asked: string): Reply {
    if (/\b(help|commands?|menu|options)\b|^\?$/i.test(asked)) return { text: "Type any project, topic or year to search, or pick one of these:", tries: HELP };
    const searching = asked.match(/^(?:search|find|grep|look)(?:\s+(?:for|up))?\s+(.+)/i);
    if (searching) return find(searching[1]);
    const terms = termsOf(asked);
    const full = plain(asked);
    // Judge by the words that carry meaning: "what is a dao" is about DAOs, not "what".
    const subject = /\bhow\b.*\bwork\b/.test(full) || !terms.length ? full : terms.join(" ");
    const action = actions.find((a) => a.words.test(subject));
    // A single command word is a command. Longer phrases can name something we made.
    if (action && terms.length < 2) return action.run();
    const query = asked.replace(/^(?:please\s+)?(?:show|give|tell|open)\s+me\s+(?:about\s+)?|^what(?:\s+is|’s|'s)\s+(?:an?\s+|the\s+)?|[?.!]+$/gi, "").trim() || asked;
    if (entries.some((e) => inTitle(e, terms))) return find(query);
    return action ? action.run() : find(query);
  }

  function run(text: string) {
    const asked = text.trim();
    setBrowsing(false);
    setPicked(-1);
    if (!asked) return setReply({ text: "Type any project, topic or year to search, or pick one of these:", tries: HELP });
    setValue("");
    setReply(answer(asked));
  }

  const typed = value.trim();
  const found = browsing && typed.length > 1 ? search(entries, typed) : [];
  const suggestions: Suggestion[] = !browsing || typed.length < 2 ? [] : [
    ...HELP.filter((h) => h.startsWith(plain(typed))).slice(0, 2).map((h) => ({ id: `go-${h}`, label: h, note: "Go", run: () => run(h) })),
    ...found.slice(0, 5).map((e) => {
      const post = e.links?.[0]?.href.startsWith("/journal/") ? e.links[0].href : null;
      return {
        id: e.id,
        label: e.title,
        note: `${e.type}, ${whenOf(e)}`,
        run: () => {
          setValue("");
          setBrowsing(false);
          setPicked(-1);
          setReply({ text: `Here’s “${e.title}”.` });
          router.push(post ?? `/archive?q=${encodeURIComponent(e.title)}`);
        },
      };
    }),
  ];
  if (found.length > 5) suggestions.push({ id: "all", label: `See all ${found.length} matches`, note: "Archive", run: () => { setValue(""); setBrowsing(false); setPicked(-1); setReply(find(typed)); } });

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setReply(null);
      setBrowsing(false);
      setPicked(-1);
    } else if (suggestions.length && (e.key === "ArrowDown" || e.key === "ArrowUp") && e.target === input.current) {
      e.preventDefault();
      // -1 is the text field itself, so the arrows can always return to it.
      const size = suggestions.length + 1;
      setPicked(((picked + 1 + (e.key === "ArrowDown" ? 1 : -1) + size) % size) - 1);
    }
  }

  const listing = suggestions.length > 0;
  return (
    <div
      className="command"
      onKeyDown={onKey}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setBrowsing(false); }}
    >
      <div className="reply" role="status">
        {listing ? <span className="sr-only">{suggestions.length} suggestions. Use the arrow keys to choose.</span> : reply && (
          <div>
            <p>{reply.text}</p>
            <button type="button" className="close" onClick={() => setReply(null)}>Close</button>
            {reply.tries && (
              <p className="tries">
                {reply.tries.map((t) => <button key={t} type="button" onClick={() => run(t)}>{t}</button>)}
              </p>
            )}
          </div>
        )}
      </div>
      <ul id="suggestions" role="listbox" aria-label="Suggestions" className="suggestions" hidden={!listing}>
        {suggestions.map((s, i) => (
          <li
            key={s.id}
            id={`suggestion-${i}`}
            role="option"
            aria-selected={i === picked}
            onMouseDown={(e) => e.preventDefault()}
            onClick={s.run}
          >
            <span>{s.label}</span>
            <span>{s.note}</span>
          </li>
        ))}
      </ul>
      <form onSubmit={(e) => { e.preventDefault(); if (suggestions[picked]) suggestions[picked].run(); else run(value); }}>
        <label htmlFor="command"><span aria-hidden="true">odyssy ▸</span><span className="sr-only">Search our work, or say where you’d like to go</span></label>
        <input
          id="command"
          ref={input}
          role="combobox"
          aria-expanded={listing}
          aria-controls="suggestions"
          aria-autocomplete="list"
          aria-activedescendant={listing && picked >= 0 ? `suggestion-${picked}` : undefined}
          value={value}
          onChange={(e) => { setValue(e.target.value); setBrowsing(true); setPicked(-1); }}
          onFocus={() => setBrowsing(true)}
          placeholder="Search our work"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="go"
        />
        <kbd>Ctrl K</kbd>
        <button type="button" onClick={() => run("help")}>Help</button>
      </form>
    </div>
  );
}
