"use client";

import { useEffect, useRef } from "react";

/**
 * Full-viewport symmetrical dot-matrix cascading data field (inspired by stealth tech aesthetics).
 * - Fixed GPU-accelerated HTML5 <canvas> seamlessly visible behind every section & route.
 * - Renders crisp architectural micro-dots in a mirrored wave/cascade interference pattern.
 * - Smoothly adapts between Stealth Black (dark mode) and Drafting Paper (light mode).
 * - Subtle pointer ripple; respects prefers-reduced-motion with a crisp static render.
 */
export function StealthMatrixField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = -9999;
    let pointerY = -9999;
    let isDark =
      document.documentElement.getAttribute("data-theme") !== "light";

    const STEP = 9; // crisp tight architectural dot spacing (matches reference)
    const DOT_SIZE = 2; // tiny rectangular pixel dots

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / STEP);
      const rows = Math.ceil(height / STEP);
      const halfCols = cols / 2;

      // Warm dot tints harmonizing with Solar Ember Porcelain (light) & Warm Obsidian (dark)
      const dotRgb = isDark ? "236, 224, 212" : "30, 26, 22";

      // Scroll phase softly drifts the vertical curtain as the user explores
      const scrollDrift = (window.scrollY || 0) * 0.0022;

      for (let row = 0; row < rows; row++) {
        const ny = row / Math.max(1, rows); // 0 top -> 1 bottom
        const y = row * STEP;

        // Strong cascade near top/upper-middle, gentle cathedral fade into bottom corners
        const topCurtain = Math.pow(1 - ny, 1.05);

        for (let col = 0; col < cols; col++) {
          const x = col * STEP;

          // Symmetrical mirrored horizontal coordinate (0 at center -> 1 at outer edges)
          const mx = Math.abs(col - halfCols) / Math.max(1, halfCols);

          // Layered flowing wave harmonics creating cascading stalactite-like data pillars
          const colWaveA =
            Math.sin(mx * 16.5 - timeSec * 0.52 + Math.cos(ny * 4.2 + timeSec * 0.25) * 1.15);
          const colWaveB =
            Math.cos(mx * 31.0 + timeSec * 0.34 - ny * 2.8);
          const drip =
            Math.sin(mx * 9.5 + ny * 6.2 - timeSec * 0.85 - scrollDrift);
          const micro =
            Math.sin(col * 0.65 + row * 0.38 - timeSec * 1.1) * 0.25;

          const pillar = (colWaveA * 0.5 + colWaveB * 0.32 + drip * 0.42 + micro) * 0.5 + 0.5;

          // Threshold sculpting: dense streaming pillars across top & sides, calm darker pockets below
          const edgeBoost = 0.28 + Math.pow(mx, 1.15) * 0.58;
          const density = pillar * (topCurtain * 0.86 + edgeBoost * 0.64);

          if (density < 0.43) continue;

          // Crisp staggered intensity quantization (gives that sharp ASCII/dot-matrix print look)
          let alpha = (density - 0.43) / 0.57;
          alpha = Math.min(1, Math.pow(alpha, 1.35));

          // Soft calm breathing space over far-left hero reading zone (still alive, never loud)
          if (ny > 0.32 && ny < 0.82 && col / cols < 0.42) {
            alpha *= 0.48;
          }

          // Gentle interactive ripple near the mouse pointer
          if (pointerX > -900) {
            const dx = x - pointerX;
            const dy = y - pointerY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 19600) {
              const boost = 1 - Math.sqrt(distSq) / 140;
              alpha = Math.min(1, alpha + boost * 0.46);
            }
          }

          const finalAlpha = isDark ? alpha * 0.42 : alpha * 0.22;
          if (finalAlpha < 0.03) continue;

          ctx.fillStyle = `rgba(${dotRgb}, ${finalAlpha.toFixed(3)})`;
          ctx.fillRect(x, y, DOT_SIZE, DOT_SIZE);
        }
      }
    };

    const onThemeObserve = () => {
      isDark = document.documentElement.getAttribute("data-theme") !== "light";
      if (reduced) drawFrame(2.4);
    };

    const themeObserver = new MutationObserver(onThemeObserve);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    resize();
    drawFrame(2.4);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = 2.4 + (now - start) / 1000;
      drawFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    };

    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
