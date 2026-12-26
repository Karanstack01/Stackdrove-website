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
    <div className="flip-perspective relative h-[325px] w-full sm:h-[315px]">
      {/* SINGLE FIXED FLIP ICON BUTTON — exact same corner on front & back */}
      <button
        type="button"
        data-cursor="flip"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip card ${number} back to summary`
            : `Flip card ${number} to see how we build it`
        }
        className={`focus-royal absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 before:absolute before:-inset-1.5 before:content-[''] ${
          flipped
            ? "border-[#263F35]/50 bg-[#263F35]/15 text-[var(--sd-text)] hover:bg-[#1C3028] hover:text-white"
            : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-[#263F35] hover:bg-[#263F35] hover:text-white"
        }`}
      >
        <RotateCw
          className={`h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            flipped ? "rotate-180" : "rotate-0"
          }`}
          aria-hidden="true"
        />
      </button>

      <div className="flip-inner" data-flipped={flipped ? "true" : "false"}>
        {/* Front Face — Pure theme surface */}
        <div
          className="flip-face glass-light absolute inset-0 flex flex-col justify-between rounded-3xl p-6 hover:border-[#263F35]/45"
          aria-hidden={flipped}
        >
          <div>
            <span className="font-code inline-flex h-8 w-10 items-center justify-center rounded-lg bg-[var(--sd-surface-2)] text-xs font-semibold text-[var(--sd-text)]">
              {number}
            </span>
            <p className="mt-4 pr-10 text-xs font-medium text-[var(--sd-muted)]">
              <span className="mr-1.5 font-semibold tracking-wider text-[var(--sd-text)]">
                Replaces:
              </span>
              {problem}
            </p>
            <h3 className="font-heading mt-2 text-lg font-semibold leading-snug text-[var(--sd-text)]">
              {outcome}
            </h3>
            <p className="mt-2 text-sm font-normal leading-relaxed text-[var(--sd-muted)]">
              {detail}
            </p>
          </div>
          <div className="mt-4 flex shrink-0 items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-3.5">
            <span className="text-xs font-medium text-[var(--sd-muted)]">
              Flip icon for build flow
            </span>
            <Link
              href={href}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--sd-text)] transition-colors hover:text-[#263F35]"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Back Face — Pure theme surface (White in Light, Midnight in Dark) */}
        <div
          className="flip-face flip-face-back absolute inset-0 flex flex-col justify-between rounded-3xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] p-6 text-[var(--sd-text)] shadow-[0_14px_34px_-20px_rgba(36,43,39,0.18)]"
          aria-hidden={!flipped}
        >
          <div>
            <span className="font-heading block pr-12 text-xs font-semibold tracking-[0.01em] text-[var(--sd-muted)]">
              Architecture Flow · {number}
            </span>
            <p className="mt-2.5 text-[13px] font-normal leading-relaxed text-[var(--sd-muted)]">
              {architectureNote}
            </p>
            <div className="mt-4 space-y-2">
              {steps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3 py-2 text-xs font-medium text-[var(--sd-text)]"
                >
                  <span className="font-heading flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[var(--sd-surface-2)] text-xs font-semibold text-[var(--sd-text)]">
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
            className="mt-3 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-[var(--sd-text)] transition-colors hover:text-[#263F35]"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
