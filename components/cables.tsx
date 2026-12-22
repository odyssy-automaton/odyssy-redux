import { COLORS } from "@/lib/site";

/** Drawing parts taken from the original Odyssy hero: cables, bundles, jacks and level meters. */

/** Horizontal → vertical → horizontal path with rounded corners. */
export function elbow(x0: number, y0: number, xm: number, y1: number, x1: number, r1 = 32, r2 = r1) {
  const d = Math.sign(y1 - y0);
  return `M${x0} ${y0}H${xm - r1}A${r1} ${r1} 0 0 ${d > 0 ? 1 : 0} ${xm} ${y0 + d * r1}V${y1 - d * r2}A${r2} ${r2} 0 0 ${d > 0 ? 0 : 1} ${xm + r2} ${y1}H${x1}`;
}

export function Bundle({ x0, y0, xm, y1, x1, color, gap = 8 }: { x0: number; y0: number; xm: number; y1: number; x1: number; color: string; gap?: number }) {
  const down = y1 > y0;
  return (
    <g fill="none" stroke={color} strokeWidth={3.5}>
      {[0, 1, 2, 3, 4].map((i) => {
        const near = 14 + i * gap;
        const far = 14 + (4 - i) * gap;
        return (
          <path
            key={i}
            d={elbow(x0, y0 + i * gap, down ? xm - i * gap : xm + i * gap, y1 + i * gap, x1, down ? far : near, down ? near : far)}
          />
        );
      })}
    </g>
  );
}

export function Jack({ x, y, color, fill = "none", r = 11 }: { x: number; y: number; color: string; fill?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={color} strokeWidth={3.5} />;
}

export function Leds({ x, y, n, colors }: { x: number; y: number; n: number; colors: string[] }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={x} y={y - i * 9} width={24} height={4} fill={colors[Math.min(colors.length - 1, Math.floor((i / n) * colors.length))]} />
      ))}
    </g>
  );
}

function seeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;
const SCHEMES = [
  { bg: yellow, thick: purple, second: cream, bundle: crimson, thin: deep },
  { bg: purple, thick: yellow, second: lavender, bundle: cream, thin: sand },
  { bg: lavender, thick: deep, second: yellow, bundle: cream, thin: purple },
  { bg: crimson, thick: yellow, second: deep, bundle: cream, thin: cream },
  { bg: sand, thick: purple, second: yellow, bundle: crimson, thin: deep },
];

/** Cover art generated from a post's slug, so every new post gets its own patch.
 *  `index` counts from the oldest post, which keeps neighbors distinct and a post's cover stable over time. */
export function Cover({ slug, index }: { slug: string; index: number }) {
  const rnd = seeded(slug);
  const s = SCHEMES[index % SCHEMES.length];
  const pick = (a: number, b: number) => Math.round(a + rnd() * (b - a));
  const flip = rnd() > 0.5 ? "translate(400 0) scale(-1 1)" : undefined;
  const leds = (x: number, y: number) =>
    [0, 1, 2].map((i) => <Leds key={i} x={x + i * 34} y={y} n={pick(3, 9)} colors={[s.thin, s.thick]} />);
  const cable = (d: string, color: string) => <path d={d} fill="none" stroke={color} strokeWidth={16} />;

  const layouts = [
    // Two cables crossing under a falling bundle
    () => (
      <>
        {cable(elbow(-10, 200, pick(170, 240), 118, 410), s.second)}
        {cable(elbow(-10, 72, pick(90, 150), 170, 410), s.thick)}
        <Bundle x0={-10} y0={20} xm={pick(260, 320)} y1={194} x1={410} color={s.bundle} />
      </>
    ),
    // Level meters below a wide sweep
    () => (
      <>
        <Bundle x0={-10} y0={182} xm={pick(150, 200)} y1={26} x1={410} color={s.bundle} />
        {cable(`M-10 ${pick(112, 122)}H410`, s.thick)}
        {leds(270, 214)}
        <path d="M-10 60H64" stroke={s.thin} strokeWidth={3.5} />
        <Jack x={75} y={60} color={s.thin} fill={s.bg} />
      </>
    ),
    // One big node with everything running into it
    () => {
      const x = pick(230, 270);
      return (
        <>
          {cable(elbow(-10, 40, pick(80, 120), 120, x), s.thick)}
          {cable(elbow(-10, 204, pick(130, 160), 120, x), s.second)}
          <path d={`M${x} 120H410`} stroke={s.thin} strokeWidth={3.5} />
          <path d={`M${x} 120V-10`} stroke={s.bundle} strokeWidth={16} />
          <circle cx={x} cy={120} r={50} fill={s.bundle} />
          <circle cx={x} cy={120} r={24} fill={s.bg} />
          <Leds x={350} y={206} n={pick(4, 7)} colors={[s.thin, s.thick]} />
        </>
      );
    },
  ];
  return (
    <svg className="cover" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="240" fill={s.bg} />
      <g transform={flip}>{layouts[index % layouts.length]()}</g>
    </svg>
  );
}
