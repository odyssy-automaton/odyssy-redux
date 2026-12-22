"use client";
import { useRef } from "react";
import { useSheet, type Sheet } from "@/lib/ascii";

type Source = { draw: CanvasImageSource; w: number; h: number };

async function load(el: Element): Promise<Source | null> {
  if (el instanceof HTMLCanvasElement) return { draw: el, w: el.width, h: el.height };
  if (el instanceof HTMLImageElement) {
    el.loading = "eager";
    await el.decode();
    return { draw: el, w: el.naturalWidth, h: el.naturalHeight };
  }
  if (el instanceof SVGSVGElement) {
    const copy = el.cloneNode(true) as SVGSVGElement;
    const { width, height } = el.viewBox.baseVal;
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", String(width));
    copy.setAttribute("height", String(height));
    const img = new Image();
    img.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
    await img.decode();
    return { draw: img, w: width, h: height };
  }
  return null;
}

/** Shows its children as a picture made of text: each picture is spelled out in its own name. */
export default function AsciiPicture({ word, live, focus = [0.5, 0.5, 1], children }: { word: string; live?: boolean; /** Center x, center y and zoom, for pictures too detailed to read as text whole. */ focus?: [number, number, number]; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const letters = `${word.toLowerCase().replaceAll(" ", "")}·`;

  const canvas = useSheet([8, 14], live ? 20 : 0, (sheet: Sheet) => {
    const mini = document.createElement("canvas");
    mini.width = sheet.cols;
    mini.height = sheet.rows;
    const m = mini.getContext("2d", { willReadFrequently: true })!;
    let sources: Source[] | null = null;

    const paint = () => {
      if (!sources) return;
      m.fillStyle = "#0c1f1e";
      m.fillRect(0, 0, mini.width, mini.height);
      m.imageSmoothingQuality = "high";
      for (const s of sources) {
        const k = Math.max(sheet.w / s.w, sheet.h / s.h) * focus[2];
        const w = (s.w * k) / sheet.cw;
        const h = (s.h * k) / sheet.ch;
        m.drawImage(s.draw, sheet.w / sheet.cw / 2 - w * focus[0], sheet.h / sheet.ch / 2 - h * focus[1], w, h);
      }
      const { data } = m.getImageData(0, 0, mini.width, mini.height);
      const { ctx, cw, ch } = sheet;
      for (let y = 0; y < sheet.rows; y++) {
        for (let x = 0; x < sheet.cols; x++) {
          const i = (y * sheet.cols + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2];
          const light = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
          // A dim tint carries the shape; the letter on top carries the color.
          ctx.fillStyle = `rgb(${r * 0.42} ${g * 0.42} ${b * 0.42})`;
          ctx.fillRect(x * cw, y * ch, cw + 1, ch + 1);
          if (light < 0.05) continue;
          const up = 1.12;
          sheet.put(x, y, light < 0.13 ? "·" : letters[(x + y * 3) % letters.length], `rgb(${r * up + 14} ${g * up + 14} ${b * up + 14})`);
        }
      }
    };
    Promise.all([...box.current!.querySelectorAll(":scope > :not(.as-text)")].map(load))
      .then((all) => {
        sources = all.filter((s) => s !== null);
        paint();
      })
      .catch(() => {
        /* Without a source the original picture stays visible underneath. */
      });
    return paint;
  });

  return (
    <div className="art" ref={box} aria-hidden="true">
      {children}
      <canvas className="as-text" ref={canvas} />
    </div>
  );
}
