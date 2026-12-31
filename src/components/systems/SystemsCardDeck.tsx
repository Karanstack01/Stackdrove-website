"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  LayoutGrid,
  X,
} from "lucide-react";
import { IconResolver } from "@/components/IconResolver";
import type { SystemItem } from "@/data/systems";

interface SystemsCardDeckProps {
  systems: SystemItem[];
  initialIndex?: number;
}

const STATUS_LABEL: Record<SystemItem["status"], string> = {
  implemented: "Implemented",
  in_development: "In Development",
  solution_concept: "Solution Concept",
};

const DECK_MEDIA: Record<string, { src: string; alt: string }> = {
  hrms: {
    src: "/brand/system-hrms-deck.jpg",
    alt: "Matte-black laptop on a warm oak desk displaying a minimal HRMS employee management dashboard",
  },
  "invoice-automation": {
    src: "/brand/system-invoice-deck.jpg",
    alt: "Silver tablet and smartphone on a matte stone desk showing automated invoice tracking rows",
  },
  crm: {
    src: "/brand/system-crm-deck.jpg",
    alt: "Angled studio monitor displaying a dark-mode four-column CRM sales pipeline Kanban board",
  },
  "mis-dashboard": {
    src: "/brand/system-mis-deck.jpg",
    alt: "Dark-aluminum laptop showing an executive MIS analytics dashboard with charts and KPI highlights",
  },
  "workflow-automation": {
    src: "/brand/system-workflow-deck.jpg",
    alt: "Frameless desktop display showing a minimal connected node-graph workflow automation engine",
  },
};

/**
 * Interactive Fanned Arc Card Deck:
 * - Default spread mode: all cards rest in fixed fan slots; hovering lifts ONLY the hovered
 *   card gently in place without re-centering or shifting neighbors.
 * - Click any card: it smoothly moves to the spotlight center in bold inverted contrast,
 *   while all other cards shift neatly behind it into a layered stack.
 * - Click the top-right `X` button (or press Escape) to unhighlight and fan cards back out.
 * - 100% opaque card backgrounds prevent ghost text bleed-through across overlapping cards.
 * - Clean header row keeps preview mockups completely unobstructed.
 */
