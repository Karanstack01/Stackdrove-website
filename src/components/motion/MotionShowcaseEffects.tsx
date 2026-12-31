"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 1. Bending frame — subtle GPU-composited 3D perspective bend responding
 * to pointer position on fine-pointer desktops (stays flat & native on touch).
 */
export function BendingFrame({
  children,
  className = "",
  maxDeg = 2.6,
}: {
  children: React.ReactNode;
  className?: string;
  maxDeg?: number;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);

  const reset = () => {
    const el = innerRef.current;
    if (!el) return;
    el.style.setProperty("--bend-rx", "0deg");
    el.style.setProperty("--bend-ry", "0deg");
    el.style.setProperty("--bend-s", "1");
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = wrap.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / Math.max(1, rect.width)));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
      const ry = (px - 0.5) * 2 * maxDeg;
      const rx = (0.5 - py) * 2 * maxDeg;
      inner.style.setProperty("--bend-rx", `${rx.toFixed(2)}deg`);
      inner.style.setProperty("--bend-ry", `${ry.toFixed(2)}deg`);
      inner.style.setProperty("--bend-s", "1.006");
    });
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div
      ref={wrapRef}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`sd-bend-wrap ${className}`}
    >
      <div ref={innerRef} className="sd-bend-inner">
        {children}
      </div>
    </div>
  );
}

/**
 * 2. Scribble underline — hand-drawn SVG accent stroke harmonized
 * with the sampled Solar Ember palette (#EA580C / #FB923C).
 */
export function ScribbleUnderline({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setVisible(true);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 32;
      if ((r.top < vh * 0.94 && r.bottom > 0) || (atBottom && r.top < vh)) {
        reveal();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <span
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={`sd-scribble-wrap relative inline-block whitespace-nowrap ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 18"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-[10px] w-full overflow-visible sm:h-[12px]"
      >
        <path
          d="M2 12 C 42 3, 92 15, 136 7 C 168 2, 194 11, 218 6"
          fill="none"
          stroke="var(--sd-accent)"
          strokeWidth="3"
          strokeLinecap="round"
          className="sd-scribble-path"
        />
      </svg>
    </span>
  );
}

/**
 * 5. Color stack — layered offset Solar Ember & Warm Surface backing plates
 * framing a featured showcase panel with tactile depth on hover.
 */
export function ColorStackFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`sd-color-stack ${className}`}>
      <span aria-hidden="true" className="sd-color-stack-back-a" />
      <span aria-hidden="true" className="sd-color-stack-back-b" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
