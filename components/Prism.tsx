import { COLORS } from "@/lib/site";
import { Jack, Leds } from "./cables";

const { deep, purple, yellow, crimson, lavender, sand, cream } = COLORS;
const BANDS = [crimson, yellow, sand, lavender, "#9a77e6"];
const BAND = 46;
const outY = (i: number) => 268 + i * BAND;
const inY = (i: number) => 344 + i * 15;
const edgeX = (y: number) => 460 + (y - 130) * 0.568;
const curve = (y0: number, y1: number) => `C740 ${y0} 730 ${y1} 860 ${y1}`;

/** One line of light goes into the prism and leaves as a ribbon of cables. */
export default function Prism() {
  return (
    <svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMid slice">
      <rect width={1000} height={750} fill={deep} />
      <path d="M-20 160H150" stroke={lavender} strokeWidth={6} />
      <Jack x={168} y={160} color={lavender} r={18} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${820 + i * 52} 170) scale(1.6)`}><Leds x={0} y={0} n={[4, 8, 6][i]} colors={[purple, crimson, yellow]} /></g>)}
      {BANDS.map((c, i) => {
        const a = inY(i), b = inY(i + 1), y = outY(i), z = outY(i + 1);
        return <path key={c} fill={c} d={`M${edgeX(a)} ${a}${curve(a, y)}H1020V${z}H860C730 ${z} 740 ${b} ${edgeX(b)} ${b}Z`} />;
      })}
      <path d="M460 130L720 588H200Z" fill={purple} />
      <path d={`M334 366L${edgeX(344)} 344L${edgeX(419)} 419Z`} fill={cream} opacity={0.4} />
      <path d="M-20 466L334 366" stroke={cream} strokeWidth={20} />
      <path d="M460 130L720 588H200Z" fill="none" stroke={cream} strokeWidth={28} strokeLinejoin="round" />
      <circle className="signal" r={7} fill={deep}><animateMotion path="M-20 466L322 369" dur="2.4s" repeatCount="indefinite" /></circle>
      {BANDS.map((c, i) => {
        const a = (inY(i) + inY(i + 1)) / 2, y = outY(i) + BAND / 2;
        return (
          <circle key={c} className="signal" r={8} fill={deep}>
            <animateMotion path={`M${edgeX(a) + 20} ${a}${curve(a, y)}H1030`} dur="2.4s" begin={`${-0.35 * i}s`} repeatCount="indefinite" />
          </circle>
        );
      })}
    </svg>
  );
}
