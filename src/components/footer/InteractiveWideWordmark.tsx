"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

interface LetterConfig {
  char: string;
  topClip: string;
  bottomClip: string;
  dirX: number;
  dirY: number;
  rot: number;
}

// Tailored architectural slice cuts per letter (inspired by kinetic studio typography)
const LETTERS: LetterConfig[] = [
  {
    char: "S",
    topClip: "polygon(0 0, 100% 0, 100% 47%, 0 53%)",
    bottomClip: "polygon(0 54.5%, 100% 48.5%, 100% 100%, 0 100%)",
    dirX: -1,
    dirY: -0.9,
    rot: -5,
  },
  {
    char: "T",
    topClip: "polygon(0 0, 100% 0, 100% 40%, 0 40%)",
    bottomClip: "polygon(0 42%, 100% 42%, 100% 100%, 0 100%)",
    dirX: 0.7,
    dirY: -1,
    rot: 4.5,
  },
  {
    char: "A",
    topClip: "polygon(0 0, 100% 0, 100% 56%, 0 64%)",
    bottomClip: "polygon(0 65.5%, 100% 57.5%, 100% 100%, 0 100%)",
    dirX: 1,
    dirY: 0.85,
    rot: 6,
  },
  {
    char: "C",
    topClip: "polygon(0 0, 100% 0, 100% 48.5%, 0 48.5%)",
    bottomClip: "polygon(0 50.5%, 100% 50.5%, 100% 100%, 0 100%)",
    dirX: -0.85,
    dirY: -0.8,
    rot: -4.5,
  },
  {
    char: "K",
    topClip: "polygon(0 0, 100% 0, 100% 48.5%, 0 48.5%)",
    bottomClip: "polygon(0 50.5%, 100% 50.5%, 100% 100%, 0 100%)",
    dirX: 0.9,
    dirY: -0.85,
    rot: -6,
  },
  {
    char: "D",
    topClip: "polygon(0 0, 100% 0, 100% 45%, 0 54%)",
    bottomClip: "polygon(0 55.5%, 100% 46.5%, 100% 100%, 0 100%)",
    dirX: -0.95,
    dirY: 0.9,
    rot: 5.5,
  },
  {
    char: "R",
    topClip: "polygon(0 0, 100% 0, 100% 54%, 0 46%)",
    bottomClip: "polygon(0 47.5%, 100% 55.5%, 100% 100%, 0 100%)",
    dirX: 1,
    dirY: -0.95,
    rot: 6.5,
  },
  {
    char: "O",
    topClip: "polygon(0 0, 100% 0, 100% 48.5%, 0 48.5%)",
    bottomClip: "polygon(0 50.5%, 100% 50.5%, 100% 100%, 0 100%)",
    dirX: -0.75,
    dirY: 1,
    rot: -5,
  },
  {
    char: "V",
    topClip: "polygon(0 0, 100% 0, 100% 60%, 0 44%)",
    bottomClip: "polygon(0 45.5%, 100% 61.5%, 100% 100%, 0 100%)",
    dirX: 1,
    dirY: -1,
    rot: -7.5,
  },
  {
    char: "E",
    topClip: "polygon(0 0, 100% 0, 100% 49%, 0 49%)",
    bottomClip: "polygon(0 51%, 100% 51%, 100% 100%, 0 100%)",
    dirX: -0.9,
    dirY: 0.85,
    rot: 5,
  },
];

