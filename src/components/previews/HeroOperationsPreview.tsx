"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Database,
  FileText,
  Layers,
  MessageSquare,
  RotateCcw,
  Users,
  Workflow,
} from "lucide-react";

export type ModuleKey = "overview" | "crm" | "hrms" | "invoice" | "workflow";

interface HeroOperationsPreviewProps {
  activeModule?: ModuleKey;
  onModuleChange?: (next: ModuleKey) => void;
  embedded?: boolean;
}

type TimeRange = "7D" | "30D" | "90D";
type DealStage = "New Intake" | "Qualified" | "Proposal" | "Won";
type ApprovalState = "Pending" | "Approved" | "On Hold";
type InvoiceState = "Pre-Reminder" | "Reminder Sent" | "Overdue" | "Paid";

interface DealRow {
  id: string;
  account: string;
  owner: string;
  stage: DealStage;
}

interface ApprovalRow {
  id: string;
  employee: string;
  request: string;
  state: ApprovalState;
}

interface InvoiceRow {
  id: string;
  account: string;
  due: string;
  state: InvoiceState;
}

interface RuleRow {
  id: string;
  name: string;
  channel: string;
  enabled: boolean;
}

interface FeedEntry {
  id: number;
  module: string;
  event: string;
  status: string;
  time: string;
}

const MODULE_TABS: { key: ModuleKey; label: string; icon: typeof Layers }[] = [
  { key: "overview", label: "Overview", icon: Layers },
  { key: "crm", label: "CRM Pipeline", icon: Briefcase },
  { key: "hrms", label: "HRMS Portal", icon: Users },
  { key: "invoice", label: "Receivables", icon: FileText },
  { key: "workflow", label: "Automation", icon: Workflow },
];

const STAGE_ORDER: DealStage[] = ["New Intake", "Qualified", "Proposal", "Won"];

const RANGE_BARS: Record<
  TimeRange,
  { label: string; pct: number; module: ModuleKey; note: string }[]
> = {
  "7D": [
    { label: "CRM", pct: 68, module: "crm", note: "Lead routing & follow-ups" },
    { label: "HRMS", pct: 84, module: "hrms", note: "Attendance & leave queue" },
    { label: "Tasks", pct: 58, module: "overview", note: "Delegated task checkpoints" },
    { label: "Billing", pct: 74, module: "invoice", note: "Pre-due payment nudges" },
    { label: "Alerts", pct: 64, module: "workflow", note: "Email & WhatsApp triggers" },
    { label: "MIS", pct: 88, module: "overview", note: "Executive snapshot sync" },
  ],
  "30D": [
    { label: "CRM", pct: 78, module: "crm", note: "Stage conversion cadence" },
    { label: "HRMS", pct: 92, module: "hrms", note: "Monthly review & payroll logs" },
    { label: "Tasks", pct: 72, module: "overview", note: "Cross-team SLA tracking" },
    { label: "Billing", pct: 86, module: "invoice", note: "Receivables recovery cycles" },
    { label: "Alerts", pct: 76, module: "workflow", note: "Automated escalation rules" },
    { label: "MIS", pct: 95, module: "overview", note: "Validated monthly reporting" },
  ],
  "90D": [
    { label: "CRM", pct: 88, module: "crm", note: "Quarterly pipeline hygiene" },
    { label: "HRMS", pct: 96, module: "hrms", note: "Appraisal & asset audit cycle" },
    { label: "Tasks", pct: 82, module: "overview", note: "SOP adherence trends" },
    { label: "Billing", pct: 90, module: "invoice", note: "Quarterly collection discipline" },
    { label: "Alerts", pct: 84, module: "workflow", note: "Rule reliability & logs" },
    { label: "MIS", pct: 98, module: "overview", note: "Quarterly management review" },
  ],
};

const INITIAL_DEALS: DealRow[] = [
  { id: "d1", account: "Sample Account A", owner: "Sales Lead", stage: "Qualified" },
  { id: "d2", account: "Sample Account B", owner: "Account Mgr", stage: "Proposal" },
  { id: "d3", account: "Sample Account C", owner: "Ops Desk", stage: "New Intake" },
  { id: "d4", account: "Sample Account D", owner: "Sales Lead", stage: "Won" },
];

