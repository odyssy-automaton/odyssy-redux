"use client";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { COLORS } from "@/lib/site";

const GLYPHS = [..."─│╭╮╰╯○●┼·=+"];
const INKS = ["#7c58c8", "#7c58c8", COLORS.lavender, COLORS.sand, COLORS.crimson, COLORS.yellow];
const LENGTH = 720;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** On load and on page changes, the screen starts as a field of characters that clears outward from the center. */
export default function AsciiTransition() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useIsoLayout(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d");
    if (!ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.display = "none";
      return;
    }
    const w = innerWidth, h = innerHeight;
    const paper = getComputedStyle(document.body).backgroundColor;
    const cw = 14, ch = 22;
    el.width = w;
    el.height = h;
    el.style.display = "block";
    ctx.font = "18px ui-monospace, Menlo, Consolas, monospace";
    ctx.textBaseline = "top";
    const far = Math.hypot(w / 2, h / 2);
    const cells: { x: number; y: number; t: number; ink: string }[] = [];
    for (let y = 0; y < h; y += ch) {
      for (let x = 0; x < w; x += cw) {
        const t = (Math.hypot(x - w / 2, y - h / 2) / far) * 0.62 + Math.random() * 0.3;
        cells.push({ x, y, t, ink: INKS[Math.floor(Math.random() * INKS.length)] });
      }
    }
    let frame = 0;
    const start = performance.now();
    const paint = (now: number) => {
      const p = Math.max(0, (now - start) / LENGTH);
      ctx.clearRect(0, 0, w, h);
      for (const c of cells) {
        if (p > c.t + 0.08) continue;
        ctx.fillStyle = paper;
        ctx.fillRect(c.x, c.y, cw + 1, ch + 1);
        if (p > c.t - 0.35) {
          ctx.fillStyle = c.ink;
          ctx.fillText(GLYPHS[Math.floor(Math.random() * GLYPHS.length)], c.x, c.y);
        }
      }
      if (p < 1) frame = requestAnimationFrame(paint);
      else el.style.display = "none";
    };
    paint(start);
    // Never leave the page covered, even if the browser stops sending frames.
    const guard = setTimeout(() => (el.style.display = "none"), LENGTH + 400);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(guard);
    };
  }, [pathname]);

  return <canvas ref={ref} className="ascii" aria-hidden="true" />;
}