export function SystemsCardDeck({
  systems,
  initialIndex = 2,
}: SystemsCardDeckProps) {
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, systems.length - 1))
  );
  const [stacked, setStacked] = useState(false);
  const [spreadMode, setSpreadMode] = useState<"mobile" | "tablet" | "desktop">("desktop");
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const sync = () => {
      const w = window.innerWidth;
      if (w < 768) setSpreadMode("mobile");
      else if (w < 1100) setSpreadMode("tablet");
      else setSpreadMode("desktop");
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  useEffect(() => {
    if (highlightedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHighlightedIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [highlightedIndex]);

  if (systems.length === 0) return null;

  const total = systems.length;
  const centerSlot = Math.floor(total / 2);

  const goPrev = () => {
    if (highlightedIndex !== null) {
      setHighlightedIndex((prev) => ((prev ?? 0) - 1 + total) % total);
      return;
    }
    if (spreadMode === "mobile") {
      setMobileIndex((prev) => (prev - 1 + total) % total);
    } else {
      setHighlightedIndex((centerSlot - 1 + total) % total);
    }
  };

  const goNext = () => {
    if (highlightedIndex !== null) {
      setHighlightedIndex((prev) => ((prev ?? 0) + 1) % total);
      return;
    }
    if (spreadMode === "mobile") {
      setMobileIndex((prev) => (prev + 1) % total);
    } else {
      setHighlightedIndex((centerSlot + 1) % total);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "Escape" && highlightedIndex !== null) {
      e.preventDefault();
      setHighlightedIndex(null);
    }
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (dx > 0) goPrev();
    else goNext();
  };

  const getSignedOffsetFrom = (idx: number, anchor: number) => {
    let diff = idx - anchor;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  const focusSystem =
    highlightedIndex !== null
      ? systems[highlightedIndex]
      : spreadMode === "mobile"
      ? systems[mobileIndex]
      : hoveredIndex !== null
      ? systems[hoveredIndex]
      : systems[centerSlot];

  const activeIndicatorIndex =
    highlightedIndex !== null
      ? highlightedIndex
      : spreadMode === "mobile"
      ? mobileIndex
      : hoveredIndex;

  return (
    <div
      className="w-full"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Fanned Deck Stage */}
      <div className="relative mx-auto flex h-[416px] w-full items-center justify-center overflow-x-clip py-4 sm:h-[444px] lg:h-[468px]">
        {/* Clicking empty backdrop while a card is highlighted smoothly spreads cards back out */}
        {highlightedIndex !== null && (
          <button
            type="button"
            aria-label="Close highlighted card and spread deck"
            onClick={() => setHighlightedIndex(null)}
            className="absolute inset-0 z-10 cursor-pointer bg-transparent"
          />
        )}

        {systems.map((system, idx) => {
          const isHighlighted = highlightedIndex === idx;
          const hasHighlight = highlightedIndex !== null;
          const isHovered = !hasHighlight && hoveredIndex === idx;

          // Compute exact arc transform for: (1) Highlighted focus, (2) Stacked, (3) Spread
          let tx = 0;
          let ty = 0;
          let rot = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 20;

          if (hasHighlight) {
            if (isHighlighted) {
              tx = 0;
              ty = -6;
              rot = 0;
              scale = spreadMode === "mobile" ? 1.02 : 1.06;
              opacity = 1;
              zIndex = 50;
            } else {
              // All non-highlighted cards tuck smoothly behind the active spotlight card
              const behindOffset = getSignedOffsetFrom(idx, highlightedIndex);
              const absBehind = Math.abs(behindOffset);
              const stepX = spreadMode === "mobile" ? 10 : 18;
              tx = behindOffset * stepX;
              ty = absBehind * 6 + 10;
              rot = behindOffset * 3.8;
              scale = Math.max(0.82, 0.91 - absBehind * 0.035);
              opacity = Math.max(0.45, 0.78 - absBehind * 0.14);
              zIndex = 30 - absBehind * 4;
            }
          } else if (stacked) {
            const offset = idx - centerSlot;
            const abs = Math.abs(offset);
            tx = offset * (spreadMode === "mobile" ? 6 : 9);
            ty = abs * 4 + (isHovered ? -14 : 0);
            rot = offset * 2.4;
            scale = isHovered ? 1.03 : Math.max(0.88, 1 - abs * 0.035);
            opacity = abs > 2 ? 0 : 1;
            zIndex = isHovered ? 40 : 30 - abs * 5;
          } else if (spreadMode === "mobile") {
            const offset = getSignedOffsetFrom(idx, mobileIndex);
            const abs = Math.abs(offset);
            tx = offset * 48;
            ty = abs * 14;
            rot = offset * 6.5;
            scale = offset === 0 ? 1 : Math.max(0.82, 1 - abs * 0.09);
            opacity = abs > 1 ? 0 : offset === 0 ? 1 : 0.88;
            zIndex = 30 - abs * 6;
          } else if (spreadMode === "tablet") {
            const offset = idx - centerSlot;
            const abs = Math.abs(offset);
            tx = offset * 124;
            ty = Math.pow(abs, 1.55) * 14 + (isHovered ? -18 : 0);
            rot = offset * 6 + (isHovered ? offset * -1.4 : 0);
            scale = isHovered ? 1.04 : 1 - abs * 0.025;
            opacity = 1;
            zIndex = isHovered ? 40 : 24 - abs * 2;
          } else {
            // Desktop default: all 5 cards remain cleanly spread in their fixed slots!
            // Hovering lifts ONLY the hovered card in place without moving neighbors.
            const offset = idx - centerSlot;
            const abs = Math.abs(offset);
            tx = offset * 184;
            ty = Math.pow(abs, 1.5) * 17 + (isHovered ? -22 : 0);
            rot = offset * 7 + (isHovered ? offset * -1.8 : 0);
            scale = isHovered ? 1.045 : 1 - abs * 0.02;
            opacity = 1;
            zIndex = isHovered ? 40 : 24 - abs * 2;
          }

          return (
            <div
              key={system.slug}
              style={{
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${scale})`,
                zIndex,
                opacity,
                pointerEvents: opacity === 0 ? "none" : "auto",
              }}
              onMouseEnter={() => {
                if (
                  !hasHighlight &&
                  window.matchMedia("(hover: hover) and (pointer: fine)").matches
                ) {
                  setHoveredIndex(idx);
                }
              }}
              onMouseLeave={() => {
                if (hoveredIndex === idx) setHoveredIndex(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (isHighlighted) return;
                if (spreadMode === "mobile" && !hasHighlight && idx !== mobileIndex) {
                  setMobileIndex(idx);
                  return;
                }
                setStacked(false);
                setHighlightedIndex(idx);
              }}
              className={`absolute left-1/2 top-1/2 -ml-[138px] -mt-[186px] h-[372px] w-[276px] origin-center transition-[transform,opacity] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:-ml-[144px] sm:-mt-[192px] sm:h-[384px] sm:w-[288px] lg:-ml-[150px] lg:-mt-[198px] lg:h-[396px] lg:w-[300px] ${
                isHighlighted ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <article
                className={`relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border p-4 transition-colors duration-200 sm:p-5 ${
                  isHighlighted
                    ? "border-brand/55 bg-inverse text-inverse-ink shadow-[var(--sd-shadow-modal)]"
                    : isHovered
                    ? "border-brand/55 bg-[var(--sd-slide-c)] text-ink shadow-[var(--sd-shadow-card-hover)]"
                    : "border-line-strong bg-[var(--sd-slide-c)] text-ink shadow-[var(--sd-shadow-card)]"
                }`}
              >
                {/* Clean Card Header Row ABOVE preview mockup -> zero overlap */}
                <div className="mb-3 flex shrink-0 items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 text-[11px] font-medium">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                        isHighlighted
                          ? "bg-brand text-brand-ink"
                          : "bg-brand-soft text-brand-text"
                      }`}
                    >
                      <IconResolver name={system.iconKey} className="h-3.5 w-3.5" />
                    </span>
                    <span
                      className={`truncate ${
                        isHighlighted ? "text-inverse-ink/80" : "text-muted"
                      }`}
                    >
                      {STATUS_LABEL[system.status]}
                    </span>
                  </div>

                  {isHighlighted ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHighlightedIndex(null);
                      }}
                      aria-label={`Close ${system.shortName} and spread cards`}
                      className="focus-royal inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-inverse-ink/25 bg-inverse-ink/10 text-inverse-ink transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        isHovered
                          ? "border-brand bg-brand text-brand-ink"
                          : "border-line-strong bg-surface-inset text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                {/* Real Editorial Photography Frame */}
                <div
                  className={`relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border ${
                    isHighlighted
                      ? "border-inverse-ink/15 bg-[var(--sd-takeover-bg)]"
                      : "border-line bg-surface-inset"
                  }`}
                >
                  {DECK_MEDIA[system.slug] ? (
                    <Image
                      src={DECK_MEDIA[system.slug].src}
                      alt={DECK_MEDIA[system.slug].alt}
                      fill
                      sizes="(max-width: 768px) 280px, 310px"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        transform: isHighlighted
                          ? "scale(1.04)"
                          : isHovered
                          ? "scale(1.03)"
                          : "scale(1)",
                      }}
                    />
                  ) : null}
                </div>

                {/* Card Copy */}
                <div className="mt-3.5 flex min-h-0 flex-1 flex-col">
                  <h3 className="font-heading line-clamp-1 text-[17px] font-semibold leading-snug tracking-[-0.02em]">
                    {system.shortName}
                  </h3>

                  <p
                    className={`mt-1.5 line-clamp-3 text-xs leading-relaxed sm:text-[13px] ${
                      isHighlighted ? "text-inverse-ink/80" : "text-muted"
                    }`}
                  >
                    {system.shortDescription}
                  </p>

                  {/* Bottom action strip */}
                  <div
                    className={`mt-auto flex items-center justify-between gap-2 border-t pt-3 text-[11.5px] font-medium ${
                      isHighlighted
                        ? "border-inverse-ink/15 text-inverse-ink/80"
                        : "border-line text-muted"
                    }`}
                  >
                    <span className="truncate">{system.coreModules[0]}</span>
                    {isHighlighted ? (
                      <Link
                        href={`/systems/${system.slug}`}
                        prefetch={true}
                        onClick={(e) => e.stopPropagation()}
                        className="focus-royal inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-brand px-3 py-1.5 text-[11px] font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
                      >
                        <span>View system</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className="font-code shrink-0 text-[10.5px]">
                        0{idx + 1}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      {/* Clean Deck Controls Bar: Prev/Next + Dots + Stack/Spread or Close */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 sm:mt-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-code text-xs font-medium text-brand-text">
            {highlightedIndex !== null
              ? `0${highlightedIndex + 1} / 0${total}`
              : spreadMode === "mobile"
              ? `0${mobileIndex + 1} / 0${total}`
              : `0${total} systems`}
          </span>
          <span className="truncate text-xs font-medium text-muted sm:text-sm">
            {focusSystem?.name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous system card"
            className="focus-royal inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-brand hover:text-brand-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-1.5 px-1"
            role="tablist"
            aria-label="Featured systems"
          >
            {systems.map((s, i) => {
              const active = activeIndicatorIndex === i;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Highlight ${s.shortName}`}
                  onClick={() => {
                    setStacked(false);
                    setHighlightedIndex((prev) => (prev === i ? null : i));
                  }}
                  className={`h-2 w-5 origin-center rounded-full transition-[transform,background-color] duration-200 ${
                    active
                      ? "scale-x-100 bg-brand"
                      : "scale-x-[0.36] bg-line-strong hover:bg-muted"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next system card"
            className="focus-royal inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-colors hover:border-brand hover:text-brand-text"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {highlightedIndex !== null ? (
            <button
              type="button"
              onClick={() => setHighlightedIndex(null)}
              className="focus-royal ml-1 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-brand bg-brand px-3.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Spread</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStacked((prev) => !prev)}
              className="focus-royal ml-1 inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand-text"
            >
              {stacked ? (
                <>
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spread</span>
                </>
              ) : (
                <>
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Stack</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
