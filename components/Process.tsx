const TURNS = 3;
const CX = 400;
const BASE = 640;
const RISE = 168;
const SQUASH = 0.27;
const TAU = Math.PI * 2;
const STRANDS = ["var(--strand-1)", "var(--strand-2)", "var(--strand-3)"];

const radius = (t: number) => 150 + 42 * t;

/** Point on strand `j` (-1, 0, 1) after `t` turns. The strands part mid-turn and meet at every whole turn. */
function at(t: number, j: number) {
  const spread = Math.sin((t % 1) * Math.PI) ** 0.8 * j;
  const r = radius(t) + spread * 42;
  const a = t * TAU;
  return [CX + r * Math.cos(a), BASE - RISE * t + r * SQUASH * Math.sin(a) + spread * 24 * Math.sin(a)] as const;
}

function line(from: number, to: number, j: number) {
  const n = Math.round((to - from) * 48);
  return Array.from({ length: n + 1 }, (_, i) => {
    const [x, y] = at(from + ((to - from) * i) / n, j);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join("");
}

/** Each turn carries more bits than the last: what came together at the previous converge. */
function Bits({ turn, j }: { turn: number; j: number }) {
  const count = turn * 2 + 1;
  const path = line(turn, turn + 1, j);
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const color = STRANDS[(i + j + 4) % 3];
        const [x, y] = at(turn + (i + 0.6) / (count + 0.2), j);
        return (
          <g key={i} fill={color} stroke="var(--panel)" strokeWidth={3}>
            <circle className="signal" r={9}>
              <animateMotion path={path} dur="9s" begin={`${(-9 * (i + (j + 1) / 3)) / count}s`} repeatCount="indefinite" />
            </circle>
            <circle className="still" cx={x} cy={y} r={9} />
          </g>
        );
      })}
    </>
  );
}

function Spiral() {
  const turns = Array.from({ length: TURNS }, (_, i) => i);
  const nodes = turns.map((i) => at(i + 1, 0));
  const strand = (from: number, to: number, back: boolean) =>
    [-1, 0, 1].map((j) => (
      <path key={`${from}${j}`} d={line(from, to, j)} stroke={STRANDS[j + 1]} opacity={back ? 0.5 : 1} />
    ));
  const [dx, dy] = at(0.5, 1);
  return (
    <svg
      className="spiral"
      viewBox="50 30 850 750"
      role="img"
      aria-label="An upward spiral of three strands that starts from a converge. In each turn the strands diverge, then converge again at a point where work is published. Each turn is wider and carries more than the one below."
    >
      <g fill="none" strokeWidth={11} strokeLinecap="round">
        {turns.map((i) => <g key={i}>{strand(i + 0.5, i + 1, true)}</g>)}
        {turns.map((i) => <g key={i}>{strand(i, i + 0.5, false)}</g>)}
      </g>
      {turns.map((i) => [-1, 0, 1].map((j) => <Bits key={`${i}${j}`} turn={i} j={j} />))}
      <circle cx={at(0, 0)[0]} cy={at(0, 0)[1]} r={19} fill="var(--ink)" />
      <text x={at(0, 0)[0] + 34} y={at(0, 0)[1] + 9} fill="var(--ink)" fontWeight={600}>Converge</text>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y}H${x + 116}`} stroke="var(--ink)" strokeWidth={4} />
          <circle cx={x + 128} cy={y} r={12} fill="none" stroke="var(--ink)" strokeWidth={4} />
          <circle cx={x} cy={y} r={22 + i * 4} fill="var(--ink)" />
        </g>
      ))}
      <g fill="var(--ink)" fontWeight={600}>
        <text x={dx + 8} y={dy + 122} textAnchor="middle">Diverge</text>
        <text x={nodes[0][0] + 2} y={nodes[0][1] + 66} textAnchor="middle">Converge</text>
        <text x={nodes[0][0] + 152} y={nodes[0][1] + 9}>Publish</text>
      </g>
    </svg>
  );
}

export default function Process() {
  return (
    <div className="process">
      <ol className="steps">
        <li>
          <h3>Converge</h3>
          <p>We start together. Everyone shares what they&rsquo;ve tried, what they&rsquo;ve learned and what they need, and leaves with new bits from the others.</p>
        </li>
        <li>
          <h3>Diverge</h3>
          <p>We trust each other to follow our own goals, inside the networks we&rsquo;re each part of, and do the work that matters to us.</p>
        </li>
        <li>
          <h3>Publish</h3>
          <p>We converge again, and everything that isn&rsquo;t private goes out as public research. The next turn starts from higher up.</p>
        </li>
      </ol>
      <Spiral />
    </div>
  );
}
