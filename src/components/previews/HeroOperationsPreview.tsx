"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Layers,
  MessageSquare,
  Users,
  Workflow,
} from "lucide-react";

type ModuleKey = "overview" | "crm" | "hrms" | "invoice" | "workflow";

const MODULE_TABS: { key: ModuleKey; label: string; icon: typeof Layers }[] = [
  { key: "overview", label: "Overview", icon: Layers },
  { key: "crm", label: "CRM Pipeline", icon: Briefcase },
  { key: "hrms", label: "HRMS Portal", icon: Users },
  { key: "invoice", label: "Receivables", icon: FileText },
  { key: "workflow", label: "Automation", icon: Workflow },
];

const BAR_HEIGHTS = [
  { label: "CRM", pct: 76, accent: true },
  { label: "HRMS", pct: 92, accent: false },
  { label: "Tasks", pct: 64, accent: true },
  { label: "Billing", pct: 84, accent: false },
  { label: "Alerts", pct: 70, accent: true },
  { label: "MIS", pct: 95, accent: false },
];

const AUTOMATION_FEED = [
  {
    icon: CheckCircle2,
    module: "Invoice Flow",
    event: "Due-date reminder queued",
    status: "Queued",
  },
  {
    icon: Briefcase,
    module: "CRM Intake",
    event: "Lead tagged & assigned",
    status: "Routed",
  },
  {
    icon: Users,
    module: "HRMS Portal",
    event: "Leave sent to manager",
    status: "Pending",
  },
  {
    icon: MessageSquare,
    module: "WhatsApp API",
    event: "Template alert delivered",
    status: "Sent",
  },
];

const DONUT_LEGEND = [
  { label: "Core Systems", value: "Implemented", color: "#FF8A00" },
  { label: "Automations", value: "Rule-Based", color: "#E2E8F0" },
  { label: "Custom Scope", value: "Modular", color: "#475569" },
];