const INITIAL_APPROVALS: ApprovalRow[] = [
  { id: "h1", employee: "Team Member A", request: "Annual Leave · 2 days", state: "Pending" },
  { id: "h2", employee: "Team Member B", request: "Client Travel Request", state: "Pending" },
  { id: "h3", employee: "Team Member C", request: "Laptop Asset Handover", state: "Approved" },
];

const INITIAL_INVOICES: InvoiceRow[] = [
  { id: "i1", account: "Invoice Ref 01", due: "Due in 3 days", state: "Pre-Reminder" },
  { id: "i2", account: "Invoice Ref 02", due: "Overdue queue", state: "Overdue" },
  { id: "i3", account: "Invoice Ref 03", due: "Due today", state: "Pre-Reminder" },
  { id: "i4", account: "Invoice Ref 04", due: "Settled", state: "Paid" },
];

const INITIAL_RULES: RuleRow[] = [
  { id: "r1", name: "Invoice Pre-Reminder", channel: "Email + WhatsApp", enabled: true },
  { id: "r2", name: "CRM Lead Auto-Assign", channel: "Owner Routing", enabled: true },
  { id: "r3", name: "Leave Escalation Alert", channel: "Manager Queue", enabled: true },
  { id: "r4", name: "Stop Alerts on Payment", channel: "Status Guard", enabled: true },
];

const INITIAL_FEED: FeedEntry[] = [
  { id: 1, module: "Invoice Flow", event: "Due-date reminder queued", status: "Queued", time: "Now" },
  { id: 2, module: "CRM Intake", event: "Sample lead tagged & assigned", status: "Routed", time: "2m" },
  { id: 3, module: "HRMS Portal", event: "Leave request sent to manager", status: "Pending", time: "5m" },
  { id: 4, module: "WhatsApp API", event: "Template alert ready", status: "Ready", time: "8m" },
];

