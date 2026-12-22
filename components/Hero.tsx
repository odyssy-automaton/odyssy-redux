"use client";
import { useEffect, useRef } from "react";
import { gold, isLight, useSheet, violet } from "@/lib/ascii";
import { COLORS } from "@/lib/site";

const FLOW = "understand·decide·act·together·";
const SUB_X = 4;
const SUB_Y = 8;

const ANCHORS: [number, number, number, () => string][] = [
  [94, 62, 150, violet],
  [245, 231, 88, gold],
  [236, 43, 93, () => COLORS.crimson],
  [138, 131, 189, () => (isLight() ? "#6f66ad" : COLORS.lavender)],
  [193, 180, 154, () => (isLight() ? "#8b7c5e" : COLORS.sand)],
];

/** The original odyssy.io animation, played off screen and redrawn in characters.
 *  Thin lines become box-drawing strokes. Thick cables carry the words in FLOW. */
export default function Hero() {
  const source = useRef<CanvasRenderingContext2D | null>(null);
  const needsStill = useRef<() => void>(() => {});

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    let stop = () => {};
    (async () => {
      const [{ default: lottie }, intro, loop] = await Promise.all([
        import("lottie-web/build/player/lottie_light_canvas"),
        fetch("/img/Intro__Animation--1.json").then((r) => r.json()),
        fetch("/img/Intro__Animation--2.json").then((r) => r.json()),
      ]);
      if (dead) return;
      const canvas = document.createElement("canvas");
      canvas.width = 2280 / 4;
      canvas.height = 1060 / 4;
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      const play = (animationData: unknown, looping: boolean) =>
        lottie.loadAnimation({
          animationData,
          renderer: "canvas",
          loop: looping,
          autoplay: !calm,
          rendererSettings: { context: ctx, clearCanvas: true, preserveAspectRatio: "none", dpr: 1 },
          // With a container the player would make its own canvas and ignore this one.
        } as unknown as Parameters<typeof lottie.loadAnimation>[0]);
      source.current = ctx;
      const startLoop = () => {
        const anim = play(loop, true);
        stop = () => anim.destroy();
        if (calm) {
          anim.goToAndStop(0, true);
          needsStill.current();
        }
      };
      if (calm) return startLoop();
      const first = play(intro, false);
      stop = () => first.destroy();
      first.addEventListener("complete", () => {
        setTimeout(() => {
          if (dead) return;
          first.destroy();
          startLoop();
        });
      });
    })().catch(() => {
      /* The wordmark and tagline stand on their own if the animation can't load. */
    });
    return () => {
      dead = true;
      stop();
    };
  }, []);

  const canvas = useSheet([9, 18], 20, (sheet) => {
    // Same crop as the original: fill the stage, keep the center.
    const scale = Math.max(sheet.w / 2280, sheet.h / 1060);
    const small = document.createElement("canvas");
    small.width = sheet.cols * SUB_X;
    small.height = sheet.rows * SUB_Y;
    const mini = small.getContext("2d", { willReadFrequently: true })!;
    const dw = (2280 * scale * SUB_X) / sheet.cw;
    const dh = (1060 * scale * SUB_Y) / sheet.ch;
    const dx = ((sheet.w * SUB_X) / sheet.cw - dw) / 2;
    const dy = ((sheet.h * SUB_Y) / sheet.ch - dh) / 2;

    // Keep a clear space around the wordmark and tagline.
    const stage = canvas.current!.getBoundingClientRect();
    const quiet = [...canvas.current!.parentElement!.querySelectorAll("h1 img, .hero-mark p")].map((el) => {
      const r = el.getBoundingClientRect();
      return [(r.left - stage.left) / sheet.cw - 1, (r.top - stage.top) / sheet.ch - 0.7, (r.right - stage.left) / sheet.cw + 1, (r.bottom - stage.top) / sheet.ch + 0.4];
    });
    const isQuiet = (x: number, y: number) => quiet.some(([l, t, r, b]) => x + 1 > l && x < r && y + 1 > t && y < b);

    const paint = (_: unknown, t: number) => {
      sheet.clear();
      if (!source.current) return;
      mini.clearRect(0, 0, small.width, small.height);
      mini.drawImage(source.current.canvas, dx, dy, dw, dh);
      const { data } = mini.getImageData(0, 0, small.width, small.height);
      const colors = ANCHORS.map(([, , , c]) => c());
      const shift = Math.floor(t * 7);
      for (let y = 0; y < sheet.rows; y++) {
        for (let x = 0; x < sheet.cols; x++) {
          if (isQuiet(x, y)) continue;
          let n = 0, best = 0, r = 0, g = 0, b = 0, across = 0;
          const down = [0, 0, 0, 0];
          for (let sy = 0; sy < SUB_Y; sy++) {
            let run = 0;
            for (let sx = 0; sx < SUB_X; sx++) {
              const i = ((y * SUB_Y + sy) * small.width + x * SUB_X + sx) * 4;
              const a = data[i + 3];
              if (a < 90) continue;
              n++; run++; down[sx]++;
              if (a > best) { best = a; r = data[i]; g = data[i + 1]; b = data[i + 2]; }
            }
            if (run >= 3) across++;
          }
          if (n < 3) continue;
          let near = 0, dist = Infinity;
          ANCHORS.forEach(([ar, ag, ab], k) => {
            const d = (r - ar) ** 2 + (g - ag) ** 2 + (b - ab) ** 2;
            if (d < dist) { dist = d; near = k; }
          });
          const tall = down.filter((v) => v >= 6).length;
          const char =
            n >= 15 ? FLOW[(((x + y * 2 - shift) % FLOW.length) + FLOW.length) % FLOW.length]
            : across && tall ? "┼"
            : tall ? "│"
            : across > 2 ? "═"
            : across ? "─"
            : n > 8 ? "o" : "·";
          sheet.put(x, y, char, colors[near]);
        }
      }
    };
    needsStill.current = () => paint(sheet, 0);
    return paint;
  });

  return (
    <section className="hero">
      <canvas className="hero-stage" ref={canvas} aria-hidden="true" />
      <div className="hero-mark">
        <h1>
          <img src="/img/odyssy__logo--type--standard.svg" alt="Odyssy" width={918} height={283} />
        </h1>
        <p>
          Understand
          <br />
          decide <span aria-hidden="true">+</span>
          <span className="sr-only">and</span> act
          <br />
          together
        </p>
      </div>
    </section>
  );
}
