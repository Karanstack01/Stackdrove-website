"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SESSION_KEY = "sd_logo_cover_seen_v1";

/**
 * 7. Logo cover — snappy once-per-session architectural curtain reveal
 * featuring the official StackDrove SD monogram.
 * - Never blocks SSR, SEO, or reduced-motion users.
 * - Sweeps cleanly away in ~680ms using GPU clip-path.
 */
export function LogoCoverReveal() {
  const [phase, setPhase] = useState<"hidden" | "hold" | "exit">("hidden");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // If sessionStorage is blocked, play cleanly once
    }

    const startTimer = window.setTimeout(() => setPhase("hold"), 0);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 220);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), 600);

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
      className={`pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-[#0C0A09] ${
        phase === "exit" ? "sd-logo-cover-exit" : ""
      }`}
    >
      <div className="sd-logo-cover-mark flex flex-col items-center gap-3.5">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-[#EA580C]/45 bg-[#161311] shadow-[0_0_40px_-8px_rgba(234,88,12,0.55)]">
          <Image
            src="/brand/sd-symbol-light.png"
            alt=""
            width={44}
            height={44}
            unoptimized
            className="h-10 w-10 object-contain"
          />
        </div>
        <span className="font-heading text-xs font-medium tracking-[0.22em] text-[#F7F5F2]/85 uppercase">
          Stackdrove
        </span>
        <span className="h-[2px] w-16 overflow-hidden rounded-full bg-white/15">
          <span
            className="block h-full w-full origin-left bg-[#EA580C] transition-transform duration-300 ease-out"
            style={{ transform: phase === "exit" ? "scaleX(1)" : "scaleX(0.62)" }}
          />
        </span>
      </div>
    </div>
  );
}
