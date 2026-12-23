import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import History from "@/components/History";
import HistoryArt from "@/components/HistoryArt";
import Network from "@/components/Network";
import PostCard from "@/components/PostCard";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import { HISTORY } from "@/lib/history";
import { getPosts } from "@/lib/journal";
import { COLORS, SITE } from "@/lib/site";

/** Picks up the two cables that leave the bottom of the hero. Coordinates match the hero animation's canvas. */
function HeroCables() {
  return (
    <svg className="hero-cables" viewBox="0 0 2280 200" aria-hidden="true">
      <path d="M1221-4V60a50 50 0 0 1-50 50H-900" fill="none" stroke="var(--violet)" strokeWidth={18} />
      <g fill="none" stroke={COLORS.sand} strokeWidth={4}>
        {[0, 1, 2, 3, 4].map((i) => {
          const r = 60 - i * 9.4;
          return <path key={i} d={`M${1311.5 + i * 9.4}-4V${146.6 - i * 9.4 - r}a${r} ${r} 0 0 0 ${r} ${r}H3200`} />;
        })}
      </g>
    </svg>
  );
}

const FIGURES = [
  { value: "4,000+", label: "DAOs launched through DAOhaus", date: "Dec 2026", color: "var(--violet)" },
  { value: "$416M", label: "moved through those DAOs", date: "Sep 2022", color: "var(--crimson)" },
  { value: "$1.6M+", label: "directed to projects and events by MetaCartel and Public Nouns", date: "to 2026", color: "var(--lavender-ink)" },
  { value: "10 years", label: "of the same three people, working without a boss", date: "since 2016", color: "var(--gold)" },
];

export default function Home() {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <Hero />
      <div className="cable-run"><HeroCables /></div>
      <section id="about" className="wrap about">
        <div className="pane">
          <h2 className="statement">We build the simplest structures that help groups run themselves.<span className="cursor" aria-hidden="true" /></h2>
          <div className="through-line">
            <p>
              Odyssy is a three-person collective. Since 2016 we&rsquo;ve made tools and organizations that let people work together without a central boss.
            </p>
            <p>
              Our early tools helped groups decide and act: the vote, the shared fund, the payment. They also showed us how much depends on what a group understands together. That&rsquo;s what we&rsquo;re building now, with AI that belongs to the group using it.
            </p>
          </div>
        </div>
        <div className="pane">
          <Network />
        </div>
        <div className="pane">
          <dl className="figures">
            {FIGURES.map((f) => (
              <div key={f.value} style={{ color: f.color }}>
                <dt>{f.label} <span>{f.date}</span></dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="credit">Figures cover each project as a whole. We co-founded them and built them with many other people.</p>
        </div>
      </section>

      <section id="projects" className="wrap section pane">
        <h2>Current projects</h2>
        <Projects />
      </section>

      <section id="journal" className="wrap section pane">
        <div className="section-head">
          <h2>Research journal</h2>
          <p>Every two weeks we publish what we tried and what we learned, free for anyone to use.</p>
          <Link className="pill" href="/journal">See all entries</Link>
        </div>
        <div className="posts">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>

      <section id="history" className="wrap section pane history-section">
          <div className="section-head">
            <h2>Ten years of self-organizing</h2>
            <p>Each project started with a coordination problem of our own. When one outgrew us, we shared the ownership and took what we learned into the next.</p>
          </div>
          <History art={HISTORY.map((h) => <HistoryArt key={h.id} id={h.id} />)} />
      </section>

      <section id="process" className="wrap section pane">
          <div className="section-head">
            <h2>How we work</h2>
            <p>
              Our process is designed as a study in extitutional knowledge production: how people learn and make things together through relationships, outside formal roles and institutions. It informs our work, and we&rsquo;ll be open-sourcing it along the way.
            </p>
          </div>
          <Process />
      </section>

      <section id="contact" className="wrap section pane contact-section">
        <h2>Make contact</h2>
        <div className="contact-grid">
          <div>
            
            <p>Want to try our tools with your group, fund the research or compare notes? Tell us what you&rsquo;re working on.</p>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
