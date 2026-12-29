"use client";

import { useEffect, useRef } from "react";

/**
 * Invisible-pointer hover lighting layer:
 * - Draws NO cursor shape, dot, circle, ring, or badge anywhere.
 * - Keeps the native OS pointer 100% clean.
 * - Updates delegated --mx/--my spotlight coordinates on hovered cards/surfaces
 *   and glides a subtle ambient background wash behind the page.
 */
export function CursorAura() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const glow = glowRef.current;
    if (!glow) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let gx = targetX;
    let gy = targetY;
    let visible = false;
    let rafId = 0;
    let running = false;

    const animate = () => {
      gx += (targetX - gx) * 0.08;
      gy += (targetY - gy) * 0.08;
      glow.style.transform = `translate3d(${(gx - 220).toFixed(1)}px, ${(gy - 220).toFixed(1)}px, 0)`;

      const settled =
        Math.abs(targetX - gx) < 0.35 && Math.abs(targetY - gy) < 0.35;
      if (!settled) {
        rafId = requestAnimationFrame(animate);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        glow.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      const card = target?.closest(".spotlight-surface, .sd-card-glow, .sd-glow-edge") as HTMLElement | null;
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
      }

      wake();
    };

    const onLeave = () => {
      visible = false;
      glow.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden lg:block"
    >
      {/* Whisper-soft ambient hover wash behind page content — zero pointer shape */}
      <div
        ref={glowRef}
        className="sd-cursor-glow absolute left-0 top-0 h-[440px] w-[440px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
      />
    </div>
  );
}
