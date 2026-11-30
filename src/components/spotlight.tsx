"use client";

import { useEffect, useRef } from "react";

/** Where the reading line sits, as a share of the window height. */
const LINE = 0.34;

/**
 * Lights the prose block at the reading line and lets the rest step back
 * (styles in globals.css, under .spotlit). Everything inside `children` that
 * is a direct child of a `.prose` takes part.
 *
 * Over the last screen of scrolling the line slides down to the bottom of the
 * window, so the final paragraphs get their turn without padding the page.
 */
export function Spotlight({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const tick = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const blocks = [...el.querySelectorAll<HTMLElement>(".prose > *")];
    if (blocks.length < 2) return;

    let raf = 0;
    const update = () => {
      const vh = innerHeight;
      const left = document.documentElement.scrollHeight - scrollY - vh;
      const slide = Math.max(0, Math.min(1, 1 - left / vh));
      const line = vh * (LINE + (1 - LINE) * slide);

      let lit = blocks[0];
      for (const b of blocks) if (b.getBoundingClientRect().top <= line) lit = b;
      blocks.forEach((b) => b.classList.toggle("lit", b === lit));
      if (tick.current) tick.current.style.top = `${Math.min(line, vh - 8)}px`;
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    el.classList.add("spotlit");
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      el.classList.remove("spotlit");
      blocks.forEach((b) => b.classList.remove("lit"));
    };
  }, []);

  return (
    <div ref={root}>
      {children}
      <div ref={tick} className="spot-tick" aria-hidden />
    </div>
  );
}