export function InteractiveWideWordmark() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const symbolRef = useRef<HTMLSpanElement | null>(null);
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const topRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const botRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef<number>(0);
  const resetTimerRef = useRef<number | null>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    reducedRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const resetAll = () => {
    const sym = symbolRef.current;
    if (sym) {
      sym.style.transition =
        "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)";
      sym.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    }
    LETTERS.forEach((_, i) => {
      const cell = cellRefs.current[i];
      const top = topRefs.current[i];
      const bot = botRefs.current[i];
      if (cell) {
        cell.style.transition =
          "transform 560ms cubic-bezier(0.22, 1, 0.36, 1), color 260ms cubic-bezier(0.22, 1, 0.36, 1)";
        cell.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
        cell.removeAttribute("data-hot");
      }
      if (top) {
        top.style.transition =
          "transform 540ms cubic-bezier(0.22, 1, 0.36, 1)";
        top.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
      }
      if (bot) {
        bot.style.transition =
          "transform 540ms cubic-bezier(0.22, 1, 0.36, 1)";
        bot.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
      }
    });
  };

  const applyAtPoint = (clientX: number, clientY: number) => {
    if (reducedRef.current) return;
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const radius = Math.max(150, cRect.width * 0.24);

    // Subtle kinetic tilt on the official SD architectural monogram
    const sym = symbolRef.current;
    if (sym) {
      const sr = sym.getBoundingClientRect();
      const sdx = clientX - (sr.left + sr.width / 2);
      const sdy = clientY - (sr.top + sr.height / 2);
      const sDist = Math.hypot(sdx, sdy);
      const sForce = Math.max(0, 1 - sDist / radius);
      const sEase = sForce * sForce;
      sym.style.transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
      sym.style.transform = `translate3d(${(-sdx * 0.08 * sEase).toFixed(1)}px, ${(-sdy * 0.1 * sEase - sEase * 8).toFixed(1)}px, 0) rotate(${(sEase * (sdx > 0 ? -7 : 7)).toFixed(2)}deg)`;
    }

    LETTERS.forEach((cfg, i) => {
      const cell = cellRefs.current[i];
      const top = topRefs.current[i];
      const bot = botRefs.current[i];
      if (!cell || !top || !bot) return;

      const r = cell.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);

      const linear = Math.max(0, 1 - dist / radius);
      const force = linear * linear; // smooth falloff

      const pushX = force * (-Math.sign(dx || 1) * 5 + cfg.dirX * 3);
      const pushY = force * -16 * (0.65 + Math.abs(cfg.dirY) * 0.35);
      const tilt = force * cfg.rot;

      // Upper and lower architectural slices separate & counter-rotate on hover
      const sliceShiftX = force * cfg.dirX * 7.5;
      const sliceShiftY = force * 5.2;
      const sliceRot = force * (cfg.rot * 0.55);

      cell.style.transition =
        "transform 170ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms cubic-bezier(0.22, 1, 0.36, 1)";
      cell.style.transform = `translate3d(${pushX.toFixed(1)}px, ${pushY.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;

      if (linear > 0.52) {
        cell.setAttribute("data-hot", "true");
      } else {
        cell.removeAttribute("data-hot");
      }

      top.style.transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
      top.style.transform = `translate3d(${sliceShiftX.toFixed(1)}px, ${(-sliceShiftY).toFixed(1)}px, 0) rotate(${sliceRot.toFixed(2)}deg)`;

      bot.style.transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)";
      bot.style.transform = `translate3d(${(-sliceShiftX).toFixed(1)}px, ${sliceShiftY.toFixed(1)}px, 0) rotate(${(-sliceRot).toFixed(2)}deg)`;
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => applyAtPoint(clientX, clientY));
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    resetAll();
  };

  // Gentle kinetic ripple when tapped on touch/mobile
  const handleTap = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch" || reducedRef.current) return;
    applyAtPoint(e.clientX, e.clientY);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(resetAll, 650);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handleTap}
      className="relative w-full select-none touch-pan-y overflow-hidden px-3 pb-2.5 pt-2 sm:px-5 sm:pb-3 sm:pt-3 lg:px-6"
    >
      <Link
        href="/"
        aria-label="Stackdrove — back to home"
        className="group flex w-full items-center justify-center gap-[clamp(0.35rem,1.4vw,1.35rem)] outline-none focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D1D1F] dark:focus-visible:outline-[#FFFFFF]"
      >
        {/* Official SD Monogram scaled cleanly to match the wordmark cap height */}
        <span
          ref={symbolRef}
          className="inline-flex shrink-0 items-center justify-center will-change-transform"
          aria-hidden="true"
        >
          <Image
            src="/brand/sd-symbol-dark.png"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="sd-logo-for-light h-[clamp(1.3rem,4.8vw,4.5rem)] w-auto object-contain"
          />
          <Image
            src="/brand/sd-symbol-light.png"
            alt=""
            width={512}
            height={512}
            unoptimized
            className="sd-logo-for-dark h-[clamp(1.3rem,4.8vw,4.5rem)] w-auto object-contain"
          />
        </span>

        {/* Full-width interactive dual-sliced kinetic wordmark */}
        <span
          aria-hidden="true"
          className="font-heading flex flex-1 items-center justify-between text-[clamp(1.25rem,6.2vw,5.8rem)] font-semibold leading-[0.86] tracking-[-0.045em] text-ink"
        >
          {LETTERS.map((cfg, i) => (
            <span
              key={`${cfg.char}-${i}`}
              ref={(el) => {
                cellRefs.current[i] = el;
              }}
              className="relative inline-block will-change-transform data-[hot=true]:text-[#EA580C] dark:data-[hot=true]:text-[#FB923C]"
            >
              {/* Invisible base glyph locks exact horizontal advance width */}
              <span className="invisible block">{cfg.char}</span>

              {/* Upper architectural slice */}
              <span
                ref={(el) => {
                  topRefs.current[i] = el;
                }}
                style={{ clipPath: cfg.topClip }}
                className="pointer-events-none absolute inset-0 block will-change-transform"
              >
                {cfg.char}
              </span>

              {/* Lower architectural slice */}
              <span
                ref={(el) => {
                  botRefs.current[i] = el;
                }}
                style={{ clipPath: cfg.bottomClip }}
                className="pointer-events-none absolute inset-0 block will-change-transform"
              >
                {cfg.char}
              </span>
            </span>
          ))}
        </span>

        <span className="sr-only">Stackdrove</span>
      </Link>
    </div>
  );
}
