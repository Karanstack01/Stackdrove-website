"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Global scroll-choreography controller:
 * Automatically animates EVERY below-the-fold <section> inside <main>
 * with a crisp GPU-composited pop-up entrance + staggered child card cascade.
 * - First section (hero) stays immediately visible for instant LCP.
 * - Sections already in/above the viewport on load reveal immediately.
 * - Respects prefers-reduced-motion: reduce.
 */
export function SectionChoreographer() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const main = document.querySelector("main");
    if (!main) return;

    // Wait a single frame so newly transitioned route DOM is mounted
    let observer: IntersectionObserver | null = null;
    const rafId = requestAnimationFrame(() => {
      const sections = Array.from(main.querySelectorAll("section"));
      if (sections.length <= 1) return;

      const vh = window.innerHeight || 800;

      sections.forEach((sec, idx) => {
        // Keep the hero / top banner instant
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
          threshold: 0.06,
          rootMargin: "0px 0px -5% 0px",
        }
      );

      sections.forEach((sec) => {
        if (sec.dataset.secState === "ready") {
          observer?.observe(sec);
        }
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
