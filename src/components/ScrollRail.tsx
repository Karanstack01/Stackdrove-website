"use client";

import { useEffect, useRef, useState } from "react";

const TICKS = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1] as const;

/**
 * Bespoke precision StackDrove Scroll Rail:
 * - Replaces the harsh native OS scrollbar gutter with an architectural edge indicator
 *   that blends seamlessly into both Warm Porcelain and Warm Obsidian canvases.
 * - Direct GPU `transform` updates via rAF (zero React re-render churn during scroll).
 * - Desktop (`md+`): clickable & draggable precision rail with hairline ruler ticks,
 *   Solar Ember fill beam, traveling diamond shuttle, and live percentage readout on hover/scroll.
 * - Mobile (`< md`): whisper-thin non-intrusive edge progress line + traveling ember bead.
 */
export function ScrollRail() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const shuttleRef = useRef<HTMLDivElement | null>(null);
  const mobileFillRef = useRef<HTMLDivElement | null>(null);
  const mobileDotRef = useRef<HTMLDivElement | null>(null);

  const [scrollable, setScrollable] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const draggingRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;
    let lastRatio = -1;
    let cachedMaxScroll = 0;
    let cachedTrackH = 240;
    let cachedMobileTrackH = 300;
    let lastScrollActive = false;

    const refreshMetrics = () => {
      const doc = document.documentElement;
      const vh = window.innerHeight || 720;
      cachedMaxScroll = Math.max(0, doc.scrollHeight - vh);
      cachedTrackH = trackRef.current?.clientHeight || 240;
      cachedMobileTrackH = Math.round(vh * 0.42);
      const canScroll = cachedMaxScroll > 24;
      setScrollable((prev) => (prev === canScroll ? prev : canScroll));
    };

    const paint = () => {
      if (document.hidden) return;
      if (cachedMaxScroll <= 24) return;
      const ratio = Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
      if (Math.abs(ratio - lastRatio) < 0.001) return;
      lastRatio = ratio;

      const desktopY = ratio * cachedTrackH;
      if (fillRef.current) {
        fillRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      }
      if (shuttleRef.current) {
        shuttleRef.current.style.transform = `translate3d(-50%, ${desktopY.toFixed(2)}px, 0)`;
      }
      if (mobileFillRef.current) {
        mobileFillRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      }
      if (mobileDotRef.current) {
        mobileDotRef.current.style.transform = `translate3d(-50%, ${(ratio * cachedMobileTrackH).toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(paint);

      if (!lastScrollActive) {
        lastScrollActive = true;
        setScrolling(true);
      }
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        if (!draggingRef.current) {
          lastScrollActive = false;
          setScrolling(false);
        }
      }, 850);
    };

    const onResize = () => {
      refreshMetrics();
      lastRatio = -1;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(paint);
    };

    refreshMetrics();
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(rafId);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  const scrubToClientY = (clientY: number, smooth: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)));
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({
      top: ratio * maxScroll,
      behavior: smooth ? "smooth" : "auto",
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    draggingRef.current = true;
    document.documentElement.classList.add("sd-scrubbing");
    setDragging(true);
    setScrolling(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientY(e.clientY, false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    scrubToClientY(e.clientY, false);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    document.documentElement.classList.remove("sd-scrubbing");
    setDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => setScrolling(false), 750);
  };

  return (
    <>
      {/* Desktop / Tablet Interactive Precision Scroll Rail */}
      <div
        aria-hidden={!scrollable}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`fixed right-2.5 top-1/2 z-[55] hidden -translate-y-1/2 select-none flex-col items-center transition-opacity duration-300 md:flex lg:right-3.5 ${
          scrollable ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          ref={trackRef}
          role="presentation"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="group relative flex h-[44vh] max-h-[340px] min-h-[180px] w-7 cursor-ns-resize touch-none items-center justify-center"
        >
          {/* Subtle ruler tick marks blending seamlessly with canvas */}
          <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2">
            {TICKS.map((t) => {
              const major = t === 0 || t === 0.25 || t === 0.5 || t === 0.75 || t === 1;
              return (
                <span
                  key={t}
                  style={{ top: `${t * 100}%` }}
                  className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200 ${
                    major
                      ? "h-[1.5px] w-2.5 bg-line-strong/80 group-hover:bg-ink/45"
                      : "h-[1px] w-1.5 bg-line-strong/45"
                  }`}
                />
              );
            })}
          </div>

          {/* Hairline vertical spine */}
          <div className="pointer-events-none relative h-full w-[2px] overflow-hidden rounded-full bg-line-strong/40">
            <div
              ref={fillRef}
              style={{ transform: "scaleY(0)" }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-ink/40 via-brand to-brand will-change-transform"
            />
          </div>

          {/* Traveling Solar Ember Diamond Shuttle + live percentage badge */}
          <div
            ref={shuttleRef}
            style={{ transform: "translate3d(-50%, 0px, 0)" }}
            className="pointer-events-none absolute left-1/2 top-0 will-change-transform"
          >
            {/* Outer subtle halo pill */}
            <div
              className={`relative -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full border transition-[transform,background-color,border-color,box-shadow] duration-200 ${
                dragging
                  ? "scale-125 border-brand bg-brand/15 shadow-[var(--sd-shuttle-shadow)]"
                  : hovered || scrolling
                  ? "scale-110 border-brand/70 bg-surface/90 shadow-[var(--sd-shuttle-shadow-sm)]"
                  : "scale-90 border-line-strong bg-surface/80 shadow-xs"
              }`}
            >
              {/* Core precision rotated diamond */}
              <span
                className={`block h-2 w-2 rotate-45 rounded-[1.5px] bg-brand transition-transform duration-200 ${
                  dragging ? "scale-110" : "scale-100"
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Ultra-Slim Edge Indicator (centered outer wrapper moves strictly vertically; inner span rotates 45deg) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed right-2 top-1/2 z-[55] h-[42vh] w-[2px] -translate-y-1/2 md:hidden transition-opacity duration-300 ${
          scrollable && scrolling ? "opacity-90" : "opacity-40"
        }`}
      >
        <div className="h-full w-full overflow-hidden rounded-full bg-line-strong/35">
          <div
            ref={mobileFillRef}
            style={{ transform: "scaleY(0)" }}
            className="h-full w-full origin-top rounded-full bg-brand will-change-transform"
          />
        </div>
        <div
          ref={mobileDotRef}
          style={{ transform: "translate3d(-50%, 0px, 0)" }}
          className="absolute left-1/2 top-0 -mt-1.5 flex h-3 w-3 items-center justify-center will-change-transform"
        >
          <span className="block h-2 w-2 rotate-45 rounded-[1.5px] bg-brand shadow-[var(--sd-shuttle-shadow-sm)]" />
        </div>
      </div>
    </>
  );
}
