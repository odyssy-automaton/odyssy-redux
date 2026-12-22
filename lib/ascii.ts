import { useEffect, useRef } from "react";

export const MONO = "ui-monospace, Menlo, Consolas, 'DejaVu Sans Mono', monospace";

/** A canvas treated as a sheet of characters. */
export class Sheet {
  cols = 0;
  rows = 0;
  constructor(public ctx: CanvasRenderingContext2D, public w: number, public h: number, public cw: number, public ch: number) {
    this.cols = Math.ceil(w / cw);
    this.rows = Math.ceil(h / ch);
    ctx.font = `600 ${ch * 0.86}px ${MONO}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
  }
  clear() {
    this.ctx.clearRect(0, 0, this.w, this.h);
  }
  put(x: number, y: number, char: string, color: string) {
    this.ctx.fillStyle = color;
    this.ctx.fillText(char, (x + 0.5) * this.cw, (y + 0.5) * this.ch);
  }
}

type Paint = (sheet: Sheet, seconds: number) => void;

/** Sizes a canvas to its box and repaints it while it is on screen. With reduced motion it paints once. */
export function useSheet(cell: [number, number], fps: number, setup: (sheet: Sheet) => Paint, key: unknown = 0) {
  const ref = useRef<HTMLCanvasElement>(null);
  const latest = useRef(setup);
  latest.current = setup;
  const [cw, ch] = cell;

  useEffect(() => {
    const el = ref.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paint: Paint | undefined;
    let sheet: Sheet;
    let frame = 0;
    let shown = 0;
    let visible = false;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - shown < 1000 / fps - 4) return;
      shown = now;
      paint?.(sheet, now / 1000);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!paint) return;
      if (calm || fps === 0) paint(sheet, 0);
      else if (visible) frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(() => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      el.width = w * dpr;
      el.height = h * dpr;
      const ctx = el.getContext("2d")!;
      ctx.scale(dpr, dpr);
      sheet = new Sheet(ctx, w, h, cw, ch);
      paint = latest.current(sheet);
      run();
    });
    size.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    seen.observe(el);
    const theme = new MutationObserver(run);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      theme.disconnect();
    };
  }, [cw, ch, fps, key]);

  return ref;
}

export const isLight = () => document.documentElement.dataset.theme === "light";
export const ink = () => (isLight() ? "#261c46" : "#fbfbf8");
export const violet = () => (isLight() ? "#5e3f97" : "#9a77e6");
export const gold = () => (isLight() ? "#b88a00" : "#f5e759");
