"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SLIDES = ["slide-up", "slide-left", "slide-scale", "slide-right"] as const;
const TONES = ["b", "c", "d", "a"] as const;

/**
 * Zero-blink Full-Page Slide Deck choreographer:
 * - Assigns each top-level section its own distinct tonal page surface (`data-slide-tone="a|b|c|d"`)
 *   and ascending `z-index` so every section reads and transitions like a crisp separate slide.
 * - Uses **untransformed `sec.offsetHeight`** (NEVER `getBoundingClientRect().height`) so
 *   Push-Back scaling can NEVER trigger a ResizeObserver feedback/blink loop!
 * - Keeps ONE permanent GPU transform rule on pinned slides (no `data-pushing` layer thrash).
 * - Short/fitting sections pin at `top: 0`; taller sections pin at `top: vh - secH` so 100%
 *   of every section displays before sliding smoothly into the next page.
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
    let resizeObserver: ResizeObserver | null = null;
    let scrollRaf = 0;
    let resizeRaf = 0;
    let sections: HTMLElement[] = [];
    let pinTops: number[] = [];
    let secHeights: number[] = [];
    let mediaFrames: { wrap: HTMLElement; img: HTMLElement }[] = [];
    let lastVh = window.innerHeight || 800;

    const lastPush = new WeakMap<HTMLElement, number>();
    const lastY = new WeakMap<HTMLElement, number>();

    const updatePinEligibility = (force = false) => {
      const vh = window.innerHeight || 800;
      const allowPin = vh >= 520;
      const vhChanged = Math.abs(vh - lastVh) > 2;
      if (vhChanged) lastVh = vh;

      sections.forEach((sec, idx) => {
        // CRITICAL: use untransformed layout height `offsetHeight` so scale() NEVER oscillates!
        const secH = Math.ceil(sec.offsetHeight);
        const prevH = secHeights[idx] ?? 0;
        if (!force && !vhChanged && Math.abs(secH - prevH) <= 6) return;

        secHeights[idx] = secH;
        const isLast = idx === sections.length - 1;
        const hasInnerSticky = sec.dataset.hasSticky === "true";

        if (allowPin && !isLast && !hasInnerSticky && secH > 0) {
          const pinTop = Math.min(0, Math.round(vh - secH));
          pinTops[idx] = pinTop;
          if (sec.dataset.pushPin !== "true") {
            sec.dataset.pushPin = "true";
            sec.style.setProperty("--sd-push", "0");
          }
          sec.style.top = `${pinTop}px`;
        } else {
          pinTops[idx] = 0;
          if (sec.dataset.pushPin === "true") {
            delete sec.dataset.pushPin;
          }
          sec.style.removeProperty("top");
          sec.style.setProperty("--sd-push", "0");
        }
      });
    };

    const updateScrollEffects = () => {
      if (document.hidden || sections.length === 0) return;
      const vh = window.innerHeight || 800;

      // PASS 1 — Batch ALL position reads before ANY DOM writes (eliminates forced reflow!)
      const secCount = sections.length;
      const tops = new Float32Array(secCount);
      const bottoms = new Float32Array(secCount);
      for (let i = 0; i < secCount; i++) {
        const rect = sections[i].getBoundingClientRect();
        tops[i] = rect.top;
        bottoms[i] = rect.bottom;
      }

      const mediaCount = mediaFrames.length;
      const mediaTops = new Float32Array(mediaCount);
      const mediaHeights = new Float32Array(mediaCount);
      for (let i = 0; i < mediaCount; i++) {
        const r = mediaFrames[i].wrap.getBoundingClientRect();
        mediaTops[i] = r.top;
        mediaHeights[i] = r.height;
      }

      // PASS 2 — Pure GPU property writes only (zero attribute toggling -> zero blink!)
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 24;
      for (let i = 0; i < secCount; i++) {
        const sec = sections[i];

        // Hold text/heading/card animations until the FULL slide has opened on screen!
        // Normal full-size slides wait until top <= 22% vh (~78–100% open).
        // Taller multi-step sections wait until top <= 30% vh (safe on mobile & short laptops).
        const secH = secHeights[i] || vh;
        const openThreshold = secH > vh * 1.15 ? vh * 0.3 : vh * 0.22;
        const fullyOpen = tops[i] <= openThreshold && bottoms[i] > vh * 0.2;
        const endReached = atBottom && tops[i] < vh;
        if (sec.dataset.secState === "ready" && (fullyOpen || endReached)) {
          sec.dataset.secState = "in";
          window.dispatchEvent(new CustomEvent("sd-slide-open", { detail: { id: i } }));
          observer?.unobserve(sec);
        }

        // Smooth continuous Push-Back strictly while this slide is fully displayed & covered by next
        if (sec.dataset.pushPin === "true" && i + 1 < secCount) {
          const pinTop = pinTops[i] ?? 0;
          const secH = secHeights[i] || vh;
          const nextTop = tops[i + 1];
          const overlapEnd = Math.min(vh, pinTop + secH);
          const overlapSpan = Math.max(1, Math.min(vh, secH));
          // Strictly monotonic: only starts once incoming sheet rises above this slide's bottom
          const overlapRaw =
            tops[i] <= pinTop + 4 ? (overlapEnd - nextTop) / overlapSpan : 0;
          const clamped = Math.min(1, Math.max(0, overlapRaw));
          const pushEased = clamped * clamped * (3 - 2 * clamped);

          const prevPush = lastPush.get(sec) ?? -1;
          if (Math.abs(pushEased - prevPush) > 0.002 || (pushEased === 0 && prevPush !== 0)) {
            lastPush.set(sec, pushEased);
            sec.style.setProperty("--sd-push", pushEased.toFixed(4));
          }
        }
      }

      // Shared tactile vertical parallax on editorial image frames (1:1 scroll locked)
      for (let i = 0; i < mediaCount; i++) {
        const top = mediaTops[i];
        const height = mediaHeights[i];
        if (top + height < -80 || top > vh + 80) continue;
        const centerOffset = (top + height * 0.5 - vh * 0.5) / Math.max(1, vh);
        const shiftY = Math.max(-14, Math.min(14, centerOffset * 24));
        const img = mediaFrames[i].img;
        const prevY = lastY.get(img) ?? 999;
        if (Math.abs(shiftY - prevY) > 0.15) {
          lastY.set(img, shiftY);
          img.style.setProperty("--sd-media-y", `${shiftY.toFixed(2)}px`);
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(updateScrollEffects);
    };

    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        updatePinEligibility(false);
        updateScrollEffects();
      });
    };

    const rafId = requestAnimationFrame(() => {
      const allSections = Array.from(main.querySelectorAll<HTMLElement>("section"));
      sections = allSections.filter((s) => !s.parentElement?.closest("section"));
      if (sections.length === 0) return;

      pinTops = new Array(sections.length).fill(0);
      secHeights = new Array(sections.length).fill(0);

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
        // Strictly ascending stacking order so each next slide glides cleanly OVER the previous
        sec.style.zIndex = String(10 + idx);

        if (idx > 0) {
          sec.dataset.tx = SLIDES[(idx - 1) % SLIDES.length];
          // 4 distinct solid tonal page surfaces for unmistakable slide identity
          sec.dataset.slideTone = TONES[(idx - 1) % TONES.length];
          // Keep data-sec-sheet flag so StealthMatrixField occlusion check stays synchronized
          sec.dataset.secSheet = idx % 2 === 1 ? "alt" : "base";
        }

        // Preserve internal sticky elements (ControlFeatureShowcase, StoryJourney, FullscreenTakeover)
        if (sec.dataset.hasSticky === "true" || sec.querySelector("[class*='sticky']")) {
          sec.dataset.hasSticky = "true";
        }

        // Keep the hero / top banner instant for LCP
        if (idx === 0) {
          sec.dataset.secState = "in";
          return;
        }
        const rect = sec.getBoundingClientRect();
        // Only mark "in" immediately if the section already fills the viewport on initial load
        if (rect.top <= vh * 0.25 && rect.bottom > vh * 0.2) {
          sec.dataset.secState = "in";
        } else {
          sec.dataset.secState = "ready";
        }
      });

      updatePinEligibility(true);

      // Observe natural layout height changes only (filtered against >6px delta to prevent loops)
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(onResize);
        sections.forEach((sec) => resizeObserver?.observe(sec));
      }

      // Backup trigger strictly once ~60% of the section is clearly visible in viewport
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.58) {
              const el = entry.target as HTMLElement;
              if (el.dataset.secState === "ready") {
                el.dataset.secState = "in";
                window.dispatchEvent(new CustomEvent("sd-slide-open"));
              }
              observer?.unobserve(el);
            }
          }
        },
        {
          threshold: [0.58, 0.75],
          rootMargin: "0px 0px -6% 0px",
        }
      );

      sections.forEach((sec) => {
        if (sec.dataset.secState === "ready") {
          observer?.observe(sec);
        }
      });

      updateScrollEffects();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
    });

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
