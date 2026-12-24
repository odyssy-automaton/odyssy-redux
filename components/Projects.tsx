import { UNDERWAY } from "@/lib/archive";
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

/** The picture and card style for each project. The words come from lib/archive.ts. */
const CARDS: Record<string, { style: string; art: React.ReactNode; artLast?: boolean }> = {
  refactory: { style: "refactory", art: <RefactoryArt />, artLast: true },
  workspace: { style: "workspace", art: <WorkspaceArt /> },
  openmachine: { style: "machine", art: <img src="/history/open-machine.webp" alt="" loading="lazy" /> },
  mindgraphs: { style: "mindgraphs", art: <MindgraphArt /> },
  study: { style: "study", art: <StudyArt /> },
};

export default function Projects() {
  return (
    <div className="projects">
      {UNDERWAY.map(({ id, title, underway }) => {
        const card = CARDS[id] ?? { style: "study", art: <StudyArt /> };
        const { state, body, links } = underway!;
        return (
          <article key={id} className={`project ${card.style}`}>
            {!card.artLast && card.art}
            <div>
              <p className="state">{state}</p>
              <h3>{title}</h3>
              {body.map((text) => <p key={text}>{text}</p>)}
              {links.length > 0 && <p className="links">{links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</p>}
            </div>
            {card.artLast && card.art}
          </article>
        );
      })}
    </div>
  );
}
