"use client";
import { useEffect, useRef } from "react";

const BANDS = ["#ff3b4e", "#ff8a2b", "#ffe14a", "#46d36b", "#35a7ff", "#8d5bff"];
const W = 1000;
const H = 750;
const CX = 480;
const TOP = 130;
const BASE = 590;
const RADIUS = 265;
const TILT = 0.2;

type P = [number, number];

/** A glass pyramid turning in a beam of light. White goes in, a spectrum comes out and shifts as it spins. */
function draw(ctx: CanvasRenderingContext2D, angle: number) {
  ctx.fillStyle = "#07060f";
  ctx.fillRect(0, 0, W, H);

  const apex: P = [CX, TOP];
  const corners = [0, 1, 2].map((i) => {
    const a = angle + (i * Math.PI * 2) / 3;
    return { p: [CX + Math.cos(a) * RADIUS, BASE + Math.sin(a) * RADIUS * TILT] as P, depth: Math.sin(a) };
  });

  // Where the outline sits at the height of the beam, so the light always meets the glass.
  const beamY = 380;
  const edgeAt = (y: number) => {
    const xs = corners.map(({ p }) => CX + ((p[0] - CX) * (y - TOP)) / (p[1] - TOP));
    return [Math.min(...xs), Math.max(...xs)];
  };
  const [inX] = edgeAt(beamY);
  const outY = beamY - 26;
  const outX = edgeAt(outY)[1];

  ctx.lineCap = "butt";
  ctx.globalCompositeOperation = "lighter";

  // Incoming white light
  const beam = ctx.createLinearGradient(-20, 0, inX, 0);
  beam.addColorStop(0, "rgba(255,255,255,.55)");
  beam.addColorStop(1, "#fff");
  ctx.strokeStyle = beam;
  for (const [w, a] of [[26, 0.08], [6, 1]]) {
    ctx.globalAlpha = a;
    ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(-20, beamY + 130); ctx.lineTo(inX, beamY); ctx.stroke();
  }

  // Outgoing spectrum: the fan opens and swings with the rotation
  const open = 1 + 0.22 * Math.sin(angle * 3);
  const swing = 26 * Math.cos(angle * 3);
  const far = W + 40;
  const y = (i: number) => outY + 40 + swing + (i - 1.6) * 44 * open;
  const y0 = (i: number) => outY - 15 + i * 5;
  BANDS.forEach((c, i) => {
    ctx.fillStyle = c;
    for (const [grow, a] of [[12, 0.14], [0, 0.92]]) {
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.moveTo(outX, y0(i) - grow / 4); ctx.lineTo(far, y(i) - grow);
      ctx.lineTo(far, y(i + 1) + grow); ctx.lineTo(outX, y0(i + 1) + grow / 4);
      ctx.fill();
    }
  });

  // Light spreading inside the glass
  const inside = ctx.createLinearGradient(inX, 0, outX, 0);
  inside.addColorStop(0, "rgba(255,255,255,.75)");
  inside.addColorStop(1, "rgba(190,170,255,.12)");
  ctx.globalAlpha = 1;
  ctx.fillStyle = inside;
  ctx.beginPath();
  ctx.moveTo(inX, beamY - 3); ctx.lineTo(outX, y0(0)); ctx.lineTo(outX, y0(6)); ctx.lineTo(inX, beamY + 3);
  ctx.fill();

  // Glass faces, back to front
  const faces = [0, 1, 2].map((i) => [corners[i], corners[(i + 1) % 3]]).sort((a, b) => a[0].depth + a[1].depth - b[0].depth - b[1].depth);
  for (const [a, b] of faces) {
    const lit = Math.abs(a.p[0] - b.p[0]) / (RADIUS * 1.75);
    const glass = ctx.createLinearGradient(a.p[0], TOP, b.p[0], BASE);
    glass.addColorStop(0, `rgba(170,190,255,${0.03 + lit * 0.1})`);
    glass.addColorStop(1, `rgba(140,110,230,${0.05 + (1 - lit) * 0.2})`);
    ctx.fillStyle = glass;
    ctx.beginPath(); ctx.moveTo(...apex); ctx.lineTo(...a.p); ctx.lineTo(...b.p); ctx.closePath(); ctx.fill();
  }

  // Edges
  const edge = (from: P, to: P, depth: number) => {
    for (const [w, a] of [[16, 0.07], [3.5, depth > -0.25 ? 0.95 : 0.35]]) {
      ctx.globalAlpha = a;
      ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(...to); ctx.stroke();
    }
  };
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "#cfd6ff";
  corners.forEach((c, i) => {
    const n = corners[(i + 1) % 3];
    edge(apex, c.p, c.depth);
    edge(c.p, n.p, (c.depth + n.depth) / 2);
  });
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

export default function Prism() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const ctx = el.getContext("2d")!;
    ctx.scale(2, 2);
    let angle = 0.35;
    draw(ctx, angle);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      angle += Math.min(50, now - last) * 0.00055;
      last = now;
      draw(ctx, angle);
      frame = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (!e.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
    };
  }, []);
  return <canvas ref={ref} width={W * 2} height={H * 2} />;
}
