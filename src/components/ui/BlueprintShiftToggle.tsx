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
    <div className="mt-6 rounded-2xl border border-[#0B1220]/10 bg-[#E2E8F0]/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] font-bold tracking-[0.14em] text-[#9A4E00] uppercase">
          Workflow Transformation View
        </p>
        <div
          role="tablist"
          aria-label="Compare before and after workflow"
          className="inline-flex rounded-full border border-[#0B1220]/12 bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
              mode === "before"
                ? "bg-[#0B1220] text-white"
                : "text-[#475569] hover:text-[#0B1220]"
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
                ? "bg-[#FF8A00] text-[#0B1220]"
                : "text-[#475569] hover:text-[#0B1220]"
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
            ? "border-[#9A4E00]/30 bg-[#0B1220] text-white"
            : "border-[#0B1220]/10 bg-white text-[#0B1220]"
        }`}
      >
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase">
          {mode === "after" ? (
            <span className="inline-flex items-center gap-1.5 text-[#FF8A00]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Structured System State
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[#475569]">
              <ArrowRight className="h-3.5 w-3.5" />
              Manual Baseline State
            </span>
          )}
        </div>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            mode === "after" ? "text-[#FFE0B8]" : "text-[#0B1220]"
          }`}
        >
          {mode === "after" ? after : before}
        </p>
      </div>
    </div>
  );
}
