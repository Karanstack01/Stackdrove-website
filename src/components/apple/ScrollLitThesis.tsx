"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BendingFrame,
  ColorStackFrame,
} from "@/components/motion/MotionShowcaseEffects";
import { Reveal } from "@/components/Reveal";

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
      // Starts lighting when top enters 88% of viewport, completes smoothly by 42% so final word is crisp
      const raw = (vh * 0.88 - rect.top) / (vh * 0.44);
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
      className="relative z-10 border-b border-line bg-canvas/55 py-14 backdrop-blur-[1px] sm:py-20"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-7">
          <p className="font-heading max-w-3xl text-balance text-left text-[clamp(1.4rem,3vw,2.4rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink">
            <span className="mr-1 inline-block text-brand-text">&ldquo;</span>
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
                  className="mr-[0.26em] inline-block transition-opacity duration-150 will-change-[opacity]"
                >
                  {word}
                </span>
              );
            })}
            <span className="inline-block text-brand-text">&rdquo;</span>
          </p>

          <p className="font-code mt-7 text-xs tracking-[0.02em] text-muted">
            StackDrove Engineering Principle
          </p>
        </div>

        <div className="lg:col-span-5">
          <Reveal variant="sweep" className="rounded-xl">
            <BendingFrame maxDeg={3.2}>
              <ColorStackFrame>
                <div className="sd-shared-media group overflow-hidden rounded-xl bg-surface shadow-[var(--sd-shadow-card)]">
                  <Image
                    src="/brand/stackdrove-process-whiteboard.jpg"
                    alt="Systems engineer mapping Process to Automation and Integration to Scale on a whiteboard with workflow notes"
                    width={1200}
                    height={675}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </ColorStackFrame>
            </BendingFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
