"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

interface BlueprintShiftToggleProps {
  before: string;
  after: string;
}

export function BlueprintShiftToggle({
  before,
  after,
}: BlueprintShiftToggleProps) {
  const [mode, setMode] = useState<"before" | "after">("after");

  return (
    <div className="mt-6 rounded-2xl border border-[#1D1D1F]/10 bg-[#EBEBEF]/85 p-5 dark:border-[#F5F5F7]/12 dark:bg-[#0A0A0C]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold tracking-[0.01em] text-[#1D1D1F] dark:text-[#FFFFFF]">
          Workflow Transformation View
        </p>
        <div
          role="tablist"
          aria-label="Compare before and after workflow"
          className="inline-flex rounded-full border border-[#1D1D1F]/12 bg-white p-1 dark:border-[#F5F5F7]/14 dark:bg-[#1D1D1F]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
              mode === "before"
                ? "bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#000000]"
                : "text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white"
            }`}
          >
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span>Before</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            onClick={() => setMode("after")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
              mode === "after"
                ? "bg-brand text-brand-ink"
                : "text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-white"
            }`}
          >
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            <span>After</span>
          </button>
        </div>
      </div>

      <div
        key={mode}
        className={`sd-panel-in mt-4 rounded-xl border p-4 ${
          mode === "after"
            ? "border-[#1D1D1F]/40 bg-[#1D1D1F] text-[#F5F5F7] dark:border-[#FFFFFF]/30 dark:bg-[#000000]"
            : "border-[#1D1D1F]/12 bg-white text-[#1D1D1F] dark:border-[#F5F5F7]/12 dark:bg-[#1D1D1F] dark:text-[#F5F5F7]"
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider">
          {mode === "after" ? (
            <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Structured System State
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#6E6E73] dark:text-[#A1A1A6]">
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Manual Baseline State
            </span>
          )}
        </div>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            mode === "after" ? "text-[#F5F5F7]" : "text-[#1D1D1F] dark:text-[#EBEBEF]"
          }`}
        >
          {mode === "after" ? after : before}
        </p>
      </div>
    </div>
  );
}
