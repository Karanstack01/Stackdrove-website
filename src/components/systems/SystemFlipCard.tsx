"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Layers, RotateCw } from "lucide-react";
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
  tone = "dark",
  showOrder = false,
}: SystemFlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const isDark = tone === "dark";

  return (
    <div className="flip-perspective relative h-[455px] w-full sm:h-[445px]">
      {/* SINGLE FIXED FLIP ICON BUTTON — exact same spot on front & back */}
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip ${system.shortName} back to details`
            : `Flip ${system.shortName} to preview and architecture`
        }
        title={flipped ? "Show Details" : "Show Architecture & Preview"}
        className={`absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ${
          flipped
            ? "border-[#FF8A00]/60 bg-[#FF8A00] text-[#0B1220] hover:bg-[#FFA133]"
            : isDark
            ? "border-white/20 bg-white/10 text-white backdrop-blur-md hover:border-[#FF8A00] hover:bg-[#FF8A00] hover:text-[#0B1220]"
            : "border-slate-300/80 bg-white text-[#0B1220] hover:border-[#0B1220] hover:bg-[#0B1220] hover:text-[#FF8A00]"
        }`}
      >
        <RotateCw
          className={`h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
        {/* FRONT FACE — Header & Business Details */}
        <article
          className={`flip-face absolute inset-0 flex flex-col rounded-3xl p-6 ${
            isDark
              ? "glass-dark hover:border-[#FF8A00]/40"
              : "glass-light hover:border-[#9A4E00]/40"
          }`}
          aria-hidden={flipped}
        >
          {/* Right padding clears the single fixed flip icon */}
          <div className="flex flex-wrap items-center gap-2 pr-12">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                isDark
                  ? "bg-[#FF8A00]/20 text-[#FF8A00] ring-1 ring-[#FF8A00]/30"
                  : "bg-[#9A4E00]/10 text-[#9A4E00] ring-1 ring-[#9A4E00]/20"
              }`}
            >
              <IconResolver name={system.iconKey} className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p
                className={`truncate text-[11px] font-bold tracking-wider uppercase ${
                  isDark ? "text-[#FF8A00]" : "text-[#9A4E00]"
                }`}
              >
                {system.category}
              </p>
              <div className="mt-1">
                <StatusBadge
                  status={system.status}
                  tone={isDark ? "dark" : "light"}
                />
              </div>
            </div>
          </div>

          <h3
            className={`font-heading mt-5 text-xl font-bold leading-snug ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            {showOrder && (
              <span
                className={`mr-1.5 text-xs font-semibold ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {system.order}.
              </span>
            )}
            {system.name}
          </h3>

          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              isDark ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {system.shortDescription}
          </p>

          <div
            className={`mt-4 rounded-2xl border p-3.5 ${
              isDark
                ? "border-white/10 bg-slate-950/40"
                : "border-slate-200/80 bg-slate-50"
            }`}
          >
            <p
              className={`text-[11px] font-bold tracking-wider uppercase ${
                isDark ? "text-[#FF8A00]" : "text-[#9A4E00]"
              }`}
            >
              Problem Solved
            </p>
            <p
              className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                isDark ? "text-slate-200" : "text-slate-700"
              }`}
            >
              {system.challengePoints[0]}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {system.coreModules.slice(0, 3).map((mod) => (
              <span
                key={mod}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                  isDark
                    ? "border-white/12 bg-white/[0.06] text-slate-200"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                {mod}
              </span>
            ))}
          </div>

          <div
            className={`mt-auto flex items-center justify-between gap-3 border-t pt-4 ${
              isDark ? "border-white/10" : "border-slate-200/80"
            }`}
          >
            <span
              className={`text-[11px] font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Tap flip icon for preview
            </span>
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                isDark
                  ? "text-[#FF8A00] hover:text-white"
                  : "text-[#9A4E00] hover:text-slate-900"
              }`}
            >
              <span>View Details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* BACK FACE — Architecture & Live Interface Preview */}
        <article
          className="flip-face flip-face-back glass-panel-dark absolute inset-0 flex flex-col rounded-3xl p-5"
          aria-hidden={!flipped}
        >
          {/* Right padding clears the single fixed flip icon */}
          <div className="pb-3 pr-12">
            <p className="font-heading flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-[#FF8A00] uppercase">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Architecture & Preview</span>
            </p>
            <h4 className="font-heading truncate text-sm font-bold text-white">
              {system.shortName}
            </h4>
          </div>

          <div className="overflow-hidden rounded-xl">
            <SystemPreviewMockup
              previewType={system.previewType}
              variant="compact"
            />
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {system.coreModules.slice(0, 4).map((mod) => (
              <span
                key={mod}
                className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-[#FFE0B8]"
              >
                {mod}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-3.5">
            <Link
              href={`/systems/${system.slug}`}
              prefetch={true}
              tabIndex={flipped ? 0 : -1}
              className="btn-sheen inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FF8A00] px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#0B1220] uppercase transition-colors hover:bg-[#FFA133]"
            >
              <span>Open Full Architecture</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
