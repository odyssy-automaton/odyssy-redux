"use client";
import { useEffect, useRef, useState } from "react";
import { COLORS } from "@/lib/site";

const LINES = ["Dots appear, each on its own.", "They find their neighbors and link up.", "Then the network starts to think. Move across it to join in."];
const FOUND = 4; // seconds until every dot has appeared
const WIRED = 9; // seconds until links are in place

type Node = { x: number; y: number; vx: number; vy: number; born: number; hue: number; r: number; charge: number; glow: number; rest: number; links: number[] };
type Pulse = { from: number; to: number; at: number; speed: number };

/** Dots pop up, settle beside their neighbors, wire together, then pass signals like neurons.
 *  Nothing directs it: a dot fires only when its own neighbors have excited it enough. */
class Mind {
  nodes: Node[] = [];
  pulses: Pulse[] = [];
  time = 0;
  wired = false;
  pointer: { x: number; y: number } | null = null;
  constructor(public w: number, public h: number) {
    const n = Math.max(38, Math.min(120, Math.round((w * h) / 4200)));
    for (let i = 0; i < n; i++) {
      this.nodes.push({
        x: 20 + Math.random() * (w - 40), y: 20 + Math.random() * (h - 40), vx: 0, vy: 0,
        born: (i / n) * FOUND, hue: i % 5, r: i % 7 === 0 ? 9 : 5.5, charge: 0, glow: 0, rest: 0, links: [],
      });
    }
  }
  get stage() {
    return this.time < FOUND ? 0 : this.time < WIRED ? 1 : 2;
  }
  private wire() {
    this.wired = true;
    const { nodes } = this;
    nodes.forEach((a, i) => {
      const near = nodes
        .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
        .filter(({ j, d }) => j !== i && d < 130)
        .sort((p, q) => p.d - q.d)
        .slice(0, a.r > 6 ? 6 : 3);
      for (const { j } of near) {
        if (!a.links.includes(j)) a.links.push(j);
        if (!nodes[j].links.includes(i)) nodes[j].links.push(i);
      }
    });
  }
  private fire(i: number) {
    const a = this.nodes[i];
    a.charge = 0; a.glow = 1; a.rest = 1.5;
    for (const j of a.links) {
      if (this.pulses.length > 160) return;
      const d = Math.hypot(a.x - this.nodes[j].x, a.y - this.nodes[j].y) || 1;
      this.pulses.push({ from: i, to: j, at: 0, speed: 105 / d });
    }
  }
  step(dt: number) {
    const { nodes, w, h } = this;
    this.time += dt;
    if (this.time > FOUND * 0.5 && this.time < WIRED + 3) {
      const gap = Math.sqrt((w * h) / nodes.length) * 1.05;
      for (const a of nodes) {
        if (a.born > this.time) continue;
        let ax = 0, ay = 0;
        for (const b of nodes) {
          if (a === b || b.born > this.time) continue;
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
          if (d < gap) { const f = (d - gap) / gap; ax += (dx / d) * f * 0.3; ay += (dy / d) * f * 0.3; }
          else if (d < gap * 1.4) { ax += (dx / d) * 0.006; ay += (dy / d) * 0.006; }
        }
        a.vx = (a.vx + ax) * 0.9; a.vy = (a.vy + ay) * 0.9;
        a.x = Math.max(16, Math.min(w - 16, a.x + a.vx)); a.y = Math.max(16, Math.min(h - 16, a.y + a.vy));
      }
    }
    if (!this.wired && this.time > WIRED - 2.5) this.wire();
    if (this.time < WIRED) return;
    for (const a of nodes) {
      a.glow *= Math.exp(-dt * 2.4); a.rest -= dt; a.charge *= Math.exp(-dt * 0.45);
    }
    // A stray thought now and then keeps things going.
    if (Math.random() < (dt * nodes.length) / 32) this.fire(Math.floor(Math.random() * nodes.length));
    if (this.pointer) {
      const { x, y } = this.pointer;
      nodes.forEach((a, i) => { if (a.rest <= 0 && Math.hypot(a.x - x, a.y - y) < 36) this.fire(i); });
    }
    const moving = this.pulses;
    this.pulses = [];
    for (const p of moving) {
      p.at += p.speed * dt;
      if (p.at < 1) { this.pulses.push(p); continue; }
      const b = nodes[p.to];
      if (b.rest > 0) continue;
      b.charge += 0.42 + Math.random() * 0.34;
      b.glow = Math.max(b.glow, 0.3);
      if (b.charge > 0.85) this.fire(p.to);
    }
  }
  draw(ctx: CanvasRenderingContext2D) {
    const { nodes } = this;
    const light = document.documentElement.dataset.theme === "light";
    const hues = [light ? COLORS.purple : "#9a77e6", light ? "#d9a800" : COLORS.yellow, COLORS.crimson, COLORS.lavender, light ? "#9a8b6b" : COLORS.sand];
    const spark = light ? COLORS.deep : "#ffffff";
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.lineCap = "round";
    const shown = Math.max(0, Math.min(1, (this.time - WIRED + 2.5) / 2.5));
    if (this.wired) {
      nodes.forEach((a, i) => {
        for (const j of a.links) {
          if (j < i) continue;
          const b = nodes[j];
          ctx.globalAlpha = 0.3 + 0.5 * Math.max(a.glow, b.glow);
          ctx.strokeStyle = hues[a.hue];
          ctx.lineWidth = 1.75;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(a.x + (b.x - a.x) * shown, a.y + (b.y - a.y) * shown); ctx.stroke();
        }
      });
    }
    for (const p of this.pulses) {
      const a = nodes[p.from], b = nodes[p.to];
      const tail = Math.max(0, p.at - 0.28);
      const x = a.x + (b.x - a.x) * p.at, y = a.y + (b.y - a.y) * p.at;
      ctx.globalAlpha = 0.95; ctx.strokeStyle = hues[a.hue]; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail); ctx.lineTo(x, y); ctx.stroke();
      ctx.fillStyle = spark; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
    }
    for (const a of nodes) {
      const age = (this.time - a.born) / 0.45;
      if (age <= 0) continue;
      const pop = age >= 1 ? 1 : 1 + 2.7 * (age - 1) ** 3 + 1.7 * (age - 1) ** 2; // overshoots, then settles
      const r = Math.max(0, a.r * pop);
      if (a.glow > 0.03) {
        ctx.globalAlpha = a.glow * 0.3; ctx.fillStyle = hues[a.hue];
        ctx.beginPath(); ctx.arc(a.x, a.y, r + 16 * a.glow, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = a.glow > 0.55 ? spark : hues[a.hue]; ctx.strokeStyle = hues[a.hue]; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(a.x, a.y, r, 0, 7); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

export default function NeuralNetwork() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const mind = useRef<Mind | null>(null);
  const wake = useRef<() => void>(() => {});
  const live = useRef(true);
  const [paused, setPaused] = useState(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    live.current = !paused;
    wake.current();
  }, [paused]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, last = 0, visible = false;
    const tick = (now: number) => {
      frame = 0;
      if (!mind.current || !visible || !live.current) return;
      mind.current.step(Math.min(0.04, (now - last) / 1000));
      last = now;
      mind.current.draw(ctx);
      setStage(mind.current.stage);
      frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (frame || calm) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || (mind.current?.w === w && mind.current.h === h)) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const seen = mind.current?.time ?? 0;
      mind.current = new Mind(w, h);
      // Without motion, or after a resize, skip ahead to the finished network.
      if (calm || seen > WIRED) for (let i = 0; i < 480; i++) mind.current.step(0.03);
      mind.current.draw(ctx);
      setStage(mind.current.stage);
      wake.current();
    });
    size.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake.current();
    });
    seen.observe(el);
    const theme = new MutationObserver(() => mind.current?.draw(ctx));
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect(); seen.disconnect(); theme.disconnect();
      mind.current = null;
    };
  }, []);

  const point = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (mind.current) mind.current.pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const leave = () => {
    if (mind.current) mind.current.pointer = null;
  };
  return (
    <figure className="neural">
      <canvas ref={canvas} onPointerMove={point} onPointerLeave={leave} onPointerUp={leave} role="img" aria-label="Dots appear, link to their neighbors, then pass signals to each other like neurons in a brain." />
      <figcaption>
        <span>{LINES[stage]}</span>
        <button type="button" className="motion-toggle" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
      </figcaption>
    </figure>
  );
}
