"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Eye, Layers, RotateCw } from "lucide-react";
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
    <div className="flip-perspective relative h-[412px] w-full sm:h-[408px]">
      {/* SINGLE FIXED FLIP ICON BUTTON — exact same spot on front & back */}
      <button
        type="button"
        data-cursor="flip"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip ${system.shortName} back to details`
            : `Flip ${system.shortName} to preview and architecture`
        }
        className={`focus-royal absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          flipped
            ? "border-[#263F35]/50 bg-[#263F35] text-white hover:bg-[#1C3028]"
            : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-[#263F35] hover:bg-[#263F35] hover:text-white"
        }`}
      >
        <RotateCw
          className={`h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
        {/* FRONT FACE — Compact, high-contrast theme-matched card */}
        <article
          className="flip-face glass-light glass-light-hover absolute inset-0 flex flex-col overflow-hidden rounded-3xl p-5"
          aria-hidden={flipped}
        >
          <div className="flex shrink-0 items-center gap-2.5 pr-10">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] text-[var(--sd-text)] shadow-xs">
              <IconResolver name={system.iconKey} className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold tracking-wider text-[var(--sd-muted)] uppercase">
                {system.category}
              </p>
              <div className="mt-1">
                <StatusBadge status={system.status} />
              </div>
            </div>
          </div>

          <h3 className="font-heading mt-4 shrink-0 line-clamp-2 text-[17px] font-bold leading-snug text-[var(--sd-text)]">
            {showOrder && (
              <span className="mr-1.5 text-xs font-semibold text-[var(--sd-muted)]">
                {system.order}.
              </span>
            )}
            {system.name}
          </h3>

          <p className="mt-2 line-clamp-2 shrink-0 text-[13.5px] font-normal leading-relaxed text-[var(--sd-muted)]">
            {system.shortDescription}
          </p>

          <div className="mt-3.5 shrink-0 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3.5 py-2.5">
            <p className="text-[11px] font-semibold tracking-wider text-[var(--sd-muted)] uppercase">
              Problem Solved
            </p>
            <p className="mt-0.5 line-clamp-2 text-[13px] font-medium leading-snug text-[var(--sd-text)]">
              {system.challengePoints[0]}
            </p>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {system.coreModules.slice(0, 2).map((mod) => (
              <span
                key={mod}
                className="whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="whitespace-nowrap rounded-full border border-transparent bg-[var(--sd-surface-2)]/70 px-2 py-0.5 text-[11px] font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2} more
              </span>
            )}
          </div>

          <div className="mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--sd-muted)]">
              <Eye className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
              <span>Flip for snapshot</span>
            </span>
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#263F35] transition-colors hover:text-[var(--sd-text)] dark:text-[#C9EF36]"
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* BACK FACE — Concise, readable snapshot with clear CTA */}
        <article
          className="flip-face flip-face-back absolute inset-0 flex flex-col overflow-hidden rounded-3xl border border-[#263F35]/25 bg-[var(--sd-surface)] p-5 text-[var(--sd-text)] shadow-[0_4px_12px_rgba(36,43,39,0.06),0_18px_38px_-18px_rgba(38,63,53,0.2)] dark:border-[#C9EF36]/30 dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.8)]"
          aria-hidden={!flipped}
        >
          <div className="shrink-0 pb-2.5 pr-10">
            <p className="font-heading flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#263F35] uppercase dark:text-[#C9EF36]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Architecture Snapshot</span>
            </p>
            <h4 className="font-heading mt-0.5 truncate text-[15px] font-bold text-[var(--sd-text)]">
              {system.shortName}
            </h4>
          </div>

          <div className="shrink-0 overflow-hidden rounded-xl">
            <SystemPreviewMockup
              previewType={system.previewType}
              variant="compact"
            />
          </div>

          <div className="mt-3 flex flex-nowrap items-center gap-1.5 overflow-hidden">
            {system.coreModules.slice(0, 2).map((mod) => (
              <span
                key={mod}
                className="truncate whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--sd-surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2}
              </span>
            )}
          </div>

          <div className="mt-auto shrink-0 border-t border-[var(--sd-border)] pt-3">
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? 0 : -1}
              className="btn-sheen inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263F35] px-4 py-2.5 text-xs font-bold tracking-wide text-white shadow-[0_6px_18px_-8px_rgba(38,63,53,0.5)] transition-colors duration-150 hover:bg-[#1C3028]"
            >
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>View Full System</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
