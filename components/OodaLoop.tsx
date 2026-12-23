"use client";
import { useState } from "react";

const PHASES = [
  {
    name: "Decentralized governance",
    text: "We started with deciding and acting. A DAO, or decentralized autonomous organization, lets a group hold funds and make decisions through shared rules in code.",
    work: "MetaCartel, PokéMol, DAOhaus, Raid Guild, Moloch v3",
    lit: ["decide", "act", "bottom"],
  },
  {
    name: "Collaborative AI",
    text: "A decision is only as good as the understanding behind it. So we moved back around the loop, to help people and AI observe and orient together.",
    work: "Superprism, The Refactory",
    lit: ["observe", "orient", "top"],
  },
  {
    name: "The intersections",
    text: "AI multiplies what a group can produce. Decentralized governance keeps the direction and the results in the group’s hands. Now we’re joining the two.",
    work: "Where we are now",
    lit: ["observe", "orient", "decide", "act", "top", "right", "bottom", "left"],
  },
];

const CX = 320;
const CY = 270;
const R = 172;
const on = (deg: number, r = R) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];
const arc = (from: number, to: number, r = R) => {
  const [x0, y0] = on(from, r);
  const [x1, y1] = on(to, r);
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 ${to > from ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
};

// Clockwise from the top left, the way the loop runs.
const STAGES = [
  { id: "observe", label: "Observe", deg: -135, color: "var(--lavender-ink)" },
  { id: "orient", label: "Orient", deg: -45, color: "var(--violet)" },
  { id: "decide", label: "Decide", deg: 45, color: "var(--strand-2)" },
  { id: "act", label: "Act", deg: 135, color: "var(--crimson)" },
];
const ARCS = [
  { id: "top", from: -135, to: -45, color: "var(--violet)" },
  { id: "right", from: -45, to: 45, color: "var(--ink)" },
  { id: "bottom", from: 45, to: 135, color: "var(--strand-2)" },
  { id: "left", from: 135, to: 225, color: "var(--ink)" },
];

export default function OodaLoop() {
  const [phase, setPhase] = useState(2);
  const lit = (id: string) => (PHASES[phase].lit.includes(id) ? 1 : 0.22);
  return (
    <div className="network">
      <div className="modes" role="group" aria-label="How our work moved around the loop">
        {PHASES.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={phase === i} onClick={() => setPhase(i)}>
            <span className="mode-jack" aria-hidden="true" />
            <strong>{p.name}</strong>
            <span>{p.text}</span>
            <small>{p.work}</small>
          </button>
        ))}
      </div>
      <figure>
        <svg
          className="ooda"
          viewBox="30 10 690 520"
          role="img"
          aria-label="The OODA loop: observe, orient, decide, act. Our work began in the lower half, deciding and acting, with decentralized governance. It then moved back to the upper half, observing and orienting, with collaborative AI. Today we work on the links between the two halves."
        >
          <g fill="none" strokeWidth={26}>
            {ARCS.map((a) => <path key={a.id} className="fade" d={arc(a.from, a.to)} stroke={a.color} opacity={lit(a.id)} />)}
          </g>
          {ARCS.map((a) => {
            const mid = (a.from + a.to) / 2;
            const [x, y] = on(mid);
            return <path key={a.id} className="fade" d="M-6-9L6 0L-6 9" transform={`translate(${x} ${y}) rotate(${mid + 90})`} fill="none" stroke="var(--bg)" strokeWidth={5} opacity={lit(a.id)} />;
          })}
          {ARCS.map((a, i) => (
            <circle key={a.id} className="signal" r={7} fill="var(--bg)" opacity={lit(a.id)}>
              <animateMotion path={arc(a.from, a.to)} dur="2.6s" begin={`${i * -0.65}s`} repeatCount="indefinite" />
            </circle>
          ))}
          {STAGES.map((s) => {
            const [x, y] = on(s.deg);
            return (
              <g key={s.id}>
                <circle cx={x} cy={y} r={40} fill="var(--bg)" />
                <circle className="fade" cx={x} cy={y} r={29} fill="none" stroke={s.color} strokeWidth={20} opacity={lit(s.id)} />
                <text className="stage" x={x} y={y + (s.deg < 0 ? -58 : 78)} textAnchor="middle" opacity={lit(s.id) === 1 ? 1 : 0.6}>{s.label}</text>
              </g>
            );
          })}
          <g textAnchor="middle" className="halves">
            <text x={CX} y={CY - 52}>Collaborative</text>
            <text x={CX} y={CY - 26}>AI</text>
            <path d={`M${CX - 92} ${CY}H${CX + 92}`} stroke="var(--line)" strokeWidth={4} strokeDasharray="4 10" strokeLinecap="round" />
            <text x={CX} y={CY + 40}>Decentralized</text>
            <text x={CX} y={CY + 66}>governance</text>
          </g>
          <g fill="none" stroke="var(--soft)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
            <path d={arc(30, -28, 236)} />
            <path d={`M${on(-28, 236)[0] - 1} ${on(-28, 236)[1] + 22}L${on(-28, 236)[0]} ${on(-28, 236)[1]}L${on(-28, 236)[0] + 21} ${on(-28, 236)[1] + 7}`} />
          </g>
          <text className="path-label" x={CX + 256} y={CY - 4}>Our path</text>
          <text className="path-label" x={CX + 256} y={CY + 20}>so far</text>
        </svg>
        <figcaption>
          <span>The OODA loop (observe, orient, decide, act) describes how people and groups make decisions. We travelled it in reverse.</span>
        </figcaption>
      </figure>
    </div>
  );
}
