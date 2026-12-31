"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Layers, Rotate3d } from "lucide-react";
import { IconResolver } from "@/components/IconResolver";
import { SystemPreviewMockup } from "@/components/previews/SystemPreviewMockup";
import { StatusBadge } from "@/components/StatusBadge";
import type { SystemItem } from "@/data/systems";

interface SystemFlipCardProps {
  system: SystemItem;
  tone?: "dark" | "light";
  showOrder?: boolean;
}

export function SystemFlipCard({
  system,
  showOrder = false,
}: SystemFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="sd-card-lift flip-perspective relative h-[372px] w-full min-[420px]:h-[364px] sm:h-[382px] lg:h-[396px]">
      {/* SINGLE FIXED SOLAR EMBER FLIP BUTTON — exact same corner on front & back */}
      <button
        type="button"
        data-cursor="flip"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip ${system.shortName} back to details`
            : `Flip ${system.shortName} to preview and architecture`
        }
        className={`focus-royal absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-brand bg-brand text-brand-ink shadow-[var(--sd-shadow-btn)] transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-brand-hover before:absolute before:-inset-1.5 before:content-[''] ${
          flipped ? "ring-2 ring-brand/35" : ""
        }`}
      >
        <Rotate3d
          className={`h-4 w-4 transition-transform duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
        {/* FRONT FACE — Balanced editorial proportions, strictly 1-row tags & pinned footer */}
        <article
          className="flip-face sd-card-face-glow absolute inset-0 flex flex-col overflow-hidden rounded-xl bg-[var(--sd-surface)] p-5 sm:p-6"
          aria-hidden={flipped}
        >
          {/* Top row: Icon + Category (single spacious line, flip button cleared cleanly) */}
          <div className="flex shrink-0 items-center gap-3 pr-12">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand-soft text-brand-text">
              <IconResolver name={system.iconKey} className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-[var(--sd-muted)]">
                {system.category}
              </p>
              <div className="mt-1">
                <StatusBadge status={system.status} />
              </div>
            </div>
          </div>

          <h3 className="font-heading mt-4 shrink-0 line-clamp-2 text-[17px] font-semibold leading-snug text-[var(--sd-text)] sm:text-[18.5px]">
            {showOrder && (
              <span className="font-code mr-1.5 text-xs font-semibold text-brand-text">
                {String(system.order).padStart(2, "0")}.
              </span>
            )}
            {system.name}
          </h3>

          <p className="mt-2 line-clamp-2 shrink-0 text-[13.5px] font-normal leading-relaxed text-[var(--sd-muted)] sm:text-sm">
            {system.shortDescription}
          </p>

          {/* Accent-ruled problem summary band */}
          <div className="mt-3.5 shrink-0 rounded-r-lg border-l-2 border-brand bg-[var(--sd-surface-inset)] px-3.5 py-2.5">
            <p className="text-[11px] font-semibold text-brand-text">
              Problem Solved
            </p>
            <p className="mt-0.5 line-clamp-2 text-[12.5px] font-medium leading-snug text-[var(--sd-text)] sm:text-[13px]">
              {system.challengePoints[0]}
            </p>
          </div>

          {/* Strictly single-row module pills so card footers align horizontally across all 3 columns */}
          <div className="mt-3.5 flex min-w-0 shrink-0 flex-nowrap items-center gap-1.5 overflow-hidden">
            {system.coreModules.slice(0, 2).map((mod) => (
              <span
                key={mod}
                className="min-w-0 truncate whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--sd-surface-2)] px-2 py-1 text-[11px] font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2}
              </span>
            )}
          </div>

          {/* Always-visible aligned action bar pinned cleanly to bottom */}
          <div className="mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-3.5">
            <button
              type="button"
              onClick={() => setFlipped(true)}
              tabIndex={flipped ? -1 : 0}
              className="group/flip inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-brand-text transition-colors hover:text-brand-hover"
            >
              <Rotate3d
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/flip:rotate-90"
                aria-hidden="true"
              />
              <span>Flip snapshot</span>
            </button>
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--sd-text)] transition-colors hover:text-brand-text"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* BACK FACE — Crisp preview, clean modules & primary action */}
        <article
          className="flip-face flip-face-back sd-card-face-glow absolute inset-0 flex flex-col overflow-hidden rounded-xl bg-[var(--sd-surface)] p-5 text-[var(--sd-text)] sm:p-6"
          aria-hidden={!flipped}
        >
          <div className="shrink-0 pb-3 pr-12">
            <p className="font-heading flex items-center gap-1.5 text-xs font-semibold text-brand-text">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Architecture Snapshot</span>
            </p>
            <h4 className="font-heading mt-0.5 truncate text-[17px] font-semibold text-[var(--sd-text)]">
              {system.shortName}
            </h4>
          </div>

          <div className="shrink-0 overflow-hidden rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)]">
            <SystemPreviewMockup
              previewType={system.previewType}
              variant="compact"
            />
          </div>

          <div className="mt-3 flex min-w-0 shrink-0 flex-nowrap items-center gap-1.5 overflow-hidden">
            {system.coreModules.slice(0, 2).map((mod) => (
              <span
                key={mod}
                className="min-w-0 truncate whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--sd-surface-2)] px-2 py-1 text-[11px] font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2}
              </span>
            )}
          </div>

          <div className="mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-3.5">
            <button
              type="button"
              onClick={() => setFlipped(false)}
              tabIndex={flipped ? 0 : -1}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--sd-muted)] transition-colors hover:text-[var(--sd-text)]"
            >
              <Rotate3d className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Flip back</span>
            </button>
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? 0 : -1}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors duration-150 hover:bg-brand-hover"
            >
              <span>Full System</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
