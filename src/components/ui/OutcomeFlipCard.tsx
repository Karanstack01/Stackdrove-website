"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, RotateCw } from "lucide-react";

interface OutcomeFlipCardProps {
  number: string;
  problem: string;
  outcome: string;
  detail: string;
  architectureNote: string;
  steps: readonly string[];
  href: string;
  linkLabel: string;
}

export function OutcomeFlipCard({
  number,
  problem,
  outcome,
  detail,
  architectureNote,
  steps,
  href,
  linkLabel,
}: OutcomeFlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flip-perspective relative h-[315px] w-full">
      {/* SINGLE FIXED FLIP ICON BUTTON — exact same corner on front & back */}
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip card ${number} back to summary`
            : `Flip card ${number} to see how we build it`
        }
        title={flipped ? "Back to Summary" : "See How We Build It"}
        className={`absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-all duration-200 ${
          flipped
            ? "border-[#FF8A00]/60 bg-[#FF8A00] text-[#0B1220] hover:bg-[#FFA133]"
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
        {/* Front Face */}
        <div
          className="flip-face glass-light absolute inset-0 flex flex-col justify-between rounded-3xl p-6 hover:border-[#9A4E00]/40"
          aria-hidden={flipped}
        >
          <div>
            <span className="font-code inline-flex h-8 w-10 items-center justify-center rounded-lg bg-[#0B1220] text-xs font-bold text-[#FF8A00]">
              {number}
            </span>
            <p className="mt-5 pr-8 text-xs font-semibold text-slate-500 line-through decoration-[#9A4E00]/45">
              {problem}
            </p>
            <h3 className="font-heading mt-1.5 text-xl font-bold leading-snug text-slate-900">
              {outcome}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {detail}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3.5">
            <span className="text-[11px] font-medium text-slate-500">
              Tap flip icon to view flow
            </span>
            <Link
              href={href}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#9A4E00] hover:text-slate-900"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Back Face */}
        <div
          className="flip-face flip-face-back glass-panel-dark absolute inset-0 flex flex-col justify-between rounded-3xl p-6 text-white"
          aria-hidden={!flipped}
        >
          <div>
            <span className="font-heading block pr-12 text-[11px] font-bold tracking-[0.16em] text-[#FF8A00] uppercase">
              Architecture Flow · {number}
            </span>
            <p className="mt-3 text-xs leading-relaxed text-slate-200">
              {architectureNote}
            </p>
            <div className="mt-4 space-y-2">
              {steps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs text-white"
                >
                  <span className="font-heading flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#9A4E00] text-[11px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>
          <Link
            href={href}
            prefetch={true}
            tabIndex={flipped ? 0 : -1}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF8A00] hover:text-white"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
