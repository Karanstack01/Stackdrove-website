"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const DIRS = ["up", "left", "scale", "right"] as const;

/**
 * Global scroll-choreography controller:
 * Automatically choreographs EVERY below-the-fold <section> inside <main>:
 * - Assigns alternating directional transforms (up / left / scale / right)
 *   for distinct section-to-section switching feel.
 * - Marks sections with sticky children (`data-has-sticky="true"`) so sticky
 *   stacking panels & story stages never lose their sticky containing block.
 * - Triggers crisp 60fps text animations (h2/p stagger) & hairline ember sweep.
 * - Keeps hero instant for LCP, uses scroll fallback so nothing ever gets stuck hidden,
 *   and respects prefers-reduced-motion: reduce.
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

    const revealInView = () => {
      const vh = window.innerHeight || 800;
      for (const sec of sections) {
        if (sec.dataset.secState !== "ready") continue;
        const rect = sec.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > -20) {
          sec.dataset.secState = "in";
          observer?.unobserve(sec);
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(revealInView);
    };

    const rafId = requestAnimationFrame(() => {
      sections = Array.from(main.querySelectorAll("section"));
      if (sections.length <= 1) return;

      const vh = window.innerHeight || 800;

      sections.forEach((sec, idx) => {
        sec.dataset.secDir = DIRS[idx % DIRS.length];

        // Preserve sticky positioning inside ControlFeatureShowcase & StoryJourney
        if (sec.querySelector("[class*='sticky']")) {
          sec.dataset.hasSticky = "true";
        }

        // Keep the hero / top banner instant for instant LCP
        if (idx === 0) {
          sec.dataset.secState = "in";
          return;
        }
        const rect = sec.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          sec.dataset.secState = "in";
        } else {
          sec.dataset.secState = "ready";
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
