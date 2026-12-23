import { COLORS } from "@/lib/site";
import { MindgraphArt } from "./SectionArt";
import { Bundle, elbow, Jack, Leds } from "./cables";

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;

/** Chat, meetings, docs and code flow into one shared context. */
function RefactoryArt() {
  const inputs = [
    { label: "chat", y: 50, color: yellow },
    { label: "meetings", y: 120, color: crimson },
    { label: "documents", y: 190, color: lavender },
    { label: "code", y: 260, color: sand },
  ];
  return (
    <svg viewBox="0 0 520 310" role="img" aria-label="Chat, meetings, documents and code flow into one shared context">
      {inputs.map((n, i) => {
        const y1 = 125 + i * 20;
        return (
          <g key={n.label}>
            <path d={elbow(135, n.y, i === 0 || i === 3 ? 250 : 220, y1, 370, Math.min(30, Math.abs(y1 - n.y) / 2))} fill="none" stroke={n.color} strokeWidth={13} />
            <Jack x={124} y={n.y} color={n.color} fill={purple} />
            <text x={100} y={n.y + 6} textAnchor="end" fill={cream} fontSize={17}>{n.label}</text>
          </g>
        );
      })}
      <circle cx={412} cy={155} r={62} fill={cream} />
      <text x={412} y={151} textAnchor="middle" fill={deep} fontSize={18} fontWeight={600}>shared</text>
      <text x={412} y={172} textAnchor="middle" fill={deep} fontSize={18} fontWeight={600}>context</text>
    </svg>
  );
}

function WorkspaceArt() {
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={elbow(-60, 30, 120, 118, 460)} fill="none" stroke={deep} strokeWidth={14} />
      <Bundle x0={-60} y0={92} xm={226} y1={18} x1={460} color={cream} />
      <path d="M-60 64H60" stroke={yellow} strokeWidth={3.5} />
      <Jack x={71} y={64} color={yellow} fill={lavender} />
      <Leds x={318} y={96} n={4} colors={[deep, yellow]} />
    </svg>
  );
}

function StudyArt() {
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={elbow(-60, 118, 180, 34, 460)} fill="none" stroke={cream} strokeWidth={14} />
      <Leds x={60} y={84} n={8} colors={[purple, crimson]} />
      <Leds x={98} y={84} n={5} colors={[purple, crimson]} />
      <Leds x={22} y={84} n={3} colors={[purple, crimson]} />
      <path d="M251 90H460" stroke={purple} strokeWidth={3.5} />
      <Jack x={240} y={90} color={purple} fill={sand} />
    </svg>
  );
}

export default function Projects() {
  return (
    <div className="projects">
      <article className="project refactory">
        <div>
          <p className="state">In use at Raid Guild and DAOhaus</p>
          <h3>The Refactory</h3>
          <p>
            A community&rsquo;s knowledge is scattered across chat, meetings, documents and code. The Refactory brings it into one place a group can search and own. AI agents help with requests and drafts, and people approve anything that matters.
          </p>
          <p>Open source, and communities can host it themselves.</p>
          <p className="links">
            <a href="https://refactory.superprism.io/">Visit The Refactory</a>
            <a href="https://superprism.io/research/building-the-ai-enabled-guild">Read how Raid Guild uses it</a>
          </p>
        </div>
        <RefactoryArt />
      </article>
      <article className="project workspace">
        <WorkspaceArt />
        <div>
          <p className="state">In development</p>
          <h3>Superprism workspace</h3>
          <p>
            A place for distributed teams to work with AI together. Separate spaces keep unrelated work from mixing, and the group chooses what to keep.
          </p>
          <p className="links"><a href="https://superprism.io/">Visit Superprism</a></p>
        </div>
      </article>
      <article className="project machine">
        <img src="/history/open-machine.webp" alt="" loading="lazy" />
        <div>
          <p className="state">Since 2023</p>
          <h3>The Open Machine</h3>
          <p>
            A cultural research studio that brings technologists, theorists, artists and organizers into unlikely alliances. It studies open, ethical ways to coordinate, and turns what it finds into books, zines, essays and gatherings.
          </p>
          <p className="links"><a href="https://theopenmachine.net/">Visit The Open Machine</a></p>
        </div>
      </article>
      <article className="project mindgraphs">
        <MindgraphArt />
        <div>
          <p className="state">In development</p>
          <h3>Mindgraphs</h3>
          <p>
            A peer-to-peer way to discover and exchange minds: the knowledge gardens people and groups tend. It&rsquo;s built on webgraphs, the successor to webrings, where everyone picks their own links and nobody owns the map.
          </p>
        </div>
      </article>
      <article className="project study">
        <StudyArt />
        <div>
          <p className="state">Starts January 2027</p>
          <h3>A study of our own process</h3>
          <p>
            How does a self-governing team turn separate paths into shared knowledge? We&rsquo;re making our own process the experiment, and open sourcing it as we go.
          </p>
          <p className="links"><a href="#process">See how it works</a></p>
        </div>
      </article>
    </div>
  );
}
