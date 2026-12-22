"use client";
import { useEffect, useRef, useState } from "react";
import { HISTORY } from "@/lib/history";

/** A swipeable slideshow. `art` holds one server-rendered picture per entry, in the same order as HISTORY. */
export default function History({ art }: { art: React.ReactNode[] }) {
  const track = useRef<HTMLOListElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);
  const [picture, setPicture] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const last = HISTORY.length - 1;

  const go = (i: number) => {
    const el = track.current!;
    const target = Math.max(0, Math.min(last, i));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Neighbors slide; longer jumps cut straight there instead of racing past everything between.
    el.scrollTo({ left: target * el.clientWidth, behavior: calm || Math.abs(target - current) > 1 ? "instant" : "smooth" });
  };

  useEffect(() => {
    const el = track.current!;
    const onScroll = () => setCurrent(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Links such as /#history-gittron open that slide.
  useEffect(() => {
    const open = () => {
      const i = HISTORY.findIndex((h) => location.hash === `#history-${h.id}`);
      if (i < 0) return;
      const el = track.current!;
      el.scrollTo({ left: i * el.clientWidth, behavior: "instant" });
      box.current!.scrollIntoView();
    };
    open();
    addEventListener("hashchange", open);
    return () => removeEventListener("hashchange", open);
  }, []);

  useEffect(() => {
    const el = rail.current!;
    const stop = el.children[current] as HTMLElement;
    el.scrollTo({ left: stop.offsetLeft - el.clientWidth / 2 + stop.clientWidth / 2, behavior: "smooth" });
  }, [current]);

  return (
    <div
      className="slideshow"
      ref={box}
      data-view={picture ? "picture" : "text"}
      role="group"
      aria-roledescription="carousel"
      aria-label="Odyssy history"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
      }}
    >
      <ol className="slides" ref={track} tabIndex={0} aria-label="Slides">
        {HISTORY.map((h, i) => (
          <li key={h.id} aria-label={`${i + 1} of ${HISTORY.length}: ${h.name}`} style={{ "--c": h.color } as React.CSSProperties}>
            {art[i]}
            <div className="slide-text">
              <p className="when">{h.date}</p>
              <h3>{h.name}</h3>
              <p>{h.text}</p>
              {h.figure && <p className="figure"><strong>{h.figure.value}</strong> {h.figure.label}</p>}
            </div>
          </li>
        ))}
      </ol>
      <p className="view-switch">
        <span>{current + 1} of {HISTORY.length}</span>
        <button type="button" onClick={() => setPicture(!picture)}>{picture ? "Show as text art" : "Show as pictures"}</button>
      </p>
      <div className="slide-controls">
        <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Previous">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <ol className="rail" ref={rail}>
          {HISTORY.map((h, i) => (
            <li key={h.id} className={i <= current ? "past" : undefined} style={{ "--c": h.color } as React.CSSProperties}>
              <button type="button" onClick={() => go(i)} aria-current={i === current ? "step" : undefined}>
                <i aria-hidden="true" />
                <span>{h.name}</span>
                <small>{h.date.slice(-4)}</small>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" onClick={() => go(current + 1)} disabled={current === last} aria-label="Next">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8" /></svg>
        </button>
      </div>
    </div>
  );
}
