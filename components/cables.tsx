/** Pipe art built from box-drawing characters. The slug decides the pattern, so every post gets its own. */

const TINTS = ["var(--crimson)", "var(--gold)", "var(--violet)", "var(--lavender-ink)", "var(--sand-ink)"];
// Directions: 0 right, 1 down, 2 left, 3 up. PIPE[came from][going to]
const PIPE: Record<string, string> = { "00": "─", "11": "│", "33": "│", "01": "╮", "03": "╯", "10": "╰", "30": "╭" };

function seeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function Pipes({ slug, cols, rows, count }: { slug: string; cols: number; rows: number; count: number }) {
  const rnd = seeded(slug);
  const grid: ({ ch: string; c: number } | null)[][] = Array.from({ length: rows }, () => Array(cols).fill(null));
  for (let k = 0; k < count; k++) {
    let x = 0;
    let y = Math.floor(((k + rnd()) / count) * rows);
    let dir = 0;
    const end = rnd() < 0.45 ? Math.floor(cols * (0.3 + rnd() * 0.6)) : cols;
    while (x < cols) {
      if (x >= end && dir === 0) {
        grid[y][x] = { ch: "○", c: k };
        break;
      }
      let next = dir;
      if (dir === 0 && x > 2 && rnd() < 0.09) next = rnd() < 0.5 ? 1 : 3;
      else if (dir !== 0 && rnd() < 0.45) next = 0;
      if ((next === 1 && y >= rows - 1) || (next === 3 && y <= 0)) next = 0;
      grid[y][x] = { ch: PIPE[`${dir}${next}`], c: k };
      dir = next;
      if (dir === 0) x++;
      else y += dir === 1 ? 1 : -1;
    }
  }
  return (
    <pre className="pipes" aria-hidden="true">
      {grid.map((row, y) => {
        const runs: { text: string; c: number }[] = [];
        for (const cell of row) {
          const c = cell ? cell.c : -1;
          const last = runs[runs.length - 1];
          if (last && last.c === c) last.text += cell?.ch ?? " ";
          else runs.push({ text: cell?.ch ?? " ", c });
        }
        return (
          <span key={y}>
            {runs.map((r, i) => (r.c < 0 ? r.text : <b key={i} style={{ color: TINTS[r.c % TINTS.length] }}>{r.text}</b>))}
            {"\n"}
          </span>
        );
      })}
    </pre>
  );
}
