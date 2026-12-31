"use client";

import { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "scale" | "clip" | "diagonal" | "sweep";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: "sd-reveal",
  scale: "sd-reveal-scale",
  clip: "sd-reveal-clip",
  diagonal: "sd-reveal-diagonal",
  sweep: "sd-reveal-sweep",
};

/**
 * Scroll-reveal wrapper that observes an UNCLIPPED outer box and applies
 * GPU animations (including clip-path wipes) strictly to the inner child.
 * This prevents Chromium's IntersectionObserver from ignoring 0-area clipped targets.
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: RevealProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    // On mobile/touch, reveal promptly on entry so sections never look blank!
    const isDesktopPin = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (min-height: 600px)"
    ).matches;

    const hostSection = el.closest("section") as HTMLElement | null;
    if (isDesktopPin && hostSection && hostSection.hasAttribute("data-sec-shared")) {
      if (hostSection.dataset.secState === "in") {
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
      }

      const checkHost = () => {
        if (hostSection.dataset.secState === "in") {
          setVisible(true);
          return true;
        }
        return false;
      };

      const mo = new MutationObserver(() => {
        if (checkHost()) mo.disconnect();
      });
      mo.observe(hostSection, { attributes: true, attributeFilter: ["data-sec-state"] });

      const onSlideOpen = () => {
        if (checkHost()) mo.disconnect();
      };
      window.addEventListener("sd-slide-open", onSlideOpen);

      return () => {
        mo.disconnect();
        window.removeEventListener("sd-slide-open", onSlideOpen);
      };
    }

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 32;
      if ((rect.top < vh * (isDesktopPin ? 0.6 : 0.96) && rect.bottom > 0) || (atBottom && rect.top < vh)) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkRect()) return;

    let observer: IntersectionObserver | null = null;
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (checkRect()) {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          observer?.disconnect();
        }
      });
    };

    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setVisible(true);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            observer?.disconnect();
          }
        },
        {
          threshold: isDesktopPin ? 0.25 : 0.05,
        }
      );
      observer.observe(el);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, []);

  return (
    <div ref={outerRef} className={className}>
      <div
        data-visible={visible ? "true" : "false"}
        style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
        className={VARIANT_CLASS[variant]}
      >
        {children}
      </div>
    </div>
  );
}
