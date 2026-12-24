"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - doc.clientHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / scrollable));
      setProgress(ratio);
      setVisible(scrollY > 320);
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`group fixed bottom-5 right-5 z-40 flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] shadow-[0_14px_34px_-12px_rgba(11, 18, 32,0.28)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#FF8A00] hover:bg-[#0B1220] hover:text-[#FF8A00] ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 54 54"
        aria-hidden="true"
      >
        <circle
          cx="27"
          cy="27"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="2.5"
        />
        <circle
          cx="27"
          cy="27"
          r={RADIUS}
          fill="none"
          stroke="#FF8A00"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out group-hover:stroke-[#FF8A00]"
        />
      </svg>

      <ArrowUp
        className="relative h-4.5 w-4.5 transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
