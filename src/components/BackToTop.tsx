"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let wordmark = document.getElementById("sd-footer-wordmark");

    const update = () => {
      if (document.hidden) return;
      const scrollY = window.scrollY;
      // Keep the wide STACKDROVE footer wordmark 100% unobstructed on every screen ratio
      if (!wordmark || !wordmark.isConnected) {
        wordmark = document.getElementById("sd-footer-wordmark");
      }
      const overWordmark = wordmark
        ? wordmark.getBoundingClientRect().top < window.innerHeight - 10
        : false;
      const next = scrollY > 320 && !overWordmark;
      setVisible((prev) => (prev === next ? prev : next));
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

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className={`focus-royal group fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-ink shadow-sm transition-[background-color,border-color,color,opacity,transform] duration-200 hover:border-brand hover:bg-brand hover:text-brand-ink sm:bottom-5 sm:right-5 sm:h-12 sm:w-12 ${
        visible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-90 opacity-0"
      }`}
    >
      <ArrowUp
        className="h-4.5 w-4.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-active:translate-y-0.5"
        aria-hidden="true"
      />
    </button>
  );
}
