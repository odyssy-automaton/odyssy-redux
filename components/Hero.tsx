"use client";
import { useEffect, useRef } from "react";

/** The original odyssy.io hero: an intro that draws itself, then a gentle loop. */
export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    let current: { destroy(): void } | undefined;
    let watcher: IntersectionObserver | undefined;

    (async () => {
      const [{ default: lottie }, intro, loop] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        fetch("/img/Intro__Animation--1.json").then((r) => r.json()),
        fetch("/img/Intro__Animation--2.json").then((r) => r.json()),
      ]);
      if (dead || !stage.current) return;
      const container = stage.current;
      const load = (animationData: unknown, looping: boolean) =>
        lottie.loadAnimation({
          container,
          animationData,
          renderer: "svg",
          loop: looping,
          autoplay: !reduce,
          rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
        });

      const startLoop = () => {
        const anim = load(loop, true);
        current = anim;
        if (reduce) return anim.goToAndStop(0, true);
        watcher = new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause()));
        watcher.observe(container);
      };
      if (reduce) return startLoop();
      const first = load(intro, false);
      current = first;
      first.addEventListener("complete", () => {
        // Leave lottie's own frame callback before tearing the intro down.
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
      watcher?.disconnect();
      current?.destroy();
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-stage" ref={stage} aria-hidden="true" />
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
