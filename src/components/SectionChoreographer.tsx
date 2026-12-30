"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Unified shared scroll-transition choreography controller:
 * - Applies ONE cohesive architectural rise + scale + opacity transition across every <section>.
 * - Continuously updates `--sd-sec-p` (0 -> 1) on each entering section so the Solar Ember
 *   top-edge hairline sweep smoothly links section-to-section scrolling.
 * - Continuously drives subtle GPU parallax (`--sd-media-y`) on editorial image frames
 *   (`.sd-shared-media img`) so every photo shares the same tactile depth.
 * - Strictly sticky-safe: never applies transforms on sections containing `position: sticky`.
 * - Respects `prefers-reduced-motion: reduce`.
 */
export function SectionChoreographer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const main = document.querySelector("main");
    if (!main) return;

    let observer: IntersectionObserver | null = null;
    let scrollRaf = 0;
    let sections: HTMLElement[] = [];
    let mediaFrames: { wrap: HTMLElement; img: HTMLElement }[] = [];

    const lastP = new WeakMap<HTMLElement, number>();
    const lastY = new WeakMap<HTMLElement, number>();

    const updateScrollEffects = () => {
      if (document.hidden) return;
      const vh = window.innerHeight || 800;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();

        // Trigger unified entrance once entering viewport (never gets stuck hidden)
        if (sec.dataset.secState === "ready" && rect.top < vh * 0.94 && rect.bottom > -20) {
          sec.dataset.secState = "in";
          observer?.unobserve(sec);
        }

        // Only update CSS custom property when change is visually meaningful (avoids style churn)
        const enterProgress = Math.min(
          1,
          Math.max(0, (vh - rect.top) / Math.max(1, vh * 0.65))
        );
        const prevP = lastP.get(sec) ?? -1;
        if (Math.abs(enterProgress - prevP) > 0.012 || (enterProgress === 1 && prevP !== 1)) {
          lastP.set(sec, enterProgress);
          sec.style.setProperty("--sd-sec-p", enterProgress.toFixed(3));
        }
      }

      // Shared tactile vertical parallax on editorial image frames
      for (const { wrap, img } of mediaFrames) {
        const r = wrap.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const centerOffset = (r.top + r.height * 0.5 - vh * 0.5) / Math.max(1, vh);
        const shiftY = Math.max(-14, Math.min(14, centerOffset * 24));
        const prevY = lastY.get(img) ?? 999;
        if (Math.abs(shiftY - prevY) > 0.25) {
          lastY.set(img, shiftY);
          img.style.setProperty("--sd-media-y", `${shiftY.toFixed(2)}px`);
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(updateScrollEffects);
    };

    const rafId = requestAnimationFrame(() => {
      sections = Array.from(main.querySelectorAll("section"));
      if (sections.length === 0) return;

      // Auto-tag editorial image wrappers inside <main> for shared parallax continuity
      const wraps = Array.from(
        main.querySelectorAll<HTMLElement>(".sd-shared-media")
      );
      mediaFrames = wraps
        .map((wrap) => {
          const img = wrap.querySelector<HTMLElement>("img");
          return img ? { wrap, img } : null;
        })
        .filter((pair): pair is { wrap: HTMLElement; img: HTMLElement } => Boolean(pair));

      const vh = window.innerHeight || 800;

      sections.forEach((sec, idx) => {
        sec.dataset.secShared = "true";

        // Preserve sticky positioning inside ControlFeatureShowcase & StoryJourney
        if (sec.querySelector("[class*='sticky']")) {
          sec.dataset.hasSticky = "true";
        }

        // Keep the hero / top banner instant for LCP
        if (idx === 0) {
          sec.dataset.secState = "in";
          sec.style.setProperty("--sd-sec-p", "1");
          return;
        }
        const rect = sec.getBoundingClientRect();
        if (rect.top < vh * 0.94) {
          sec.dataset.secState = "in";
          sec.style.setProperty("--sd-sec-p", "1");
        } else {
          sec.dataset.secState = "ready";
          sec.style.setProperty("--sd-sec-p", "0");
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              el.dataset.secState = "in";
              observer?.unobserve(el);
            }
          }
        },
        {
          threshold: 0.01,
          rootMargin: "0px 0px -2% 0px",
        }
      );

      sections.forEach((sec) => {
        if (sec.dataset.secState === "ready") {
          observer?.observe(sec);
        }
      });

      updateScrollEffects();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    });

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
