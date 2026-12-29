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

    const checkRect = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top < vh * 0.96 && rect.bottom > -40) {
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
          threshold: 0.01,
          rootMargin: "0px 0px -2% 0px",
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
