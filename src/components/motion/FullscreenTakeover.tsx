"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TextDecode } from "@/components/motion/MotionPrimitives";

interface FullscreenTakeoverProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  headline: string;
  caption: string;
}

/**
 * Scroll-linked Fullscreen Takeover band:
 * - A framed rounded photograph smoothly scales up as you scroll until it fills
 *   the entire viewport (`100svh`, radius `28px -> 0px`), then hands you cleanly
 *   into the next section.
 * - Sticky-safe outer scroll container (`175svh` desktop, natural compact height on short screens).
 * - Respects `prefers-reduced-motion: reduce`.
 */
export function FullscreenTakeover({
  imageSrc,
  imageAlt,
  eyebrow,
  headline,
  caption,
}: FullscreenTakeoverProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const frame = frameRef.current;
    const overlay = overlayRef.current;
    if (!outer || !frame || !overlay) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      frame.style.transform = "scale(1)";
      overlay.style.opacity = "1";
      overlay.style.transform = "translate3d(0, 0px, 0)";
      const id = requestAnimationFrame(() => setExpanded(true));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    let lastP = -1;
    const update = () => {
      if (document.hidden) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -80 || rect.top > vh + 80) return;

      const travel = Math.max(1, rect.height - vh);
      const raw = -rect.top / travel;
      const p = Math.min(1, Math.max(0, raw));
      if (Math.abs(p - lastP) < 0.002) return;
      lastP = p;

      // Pure GPU scale expansion (no per-frame border-radius re-rasterization!)
      const eased = 1 - Math.pow(1 - p, 2.2);
      const isNarrow = window.innerWidth < 640;
      const startScale = isNarrow ? 0.86 : 0.72;
      const scale = startScale + (1 - startScale) * eased;
      frame.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;

      const textOpacity = Math.min(1, Math.max(0, (p - 0.35) / 0.35));
      overlay.style.opacity = textOpacity.toFixed(3);
      overlay.style.transform = `translate3d(0, ${((1 - textOpacity) * 18).toFixed(1)}px, 0)`;

      const nextExpanded = p > 0.86;
      setExpanded((prev) => (prev === nextExpanded ? prev : nextExpanded));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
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
      aria-label={headline}
      data-has-sticky="true"
      className="relative z-10 overflow-x-clip border-b border-line bg-canvas"
    >
      <div ref={outerRef} className="relative h-[145svh] sm:h-[175svh]">
        <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
          <div
            ref={frameRef}
            style={{
              transform: "translate3d(0, 0, 0) scale(0.76)",
            }}
            className={`relative h-full w-full overflow-hidden bg-[var(--sd-takeover-bg)] shadow-[var(--sd-shadow-modal)] transition-[border-radius] duration-200 will-change-transform ${
              expanded ? "rounded-none" : "rounded-[24px]"
            }`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-gradient-to-t from-[var(--sd-takeover-scrim)] via-[var(--sd-takeover-mid)] to-[var(--sd-takeover-top)] transition-opacity duration-500 ${
                expanded ? "opacity-100" : "opacity-75"
              }`}
            />

            <div
              ref={overlayRef}
              style={{ opacity: 0.15, transform: "translate3d(0, 18px, 0)" }}
              className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20"
            >
              <h2 className="sd-heading-section max-w-2xl text-[var(--sd-takeover-ink)]">
                {headline}
              </h2>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[var(--sd-takeover-muted)] sm:text-base">
                {caption}
              </p>
              <p className="mt-3 text-xs font-medium text-[var(--sd-takeover-accent)]">
                <TextDecode text={eyebrow} replayOnHover />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
