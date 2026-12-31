"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SLIDES = ["slide-up", "slide-left", "slide-scale", "slide-right"] as const;
const TONES = ["b", "c", "d", "a"] as const;

/**
 * Universal zero-blink Sticky Push-Back Slide Deck Choreographer:
 * - Runs the physical card-deck stack transition (sticky pin + GPU scale recess + darkening
 *   depth veil + opaque rounded sheet gliding up over it) across EVERY device dimension:
 *   mobile portrait, mobile landscape, tablets, touch laptops, DevTools emulation, and desktop.
 * - Uses untransformed `offsetHeight` (NEVER `getBoundingClientRect().height`) so scale()
 *   can never cause ResizeObserver feedback loops or blinking.
 * - Ignores mobile URL-bar height wobbles (< 160px) and disables `ResizeObserver` on touch/mobile
 *   so dynamic browser chrome never causes sticky jumps.
 * - Checks actual computed `position === "sticky"` on inner descendants (so Tailwind desktop-only
 *   sticky classes do NOT accidentally disable Push-Back on mobile/tablet!).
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

    const desktopPinMq = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (min-height: 600px)"
    );
    const isDesktopPinEnabled = () => desktopPinMq.matches;

    let observer: IntersectionObserver | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let scrollRaf = 0;
    let resizeRaf = 0;
    let settleTimer = 0;
    let sections: HTMLElement[] = [];
    let pinTops: number[] = [];
    let secHeights: number[] = [];
    let mediaFrames: { wrap: HTMLElement; img: HTMLElement }[] = [];
    let lastVh = window.innerHeight || 800;
    let lastWidth = window.innerWidth || 1280;

    const lastPush = new WeakMap<HTMLElement, number>();
    const lastY = new WeakMap<HTMLElement, number>();

    const hasActiveInnerSticky = (sec: HTMLElement) => {
      if (sec.dataset.hasSticky === "true" && isDesktopPinEnabled()) return true;
      const candidates = sec.querySelectorAll<HTMLElement>("[class*='sticky']");
      for (const el of candidates) {
        if (el === sec) continue;
        // Skip hidden responsive branches (e.g., FullscreenTakeover desktop wrapper on mobile)
        if (el.offsetParent === null && el.getClientRects().length === 0) continue;
        const pos = window.getComputedStyle(el).position;
        if (pos === "sticky") return true;
      }
      return false;
    };

    const updatePinEligibility = (force = false) => {
      const vh = window.innerHeight || 800;
      const w = window.innerWidth || 1280;
      const allowDesktop = isDesktopPinEnabled();

      // Ignore mobile dynamic URL bar height wobbles (< 160px height-only resize on same width)
      const widthChanged = Math.abs(w - lastWidth) > 2;
      const vhChanged = Math.abs(vh - lastVh) > (allowDesktop ? 4 : 160);
      if (!force && !widthChanged && !vhChanged) return;

      lastWidth = w;
      lastVh = vh;

      sections.forEach((sec, idx) => {
        // CRITICAL: use untransformed layout height `offsetHeight` so scale() NEVER oscillates!
        const secH = Math.ceil(sec.offsetHeight);
        const prevH = secHeights[idx] ?? 0;
        if (!force && !vhChanged && !widthChanged && Math.abs(secH - prevH) <= 6) return;

        secHeights[idx] = secH;
        const isLast = idx === sections.length - 1;
        const innerSticky = hasActiveInnerSticky(sec);

        if (!isLast && !innerSticky && secH > 0) {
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

    const revealSection = (sec: HTMLElement, id: number) => {
      if (sec.dataset.secState === "in") return;
      sec.dataset.secState = "in";
      window.dispatchEvent(new CustomEvent("sd-slide-open", { detail: { id } }));
      observer?.unobserve(sec);
    };

    const updateScrollEffects = () => {
      if (document.hidden || sections.length === 0) return;
      const vh = window.innerHeight || 800;
      const allowPin = isDesktopPinEnabled();

      // PASS 1 — Batch ALL geometry reads before ANY DOM writes
      const secCount = sections.length;
      const tops = new Float32Array(secCount);
      const bottoms = new Float32Array(secCount);
      for (let i = 0; i < secCount; i++) {
        const rect = sections[i].getBoundingClientRect();
        tops[i] = rect.top;
        bottoms[i] = rect.bottom;
      }

      const mediaCount = allowPin ? mediaFrames.length : 0;
      const mediaTops = new Float32Array(mediaCount);
      const mediaHeights = new Float32Array(mediaCount);
      for (let i = 0; i < mediaCount; i++) {
        const r = mediaFrames[i].wrap.getBoundingClientRect();
        mediaTops[i] = r.top;
        mediaHeights[i] = r.height;
      }

      // PASS 2 — Pure DOM writes
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 32;

      for (let i = 0; i < secCount; i++) {
        const sec = sections[i];

        if (sec.dataset.secState === "ready") {
          if (!allowPin) {
            // Mobile / tablet: smooth slide-in trigger right as the section enters view (zero blank delay!)
            const endReached = atBottom && tops[i] < vh;
            if ((tops[i] < vh * 0.94 && bottoms[i] > 0) || endReached) {
              revealSection(sec, i);
            }
          } else {
            // Desktop: wait politely until the slide is clearly open in front of the viewer
            const secH = secHeights[i] || vh;
            const openThreshold = secH > vh * 1.15 ? vh * 0.52 : vh * 0.36;
            const openNow = tops[i] <= openThreshold && bottoms[i] > vh * 0.16;
            const endReached = atBottom && tops[i] < vh;
            if (openNow || endReached) {
              revealSection(sec, i);
            }
          }
        }

        // Universal smooth Push-Back card-deck stack across EVERY device dimension
        if (sec.dataset.pushPin === "true" && i + 1 < secCount) {
          const pinTop = pinTops[i] ?? 0;
          const secH = secHeights[i] || vh;
          const nextTop = tops[i + 1];
          const overlapEnd = Math.min(vh, pinTop + secH);
          const overlapSpan = Math.max(1, Math.min(vh, secH));
          const overlapRaw =
            tops[i] <= pinTop + 6 ? (overlapEnd - nextTop) / overlapSpan : 0;
          const clamped = Math.min(1, Math.max(0, overlapRaw));
          const pushEased = clamped * clamped * (3 - 2 * clamped);

          const prevPush = lastPush.get(sec) ?? -1;
          if (Math.abs(pushEased - prevPush) > 0.002 || (pushEased === 0 && prevPush !== 0)) {
            lastPush.set(sec, pushEased);
            sec.style.setProperty("--sd-push", pushEased.toFixed(4));
          }
        }
      }

      // Desktop-only subtle parallax on editorial image frames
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

    const onMqChange = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        updatePinEligibility(true);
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
      const allowPin = isDesktopPinEnabled();

      sections.forEach((sec, idx) => {
        sec.dataset.secShared = "true";
        sec.style.zIndex = String(10 + idx);

        if (idx > 0) {
          sec.dataset.tx = SLIDES[(idx - 1) % SLIDES.length];
          sec.dataset.slideTone = TONES[(idx - 1) % TONES.length];
          sec.dataset.secSheet = idx % 2 === 1 ? "alt" : "base";
        }

        if (idx === 0) {
          sec.dataset.secState = "in";
        } else {
          const rect = sec.getBoundingClientRect();
          const entryLine = allowPin ? vh * 0.45 : vh * 0.94;
          sec.dataset.secState = rect.top <= entryLine ? "in" : "ready";
        }
      });

      updatePinEligibility(true);

      // Reveal any sections already on screen immediately after mount
      updateScrollEffects();

      if (allowPin && typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(onResize);
        sections.forEach((sec) => resizeObserver?.observe(sec));
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const id = sections.indexOf(el);
              if (el.dataset.secState === "ready") {
                if (!isDesktopPinEnabled() || entry.intersectionRatio >= 0.25) {
                  revealSection(el, id);
                }
              }
            }
          }
        },
        {
          threshold: isDesktopPinEnabled() ? [0.25, 0.45] : [0.02],
          rootMargin: isDesktopPinEnabled() ? "0px 0px -4% 0px" : "0px 0px 0px 0px",
        }
      );

      sections.forEach((sec) => {
        if (sec.dataset.secState === "ready") {
          observer?.observe(sec);
        }
      });

      // Re-measure once images/fonts settle so mobile & desktop pin tops match true height
      settleTimer = window.setTimeout(() => {
        updatePinEligibility(true);
        updateScrollEffects();
      }, 280);

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });
      window.addEventListener("orientationchange", onMqChange, { passive: true });
      desktopPinMq.addEventListener("change", onMqChange);
    });

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(resizeRaf);
      window.clearTimeout(settleTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onMqChange);
      desktopPinMq.removeEventListener("change", onMqChange);
      observer?.disconnect();
      resizeObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
