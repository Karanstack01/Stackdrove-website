"use client";

import { useState } from "react";
import { Activity, Code2, Workflow } from "lucide-react";

type StepId = 0 | 1 | 2;

const STEPS: {
  id: StepId;
  num: string;
  keyword: string;
  title: string;
  description: string;
  icon: typeof Activity;
  accentClass: string;
}[] = [
  {
    id: 0,
    num: "01",
    keyword: "maps",
    title: "Audit bottlenecks before writing code",
    description:
      "StackDrove traces real handoffs, duplicate spreadsheets, and dropped follow-ups so the root friction is fixed first.",
    icon: Activity,
    accentClass: "border-[#EA580C]/45 bg-[#EA580C]/12 text-[#FB923C]",
  },
  {
    id: 1,
    num: "02",
    keyword: "automates",
    title: "Connect triggers, rules, and alerts",
    description:
      "Route intake forms, manager approvals, Email, WhatsApp Cloud alerts, and Google Sheets syncs into one deterministic loop.",
    icon: Workflow,
    accentClass: "border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#7DD3FC]",
  },
  {
    id: 2,
    num: "03",
    keyword: "clarity",
    title: "Operate from live MIS visibility",
    description:
      "Every approval, stage shift, and exception logs cleanly to structured schemas and executive dashboards teams actually trust.",
    icon: Code2,
    accentClass: "border-line-strong bg-surface-2 text-ink",
  },
];

function StepPanel({ id }: { id: StepId }) {
  if (id === 0) {
    return (
      <div className="flex h-[180px] flex-col justify-between rounded-xl border border-line bg-surface-inset p-4 font-code text-xs">
        <div className="flex items-center justify-between text-muted">
          <span>Intake Audit</span>
          <span className="text-[#FB923C]">3 gaps found</span>
        </div>
        <div className="space-y-2">
          {[
            ["Leads_Final_v3.xlsx", "Duplicate rows"],
            ["Leave Emails", "Unassigned owner"],
            ["Invoice Sheet", "Manual chase"],
          ].map(([name, note]) => (
            <div
              key={name}
              className="flex items-center justify-between rounded-md border border-line bg-surface px-2.5 py-1.5"
            >
              <span className="truncate text-ink">{name}</span>
              <span className="shrink-0 text-muted">{note}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
          <span>Stage 01</span>
          <span className="text-[#FB923C]">Mapped</span>
        </div>
      </div>
    );
  }

  if (id === 1) {
    return (
      <div className="flex h-[180px] flex-col justify-between rounded-xl border border-line bg-surface-inset p-4 font-code text-xs">
        <div className="flex items-center justify-between text-muted">
          <span>#rule-engine</span>
          <span className="text-[#7DD3FC]">Active</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-md border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1.5 text-ink">
            <span>Lead intake validated</span>
            <span className="text-[#7DD3FC]">OK</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-line bg-surface px-2.5 py-1.5 text-muted">
            <span>Sheets webhook synced</span>
            <span>200</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-line bg-surface px-2.5 py-1.5 text-muted">
            <span>WhatsApp owner alert</span>
            <span>Queued</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
          <span>Deterministic routing</span>
          <span className="text-[#7DD3FC]">Zero chase</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[180px] flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface-inset p-4 font-code text-[11.5px] leading-relaxed">
      <div className="flex items-center justify-between text-muted">
        <span>lead-schema.ts</span>
        <span className="text-ink">Validated</span>
      </div>
      <div className="space-y-0.5 text-muted">
        <p>
          <span className="text-ink">const</span> status ={" "}
          <span className="text-[#FB923C]">&quot;Discovery Requested&quot;</span>
        </p>
        <p>
          <span className="text-ink">await</span> sheet.appendRow({`{`}
        </p>
        <p className="pl-3">
          owner, sla, <span className="text-[#7DD3FC]">sourcePage</span>
        </p>
        <p>{`}`})</p>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2 text-[11px] text-muted">
        <span>Audit trail saved</span>
        <span className="text-ink">Live MIS</span>
      </div>
    </div>
  );
}

/**
 * Interactive 3-Step Numbered Highlight Showcase (inspired by Interfere 00:06–00:12).
 * - Click or hover inline keyword pills [01] [02] [03] or any card to shift focus.
 */
export function InteractiveThreeStepHighlight() {
  const [active, setActive] = useState<StepId>(0);

  return (
    <section className="relative z-10 border-b border-line bg-canvas/50 py-24 backdrop-blur-[1px] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Interactive Headline with Inline Highlighted Keywords */}
        <h2 className="font-heading max-w-4xl text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.3] tracking-[-0.025em] text-muted">
          <span className="text-ink">StackDrove </span>
          <button
            type="button"
            onClick={() => setActive(0)}
            onMouseEnter={() => setActive(0)}
            className={`inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 0
                ? "border-[#EA580C]/55 bg-[#EA580C]/16 text-ink"
                : "border-transparent bg-surface-2/70 text-ink/75 hover:text-ink"
            }`}
          >
            <span>maps</span>
            <sup className="font-code text-[11px] text-[#FB923C]">01</sup>
          </button>
          <span> bottlenecks, </span>
          <button
            type="button"
            onClick={() => setActive(1)}
            onMouseEnter={() => setActive(1)}
            className={`inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 1
                ? "border-[#38BDF8]/55 bg-[#38BDF8]/16 text-ink"
                : "border-transparent bg-surface-2/70 text-ink/75 hover:text-ink"
            }`}
          >
            <span>automates</span>
            <sup className="font-code text-[11px] text-[#7DD3FC]">02</sup>
          </button>
          <span> handoffs, and brings </span>
          <button
            type="button"
            onClick={() => setActive(2)}
            onMouseEnter={() => setActive(2)}
            className={`inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 2
                ? "border-line-strong bg-inverse text-inverse-ink"
                : "border-transparent bg-surface-2/70 text-ink/75 hover:text-ink"
            }`}
          >
            <span>clarity</span>
            <sup className="font-code text-[11px] opacity-80">03</sup>
          </button>
          <span> from first inquiry to daily operations.</span>
        </h2>

        {/* 3 Synchronized Technical Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => {
            const isCurrent = active === step.id;
            return (
              <div
                key={step.num}
                role="button"
                tabIndex={0}
                onClick={() => setActive(step.id)}
                onMouseEnter={() => setActive(step.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(step.id);
                  }
                }}
                className={`focus-royal cursor-pointer rounded-2xl border p-5 transition-[opacity,border-color,background-color] duration-300 ${
                  isCurrent
                    ? "border-line-strong bg-surface opacity-100"
                    : "border-line bg-surface/55 opacity-55 hover:opacity-85"
                }`}
              >
                <StepPanel id={step.id} />

                <div className="mt-5">
                  <span
                    className={`font-code inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium ${
                      isCurrent
                        ? step.accentClass
                        : "border-line bg-surface-2 text-muted"
                    }`}
                  >
                    {step.num}
                  </span>
                  <h3 className="font-heading mt-3 text-base font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