export function HeroOperationsPreview() {
  const [active, setActive] = useState<ModuleKey>("overview");

  return (
    <div className="sd-float relative mx-auto w-full max-w-5xl">
      {/* Subtle orange rim halo behind console */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#FF8A00]/15 via-transparent to-white/10 blur-2xl"
        aria-hidden="true"
      />

      <div className="glass-panel-dark relative overflow-hidden rounded-[24px]">
        {/* Top Window Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.025] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/35" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF8A00]" />
            <span className="ml-2 font-heading text-[11px] font-semibold tracking-wider text-[#E2E8F0] uppercase">
              StackDrove Operations Workspace
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF8A00]/35 bg-[#FF8A00]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF8A00] whitespace-nowrap">
            <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
            Interactive Demo
          </span>
        </div>

        {/* 3-Pane Executive Dashboard Layout (inspired by reference structure) */}
        <div className="grid lg:grid-cols-12">
          {/* LEFT PANE: Compact Module Sidebar */}
          <aside className="flex gap-1.5 overflow-x-auto border-b border-white/10 bg-black/25 p-3 no-scrollbar lg:col-span-2 lg:flex-col lg:gap-1 lg:border-b-0 lg:border-r lg:p-3.5">
            <p className="mb-1.5 hidden px-2.5 text-[11px] font-bold tracking-wider text-[#94A3B8] uppercase lg:block">
              Modules
            </p>
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = active === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActive(tab.key)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                    isCurrent
                      ? "bg-[#FF8A00] text-[#0B1220]"
                      : "text-[#94A3B8] hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <div className="mt-auto hidden rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[11px] text-[#94A3B8] lg:block">
              <p className="font-semibold text-white">Clean Data</p>
              <p className="mt-0.5 leading-snug">
                Anonymized preview layout
              </p>
            </div>
          </aside>

          {/* CENTER PANE: Dynamic Module Analytics & Flow */}
          <div
            key={active}
            className="sd-panel-in p-4 sm:p-5 lg:col-span-7"
          >
            {active === "overview" && (
              <div className="space-y-4">
                {/* 4 Clean Status Tiles */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {[
                    { k: "CRM", v: "Structured", icon: Briefcase },
                    { k: "HRMS", v: "Unified", icon: Users },
                    { k: "Workflows", v: "Rule-Based", icon: Workflow },
                    { k: "Data (DME)", v: "Validated", icon: Database },
                  ].map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <div
                        key={tile.k}
                        className="rounded-xl border border-white/10 bg-white/[0.045] p-3"
                      >
                        <div className="flex items-center justify-between text-[#94A3B8]">
                          <span className="text-[11px] font-medium">
                            {tile.k}
                          </span>
                          <Icon className="h-3.5 w-3.5 text-[#FF8A00]" />
                        </div>
                        <p className="font-heading mt-1.5 text-sm font-bold text-white">
                          {tile.v}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Middle Row: Signal Orange Bar Chart + Crisp SVG Donut */}
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 sm:col-span-7">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#E2E8F0]">
                        Operational Rhythm
                      </span>
                      <span className="text-[11px] text-[#94A3B8]">Demo</span>
                    </div>
                    <div className="flex h-24 items-end gap-2.5">
                      {BAR_HEIGHTS.map((bar) => (
                        <div
                          key={bar.label}
                          className="flex flex-1 flex-col items-center gap-1.5"
                        >
                          <div className="flex h-20 w-full items-end rounded-md bg-white/[0.05] p-0.5">
                            <div
                              className={`w-full rounded-[4px] transition-all duration-300 ${
                                bar.accent ? "bg-[#FF8A00]" : "bg-[#E2E8F0]/75"
                              }`}
                              style={{ height: `${bar.pct}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-[#94A3B8]">
                            {bar.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/30 p-3.5 sm:col-span-5">
                    <span className="text-[11px] font-semibold text-[#E2E8F0]">
                      System Mix
                    </span>
                    <div className="mt-2.5 flex items-center gap-3.5">
                      {/* Crisp SVG Donut */}
                      <svg
                        viewBox="0 0 64 64"
                        className="h-20 w-20 shrink-0 -rotate-90"
                        aria-hidden="true"
                      >
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#334155"
                          strokeWidth="9"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#FF8A00"
                          strokeWidth="9"
                          strokeDasharray="68 140"
                          strokeLinecap="round"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="9"
                          strokeDasharray="42 140"
                          strokeDashoffset="-72"
                          strokeLinecap="round"
                        />
                      </svg>
                      <ul className="space-y-1.5 text-[11px]">
                        {DONUT_LEGEND.map((item) => (
                          <li key={item.label} className="flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: item.color }}
                            />
                            <span className="text-[#CBD5E1]">{item.label}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Connected Workflow Strip */}
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#E2E8F0]">
                      Connected Workflow Pipeline
                    </span>
                    <Activity className="h-3.5 w-3.5 text-[#FF8A00]" />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    {[
                      "Lead Intake",
                      "CRM Stage",
                      "Task Handoff",
                      "Invoice Alert",
                      "MIS View",
                    ].map((node, idx, arr) => (
                      <div key={node} className="flex items-center gap-1.5">
                        <span
                          className={`rounded-md px-2.5 py-1 font-semibold whitespace-nowrap ${
                            idx === arr.length - 1
                              ? "bg-[#FF8A00] text-[#0B1220]"
                              : "border border-white/15 bg-white/[0.06] text-white"
                          }`}
                        >
                          {node}
                        </span>
                        {idx < arr.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-[#94A3B8]" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === "crm" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      Sales Pipeline Overview
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Stage progression & follow-up accountability
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF8A00]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FF8A00]">
                    CRM Module
                  </span>
                </div>
                <div className="space-y-3 rounded-xl border border-white/10 bg-black/30 p-4">
                  {[
                    ["New Leads", 86, "Captured"],
                    ["Qualified", 68, "Assigned"],
                    ["Proposal", 52, "Review"],
                    ["Closed", 36, "Won"],
                  ].map(([label, pct, state]) => (
                    <div key={String(label)}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="font-medium text-white">{label}</span>
                        <span className="text-[#94A3B8]">{state}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FF8A00]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "hrms" && (
              <div className="space-y-2.5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      Employee Operations Portal
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Directory, attendance, leave & asset allocation
                    </p>
                  </div>
                  <BarChart3 className="h-4 w-4 text-[#FF8A00]" />
                </div>
                {[
                  ["Employee Directory", "Structured"],
                  ["Attendance & Holiday Calendar", "Active"],
                  ["Leave & Travel Approvals", "Routed"],
                  ["Document Vault & HR Letters", "Role-Scoped"],
                  ["Asset Allocation & Exit Log", "Auditable"],
                ].map(([label, state]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-white">{label}</span>
                    <span className="rounded-full border border-[#FF8A00]/35 bg-[#FF8A00]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF8A00]">
                      {state}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {active === "invoice" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      Receivables Follow-up Register
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Due-date monitoring & automated payment reminders
                    </p>
                  </div>
                  <Clock className="h-4 w-4 text-[#FF8A00]" />
                </div>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-black/30">
                  <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.04] px-3.5 py-2 text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                    <span>Account</span>
                    <span>Window</span>
                    <span className="text-right">Status</span>
                  </div>
                  {[
                    ["Client Ref A", "Due in 3 days", "Pre-Reminder"],
                    ["Client Ref B", "Due today", "Notified"],
                    ["Client Ref C", "Overdue queue", "Follow-up"],
                    ["Client Ref D", "Settled", "Paused"],
                  ].map(([acct, win, st]) => (
                    <div
                      key={acct}
                      className="grid grid-cols-3 items-center border-b border-white/5 px-3.5 py-2.5 text-xs last:border-none"
                    >
                      <span className="font-medium text-white">{acct}</span>
                      <span className="text-[#94A3B8]">{win}</span>
                      <span className="text-right text-[11px] font-semibold text-[#FF8A00]">
                        {st}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "workflow" && (
              <div className="space-y-2.5">
                <p className="font-heading text-sm font-bold text-white">
                  Approval & Trigger Engine
                </p>
                <p className="mb-3 text-xs text-[#94A3B8]">
                  Deterministic rules, multi-channel alerts & audit history
                </p>
                {[
                  ["01", "Trigger Event", "Form / Status / Due Date"],
                  ["02", "Rule Check", "Department & Priority Match"],
                  ["03", "Action Dispatch", "Email + WhatsApp Cloud API"],
                  ["04", "Audit Record", "Timestamped Status History"],
                ].map(([num, title, desc]) => (
                  <div
                    key={num}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5"
                  >
                    <span className="font-code flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FF8A00] text-xs font-bold text-[#0B1220]">
                      {num}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">
                        {title}
                      </p>
                      <p className="text-[11px] text-[#94A3B8]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT PANE: Live Activity Feed */}
          <aside className="hidden border-l border-white/10 bg-black/20 p-3.5 lg:col-span-3 lg:block">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-[#E2E8F0] uppercase">
                Activity Feed
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
            </div>
            <div className="space-y-2.5">
              {AUTOMATION_FEED.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.event}
                    className="rounded-xl border border-white/8 bg-white/[0.035] p-2.5"
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FF8A00]/15 text-[#FF8A00]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold text-white">
                          {item.event}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                          {item.module} · {item.status}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Footer Disclaimer Bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-[11px] text-[#94A3B8]">
          <span>Interactive interface preview · Switch modules on left</span>
          <span>Anonymized structure</span>
        </div>
      </div>
    </div>
  );
}
