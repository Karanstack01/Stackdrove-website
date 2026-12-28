"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Minimalist Architectural Edison Glass Bulb with Interactive Beaded Pull-Chain.
 * - Drag the hanging beaded string down past the snap threshold (or click) to toggle theme.
 * - Triggers the silky circular View Transitions eclipse wipe radiating straight out of the bulb.
 * - Strictly locked w-[72px] column so it never shifts horizontally.
 */
export function PullLampToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const isLight = !isDark;

  const [pullY, setPullY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [snapping, setSnapping] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const bulbRef = useRef<SVGSVGElement | null>(null);
  const startYRef = useRef<number | null>(null);
  const pulledRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const snapTimerRef = useRef<number | null>(null);

  const THRESHOLD = 22;
  const MAX_PULL = 42;

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

  const triggerSwitch = () => {
    const nextIsDark = !isDark;

    // Emit the silky View Transitions circular wipe directly from the glowing glass bulb
    let origin = { x: window.innerWidth - 48, y: 58 };
    if (bulbRef.current) {
      const r = bulbRef.current.getBoundingClientRect();
      origin = { x: r.left + r.width / 2, y: r.top + r.height * 0.56 };
    }

    toggleTheme(origin);

    setToast(nextIsDark ? "Lights off · Dark" : "Lights on · Light");
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1600);

    setSnapping(true);
    if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    snapTimerRef.current = window.setTimeout(() => setSnapping(false), 520);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    startYRef.current = e.clientY;
    pulledRef.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging || startYRef.current === null) return;
    const delta = Math.max(0, Math.min(MAX_PULL, e.clientY - startYRef.current));
    setPullY(delta);
    if (delta >= THRESHOLD) {
      pulledRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const didDrag = Math.abs(pullY) > 6;
    setDragging(false);
    startYRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (pulledRef.current || !didDrag) {
      triggerSwitch();
    }
    setPullY(0);
    pulledRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerSwitch();
    }
  };

  const readyToSnap = pullY >= THRESHOLD;
  const chainHeight = 28 + pullY;
  const beadCount = Math.max(4, Math.round(chainHeight / 6.5));

  return (
    <>
      {/* Strictly locked vertical anchor column — zero horizontal jitter */}
      <div
        className="pointer-events-none fixed right-5 top-0 z-[62] hidden w-[72px] flex-col items-center lg:flex xl:right-8"
        aria-label="Hanging bulb theme switcher"
      >
        {/* Minimalist ceiling rosette pin */}
        <div
          className={`h-1.5 w-6 rounded-b-md transition-colors duration-300 ${
            isLight ? "bg-[#1D1D1F]" : "bg-[#FFFFFF]/80"
          }`}
        />

        {/* Ultra-fine ceiling suspension cord */}
        <div
          className={`h-4 w-[1.5px] transition-colors duration-300 ${
            isLight ? "bg-[#1D1D1F]/80" : "bg-[#F5F5F7]/55"
          }`}
        />

        {/* Bulb + hanging pull-chain assembly (snaps smoothly on release) */}
        <div
          className={`relative flex w-[64px] flex-col items-center origin-top ${
            snapping ? "sd-lamp-snap" : ""
          }`}
        >
          {/* Ambient radial glow halo around the glass bulb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 h-24 w-24 -translate-x-1/2 rounded-full transition-opacity duration-500"
            style={{
              opacity: isLight ? 1 : 0.75,
              background: isLight
                ? "radial-gradient(circle, rgba(245,190,66,0.34) 0%, rgba(255,232,163,0.12) 45%, transparent 72%)"
                : "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 46%, transparent 72%)",
            }}
          />

          {/* Sculptural Designer Edison Glass Bulb SVG */}
          <svg
            ref={bulbRef}
            width="44"
            height="56"
            viewBox="0 0 44 56"
            fill="none"
            aria-hidden="true"
            className="relative z-10 overflow-visible"
          >
            <defs>
              <radialGradient id="sd-bulb-glass-on" cx="42%" cy="46%" r="58%">
                <stop offset="0%" stopColor="#FFFDF2" />
                <stop offset="48%" stopColor="#FFE8A3" stopOpacity="0.92" />
                <stop offset="88%" stopColor="#E6B24C" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#C48F2E" stopOpacity="0.45" />
              </radialGradient>
              <radialGradient id="sd-bulb-glass-off" cx="38%" cy="44%" r="60%">
                <stop offset="0%" stopColor="#2C2C2E" stopOpacity="0.88" />
                <stop offset="65%" stopColor="#111113" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#1D1D1F" stopOpacity="0.96" />
              </radialGradient>
              <linearGradient id="sd-socket-metal" x1="14" y1="0" x2="30" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={isLight ? "#48484A" : "#636366"} />
                <stop offset="48%" stopColor={isLight ? "#1D1D1F" : "#2C2C2E"} />
                <stop offset="100%" stopColor={isLight ? "#0A0A0C" : "#111113"} />
              </linearGradient>
            </defs>

            {/* Machined knurled socket collar */}
            <rect
              x="16.5"
              y="0"
              width="11"
              height="4"
              rx="1.8"
              fill={isLight ? "#6E6E73" : "#A1A1A6"}
            />
            <rect
              x="13.5"
              y="3.5"
              width="17"
              height="10.5"
              rx="3"
              fill="url(#sd-socket-metal)"
              stroke={isLight ? "#1D1D1F" : "#F5F5F7"}
              strokeOpacity={isLight ? "0.2" : "0.35"}
              strokeWidth="0.9"
            />
            {/* Fine machined groove rings on socket */}
            <line x1="14.5" y1="7" x2="29.5" y2="7" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="0.8" />
            <line x1="14.5" y1="10.2" x2="29.5" y2="10.2" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="0.8" />

            {/* Glass envelope (teardrop Edison profile) */}
            <path
              d="M15 14H29C29 19 35.5 24 35.5 34.5C35.5 43.2 29.8 50 22 50C14.2 50 8.5 43.2 8.5 34.5C8.5 24 15 19 15 14Z"
              fill={isLight ? "url(#sd-bulb-glass-on)" : "url(#sd-bulb-glass-off)"}
              stroke={isLight ? "#C48F2E" : "#FFFFFF"}
              strokeOpacity={isLight ? "0.52" : "0.58"}
              strokeWidth="1.25"
              className="transition-[stroke,stroke-opacity] duration-300"
            />

            {/* Filament lead stems */}
            <path
              d="M19 14V31.5M25 14V31.5"
              stroke={isLight ? "#8A6118" : "#8E8E93"}
              strokeWidth="1"
              strokeLinecap="round"
            />

            {/* Iconic coiled glowing Edison filament */}
            <path
              d="M19 31.5C19 29 20.5 28 21 30C21.5 32 22.5 32 23 30C23.5 28 25 29 25 31.5"
              stroke={isLight ? "#FF9F1C" : "#FFFFFF"}
              strokeWidth={isLight ? "1.9" : "1.45"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-[stroke,stroke-width] duration-300"
            />
            {isLight && (
              <circle cx="22" cy="30.5" r="4.8" fill="#FFFDF2" fillOpacity="0.55" />
            )}

            {/* Curved architectural specular glass reflection */}
            <path
              d="M13 33.5C13 28.5 15.2 24.5 17 22"
              stroke="#FFFFFF"
              strokeOpacity={isLight ? "0.8" : "0.38"}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle
              cx="14.2"
              cy="37.5"
              r="1"
              fill="#FFFFFF"
              fillOpacity={isLight ? "0.7" : "0.3"}
            />

            {/* Subtle brass bottom tip loop anchoring the pull string */}
            <circle
              cx="22"
              cy="50.5"
              r="1.9"
              fill={isLight ? "#1D1D1F" : "#FFFFFF"}
              className="transition-colors duration-300"
            />
          </svg>

          {/* Interactive Beaded Pull-Chain Button (click OR drag down!) */}
          <button
            type="button"
            data-cursor="pull"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            aria-label={
              isDark
                ? "Pull string to turn lights on (light theme)"
                : "Pull string to turn lights off (dark theme)"
            }
            className="focus-royal group pointer-events-auto relative -mt-1.5 flex w-12 cursor-grab flex-col items-center rounded-full pb-2 pt-0.5 outline-none active:cursor-grabbing select-none touch-none"
          >
            {/* Dynamic beaded vertical pull-chain */}
            <span
              className="relative flex flex-col items-center justify-between"
              style={{
                height: `${chainHeight}px`,
                transitionProperty: "height",
                transitionDuration: dragging ? "0ms" : "360ms",
                transitionTimingFunction: "cubic-bezier(0.34, 1.48, 0.64, 1)",
              }}
            >
              {/* Fine cord spine */}
              <span
                className={`absolute inset-y-0 left-1/2 w-[1.2px] -translate-x-1/2 transition-colors duration-300 ${
                  isLight ? "bg-[#1D1D1F]/55" : "bg-[#F5F5F7]/45"
                }`}
              />
              {/* Individual machined beads */}
              {Array.from({ length: beadCount }).map((_, idx) => (
                <span
                  key={idx}
                  className={`relative z-10 h-[3px] w-[3px] rounded-full transition-colors duration-300 ${
                    readyToSnap
                      ? "bg-[#FFFFFF]"
                      : isLight
                      ? "bg-[#1D1D1F]/85"
                      : "bg-[#F5F5F7]/80"
                  }`}
                />
              ))}
            </span>

            {/* Sculptural weighted acorn pull-fob */}
            <span
              className={`relative mt-0.5 flex h-6 w-3.5 items-center justify-center rounded-full border transition-[background-color,border-color,transform,box-shadow] duration-150 ${
                readyToSnap
                  ? "scale-110 border-[#1D1D1F] bg-[#FFFFFF] shadow-[0_0_16px_rgba(255,255,255,0.75)]"
                  : isLight
                  ? "border-[#1D1D1F]/30 bg-[#1D1D1F] shadow-sm group-hover:bg-[#1D1D1F]"
                  : "border-[#FFFFFF]/60 bg-[#FFFFFF]/90 shadow-[0_0_12px_rgba(255,255,255,0.38)] group-hover:bg-[#FFFFFF]"
              }`}
            >
              <span
                className={`h-2 w-[2px] rounded-full ${
                  readyToSnap
                    ? "bg-[#1D1D1F]"
                    : isLight
                    ? "bg-[#FFFFFF]"
                    : "bg-[#000000]"
                }`}
              />
            </span>

            {/* Compact hover hint — zero shift on lamp */}
            <span className="pointer-events-none absolute right-full top-6 mr-1 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-2.5 py-1 text-xs font-medium text-[var(--sd-text)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
              {dragging
                ? readyToSnap
                  ? "Release"
                  : "Pull down"
                : isDark
                ? "Pull · Lights on"
                : "Pull · Lights off"}
            </span>
          </button>
        </div>
      </div>

      {/* Subtle status pill toast below the bulb */}
      {toast && (
        <div
          role="status"
          className="sd-modal-in pointer-events-none fixed right-5 top-36 z-[63] hidden whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-3 py-1 text-xs font-medium text-[var(--sd-text)] shadow-sm lg:flex lg:items-center lg:gap-1.5 xl:right-8"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]"
            aria-hidden="true"
          />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
