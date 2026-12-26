"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Interactive architectural pendant lamp with a locked vertical position.
 * - Fixed width column + absolute tooltip + detached fixed toast prevent ANY horizontal/vertical shift.
 * - Click or drag the hanging pull knob down past the snap point to toggle theme.
 * - Brushed warm brass / burnished gold finish pops crisply in both Soft Ivory & Graphite modes.
 */
export function PullLampToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const isLight = !isDark;

  const [pullY, setPullY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const startYRef = useRef<number | null>(null);
  const pulledRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const THRESHOLD = 26;
  const MAX_PULL = 48;

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (nextThemeIsDark: boolean) => {
    setToast(nextThemeIsDark ? "Lights off · Graphite" : "Lights on · Soft Ivory");
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1900);
  };

  const triggerSwitch = () => {
    const nextIsDark = !isDark;
    toggleTheme();
    showToast(nextIsDark);
    setBouncing(true);
    window.setTimeout(() => setBouncing(false), 540);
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

  const cordLen = 34 + pullY;
  const readyToSnap = pullY >= THRESHOLD;

  return (
    <>
      {/* Strictly locked fixed-width anchor — never shifts horizontally */}
      <div
        className="pointer-events-none fixed right-5 top-0 z-[62] hidden w-[72px] flex-col items-center lg:flex xl:right-8"
        aria-label="Hanging lamp theme switcher"
      >
        {/* Brushed brass ceiling canopy pin bolted at y=0 */}
        <div
          className={`h-1 w-5 rounded-b-sm transition-colors duration-300 ${
            isLight ? "bg-[#8A6118]" : "bg-[#E8C46A]"
          }`}
        />

        {/* Top ceiling wire mount */}
        <div
          className={`h-5 w-[2px] transition-colors duration-300 ${
            isLight
              ? "bg-gradient-to-b from-[#8A6118] to-[#B88628]"
              : "bg-gradient-to-b from-[#E8C46A] to-[#F3D587]"
          }`}
        />

        {/* Locked vertical lamp assembly (subtle snap ONLY on release) */}
        <div
          className={`relative flex w-[64px] flex-col items-center origin-top ${
            bouncing ? "sd-lamp-snap" : ""
          }`}
        >
          {/* Warm champagne-brass ambient halo in dark mode */}
          {!isLight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 h-16 w-28 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,181,74,0.34)_0%,rgba(232,181,74,0.1)_50%,transparent_75%)]"
            />
          )}

          {/* Pendant Shade SVG — Designer Brushed Warm Brass / Burnished Gold */}
          <svg
            width="66"
            height="35"
            viewBox="0 0 64 34"
            fill="none"
            aria-hidden="true"
            className={
              isLight
                ? "drop-shadow-[0_8px_16px_rgba(143,99,24,0.3)]"
                : "drop-shadow-[0_8px_20px_rgba(232,181,74,0.36)]"
            }
          >
            <defs>
              <linearGradient id="sd-lamp-shade-brass-light" x1="8" y1="6" x2="56" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F2CA6B" />
                <stop offset="44%" stopColor="#D49B35" />
                <stop offset="100%" stopColor="#9A6816" />
              </linearGradient>
              <linearGradient id="sd-lamp-shade-brass-dark" x1="8" y1="6" x2="56" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F8DC91" />
                <stop offset="48%" stopColor="#DFAD46" />
                <stop offset="100%" stopColor="#9E6E1C" />
              </linearGradient>
            </defs>
            <rect
              x="25"
              y="0"
              width="14"
              height="6.5"
              rx="2.5"
              fill={isLight ? "#8A6118" : "#F0CA6C"}
            />
            <path
              d="M23 6H41L57 28C58 29.5 56.9 31.2 55.1 31.2H8.9C7.1 31.2 6 29.5 7 28L23 6Z"
              fill={isLight ? "url(#sd-lamp-shade-brass-light)" : "url(#sd-lamp-shade-brass-dark)"}
              stroke={isLight ? "#7A5412" : "#FFF1C4"}
              strokeOpacity={isLight ? "0.45" : "0.75"}
              strokeWidth="1.2"
            />
            <path
              d="M25.5 8.5L13 27.5"
              stroke="#FFF8DC"
              strokeOpacity={isLight ? "0.62" : "0.72"}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse
              cx="32"
              cy="30.5"
              rx="23"
              ry="2.2"
              fill={isLight ? "#FFF3C4" : "#3A2D18"}
              stroke={isLight ? "#D49B35" : "#F0CA6C"}
              strokeOpacity="0.6"
              strokeWidth="0.7"
            />
            <circle
              cx="32"
              cy="30"
              r="5"
              fill={isLight ? "#F5A623" : "#B8C4BF"}
              className="transition-colors duration-300"
            />
            {isLight ? (
              <circle cx="32" cy="30" r="3" fill="#FFFDF2" />
            ) : (
              <circle cx="32" cy="30" r="2.2" fill="#FFFFFF" fillOpacity="0.78" />
            )}
          </svg>

          {/* Soft warm sunlit downward beam (visible when Lights On / Light mode) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-7 h-28 w-40 -translate-x-1/2 transition-opacity duration-500 ${
              isLight ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse 52% 85% at 50% 0%, rgba(245,185,66,0.28) 0%, rgba(255,232,163,0.14) 42%, transparent 76%)",
              clipPath: "polygon(36% 0%, 64% 0%, 100% 100%, 0% 100%)",
            }}
          />

          {/* Interactive hanging pull-string button — fixed centered hit zone */}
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
                ? "Pull lamp string to switch to light theme"
                : "Pull lamp string to switch to dark theme"
            }
            className="focus-royal group pointer-events-auto relative -mt-1 flex w-12 cursor-grab flex-col items-center rounded-full pb-2 outline-none active:cursor-grabbing select-none touch-none"
          >
            {/* Stretchy vertical cord */}
            <span
              className={`block w-[2px] rounded-full transition-[height,background-color] group-hover:bg-[#E8B54A] ${
                isLight ? "bg-[#9A6816]" : "bg-[#F0CA6C]/90"
              }`}
              style={{
                height: `${cordLen}px`,
                transitionDuration: dragging ? "0ms" : "340ms",
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            />
            {/* Tactile burnished gold pull bead knob */}
            <span
              className={`relative -mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border shadow-md transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ${
                readyToSnap
                  ? "scale-125 border-[#FFF3C4] bg-[#F5A623] shadow-[0_0_18px_rgba(245,166,35,0.75)]"
                  : isLight
                  ? "border-[#7A5412]/40 bg-gradient-to-br from-[#F2CA6B] to-[#A67018] shadow-[0_4px_12px_rgba(154,104,22,0.42)] group-hover:scale-115"
                  : "border-[#FFF3C4]/80 bg-gradient-to-br from-[#F8DC91] to-[#C8912E] shadow-[0_0_14px_rgba(240,202,108,0.62)] group-hover:scale-115"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFFDF2]" />
            </span>

            {/* Absolutely positioned tooltip — NEVER widens or shifts the lamp */}
            <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D49B35]/40 bg-[#242B27] px-2.5 py-0.5 text-xs font-semibold text-[#F8DC91] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
              {dragging
                ? readyToSnap
                  ? "Release"
                  : "Pull down"
                : isDark
                ? "Pull · Light"
                : "Pull · Dark"}
            </span>
          </button>
        </div>
      </div>

      {/* Detached fixed confirmation toast — never pushes the lamp */}
      {toast && (
        <div
          role="status"
          className="sd-modal-in pointer-events-none fixed right-5 top-[152px] z-[63] hidden whitespace-nowrap rounded-full border border-[#D49B35]/35 bg-[#242B27] px-3 py-1 text-xs font-semibold text-white shadow-lg lg:block xl:right-8"
        >
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#E8B54A]" />
          {toast}
        </div>
      )}
    </>
  );
}
