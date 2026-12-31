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
  const mobileCardRef = useRef<HTMLDivElement | null>(null);
  const mobileTextRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const frame = frameRef.current;
    const overlay = overlayRef.current;
    const mCard = mobileCardRef.current;
    const mText = mobileTextRef.current;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (frame) frame.style.transform = "scale(1)";
      if (overlay) {
        overlay.style.opacity = "1";
        overlay.style.transform = "translate3d(0, 0px, 0)";
      }
      if (mCard) mCard.style.transform = "scale(1)";
      if (mText) mText.style.opacity = "1";
      const id = requestAnimationFrame(() => setExpanded(true));
      return () => cancelAnimationFrame(id);
    }

    const desktopMq = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (min-height: 600px)"
    );
    let rafId = 0;
    let lastP = -1;

    const update = () => {
      if (document.hidden) return;
      const vh = window.innerHeight || 800;

      if (!desktopMq.matches) {
        // Non-sticky mobile/touch scroll-linked zoom -> buttery 60fps with ZERO WebKit sticky flash!
        if (!mCard) return;
        const rect = mCard.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const raw = (vh * 0.96 - rect.top) / (vh * 0.62);
        const p = Math.min(1, Math.max(0, raw));
        if (Math.abs(p - lastP) < 0.004) return;
        lastP = p;
        const eased = 1 - Math.pow(1 - p, 2.2);
        const scale = 0.88 + 0.12 * eased;
        const shiftY = (1 - eased) * 18;
        mCard.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        if (mText) {
          mText.style.opacity = (0.35 + 0.65 * eased).toFixed(3);
          mText.style.transform = `translate3d(0, ${((1 - eased) * 12).toFixed(1)}px, 0)`;
        }
        return;
      }

      if (!outer || !frame || !overlay) return;
      const rect = outer.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > vh + 80) return;

      const travel = Math.max(1, rect.height - vh);
      const raw = -rect.top / travel;
      const p = Math.min(1, Math.max(0, raw));
      if (Math.abs(p - lastP) < 0.002) return;
      lastP = p;

      // Pure GPU scale expansion (no per-frame border-radius re-rasterization!)
      const eased = 1 - Math.pow(1 - p, 2.2);
      const startScale = 0.72;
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

    const onMq = () => {
      lastP = -1;
      update();
    };

    update();
    desktopMq.addEventListener("change", onMq);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onMq, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      desktopMq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onMq);
    };
  }, []);

  return (
    <section
      aria-label={headline}
      data-has-sticky="true"
      className="relative z-10 overflow-x-clip border-b border-line bg-canvas"
    >
      {/* Mobile / Touch / Short Landscape: non-sticky scroll-linked zoom showcase card (smooth & glitch-free on every device) */}
      <div className="sd-takeover-mobile relative mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12">
        <div
          ref={mobileCardRef}
          style={{ transform: "translate3d(0, 18px, 0) scale(0.88)" }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--sd-takeover-bg)] shadow-[var(--sd-shadow-card)]"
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
            className="absolute inset-0 bg-gradient-to-t from-[var(--sd-takeover-scrim)] via-[var(--sd-takeover-mid)] to-[var(--sd-takeover-top)]"
          />
          <div
            ref={mobileTextRef}
            style={{ opacity: 0.35, transform: "translate3d(0, 12px, 0)" }}
            className="absolute inset-x-0 bottom-0 p-5 sm:p-6"
          >
            <h2 className="font-heading text-xl font-semibold leading-snug text-[var(--sd-takeover-ink)] sm:text-2xl">
              {headline}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--sd-takeover-muted)] sm:text-sm">
              {caption}
            </p>
            <p className="mt-2 text-[11px] font-medium text-[var(--sd-takeover-accent)]">
              <TextDecode text={eyebrow} />
            </p>
          </div>
        </div>
      </div>

      {/* Desktop: full scroll-linked 175svh zoom takeover */}
      <div ref={outerRef} className="sd-takeover-desktop relative h-[175svh]">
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
