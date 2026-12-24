import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import History from "@/components/History";
import HistoryArt from "@/components/HistoryArt";
import Network from "@/components/Network";
import PostCard from "@/components/PostCard";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import { ContactArt } from "@/components/SectionArt";
import Team from "@/components/Team";
import { HISTORY } from "@/lib/history";
import { getPosts } from "@/lib/journal";
import { COLORS } from "@/lib/site";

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
  { value: "4,000+", label: "DAOs launched with our systems", date: "Dec 2026", color: "var(--violet)" },
  { value: "$416M", label: "moved through those DAOs", date: "Sep 2022", color: "var(--crimson)" },
  { value: "$1.6M+", label: "given out by grant organizations we initiated", date: "to 2026", color: "var(--lavender-ink)" },
  { value: "40+", label: "protocols, projects and organizations built", date: "over 10+ years", color: "var(--gold)" },
];

export default function Home() {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <Hero />
      <div className="cable-run"><HeroCables /></div>
      <section id="about" className="wrap about">
        <div className="pane">
          <h2 className="statement">We research and develop sociotechnical systems for <span className="whole">self-organizing</span> networks.<span className="cursor" aria-hidden="true" /></h2>
          <div className="through-line">
            <p>
              For over ten years, we&rsquo;ve worked together within and across many networks. We build systems and tools that let distributed groups run themselves in pursuit of shared goals, balancing consensus and autonomy. Along the way we&rsquo;ve stayed deeply grounded in our communities, which gives our theses a much-needed check.
            </p>
            <p className="span-of-work">From decentralized governance systems to collaborative AI, and the intersections between.</p>
          </div>
          <p className="jump">
            <a className="pill" href="#projects">View projects <span aria-hidden="true">→</span></a>
            <a className="pill" href="#history">View history <span aria-hidden="true">→</span></a>
            <Link className="pill" href="/journal">View our research journal <span aria-hidden="true">→</span></Link>
          </p>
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
          <p className="credit">Figures cover DAOhaus, MetaCartel and Public Nouns as a whole. We started and built them with many other people.</p>
        </div>
      </section>

      <section id="projects" className="wrap section pane">
        <div className="section-head">
          <h2>Current projects</h2>
          <p>A selection of projects currently underway.</p>
          <Link className="pill" href="/archive">See all our work</Link>
        </div>
        <Projects />
      </section>

      <section id="journal" className="wrap section pane">
        <div className="section-head">
          <h2>Research journal</h2>
          <p>Follow along with our latest research, published every two weeks and free for anyone to use.</p>
          <Link className="pill" href="/journal">See all entries</Link>
        </div>
        <div className="posts">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>

      <section id="history" className="wrap section pane history-section">
          <div className="section-head">
            <h2>Our history</h2>
            <p>Each project began with a coordination problem we were living with. The best ones outgrew us: their communities took ownership, and we took the lesson into the next.</p>
          </div>
          <History art={HISTORY.map((h) => <HistoryArt key={h.id} id={h.id} />)} />
      </section>

      <section id="process" className="wrap section pane">
          <div className="section-head">
            <h2>How we work</h2>
            <p>
              Each of us is embedded in other networks today, including Raid Guild, The Open Machine and the DWeb community. Years of working together have built the trust to follow our own paths, sync regularly and share what we learn. Our process is designed as a study in extitutional knowledge production (how people learn and make things through relationships, outside formal institutions), and we&rsquo;ll open source it along the way.
            </p>
          </div>
          <Process />
      </section>

      <section id="team" className="wrap section pane">
        <div className="section-head">
          <h2>Who we are</h2>
          <p>We&rsquo;re a self-governing team. Each of us leads in our own areas, the roles overlap, and we share credit for the work.</p>
        </div>
        <Team />
      </section>

      <section id="contact" className="wrap section pane contact-section">
        <h2>Make contact</h2>
        <div className="contact-grid">
          <div>
            <p>Want to try our tools with your group, fund the research or compare notes? Tell us what you&rsquo;re working on.</p>
            <ContactArt />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
