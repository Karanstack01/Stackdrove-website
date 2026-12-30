"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftRight, ArrowRight, Layers } from "lucide-react";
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
    <div className="sd-card-lift flip-perspective relative h-[440px] w-full min-[420px]:h-[416px] sm:h-[408px]">
      {/* SINGLE FIXED ORANGE FLIP BUTTON — exact same spot on front & back */}
      <button
        type="button"
        data-cursor="flip"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip ${system.shortName} back to details`
            : `Flip ${system.shortName} to preview and architecture`
        }
        className={`focus-royal absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-brand bg-brand text-brand-ink shadow-[0_6px_18px_-6px_rgba(234,88,12,0.62)] transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-brand-hover hover:shadow-[0_10px_24px_-6px_rgba(234,88,12,0.75)] before:absolute before:-inset-1.5 before:content-[''] ${
          flipped ? "ring-2 ring-brand/35" : ""
        }`}
      >
        <ArrowLeftRight
          className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
        {/* FRONT FACE — Default glowing border + crisp theme contrast */}
        <article
          className="flip-face sd-card-face-glow absolute inset-0 flex flex-col overflow-hidden rounded-xl bg-[var(--sd-surface)] p-4 sm:p-5"
          aria-hidden={flipped}
        >
          <div className="flex shrink-0 items-center gap-2.5 pr-10">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand-soft text-brand-text shadow-xs">
              <IconResolver name={system.iconKey} className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold tracking-wider text-[var(--sd-muted)]">
                {system.category}
              </p>
              <div className="mt-1">
                <StatusBadge status={system.status} />
              </div>
            </div>
          </div>

          <h3 className="font-heading mt-4 shrink-0 line-clamp-2 text-[17px] font-semibold leading-snug text-[var(--sd-text)]">
            {showOrder && (
              <span className="mr-1.5 text-xs font-semibold text-brand-text">
                {system.order}.
              </span>
            )}
            {system.name}
          </h3>

          <p className="mt-2 line-clamp-2 shrink-0 text-sm font-normal leading-relaxed text-[var(--sd-muted)]">
            {system.shortDescription}
          </p>

          <div className="mt-3.5 shrink-0 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3.5 py-2.5">
            <p className="text-xs font-semibold tracking-wider text-brand-text">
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
                className="whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-xs font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="whitespace-nowrap rounded-full border border-transparent bg-[var(--sd-surface-2)]/80 px-2 py-0.5 text-xs font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2} more
              </span>
            )}
          </div>

          <div className="mt-auto flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--sd-border)] pt-3">
            <button
              type="button"
              onClick={() => setFlipped(true)}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text transition-colors hover:text-brand-hover"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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

        {/* BACK FACE — Concise, readable snapshot with glowing border & clear CTA */}
        <article
          className="flip-face flip-face-back sd-card-face-glow absolute inset-0 flex flex-col overflow-hidden rounded-xl bg-[var(--sd-surface)] p-4 text-[var(--sd-text)] sm:p-5"
          aria-hidden={!flipped}
        >
          <div className="shrink-0 pb-2.5 pr-10">
            <p className="font-heading flex items-center gap-1.5 text-xs font-semibold tracking-[0.01em] text-brand-text">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Architecture Snapshot</span>
            </p>
            <h4 className="font-heading mt-0.5 truncate text-[15px] font-semibold text-[var(--sd-text)]">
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
                className="truncate whitespace-nowrap rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-xs font-medium text-[var(--sd-text)]"
              >
                {mod}
              </span>
            ))}
            {system.coreModules.length > 2 && (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--sd-surface-2)] px-2 py-0.5 text-xs font-semibold text-[var(--sd-muted)]">
                +{system.coreModules.length - 2}
              </span>
            )}
          </div>

          <div className="mt-auto shrink-0 border-t border-[var(--sd-border)] pt-3">
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? 0 : -1}
              className="btn-sheen inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 py-2.5 text-xs font-semibold tracking-wide text-brand-ink shadow-sm transition-colors duration-150 hover:bg-brand-hover"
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
