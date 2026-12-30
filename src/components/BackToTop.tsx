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

      // Keep the wide STACKDROVE footer wordmark 100% unobstructed on every screen ratio
      const wordmark = document.getElementById("sd-footer-wordmark");
      const overWordmark = wordmark
        ? wordmark.getBoundingClientRect().top < window.innerHeight - 10
        : false;
      setVisible(scrollY > 320 && !overWordmark);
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
      className={`group fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm backdrop-blur-xl transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 hover:border-brand hover:bg-brand hover:text-brand-ink sm:bottom-5 sm:right-5 sm:h-14 sm:w-14 ${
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
          stroke="var(--sd-accent)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-150 ease-out group-hover:stroke-white"
        />
      </svg>

      <ArrowUp
        className="relative h-4.5 w-4.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-active:translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
