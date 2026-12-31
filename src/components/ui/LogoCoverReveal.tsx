"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "sd_logo_loader_seen_v2";

/**
 * Minimal non-blocking floating logo loader pill:
 * - Zero fullscreen white/black flash on mobile or desktop!
 * - Renders cleanly over the live page with the new orange SD brand mark
 *   and a smooth Solar Ember progress hairline, then glides smoothly out.
 */
export function LogoCoverReveal() {
  const [phase, setPhase] = useState<"hidden" | "show" | "exit">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restriction
    }

    const startTimer = window.setTimeout(() => setPhase("show"), 0);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 420);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), 780);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed left-1/2 top-20 z-[200] -translate-x-1/2 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:top-24 ${
        phase === "exit"
          ? "-translate-y-2 scale-95 opacity-0"
          : "translate-y-0 scale-100 opacity-100"
      }`}
    >
      <div className="flex items-center gap-2.5 rounded-full border border-line-strong bg-surface px-3.5 py-2 shadow-[var(--sd-shadow-drop)]">
        <Image
          src="/favicons/stackdrove-favicon-64.png"
          alt=""
          width={24}
          height={24}
          unoptimized
          className="h-6 w-6 rounded-md object-cover"
        />
        <div className="flex flex-col gap-1">
          <span className="font-heading text-xs font-semibold leading-none text-ink">
            Stackdrove
          </span>
          <span className="h-[2px] w-16 overflow-hidden rounded-full bg-line-strong">
            <span
              className="block h-full w-full origin-left bg-brand transition-transform duration-300 ease-out"
              style={{ transform: phase === "exit" ? "scaleX(1)" : "scaleX(0.68)" }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}
