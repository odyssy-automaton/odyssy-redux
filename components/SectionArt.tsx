import { COLORS } from "@/lib/site";
import { Bundle, elbow, Jack, Leds } from "./cables";

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;

/** Three minds, each its own garden of linked notes. Two lines mean both sides chose the link; one line is a recommendation. */
export function MindgraphArt() {
  const gardens = [
    { x: 72, y: 88, r: 44, color: purple, notes: [[-18, -10], [12, -20], [20, 12], [-8, 18]] },
    { x: 206, y: 58, r: 40, color: crimson, notes: [[-16, 6], [4, -18], [18, 8]] },
    { x: 334, y: 92, r: 42, color: deep, notes: [[-18, 4], [2, -20], [20, -2], [4, 18]] },
  ];
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke={deep} strokeWidth={3.5} fill="none">
        <path d="M112 72L166 60M114 82L168 70" />
        <path d="M243 74L293 86" strokeDasharray="1 9" strokeLinecap="round" strokeWidth={5} />
        <path d="M376 92H460M-60 96H28" />
      </g>
      {gardens.map((g) => (
        <g key={g.x} transform={`translate(${g.x} ${g.y})`}>
          <circle r={g.r} fill={cream} stroke={g.color} strokeWidth={9} />
          <path d={`M${g.notes.map((n) => n.join(" ")).join("L")}Z`} fill="none" stroke={g.color} strokeWidth={3} />
          {g.notes.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill={g.color} />)}
        </g>
      ))}
    </svg>
  );
}

/** Every line runs into one ring: messages arriving. */
export function ContactArt() {
  const cables = [
    { d: elbow(-20, 62, 130, 200, 330, 50), color: yellow, w: 24 },
    { d: elbow(-20, 344, 200, 228, 330, 46), color: lavender, w: 24 },
    { d: "M640 214H400", color: cream, w: 24 },
  ];
  return (
    <svg className="contact-art" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width={600} height={400} fill={purple} />
      <Bundle x0={-20} y0={118} xm={236} y1={20} x1={640} color={crimson} gap={10} />
      <path d="M470 440V300M500 440V270M530 440V320" stroke={sand} strokeWidth={4} fill="none" />
      <Jack x={470} y={289} color={sand} fill={purple} />
      <Jack x={500} y={259} color={sand} fill={purple} />
      <Jack x={530} y={309} color={sand} fill={purple} />
      {cables.map((c) => <path key={c.color} d={c.d} fill="none" stroke={c.color} strokeWidth={c.w} />)}
      {cables.map((c, i) => (
        <circle key={c.color} className="signal" r={6} fill={deep}>
          <animateMotion path={c.d} dur="3.2s" begin={`${i * -1.1}s`} repeatCount="indefinite" />
        </circle>
      ))}
      <circle cx={360} cy={214} r={74} fill={purple} stroke={cream} strokeWidth={36} />
      <circle className="ping" cx={360} cy={214} r={22} fill={yellow} />
      {[0, 1, 2, 3].map((i) => <Leds key={i} x={40 + i * 34} y={300} n={[5, 9, 7, 3][i]} colors={[lavender, yellow, crimson]} />)}
    </svg>
  );
}
