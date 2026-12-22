"use client";
import { useEffect, useRef, useState } from "react";
import { gold, isLight, MONO, Sheet, violet } from "@/lib/ascii";
import { COLORS } from "@/lib/site";

const MODES = [
  {
    name: "Understand",
    text: "Build a shared picture of what is going on and what matters.",
    work: "Superprism, our work now",
    rule: "Each letter finds its neighbors and links up.",
  },
  {
    name: "Decide",
    text: "Turn many views into a choice the group accepts.",
    work: "DAOhaus, Moloch v3",
    rule: "Each letter listens to its neighbors until they agree on a color.",
  },
  {
    name: "Act",
    text: "Put people and resources behind that choice.",
    work: "Raid Guild, MetaCartel, Public Nouns",
    rule: "Each letter matches its neighbors’ direction, and the group moves as one.",
  },
];

const HUES = [COLORS.purple, COLORS.yellow, COLORS.crimson, COLORS.lavender, COLORS.sand];
const REACH = 92;

type Dot = { x: number; y: number; vx: number; vy: number; hue: number; link: number };

/** A small simulation with no leader: every rule below looks only at nearby dots. */
class Swarm {
  dots: Dot[] = [];
  agreedFor = 0;
  pointer: { x: number; y: number } | null = null;
  constructor(public w: number, public h: number) {
    const n = Math.max(44, Math.min(100, Math.round((w * h) / 3600)));
    for (let i = 0; i < n; i++) {
      this.dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: Math.random() - 0.5,
        vy: Math.random() - 0.5,
        hue: i % HUES.length,
        link: 0,
      });
    }
  }
  mixHues() {
    this.agreedFor = 0;
    for (const d of this.dots) d.hue = Math.floor(Math.random() * HUES.length);
  }
  step(mode: number) {
    const { dots, w, h } = this;
    const reach = REACH * [1, 1.45, 1.9][mode];
    for (const a of dots) {
      let ax = 0, ay = 0, hx = 0, hy = 0, cx = 0, cy = 0, near = 0, heard = -1;
      for (const b of dots) {
        if (a === b) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.01;
        if (d > reach) continue;
        near++;
        hx += b.vx; hy += b.vy;
        if (Math.random() < 1 / near) heard = b.hue;
        // Keep a comfortable distance: push apart when close, draw together when far.
        // The pull is shared among neighbors, so a crowd never collapses into a ball.
        const rest = mode === 2 ? 46 : 56;
        if (d < rest) {
          ax += (dx / d) * ((d - rest) / rest) * (mode === 2 ? 0.3 : 0.09);
          ay += (dy / d) * ((d - rest) / rest) * (mode === 2 ? 0.3 : 0.09);
        } else {
          cx += dx / d;
          cy += dy / d;
        }
      }
      if (near) {
        ax += (cx / near) * 0.05;
        ay += (cy / near) * 0.05;
      }
      if (mode === 1 && heard >= 0 && Math.random() < 0.2) a.hue = heard;
      if (mode === 2 && near) {
        const m = Math.hypot(hx, hy) || 1;
        ax += (hx / m) * 0.22; ay += (hy / m) * 0.22;
      }
      const edge = mode === 2 ? 70 : 26;
      const turn = mode === 2 ? 0.35 : 0.09;
      if (a.x < edge) ax += turn; if (a.x > w - edge) ax -= turn;
      if (a.y < edge) ay += turn; if (a.y > h - edge) ay -= turn;
      if (this.pointer) {
        const dx = a.x - this.pointer.x, dy = a.y - this.pointer.y, d = Math.hypot(dx, dy) || 1;
        if (d < 80) { ax += (dx / d) * 0.35; ay += (dy / d) * 0.35; }
      }
      a.vx += ax; a.vy += ay;
      const speed = Math.hypot(a.vx, a.vy) || 0.01;
      if (mode === 2) {
        const s = 1.25 / speed; a.vx *= s * 0.2 + 0.8; a.vy *= s * 0.2 + 0.8;
      } else { a.vx *= 0.93; a.vy *= 0.93; }
      a.link += ((mode === 2 ? 0.25 : 1) - a.link) * 0.02;
    }
    for (const a of dots) {
      a.x = Math.max(6, Math.min(w - 6, a.x + a.vx));
      a.y = Math.max(6, Math.min(h - 6, a.y + a.vy));
    }
    // Once everyone agrees, hold the moment, then start a new question.
    if (mode === 1 && dots.every((d) => d.hue === dots[0].hue) && ++this.agreedFor > 180) this.mixHues();
  }
  /** Links become slashes and dashes, dots become letters. */
  draw(ctx: CanvasRenderingContext2D) {
    const { dots } = this;
    const sheet = new Sheet(ctx, this.w, this.h, 8, 15);
    const hues = [violet(), gold(), COLORS.crimson, isLight() ? "#6f66ad" : COLORS.lavender, isLight() ? "#8b7c5e" : COLORS.sand];
    sheet.clear();
    const used = new Set<number>();
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d > REACH * 0.8) continue;
        ctx.globalAlpha = Math.min(0.9, (1 - d / REACH) * 2.2) * Math.min(a.link, b.link);
        const lean = Math.abs(dy) / (Math.abs(dx) || 0.01);
        const char = lean < 0.45 ? "-" : lean > 2.6 ? "|" : dx * dy > 0 ? "\\" : "/";
        const steps = Math.ceil(d / 7);
        for (let s = 1; s < steps; s++) {
          const x = Math.floor((a.x + (dx * s) / steps) / 8), y = Math.floor((a.y + (dy * s) / steps) / 15);
          const id = y * 1000 + x;
          if (used.has(id)) continue;
          used.add(id);
          sheet.put(x, y, char, hues[a.hue]);
        }
      }
    }
    ctx.globalAlpha = 1;
    ctx.font = `700 21px ${MONO}`;
    const paper = isLight() ? COLORS.cream : "#130c26";
    dots.forEach((d, i) => {
      ctx.fillStyle = paper;
      ctx.beginPath(); ctx.arc(d.x, d.y, 9, 0, 7); ctx.fill();
      ctx.fillStyle = hues[d.hue];
      ctx.fillText(i % 6 === 0 ? "@" : i % 3 === 0 ? "O" : "o", d.x, d.y);
    });
  }
}

