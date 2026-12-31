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
    accentClass: "border-brand/50 bg-brand text-brand-ink",
  },
  {
    id: 1,
    num: "02",
    keyword: "automates",
    title: "Connect triggers, rules, and alerts",
    description:
      "Route intake forms, manager approvals, Email, WhatsApp Cloud alerts, and Google Sheets syncs into one deterministic loop.",
    icon: Workflow,
    accentClass: "border-brand/40 bg-brand-soft text-brand-text",
  },
  {
    id: 2,
    num: "03",
    keyword: "clarity",
    title: "Operate from live MIS visibility",
    description:
      "Every approval, stage shift, and exception logs cleanly to structured schemas and executive dashboards teams actually trust.",
    icon: Code2,
    accentClass: "border-[#121110]/70 bg-[#121110] text-[#F7F5F2] dark:border-[#F7F5F2]/30 dark:bg-[#F7F5F2] dark:text-[#0F0E0D]",
  },
];

function StepPanel({ id }: { id: StepId }) {
  if (id === 0) {
    return (
      <div className="flex min-h-[184px] flex-col justify-between gap-3 rounded-lg bg-[#110F0D] p-3.5 font-code text-xs text-[#F7F5F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_32px_-18px_rgba(0,0,0,0.5)] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[#B8AFA6]">
          <span className="font-medium text-[#F7F5F2]">Intake Audit</span>
          <span className="whitespace-nowrap rounded-sm bg-[#EA580C]/20 px-2 py-0.5 text-[11px] font-medium text-[#FDBA74]">
            3 gaps found
          </span>
        </div>
        <div className="space-y-1.5">
          {[
            ["Leads_Final_v3.xlsx", "Duplicate rows"],
            ["Leave Emails", "Unassigned owner"],
            ["Invoice Sheet", "Manual chase"],
          ].map(([name, note]) => (
            <div
              key={name}
              className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-sm bg-[#1B1815] px-2.5 py-1.5"
            >
              <span className="truncate text-[#F7F5F2]">{name}</span>
              <span className="shrink-0 text-[11px] text-[#B8AFA6]">{note}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-[#26221E] pt-2 text-[11px] text-[#A8A098]">
          <span>Stage 01</span>
          <span className="font-medium text-[#FB923C]">Mapped</span>
        </div>
      </div>
    );
  }

  if (id === 1) {
    return (
      <div className="flex min-h-[184px] flex-col justify-between gap-3 rounded-lg bg-[#12100E] p-3.5 font-code text-xs text-[#F7F5F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_32px_-18px_rgba(0,0,0,0.5)] sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[#B8AFA6]">
          <span className="font-medium text-[#F7F5F2]">#rule-engine</span>
          <span className="whitespace-nowrap rounded-sm bg-[#EA580C]/20 px-2 py-0.5 text-[11px] font-medium text-[#FDBA74]">
            Active
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 rounded-sm bg-[#EA580C]/18 px-2.5 py-1.5 text-[#F7F5F2]">
            <span className="min-w-0 truncate">Lead intake validated</span>
            <span className="shrink-0 font-medium text-[#FDBA74]">OK</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-sm bg-[#1B1815] px-2.5 py-1.5 text-[#D8D1C9]">
            <span className="min-w-0 truncate">Sheets webhook synced</span>
            <span className="shrink-0 text-[#F7F5F2]">200</span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-sm bg-[#1B1815] px-2.5 py-1.5 text-[#D8D1C9]">
            <span className="min-w-0 truncate">WhatsApp owner alert</span>
            <span className="shrink-0 text-[#FDBA74]">Queued</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#26221E] pt-2 text-[11px] text-[#A8A098]">
          <span>Deterministic routing</span>
          <span className="font-medium text-[#FB923C]">Zero chase</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[184px] flex-col justify-between gap-3 overflow-hidden rounded-lg bg-[#110F0D] p-3.5 font-code text-[11.5px] leading-relaxed text-[#E7E5E4] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_16px_32px_-18px_rgba(0,0,0,0.5)] sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[#B8AFA6]">
        <span className="font-medium text-[#F7F5F2]">lead-schema.ts</span>
        <span className="whitespace-nowrap rounded-sm bg-[#F7F5F2]/12 px-2 py-0.5 text-[11px] font-medium text-[#F7F5F2]">
          Validated
        </span>
      </div>
      <div className="no-scrollbar space-y-0.5 overflow-x-auto whitespace-nowrap text-[#C7C0B8]">
        <p>
          <span className="font-medium text-[#FDBA74]">const</span> status ={" "}
          <span className="text-[#FB923C]">&quot;Discovery Requested&quot;</span>
        </p>
        <p>
          <span className="font-medium text-[#FDBA74]">await</span> sheet.appendRow({`{`}
        </p>
        <p className="pl-3">
          owner, sla, <span className="text-[#F7F5F2]">sourcePage</span>
        </p>
        <p>{`}`})</p>
      </div>
      <div className="flex items-center justify-between border-t border-[#26221E] pt-2 text-[11px] text-[#A8A098]">
        <span>Audit trail saved</span>
        <span className="font-medium text-[#F7F5F2]">Live MIS</span>
      </div>
    </div>
  );
}

/**
 * Interactive 3-Step Numbered Highlight Showcase (inspired by Interfere 00:06–00:12).
 * - Click or hover inline keyword pills [01] [02] [03] or any card to shift focus.
 */
export function InteractiveThreeStepHighlight({
  children,
}: {
  children?: React.ReactNode;
}) {
  const [active, setActive] = useState<StepId>(0);

  return (
    <section className="relative z-10 flex flex-col justify-center border-b border-line bg-canvas pt-24 pb-16 sm:pt-28 sm:pb-20 md:min-h-[100svh]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Interactive Headline with Inline Highlighted Keywords */}
        <h2 className="sd-heading-section max-w-4xl leading-[1.28] text-muted">
          <span className="text-ink">StackDrove </span>
          <button
            type="button"
            onClick={() => setActive(0)}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(0);
            }}
            className={`inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 0
                ? "border-brand/55 bg-brand-soft text-ink"
                : "border-transparent bg-surface-2/80 text-ink/75 hover:text-ink"
            }`}
          >
            <span>maps</span>
            <sup className="font-code text-[11px] font-semibold text-brand-text">01</sup>
          </button>
          <span> bottlenecks, </span>
          <button
            type="button"
            onClick={() => setActive(1)}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(1);
            }}
            className={`inline-flex items-baseline gap-1 rounded-sm border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 1
                ? "border-brand/45 bg-brand-soft text-ink"
                : "border-transparent bg-surface-2/80 text-ink/75 hover:text-ink"
            }`}
          >
            <span>automates</span>
            <sup className="font-code text-[11px] font-medium text-brand-text">02</sup>
          </button>
          <span> handoffs, and brings </span>
          <button
            type="button"
            onClick={() => setActive(2)}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setActive(2);
            }}
            className={`inline-flex items-baseline gap-1 rounded-md border px-2 py-0.5 align-baseline transition-colors duration-200 ${
              active === 2
                ? "border-line-strong bg-inverse text-inverse-ink"
                : "border-transparent bg-surface-2/80 text-ink/75 hover:text-ink"
            }`}
          >
            <span>clarity</span>
            <sup className="font-code text-[11px] opacity-85">03</sup>
          </button>
          <span> from first inquiry to daily operations.</span>
        </h2>

        {/* 3 Synchronized High-Contrast Cards with default glow & smooth hover lift */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step) => {
            const isCurrent = active === step.id;
            return (
              <div
                key={step.num}
                role="button"
                tabIndex={0}
                onClick={() => setActive(step.id)}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setActive(step.id);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(step.id);
                  }
                }}
                className={`sd-card-glow focus-royal cursor-pointer rounded-xl bg-surface p-5 sm:p-6 ${
                  isCurrent ? "opacity-100" : "opacity-85 hover:opacity-100"
                }`}
              >
                <StepPanel id={step.id} />

                <div className="mt-5">
                  <span
                    className={`font-code inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-semibold ${
                      isCurrent
                        ? step.accentClass
                        : "border-line-strong bg-surface-2 text-ink"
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

        {children}
      </div>
    </section>
  );
}