export function HeroOperationsPreview({
  activeModule,
  onModuleChange,
  embedded = false,
}: HeroOperationsPreviewProps) {
  const [internalActive, setInternalActive] = useState<ModuleKey>("overview");
  const active = activeModule ?? internalActive;
  const setActive = (next: ModuleKey) => {
    setInternalActive(next);
    onModuleChange?.(next);
  };

  const [range, setRange] = useState<TimeRange>("30D");
  const [selectedBar, setSelectedBar] = useState<string>("MIS");
  const [dealFilter, setDealFilter] = useState<"All" | "Open" | "Won">("All");
  const [deals, setDeals] = useState<DealRow[]>(INITIAL_DEALS);
  const [approvals, setApprovals] = useState<ApprovalRow[]>(INITIAL_APPROVALS);
  const [invoices, setInvoices] = useState<InvoiceRow[]>(INITIAL_INVOICES);
  const [rules, setRules] = useState<RuleRow[]>(INITIAL_RULES);
  const [feed, setFeed] = useState<FeedEntry[]>(INITIAL_FEED);

  const pushFeed = (module: string, event: string, status: string) => {
    setFeed((prev) => [
      { id: Date.now() + Math.random(), module, event, status, time: "Just now" },
      ...prev.slice(0, 4),
    ]);
  };

  const advanceDeal = (id: string) => {
    setDeals((prev) =>
      prev.map((deal) => {
        if (deal.id !== id) return deal;
        const idx = STAGE_ORDER.indexOf(deal.stage);
        const nextStage = STAGE_ORDER[(idx + 1) % STAGE_ORDER.length];
        pushFeed("CRM Pipeline", `${deal.account} → ${nextStage}`, nextStage);
        return { ...deal, stage: nextStage };
      })
    );
  };

  const setApprovalState = (id: string, state: ApprovalState) => {
    setApprovals((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        pushFeed("HRMS Portal", `${row.employee}: ${state}`, state);
        return { ...row, state };
      })
    );
  };

  const sendReminder = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== id || inv.state === "Paid") return inv;
        pushFeed("Receivables", `${inv.account} reminder sent`, "Sent");
        return { ...inv, state: "Reminder Sent" };
      })
    );
  };

  const togglePaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv;
        const next: InvoiceState = inv.state === "Paid" ? "Overdue" : "Paid";
        pushFeed(
          "Receivables",
          next === "Paid"
            ? `${inv.account} marked paid · alerts paused`
            : `${inv.account} reopened`,
          next
        );
        return {
          ...inv,
          due: next === "Paid" ? "Settled" : "Overdue queue",
          state: next,
        };
      })
    );
  };

  const toggleRule = (id: string) => {
    setRules((prev) =>
      prev.map((rule) => {
        if (rule.id !== id) return rule;
        const enabled = !rule.enabled;
        pushFeed(
          "Automation",
          `${rule.name} turned ${enabled ? "ON" : "OFF"}`,
          enabled ? "Active" : "Paused"
        );
        return { ...rule, enabled };
      })
    );
  };

  const resetSandbox = () => {
    setDeals(INITIAL_DEALS);
    setApprovals(INITIAL_APPROVALS);
    setInvoices(INITIAL_INVOICES);
    setRules(INITIAL_RULES);
    setDealFilter("All");
    setRange("30D");
    setFeed(INITIAL_FEED);
  };

  const openDealsCount = deals.filter((d) => d.stage !== "Won").length;
  const wonDealsCount = deals.filter((d) => d.stage === "Won").length;
  const pendingApprovals = approvals.filter((a) => a.state === "Pending").length;
  const activeInvoices = invoices.filter((i) => i.state !== "Paid").length;
  const enabledRules = rules.filter((r) => r.enabled).length;

  const filteredDeals = deals.filter((d) =>
    dealFilter === "All"
      ? true
      : dealFilter === "Won"
      ? d.stage === "Won"
      : d.stage !== "Won"
  );

  const currentBars = RANGE_BARS[range];
  const barMeta = currentBars.find((b) => b.label === selectedBar) ?? currentBars[0];

  const feedIcon = (module: string) => {
    if (module.includes("CRM")) return Briefcase;
    if (module.includes("HRMS")) return Users;
    if (module.includes("Receivables") || module.includes("Invoice")) return Bell;
    if (module.includes("Automation")) return Workflow;
    return MessageSquare;
  };

  return (
    <div
      id={embedded ? undefined : "live-workspace"}
      className={
        embedded
          ? "relative h-full w-full"
          : "relative mx-auto w-full max-w-5xl scroll-mt-24"
      }
    >
      <div
        className={
          embedded
            ? "relative flex h-full flex-col overflow-hidden bg-[var(--sd-surface)] text-[var(--sd-text)]"
            : "sd-card-face-glow relative overflow-hidden rounded-[22px] bg-[var(--sd-surface)] text-[var(--sd-text)]"
        }
      >
        {/* Top Window Chrome — subtle warm theme bar */}
        <div
          className={`flex shrink-0 items-center justify-between gap-2 border-b border-[var(--sd-border-strong)] bg-[var(--sd-workspace-bar)] ${
            embedded ? "px-3 py-1.5 sm:px-4 sm:py-2" : "flex-wrap px-3.5 py-2.5 sm:px-4 sm:py-3"
          }`}
        >
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--sd-border-strong)] sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand/45 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand sm:h-2.5 sm:w-2.5" />
            <span className="ml-1 truncate font-heading text-xs font-semibold tracking-wider text-[var(--sd-text)] sm:ml-2">
              <span className="sm:hidden">Operations Workspace</span>
              <span className="hidden sm:inline">StackDrove Operations Workspace</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-brand/30 bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand-text sm:px-2.5 sm:text-xs">
              <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-brand" />
              <span className="sm:hidden">Live</span>
              <span className="hidden sm:inline">Interactive Sandbox</span>
            </span>
            <button
              type="button"
              onClick={resetSandbox}
              aria-label="Reset sample data"
              className="inline-flex min-h-[32px] items-center gap-1 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--sd-muted)] transition-colors hover:border-brand/50 hover:text-brand-text"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 3-Pane Theme-Tinted Executive Dashboard */}
        <div
          className={
            embedded
              ? "flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-12"
              : "grid lg:grid-cols-12"
          }
        >
          {/* LEFT PANE: Subtle tinted Module Sidebar with Solar Ember active highlight */}
          <aside className="flex shrink-0 snap-x snap-mandatory gap-1.5 overflow-x-auto border-b border-[var(--sd-border-strong)] bg-[var(--sd-workspace-rail)] p-2 no-scrollbar sm:p-2.5 lg:col-span-2 lg:h-full lg:flex-col lg:gap-1 lg:border-b-0 lg:border-r lg:p-3.5">
            <p className="mb-1.5 hidden px-2.5 text-xs font-semibold tracking-wider text-[var(--sd-muted)] lg:block">
              Modules
            </p>
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = active === tab.key;
              const badge =
                tab.key === "crm"
                  ? openDealsCount
                  : tab.key === "hrms"
                  ? pendingApprovals
                  : tab.key === "invoice"
                  ? activeInvoices
                  : tab.key === "workflow"
                  ? enabledRules
                  : null;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActive(tab.key)}
                  className={`focus-royal relative inline-flex min-h-[40px] shrink-0 snap-start items-center justify-between gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-[background-color,border-color,color,transform,box-shadow] duration-150 ${
                    isCurrent
                      ? "bg-brand-soft font-semibold text-ink shadow-xs ring-1 ring-brand/40"
                      : "text-[var(--sd-muted)] hover:bg-[var(--sd-surface)]/80 hover:text-[var(--sd-text)]"
                  }`}
                >
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="hidden h-4 w-[3px] rounded-full bg-brand lg:absolute lg:left-0 lg:top-1/2 lg:block lg:-translate-y-1/2"
                    />
                  )}
                  <span className="inline-flex items-center gap-2">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                        isCurrent ? "text-brand-text" : "text-[var(--sd-muted)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </span>
                  {badge !== null && (
                    <span
                      className={`font-code rounded-full px-1.5 py-0.5 text-xs font-semibold leading-none ${
                        isCurrent
                          ? "bg-brand text-brand-ink"
                          : "bg-[var(--sd-surface)] text-[var(--sd-muted)] ring-1 ring-[var(--sd-border)]"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
            <div className="mt-auto hidden rounded-xl border border-brand/25 bg-[var(--sd-surface)] p-2.5 text-xs text-[var(--sd-muted)] lg:block">
              <p className="font-semibold text-brand-text">Try It Live</p>
              <p className="mt-0.5 leading-snug">
                Advance stages, approve items, or toggle rules.
              </p>
            </div>
          </aside>

          {/* Scrollable Body (unified scroll on mobile/tablet embedded mode; independent panes on desktop) */}
          <div
            className={
              embedded
                ? "no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents"
                : "contents"
            }
          >
          {/* CENTER PANE: Dynamic Interactive Views */}
          <div
            key={active}
            className={`sd-panel-in no-scrollbar lg:col-span-7 ${
              embedded
                ? "p-2.5 sm:p-3 lg:h-full lg:overflow-y-auto"
                : "p-4 sm:p-5"
            }`}
          >
            {active === "overview" && (
              <div className={embedded ? "space-y-2.5" : "space-y-4"}>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[
                    { k: "Open Deals", v: `${openDealsCount} active`, icon: Briefcase, target: "crm" as ModuleKey },
                    { k: "Approvals", v: `${pendingApprovals} pending`, icon: Users, target: "hrms" as ModuleKey },
                    { k: "Invoices", v: `${activeInvoices} tracked`, icon: FileText, target: "invoice" as ModuleKey },
                    { k: "Rules", v: `${enabledRules} / ${rules.length} ON`, icon: Database, target: "workflow" as ModuleKey },
                  ].map((tile) => {
                    const Icon = tile.icon;
                    return (
                      <button
                        key={tile.k}
                        type="button"
                        onClick={() => setActive(tile.target)}
                        className="focus-royal group min-w-0 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-2.5 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-[var(--sd-surface)] hover:shadow-xs"
                      >
                        <div className="flex items-center justify-between gap-1.5 text-[var(--sd-muted)]">
                          <span className="truncate text-[11px] font-medium">{tile.k}</span>
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--sd-muted)] transition-colors group-hover:text-brand-text" aria-hidden="true" />
                        </div>
                        <p className="font-heading mt-1 truncate text-[13px] font-semibold text-[var(--sd-text)]">
                          {tile.v}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-3.5 sm:col-span-7">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--sd-text)]">
                        Operational Rhythm
                      </span>
                      <div className="flex items-center gap-1 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface)] p-0.5">
                        {(["7D", "30D", "90D"] as TimeRange[]).map((tf) => (
                          <button
                            key={tf}
                            type="button"
                            onClick={() => setRange(tf)}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                              range === tf
                                ? "bg-brand text-brand-ink"
                                : "text-[var(--sd-muted)] hover:text-brand-text"
                            }`}
                          >
                            {tf}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={embedded ? "flex h-20 items-end gap-1.5" : "flex h-24 items-end gap-2"}>
                      {currentBars.map((bar) => {
                        const isSel = selectedBar === bar.label;
                        return (
                          <button
                            key={bar.label}
                            type="button"
                            onClick={() => setSelectedBar(bar.label)}
                            className="focus-royal group flex flex-1 flex-col items-center gap-1 rounded-md"
                          >
                            <div className={`flex w-full items-end rounded-md bg-[var(--sd-surface-2)]/70 p-0.5 ${embedded ? "h-16" : "h-20"}`}>
                              <div
                                className={`w-full rounded-[4px] transition-[background-color,height,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isSel
                                    ? "bg-brand shadow-[0_0_12px_-2px_rgba(234,88,12,0.55)]"
                                    : "bg-[#6E6E73]/45 group-hover:bg-brand/55 dark:bg-[#8E8E93]/45"
                                }`}
                                style={{ height: `${bar.pct}%` }}
                              />
                            </div>
                            <span
                              className={`text-xs font-medium transition-colors ${
                                isSel ? "font-semibold text-brand-text" : "text-[var(--sd-muted)] group-hover:text-ink"
                              }`}
                            >
                              {bar.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--sd-border)] pt-2 text-xs">
                      <span className="truncate text-[var(--sd-muted)]">
                        <strong className="font-semibold text-[var(--sd-text)]">
                          {barMeta.label}:
                        </strong>{" "}
                        {barMeta.note}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActive(barMeta.module)}
                        className="shrink-0 font-semibold text-brand-text hover:underline"
                      >
                        Open →
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-3.5 sm:col-span-5">
                    <span className="text-xs font-semibold text-[var(--sd-text)]">
                      System Mix
                    </span>
                    <div className="my-2 flex items-center gap-3.5">
                      <svg
                        viewBox="0 0 64 64"
                        className="h-20 w-20 shrink-0 -rotate-90"
                        aria-hidden="true"
                      >
                        <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="9" />
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#EA580C"
                          strokeWidth="9"
                          strokeDasharray={`${Math.max(18, Math.round((enabledRules / rules.length) * 86))} 140`}
                          strokeLinecap="round"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="22"
                          fill="none"
                          stroke="#78716C"
                          strokeOpacity="0.6"
                          strokeWidth="9"
                          strokeDasharray="36 140"
                          strokeDashoffset="-90"
                          strokeLinecap="round"
                        />
                      </svg>
                      <ul className="min-w-0 space-y-1.5 text-xs text-[var(--sd-muted)]">
                        <li className="flex items-center gap-1.5 whitespace-nowrap">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-brand" />
                          <span>Rules: {enabledRules} ON</span>
                        </li>
                        <li className="flex items-center gap-1.5 whitespace-nowrap">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#78716C]" />
                          <span>Deals: {wonDealsCount} won</span>
                        </li>
                        <li className="flex items-center gap-1.5 whitespace-nowrap">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--sd-border-strong)]" />
                          <span>Modular scope</span>
                        </li>
                      </ul>
                    </div>
                    <p className="text-xs text-[var(--sd-muted)]">
                      Updates live as you edit tabs
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--sd-text)]">
                      Connected Workflow Pipeline
                    </span>
                    <Activity className="h-3.5 w-3.5 text-brand-text" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap items-center gap-1 text-[11px]">
                    {(
                      [
                        ["Lead Intake", "crm"],
                        ["CRM Stage", "crm"],
                        ["Approval", "hrms"],
                        ["Alert", "invoice"],
                        ["Rule Engine", "workflow"],
                      ] as const
                    ).map(([node, target], idx, arr) => (
                      <div key={node} className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setActive(target)}
                          className={`whitespace-nowrap rounded-md px-2 py-1 font-medium transition-colors ${
                            idx === arr.length - 1
                              ? "bg-brand text-brand-ink shadow-[0_4px_12px_-4px_rgba(234,88,12,0.55)] hover:bg-brand-hover"
                              : "border border-[var(--sd-border)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-brand/50 hover:text-brand-text"
                          }`}
                        >
                          {node}
                        </button>
                        {idx < arr.length - 1 && (
                          <ArrowRight className="h-3 w-3 shrink-0 text-brand-text/70" aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {active === "crm" && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-heading text-sm font-semibold text-[var(--sd-text)]">
                      Sales Pipeline Console
                    </p>
                    <p className="text-xs text-[var(--sd-muted)]">
                      Click <strong className="text-[var(--sd-text)]">Advance</strong> to move any sample deal through stages.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-0.5">
                    {(["All", "Open", "Won"] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setDealFilter(f)}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                          dealFilter === f
                            ? "bg-brand text-brand-ink"
                            : "text-[var(--sd-muted)] hover:text-brand-text"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {STAGE_ORDER.map((stage) => {
                    const count = deals.filter((d) => d.stage === stage).length;
                    return (
                      <div
                        key={stage}
                        className="rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-2"
                      >
                        <p className="truncate text-xs text-[var(--sd-muted)]">{stage}</p>
                        <p className="font-heading mt-0.5 text-sm font-semibold text-[var(--sd-text)]">
                          {count}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="overflow-hidden rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)]">
                  {filteredDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--sd-border)] px-3.5 py-2.5 text-xs last:border-none"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--sd-text)]">{deal.account}</p>
                        <p className="text-xs text-[var(--sd-muted)]">{deal.owner}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            deal.stage === "Won"
                              ? "bg-brand text-brand-ink"
                              : "border border-[var(--sd-border)] bg-[var(--sd-surface)] text-[var(--sd-text)]"
                          }`}
                        >
                          {deal.stage}
                        </span>
                        <button
                          type="button"
                          onClick={() => advanceDeal(deal.id)}
                          className="rounded-full border border-brand/40 bg-[var(--sd-surface)] px-2.5 py-1 text-xs font-semibold text-brand-text transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink"
                        >
                          {deal.stage === "Won" ? "Reset" : "Advance →"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "hrms" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-[var(--sd-text)]">
                      Employee Approval Queue
                    </p>
                    <p className="text-xs text-[var(--sd-muted)]">
                      Approve or hold sample requests and watch the live feed update.
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sd-text)]">
                    {pendingApprovals} pending
                  </span>
                </div>
                <div className="space-y-2.5">
                  {approvals.map((row) => (
                    <div
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3.5 py-3 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-[var(--sd-text)]">{row.employee}</p>
                        <p className="text-xs text-[var(--sd-muted)]">{row.request}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {row.state === "Pending" ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setApprovalState(row.id, "Approved")}
                              className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-brand-ink hover:bg-brand-hover"
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>Approve</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setApprovalState(row.id, "On Hold")}
                              className="rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                            >
                              Hold
                            </button>
                          </>
                        ) : (
                          <>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                row.state === "Approved"
                                  ? "border border-brand/35 bg-brand-soft text-brand-text"
                                  : "border border-[var(--sd-border)] bg-[var(--sd-surface)] text-[var(--sd-muted)]"
                              }`}
                            >
                              {row.state}
                            </span>
                            <button
                              type="button"
                              onClick={() => setApprovalState(row.id, "Pending")}
                              className="rounded-full px-2 py-0.5 text-xs text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                            >
                              Undo
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "invoice" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-[var(--sd-text)]">
                      Receivables Follow-up Register
                    </p>
                    <p className="text-xs text-[var(--sd-muted)]">
                      Marking an invoice <strong className="text-[var(--sd-text)]">Paid</strong> automatically pauses reminders.
                    </p>
                  </div>
                  <Clock className="h-4 w-4 text-brand-text" aria-hidden="true" />
                </div>
                <div className="overflow-hidden rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)]">
                  {invoices.map((inv) => {
                    const isPaid = inv.state === "Paid";
                    return (
                      <div
                        key={inv.id}
                        className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--sd-border)] px-3.5 py-2.5 text-xs last:border-none"
                      >
                        <div>
                          <p className="font-semibold text-[var(--sd-text)]">{inv.account}</p>
                          <p className="text-xs text-[var(--sd-muted)]">{inv.due}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isPaid
                                ? "bg-[var(--sd-surface-2)] text-[var(--sd-muted)]"
                                : inv.state === "Reminder Sent"
                                ? "border border-brand/35 bg-brand-soft text-brand-text"
                                : "border border-[var(--sd-border)] bg-[var(--sd-surface)] text-[var(--sd-text)]"
                            }`}
                          >
                            {isPaid ? "Alerts Paused" : inv.state}
                          </span>
                          {!isPaid && (
                            <button
                              type="button"
                              onClick={() => sendReminder(inv.id)}
                              className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-brand-ink hover:bg-brand-hover"
                            >
                              Remind
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => togglePaid(inv.id)}
                            className="rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--sd-text)] hover:bg-[var(--sd-surface-2)]"
                          >
                            {isPaid ? "Reopen" : "Mark Paid"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {active === "workflow" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-heading text-sm font-semibold text-[var(--sd-text)]">
                      Approval &amp; Trigger Engine
                    </p>
                    <p className="text-xs text-[var(--sd-muted)]">
                      Toggle automation rules live to test status updates.
                    </p>
                  </div>
                  <span className="rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sd-text)]">
                    {enabledRules} / {rules.length} active
                  </span>
                </div>
                <div className="space-y-2.5">
                  {rules.map((rule) => (
                    <div
                      key={rule.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[var(--sd-text)]">{rule.name}</p>
                        <p className="text-xs text-[var(--sd-muted)]">{rule.channel}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={rule.enabled}
                        onClick={() => toggleRule(rule.id)}
                        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors ${
                          rule.enabled
                            ? "border-brand bg-brand"
                            : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]"
                        }`}
                      >
                        <span
                          className={`h-5 w-5 rounded-full shadow transition-transform ${
                            rule.enabled
                              ? "translate-x-6 bg-white"
                              : "translate-x-1 bg-[var(--sd-muted)]"
                          }`}
                        />
                        <span className="sr-only">Toggle {rule.name}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT PANE: Tinted Live Activity Feed (visible on mobile as compact feed too!) */}
          <aside
            className={`no-scrollbar border-t border-[var(--sd-border-strong)] bg-[var(--sd-workspace-rail)] lg:col-span-3 lg:border-l lg:border-t-0 ${
              embedded ? "p-2.5 lg:h-full lg:overflow-y-auto" : "p-3.5"
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between border-b border-[var(--sd-border)] pb-2 lg:mb-3">
              <span className="text-xs font-semibold tracking-wider text-[var(--sd-text)]">
                Live Activity Feed
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-text">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Live
              </span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:gap-2.5">
              {feed.map((item, idx) => {
                const Icon = feedIcon(item.module);
                return (
                  <div
                    key={item.id}
                    className={`sd-panel-in rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface)] p-2.5 transition-[transform,border-color,box-shadow] duration-200 lg:hover:-translate-y-0.5 lg:hover:border-brand/40 ${
                      idx >= 2 ? "hidden sm:block" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold leading-snug text-[var(--sd-text)]">
                          {item.event}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                          {item.module} · {item.time}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
          </div>
        </div>

        {/* Footer Disclaimer Bar */}
        <div
          className={`flex shrink-0 items-center justify-between gap-2 border-t border-[var(--sd-border-strong)] bg-[var(--sd-workspace-bar)] text-[11px] text-[var(--sd-muted)] sm:text-xs ${
            embedded ? "px-3 py-1.5 sm:px-4 sm:py-2" : "flex-wrap px-4 py-2"
          }`}
        >
          <span className="truncate">
            <span className="sm:hidden">Interactive sandbox · Scroll inside</span>
            <span className="hidden sm:inline">Interactive sandbox · Every button &amp; switch updates state live</span>
          </span>
          <span className="shrink-0">
            <span className="sm:hidden">Sample data</span>
            <span className="hidden sm:inline">Anonymized sample data</span>
          </span>
        </div>
      </div>
    </div>
  );
}
