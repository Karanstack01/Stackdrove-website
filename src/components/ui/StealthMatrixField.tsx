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
    let occluded = false;

    let step = 12; // Adaptive dot spacing: crisp & smooth 60fps across mobile and desktop
    const DOT_SIZE = 2.2;

    // Pre-computed quantized color buckets -> ZERO string allocations & ~10-30x fewer fillStyle switches/frame
    const DOT_BUCKETS = 20;
    const EMBER_BUCKETS = 10;
    let dotStyles: string[] = [];
    let emberStyles: string[] = [];
    let lastBucketKey = -1;
    const dotQueues: number[][] = Array.from({ length: DOT_BUCKETS }, () => []);
    const emberQueues: number[][] = Array.from({ length: EMBER_BUCKETS }, () => []);

    const rebuildPalette = (mix: number) => {
      const bucketKey = Math.round(mix * 100);
      if (bucketKey === lastBucketKey) return;
      lastBucketKey = bucketKey;

      const r = Math.round(30 + (238 - 30) * mix);
      const g = Math.round(25 + (226 - 25) * mix);
      const b = Math.round(21 + (214 - 21) * mix);
      const baseOpacity = 0.36 + (0.54 - 0.36) * mix;
      const emberRgb = mix > 0.5 ? "251,146,60" : "234,88,12";

      dotStyles = Array.from({ length: DOT_BUCKETS }, (_, idx) => {
        const a = (((idx + 1) / DOT_BUCKETS) * baseOpacity).toFixed(3);
        return `rgba(${r},${g},${b},${a})`;
      });
      emberStyles = Array.from({ length: EMBER_BUCKETS }, (_, idx) => {
        const a = Math.min(0.68, ((idx + 1) / EMBER_BUCKETS) * 0.68).toFixed(3);
        return `rgba(${emberRgb},${a})`;
      });
    };

    const checkOcclusion = () => {
      // Skip 2D canvas drawing completely when opaque Push-Back sheets cover 100% of the viewport
      const hero = document.querySelector("main section[data-sec-shared='true']:first-of-type") as HTMLElement | null;
      const nextOpaque = document.querySelector("main section[data-sec-sheet]") as HTMLElement | null;
      const footer = document.querySelector("footer") as HTMLElement | null;
      if (!hero || !nextOpaque) {
        occluded = false;
        return;
      }
      const vh = window.innerHeight || 800;
      const heroRect = hero.getBoundingClientRect();
      const firstSheetTop = nextOpaque.getBoundingClientRect().top;
      const footerTop = footer ? footer.getBoundingClientRect().top : vh + 100;
      // Visible while Hero is uncovered OR translucent Footer enters view (+48px hysteresis prevents seam flicker)
      occluded = (heroRect.bottom <= -48 || firstSheetTop <= -48) && footerTop >= vh + 48;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const isCompact = width < 768;
      // Mobile uses cool 1.0 DPR & wider spacing (~70% less Canvas2D work, zero blinking!)
      dpr = isCompact ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      step = width < 640 ? 22 : width < 1024 ? 16 : 12;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      checkOcclusion();
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      rebuildPalette(darkMix);

      for (let i = 0; i < DOT_BUCKETS; i++) dotQueues[i].length = 0;
      for (let i = 0; i < EMBER_BUCKETS; i++) emberQueues[i].length = 0;

      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const halfCols = cols / 2;
      const invRows = 1 / Math.max(1, rows);
      const invHalfCols = 1 / Math.max(1, halfCols);
      const hasPointer = pointerX > -900;

      // Scroll phase drifts the vertical curtain as the user scrolls
      const scrollDrift = (window.scrollY || 0) * 0.0028;
      const sinT1 = Math.sin(timeSec * 0.42);
      const cosT1 = Math.cos(timeSec * 0.42);
      const tA = timeSec * 0.92;
      const tB = timeSec * 0.64;
      const tD = timeSec * 1.42 + scrollDrift;
      const tM = timeSec * 1.7;

      for (let row = 0; row < rows; row++) {
        const ny = row * invRows; // 0 top -> 1 bottom
        const y = row * step;

        // Strong cascade near top/upper-middle, gentle fade toward bottom center
        const topCurtain = Math.pow(1 - ny, 0.98);
        const nyAngle = ny * 4.2;
        const cosNy = Math.cos(nyAngle) * cosT1 - Math.sin(nyAngle) * sinT1;
        const waveOffset = cosNy * 1.25;
        const ny28 = ny * 2.8;
        const ny62 = ny * 6.2 - tD;
        const rowMicro = row * 0.38 - tM;
        const inCalmBand = ny > 0.36 && ny < 0.8;
        const calmColLimit = cols * 0.38;

        for (let col = 0; col < cols; col++) {
          const x = col * step;

          // Symmetrical mirrored horizontal coordinate (0 at center -> 1 at outer edges)
          const mx = Math.abs(col - halfCols) * invHalfCols;
          const edgeBoost = 0.32 + Math.pow(mx, 1.1) * 0.6;
          const weight = topCurtain * 0.88 + edgeBoost * 0.66;

          // Early exit when maximum possible wave amplitude cannot clear threshold
          if (weight < 0.38) continue;

          // Layered flowing wave harmonics creating cascading data pillars
          const colWaveA = Math.sin(mx * 16.5 - tA + waveOffset);
          const colWaveB = Math.cos(mx * 30.0 + tB - ny28);
          const drip = Math.sin(mx * 9.5 + ny62);
          const micro = Math.sin(col * 0.62 + rowMicro) * 0.28;

          const pillar = (colWaveA * 0.5 + colWaveB * 0.32 + drip * 0.42 + micro) * 0.5 + 0.5;
          const density = pillar * weight;

          if (density < 0.41) continue;

          // Crisp staggered intensity quantization (gives that sharp ASCII/dot-matrix print look)
          let alpha = (density - 0.41) / 0.59;
          alpha = Math.min(1, Math.pow(alpha, 1.22));

          // Gentle breathing space over far-left hero reading zone (still clearly alive)
          if (inCalmBand && col < calmColLimit) {
            alpha *= 0.62;
          }

          // Interactive cursor wave ripple on web/desktop view
          let emberBoost = 0;
          if (hasPointer) {
            const dx = x - pointerX;
            const dy = y - pointerY;
            const distSq = dx * dx + dy * dy;
            if (distSq < 28900) {
              const boost = 1 - Math.sqrt(distSq) / 170;
              alpha = Math.min(1, alpha + boost * 0.58);
              emberBoost = boost;
            }
          }

          if (alpha < 0.06) continue;

          // Queue dot into pre-computed fillStyle bucket
          if (emberBoost > 0.28 || density > 0.94) {
            const eNorm = Math.min(1, alpha * (emberBoost > 0.28 ? 1.15 : 0.85));
            const bi = Math.min(EMBER_BUCKETS - 1, Math.max(0, Math.floor(eNorm * EMBER_BUCKETS)));
            emberQueues[bi].push(x, y);
          } else {
            const bi = Math.min(DOT_BUCKETS - 1, Math.max(0, Math.floor(alpha * DOT_BUCKETS)));
            dotQueues[bi].push(x, y);
          }
        }
      }

      // Batch-draw each alpha bucket with a single fillStyle assignment
      for (let b = 0; b < DOT_BUCKETS; b++) {
        const q = dotQueues[b];
        if (q.length === 0) continue;
        ctx.fillStyle = dotStyles[b];
        for (let i = 0; i < q.length; i += 2) {
          ctx.fillRect(q[i], q[i + 1], DOT_SIZE, DOT_SIZE);
        }
      }
      for (let b = 0; b < EMBER_BUCKETS; b++) {
        const q = emberQueues[b];
        if (q.length === 0) continue;
        ctx.fillStyle = emberStyles[b];
        for (let i = 0; i < q.length; i += 2) {
          ctx.fillRect(q[i], q[i + 1], DOT_SIZE, DOT_SIZE);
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

    let running = false;
    const start = performance.now();
    let lastDraw = 0;

    const tick = (now: number) => {
      if (!running) return;
      rafId = requestAnimationFrame(tick);
      if (document.hidden || occluded) return;
      // Cool 30fps ambient cadence on mobile/touch, crisp 60fps on desktop
      const minGap = width < 768 ? 32 : 15;
      if (now - lastDraw < minGap) return;
      lastDraw = now;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      if (Math.abs(targetDark - darkMix) > 0.002) {
        darkMix += (targetDark - darkMix) * Math.min(1, dt * 14);
      } else {
        darkMix = targetDark;
      }
      const elapsed = 2.4 + (now - start) / 1000;
      drawFrame(elapsed);
    };

    const syncRunState = () => {
      const shouldRun = !reduced && !document.hidden && !occluded;
      if (shouldRun && !running) {
        running = true;
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    };

    const onScrollOcc = () => {
      const prev = occluded;
      checkOcclusion();
      if (prev !== occluded) {
        if (!occluded && !reduced) {
          drawFrame(2.4 + (performance.now() - start) / 1000);
        }
        syncRunState();
      }
    };

    const onVisibility = () => syncRunState();

    resize();
    drawFrame(2.4);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScrollOcc, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    syncRunState();

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScrollOcc);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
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
