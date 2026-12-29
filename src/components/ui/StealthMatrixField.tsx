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
    let targetDark =
      document.documentElement.getAttribute("data-theme") !== "light" ? 1 : 0;
    let darkMix = targetDark;
    let lastNow = performance.now();

    let step = 10; // Adaptive dot spacing: wider on mobile for cool battery-saving 60fps+
    const DOT_SIZE = 2; // tiny rectangular pixel dots

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      step = width < 640 ? 15 : width < 1024 ? 12 : 10;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const halfCols = cols / 2;

      // Smoothly interpolate dot RGB & opacity between porcelain light & warm obsidian dark
      const r = Math.round(30 + (236 - 30) * darkMix);
      const g = Math.round(26 + (224 - 26) * darkMix);
      const b = Math.round(22 + (212 - 22) * darkMix);
      const baseOpacity = 0.22 + (0.42 - 0.22) * darkMix;
      const dotPrefix = `rgba(${r},${g},${b},`;

      // Scroll phase softly drifts the vertical curtain as the user explores
      const scrollDrift = (window.scrollY || 0) * 0.0022;
      const sinT1 = Math.sin(timeSec * 0.25);
      const cosT1 = Math.cos(timeSec * 0.25);
      const tA = timeSec * 0.52;
      const tB = timeSec * 0.34;
      const tD = timeSec * 0.85 + scrollDrift;
      const tM = timeSec * 1.1;

      for (let row = 0; row < rows; row++) {
        const ny = row / Math.max(1, rows); // 0 top -> 1 bottom
        const y = row * step;

        // Strong cascade near top/upper-middle, gentle cathedral fade into bottom corners
        const topCurtain = Math.pow(1 - ny, 1.05);
        const nyAngle = ny * 4.2;
        const cosNy = Math.cos(nyAngle) * cosT1 - Math.sin(nyAngle) * sinT1;
        const waveOffset = cosNy * 1.15;
        const ny28 = ny * 2.8;
        const ny62 = ny * 6.2 - tD;
        const rowMicro = row * 0.38 - tM;
        const inCalmBand = ny > 0.32 && ny < 0.82;
        const calmColLimit = cols * 0.42;

        for (let col = 0; col < cols; col++) {
          const x = col * step;

          // Symmetrical mirrored horizontal coordinate (0 at center -> 1 at outer edges)
          const mx = Math.abs(col - halfCols) / Math.max(1, halfCols);
          const edgeBoost = 0.28 + Math.pow(mx, 1.15) * 0.58;
          const weight = topCurtain * 0.86 + edgeBoost * 0.64;

          // Early exit when maximum possible wave amplitude cannot clear threshold
          if (weight < 0.4) continue;

          // Layered flowing wave harmonics creating cascading stalactite-like data pillars
          const colWaveA = Math.sin(mx * 16.5 - tA + waveOffset);
          const colWaveB = Math.cos(mx * 31.0 + tB - ny28);
          const drip = Math.sin(mx * 9.5 + ny62);
          const micro = Math.sin(col * 0.65 + rowMicro) * 0.25;

          const pillar = (colWaveA * 0.5 + colWaveB * 0.32 + drip * 0.42 + micro) * 0.5 + 0.5;
          const density = pillar * weight;

          if (density < 0.43) continue;

          // Crisp staggered intensity quantization (gives that sharp ASCII/dot-matrix print look)
          let alpha = (density - 0.43) / 0.57;
          alpha = Math.min(1, Math.pow(alpha, 1.35));

          // Soft calm breathing space over far-left hero reading zone (still alive, never loud)
          if (inCalmBand && col < calmColLimit) {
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

          const finalAlpha = alpha * baseOpacity;
          if (finalAlpha < 0.03) continue;

          ctx.fillStyle = `${dotPrefix}${finalAlpha.toFixed(3)})`;
          ctx.fillRect(x, y, DOT_SIZE, DOT_SIZE);
        }
      }
    };

    const onThemeObserve = () => {
      targetDark =
        document.documentElement.getAttribute("data-theme") !== "light" ? 1 : 0;
      if (reduced) {
        darkMix = targetDark;
        drawFrame(2.4);
      } else {
        // Snap immediately when View Transitions handles the visual wipe so the new snapshot is final
        darkMix = targetDark;
        drawFrame(2.4 + (performance.now() - start) / 1000);
      }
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
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      if (Math.abs(targetDark - darkMix) > 0.002) {
        darkMix += (targetDark - darkMix) * Math.min(1, dt * 14);
      } else {
        darkMix = targetDark;
      }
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
