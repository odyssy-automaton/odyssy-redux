"use client";
import { gold, ink, useSheet, violet } from "@/lib/ascii";
import { COLORS } from "@/lib/site";

const TURNS = 3;
const TAU = Math.PI * 2;
const W = 850;
const H = 750;
const OUT = "diverge·";
const BACK = "converge·";

/** Point on strand `j` (-1, 0, 1) after `t` turns. The strands part mid-turn and meet at every whole turn. */
function at(t: number, j: number) {
  const spread = Math.sin((t % 1) * Math.PI) ** 0.8 * j;
  const r = 150 + 42 * t + spread * 46;
  const a = t * TAU;
  return [350 + r * Math.cos(a), 610 - 168 * t + r * 0.27 * Math.sin(a) + spread * 26 * Math.sin(a)] as const;
}

const PATHS = [-1, 0, 1].map((j) => Array.from({ length: 1201 }, (_, i) => ({ t: (i / 1200) * TURNS, p: at((i / 1200) * TURNS, j) })));

function Spiral() {
  const canvas = useSheet([9, 16], 14, (sheet) => {
    const k = Math.min(sheet.w / W, sheet.h / H);
    const ox = (sheet.w - W * k) / 2;
    const cell = ([x, y]: readonly [number, number]) => [Math.floor((ox + x * k) / sheet.cw), Math.floor((y * k) / sheet.ch)];
    // Letters sit in consecutive cells, so each strand spells its phase as it climbs.
    const strands = PATHS.map((path) => {
      const cells: { x: number; y: number; t: number }[] = [];
      for (const { t, p } of path) {
        const [x, y] = cell(p);
        const last = cells[cells.length - 1];
        if (!last || last.x !== x || last.y !== y) cells.push({ x, y, t });
      }
      return cells;
    });

    return (_, time) => {
      const { ctx } = sheet;
      sheet.clear();
      const colors = [COLORS.crimson, gold(), violet()];
      const shift = Math.floor(time * 4);
      const taken = new Set<string>();
      const lay = (front: boolean) =>
        strands.forEach((cells, s) =>
          cells.forEach(({ x, y, t }, i) => {
            const half = t % 1 < 0.5;
            const id = `${x},${y}`;
            if (half !== front || taken.has(id)) return;
            taken.add(id);
            const word = half ? OUT : BACK;
            ctx.globalAlpha = front ? 1 : 0.55;
            // The front runs right to left, so its letters are laid in reverse to stay readable.
            const n = half ? shift - i : i - shift;
            sheet.put(x, y, word[((n % word.length) + word.length) % word.length], colors[s]);
          }),
        );
      lay(true);
      lay(false);
      ctx.globalAlpha = 1;

      const dot = (p: readonly [number, number], r: number, fill: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(ox + p[0] * k, p[1] * k, r, 0, TAU);
        ctx.fill();
      };
      // More bits on every turn: what came together at the previous converge.
      for (let turn = 0; turn < TURNS; turn++) {
        const count = turn * 2 + 1;
        for (let s = 0; s < 3; s++) {
          for (let i = 0; i < count; i++) {
            const f = (time / 10 + (i + s / 3 + 0.4) / count) % 1;
            dot(at(turn + f, s - 1), 5.5, colors[(i + s + 1) % 3]);
          }
        }
      }
      const main = ink();
      ctx.save();
      ctx.font = `700 ${sheet.w < 480 ? 12.5 : 16.8}px ${ctx.font.split("px ")[1]}`;
      ctx.textAlign = "left";
      const say = (text: string, x: number, y: number) => {
        ctx.fillStyle = main;
        ctx.fillText(text, x, y);
      };
      dot(at(0, 0), 7, main);
      for (let i = 1; i <= TURNS; i++) {
        const p = at(i, 0);
        dot(p, 11 + i * 2, main);
        const x = ox + p[0] * k + 18 + i * 2;
        say("──▸", x, p[1] * k);
        if (i === 1) {
          say("Publish", x + (sheet.w < 480 ? 26 : 36), p[1] * k);
          say("Converge", x - 60, p[1] * k + 34);
          const q = at(0.42, 1);
          say("Diverge", ox + q[0] * k - 52, q[1] * k + 10 + 45 * k);
        }
      }
      ctx.restore();
    };
  });
  return (
    <canvas
      ref={canvas}
      className="spiral"
      role="img"
      aria-label="An upward spiral of three strands. In each turn the strands diverge, then converge at a point where work is published. Each turn is wider and carries more than the one below."
    />
  );
}

export default function Process() {
  return (
    <div className="process">
      <ol className="steps">
        <li>
          <h3>Diverge</h3>
          <p>For two weeks, each of us follows our own direction: building, writing and testing ideas with real people.</p>
        </li>
        <li>
          <h3>Converge</h3>
          <p>We meet and put what we found on the table. Everyone leaves with new bits from the others to work into their next turn.</p>
        </li>
        <li>
          <h3>Publish</h3>
          <p>What we learned goes in the journal, free for anyone to use. Then we go around again, starting from higher up.</p>
        </li>
      </ol>
      <Spiral />
    </div>
  );
}
