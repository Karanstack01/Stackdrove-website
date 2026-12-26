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
    <div className="mt-6 rounded-2xl border border-[#242B27]/10 bg-[#E9F0E9]/85 p-5 dark:border-[#F5F4EC]/12 dark:bg-[#171C19]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#263F35] uppercase dark:text-[#C9EF36]">
          Workflow Transformation View
        </p>
        <div
          role="tablist"
          aria-label="Compare before and after workflow"
          className="inline-flex rounded-full border border-[#242B27]/12 bg-white p-1 dark:border-[#F5F4EC]/14 dark:bg-[#242B27]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
              mode === "before"
                ? "bg-[#242B27] text-white dark:bg-[#F5F4EC] dark:text-[#141916]"
                : "text-[#4E5A53] hover:text-[#242B27] dark:text-[#B2BDB6] dark:hover:text-white"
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
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
              mode === "after"
                ? "bg-[#263F35] text-white dark:bg-[#C9EF36] dark:text-[#141916]"
                : "text-[#4E5A53] hover:text-[#242B27] dark:text-[#B2BDB6] dark:hover:text-white"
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
            ? "border-[#263F35]/40 bg-[#242B27] text-[#F5F4EC] dark:border-[#C9EF36]/30 dark:bg-[#141916]"
            : "border-[#242B27]/12 bg-white text-[#242B27] dark:border-[#F5F4EC]/12 dark:bg-[#242B27] dark:text-[#F5F4EC]"
        }`}
      >
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase">
          {mode === "after" ? (
            <span className="inline-flex items-center gap-1.5 text-[#C9EF36]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Structured System State
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#4E5A53] dark:text-[#B2BDB6]">
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Manual Baseline State
            </span>
          )}
        </div>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            mode === "after" ? "text-[#F5F4EC]" : "text-[#242B27] dark:text-[#E9F0E9]"
          }`}
        >
          {mode === "after" ? after : before}
        </p>
      </div>
    </div>
  );
}
