"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";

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
    <div className="sd-card-lift flip-perspective relative h-[288px] w-full min-[420px]:h-[274px] sm:h-[296px] lg:h-[304px]">
      {/* SINGLE FIXED ORANGE FLIP BUTTON — exact same corner on front & back */}
      <button
        type="button"
        data-cursor="flip"
        onClick={() => setFlipped((prev) => !prev)}
        aria-label={
          flipped
            ? `Flip card ${number} back to summary`
            : `Flip card ${number} to see how we build it`
        }
        className={`focus-royal absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-brand bg-brand text-brand-ink shadow-[0_6px_18px_-6px_rgba(234,88,12,0.62)] transition-[background-color,transform,box-shadow] duration-200 hover:scale-105 hover:bg-brand-hover hover:shadow-[0_10px_24px_-6px_rgba(234,88,12,0.75)] before:absolute before:-inset-1.5 before:content-[''] ${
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
        {/* Front Face — Default glowing border + theme contrast */}
        <div
          className="flip-face sd-card-face-glow absolute inset-0 flex flex-col justify-between rounded-xl bg-[var(--sd-surface)] p-4 sm:p-6"
          aria-hidden={flipped}
        >
          <div>
            <span className="font-code inline-flex h-7 w-9 items-center justify-center rounded-lg border border-brand/25 bg-brand-soft text-xs font-semibold text-brand-text sm:h-8 sm:w-10">
              {number}
            </span>
            <p className="mt-3 pr-10 text-xs font-medium text-[var(--sd-muted)] sm:mt-4">
              <span className="mr-1.5 font-semibold tracking-wider text-[var(--sd-text)]">
                Replaces:
              </span>
              {problem}
            </p>
            <h3 className="font-heading mt-1.5 text-[16px] font-semibold leading-snug text-[var(--sd-text)] sm:mt-2 sm:text-lg">
              {outcome}
            </h3>
            <p className="mt-1.5 line-clamp-3 text-[13px] font-normal leading-relaxed text-[var(--sd-muted)] sm:mt-2 sm:text-sm">
              {detail}
            </p>
          </div>
          <div className="mt-3 flex shrink-0 items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-2.5 sm:mt-4 sm:pt-3.5">
            <button
              type="button"
              onClick={() => setFlipped(true)}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-text transition-colors hover:text-brand-hover"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Flip build flow</span>
            </button>
            <Link
              href={href}
              prefetch={true}
              tabIndex={flipped ? -1 : 0}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--sd-text)] transition-colors hover:text-brand-text"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Back Face — Glowing border & crisp architecture flow */}
        <div
          className="flip-face flip-face-back sd-card-face-glow absolute inset-0 flex flex-col justify-between rounded-xl bg-[var(--sd-surface)] p-4 text-[var(--sd-text)] sm:p-6"
          aria-hidden={!flipped}
        >
          <div>
            <span className="font-heading block pr-12 text-xs font-semibold tracking-[0.01em] text-brand-text">
              Architecture Flow · {number}
            </span>
            <p className="mt-2 line-clamp-2 text-[12.5px] font-normal leading-relaxed text-[var(--sd-muted)] sm:mt-2.5 sm:text-[13px]">
              {architectureNote}
            </p>
            <div className="mt-2.5 space-y-1.5 sm:mt-4 sm:space-y-2">
              {steps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-1.5 text-xs font-medium text-[var(--sd-text)] sm:gap-2.5 sm:rounded-xl sm:px-3 sm:py-2"
                >
                  <span className="font-heading flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-soft text-xs font-semibold text-brand-text">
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
            className="mt-3 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-brand-text transition-colors hover:text-brand-hover"
          >
            <span>{linkLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