export default function Network() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState(0);
  const [picked, setPicked] = useState(false);
  const [paused, setPaused] = useState(false);
  const live = useRef({ mode, paused });
  const redraw = useRef<() => void>(() => {});
  const swarm = useRef<Swarm | null>(null);

  useEffect(() => {
    live.current = { mode, paused };
    if (mode === 1) swarm.current?.mixHues();
    redraw.current();
  }, [mode, paused]);

  useEffect(() => {
    if (picked || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setMode((m) => (m + 1) % MODES.length), 14000);
    return () => clearInterval(t);
  }, [picked, paused]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = false;

    const still = () => {
      const s = swarm.current;
      if (!s) return;
      for (let i = 0; i < 400; i++) s.step(live.current.mode);
      s.draw(ctx);
    };
    const tick = () => {
      frame = 0;
      const s = swarm.current;
      if (!s || !visible || live.current.paused) return;
      s.step(live.current.mode);
      s.draw(ctx);
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (reduce) still();
      else if (!frame) frame = requestAnimationFrame(tick);
    };
    redraw.current = wake;

    const size = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      if (!width) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      el.width = width * dpr;
      el.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      swarm.current = new Swarm(width, height);
      swarm.current.draw(ctx);
      wake();
    });
    size.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce) wake();
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
    };
  }, []);

  const point = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (swarm.current) swarm.current.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const release = () => {
    if (swarm.current) swarm.current.pointer = null;
  };

  return (
    <div className="network">
      <div className="modes" role="group" aria-label="What a self-organizing group does">
        {MODES.map((m, i) => (
          <button key={m.name} type="button" aria-pressed={mode === i} onClick={() => { setMode(i); setPicked(true); }}>
            <span className="mode-jack" aria-hidden="true">{mode === i ? "●" : "○"}</span>
            <strong>{m.name}</strong>
            <span>{m.text}</span>
            <small>{m.work}</small>
          </button>
        ))}
      </div>
      <figure>
        <canvas ref={canvas} onPointerMove={point} onPointerLeave={release} onPointerUp={release} role="img" aria-label={`Animated letters. ${MODES[mode].rule}`} />
        <figcaption>
          <span>{MODES[mode].rule} Nobody is in charge.</span>
          <button type="button" className="motion-toggle" onClick={() => setPaused((p) => !p)}>
            {paused ? "Play" : "Pause"}
          </button>
        </figcaption>
      </figure>
    </div>
  );
}
