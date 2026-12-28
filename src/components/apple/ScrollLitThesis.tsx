"use client";

import { useEffect, useRef, useState } from "react";

const WORDS =
  "Every hour spent chasing spreadsheets is time away from growing your business. We fix the process first, then build the system around it.".split(
    " "
  );

/**
 * Scroll-illuminated thesis statement (inspired by Interfere 00:04).
 * - Words progressively illuminate from quiet obsidian-grey to crisp white as you scroll past.
 * - Falls back to fully legible text when prefers-reduced-motion is enabled or without JS.
 */
export function ScrollLitThesis() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Starts lighting when top enters 82% of viewport, completes at 26%
      const raw = (vh * 0.84 - rect.top) / (vh * 0.56);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 border-b border-line bg-canvas/55 py-24 backdrop-blur-[1px] sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-heading text-[clamp(1.65rem,3.4vw,2.75rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink">
          <span className="mr-1 inline-block text-muted">&ldquo;</span>
          {WORDS.map((word, idx) => {
            const threshold = idx / Math.max(1, WORDS.length - 1);
            const lit = Math.min(
              1,
              Math.max(0, (progress - threshold * 0.82) / 0.22)
            );
            const opacity = 0.24 + lit * 0.76;
            return (
              <span
                key={`${word}-${idx}`}
                style={{ opacity }}
                className="inline-block mr-[0.26em] transition-opacity duration-150 will-change-[opacity]"
              >
                {word}
              </span>
            );
          })}
          <span className="inline-block text-muted">&rdquo;</span>
        </p>

        <p className="font-code mt-8 text-xs tracking-[0.02em] text-muted">
          StackDrove Engineering Principle
        </p>
      </div>
    </section>
  );
}
