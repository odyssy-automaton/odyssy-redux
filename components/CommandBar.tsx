"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HISTORY } from "@/lib/history";
import { toggleTheme } from "@/lib/theme";

/** Drops accents, so "pokemol" finds PokéMol. */
const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

type Reply = { text: string; tries?: string[] };
type Action = { words: RegExp; run: () => Reply };

/** An optional shortcut. It understands plain words, and everything it does can also be reached by clicking. */
export default function CommandBar({ latest }: { latest?: { slug: string; title: string } }) {
  const router = useRouter();
  const pathname = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [reply, setReply] = useState<Reply | null>(null);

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
    // Clear first so asking for the same place twice still moves the page.
    history.replaceState(history.state, "", "/");
    location.hash = hash;
  };

  const actions: Action[] = [
    ...HISTORY.filter((h) => h.id !== "odyssy").map((h) => ({
      words: new RegExp(plain(h.name).replace(/^The /, "").replaceAll(" ", "\\s*"), "i"),
      run: () => (goto(`history-${h.id}`), { text: `${h.name}, ${h.date}. Here it is in our history.` }),
    })),
    { words: /\b(light|dark|theme|mode)\b/i, run: () => ({ text: `Switched to ${toggleTheme()} mode.` }) },
    { words: /\b(latest|newest|recent|read)\b/i, run: () => {
      if (!latest) return router.push("/journal"), { text: "Opening the journal." };
      router.push(`/journal/${latest.slug}`);
      return { text: `Opening “${latest.title}”.` };
    } },
    { words: /\b(journal|research|articles?|posts?|blog|writing|digests?|publish\w*)\b/i, run: () => (router.push("/journal"), { text: "Opening the research journal." }) },
    { words: /\b(contact|email|hire|fund\w*|invest\w*|donate|message|talk|support|grants?)\b/i, run: () => (goto("contact"), { text: "Send us a note with the form." }) },
    { words: /\b(projects?|refactory|workspace|mindgraphs?|webgraphs?|products?|tools?|building|now)\b/i, run: () => (goto("projects"), { text: "Here’s what we’re working on now." }) },
    { words: /\b(history|past|timeline|founded|started?)\b/i, run: () => (goto("history"), { text: "More than ten years of work, stop by stop. Use the arrows or swipe." }) },
    { words: /\b(process|method|how)\b/i, run: () => (goto("process"), { text: "Diverge, converge, publish, repeat." }) },
    { words: /\b(team|people|who|dekan|sam|ven|brown|kuhlmann|gist)\b/i, run: () => (goto("team"), { text: "Meet Dekan Brown, Sam Kuhlmann and Ven Gist." }) },
    { words: /\b(about|what|why|odyssy)\b/i, run: () => (goto("about"), { text: "Odyssy is Dekan Brown, Sam Kuhlmann and Ven Gist. We research and build systems for self-organizing networks." }) },
    { words: /\b(home|top|start)\b/i, run: () => (router.push("/"), scrollTo({ top: 0 }), { text: "Back to the top." }) },
    { words: /\b(hi|hello|hey|yo)\b/i, run: () => ({ text: "Hello! Nice to meet you. What would you like to see?", tries: ["about", "projects", "history"] }) },
    { words: /\bsudo\b/i, run: () => ({ text: "No need. Nobody’s in charge here." }) },
  ];

  const HELP = ["about", "projects", "journal", "history", "process", "team", "contact", "latest", "light or dark"];

  function run(text: string) {
    const asked = text.trim();
    if (!asked) return setReply({ text: "Pick one, or type what you’re looking for.", tries: HELP });
    setValue("");
    if (/\b(help|commands?|menu|options)\b|^\?$/i.test(asked)) return setReply({ text: "You can ask for any of these:", tries: HELP });
    const match = actions.find((a) => a.words.test(plain(asked)));
    setReply(match ? match.run() : { text: `I don’t know “${asked.slice(0, 40)}” yet. Try one of these:`, tries: HELP });
  }

  return (
    <div className="command" onKeyDown={(e) => e.key === "Escape" && setReply(null)}>
      <div className="reply" role="status">
        {reply && (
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
      <form onSubmit={(e) => { e.preventDefault(); run(value); }}>
        <label htmlFor="command"><span aria-hidden="true">odyssy ▸</span><span className="sr-only">Where would you like to go?</span></label>
        <input
          id="command"
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Try “history”"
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
