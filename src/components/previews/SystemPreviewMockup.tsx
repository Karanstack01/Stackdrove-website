import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { SystemItem } from "@/data/systems";

interface SystemPreviewMockupProps {
  previewType: SystemItem["previewType"];
  variant?: "compact" | "detailed";
}

interface PreviewConfig {
  header: string;
  badge: string;
  columns: [string, string, string];
  rows: { col1: string; col2: string; col3: string; accent?: boolean }[];
  metrics: { label: string; value: string }[];
  barSeries: number[];
  footerNote: string;
}

const PREVIEW_CONFIGS: Record<SystemItem["previewType"], PreviewConfig> = {
  crm: {
    header: "CRM · Lead & Pipeline Console",
    badge: "Sales Pipeline",
    columns: ["Lead Reference", "Stage", "Next Action"],
    rows: [
      { col1: "Account Alpha", col2: "Qualified", col3: "Discovery call", accent: true },
      { col1: "Account Beta", col2: "Proposal", col3: "Follow-up due" },
      { col1: "Account Gamma", col2: "New Intake", col3: "Assign owner" },
      { col1: "Account Delta", col2: "Negotiation", col3: "Scope review" },
    ],
    metrics: [
      { label: "Pipeline Stages", value: "Structured" },
      { label: "Lead Ownership", value: "Assigned" },
      { label: "Follow-ups", value: "Scheduled" },
    ],
    barSeries: [82, 66, 54, 72, 48, 60],
    footerNote: "Centralized customer timeline & stage tracking",
  },
  hrms: {
    header: "HRMS · Employee Operations Portal",
    badge: "People Ops",
    columns: ["Workflow", "Scope", "Control"],
    rows: [
      { col1: "Employee Directory", col2: "All Depts", col3: "Role-Scoped", accent: true },
      { col1: "Leave Requests", col2: "Multi-Level", col3: "Manager Queue" },
      { col1: "Asset Allocation", col2: "Handover Log", col3: "Tracked" },
      { col1: "HR Letters & Docs", col2: "Vault", col3: "Verified" },
    ],
    metrics: [
      { label: "Records", value: "Unified" },
      { label: "Approvals", value: "Audited" },
      { label: "Access", value: "Role-Based" },
    ],
    barSeries: [70, 88, 76, 92, 84, 90],
    footerNote: "Self-service employee & HR lifecycle workflows",
  },
  tasks: {
    header: "Task & Delegation Workspace",
    badge: "Execution",
    columns: ["Task Item", "Owner Role", "Status"],
    rows: [
      { col1: "Monthly MIS review", col2: "Ops Lead", col3: "In Review", accent: true },
      { col1: "Vendor onboarding SOP", col2: "Admin", col3: "In Progress" },
      { col1: "Client handoff check", col2: "Team Lead", col3: "Escalated" },
      { col1: "Policy doc update", col2: "HR Ops", col3: "Completed" },
    ],
    metrics: [
      { label: "Ownership", value: "Explicit" },
      { label: "Deadlines", value: "Monitored" },
      { label: "Overdue", value: "Escalated" },
    ],
    barSeries: [64, 78, 58, 86, 72, 80],
    footerNote: "Accountability across delegated tasks & deadlines",
  },
  helpdesk: {
    header: "Helpdesk · Service Ticket Queue",
    badge: "Support Ops",
    columns: ["Ticket", "Category", "Priority"],
    rows: [
      { col1: "Access request #104", col2: "IT Ops", col3: "Standard", accent: true },
      { col1: "Billing query #108", col2: "Client Care", col3: "High" },
      { col1: "Hardware issue #112", col2: "Internal IT", col3: "Urgent" },
      { col1: "Report export #115", col2: "MIS Desk", col3: "Normal" },
    ],
    metrics: [
      { label: "Intake", value: "Centralized" },
      { label: "Routing", value: "By Category" },
      { label: "History", value: "Searchable" },
    ],
    barSeries: [52, 70, 44, 62, 40, 58],
    footerNote: "Structured intake, escalation & resolution logs",
  },
  inventory: {
    header: "Inventory & Asset Register",
    badge: "Stock & Assets",
    columns: ["Item / Asset", "Movement", "Alert State"],
    rows: [
      { col1: "Workstation Unit", col2: "Assigned", col3: "Logged", accent: true },
      { col1: "SKU Category A", col2: "Stock-Out", col3: "Check Level" },
      { col1: "SKU Category B", col2: "Stock-In", col3: "Healthy" },
      { col1: "Field Kit #09", col2: "Returned", col3: "Verified" },
    ],
    metrics: [
      { label: "Stock Log", value: "In / Out" },
      { label: "Thresholds", value: "Alerted" },
      { label: "Handovers", value: "Audited" },
    ],
    barSeries: [74, 58, 82, 68, 90, 76],
    footerNote: "Visibility across stock movements & company assets",
  },
  invoice: {
    header: "Invoice & Payment Recovery Register",
    badge: "Receivables",
    columns: ["Account Ref", "Due Window", "Reminder State"],
    rows: [
      { col1: "Invoice Ref-01", col2: "Upcoming", col3: "Scheduled", accent: true },
      { col1: "Invoice Ref-02", col2: "Due Today", col3: "Dispatched" },
      { col1: "Invoice Ref-03", col2: "Overdue", col3: "Follow-up" },
      { col1: "Invoice Ref-04", col2: "Received", col3: "Stopped" },
    ],
    metrics: [
      { label: "Monitoring", value: "Automated" },
      { label: "Reminders", value: "Email / WA" },
      { label: "Stop Rule", value: "On Payment" },
    ],
    barSeries: [88, 72, 64, 50, 78, 60],
    footerNote: "Automated due-date monitoring & polite follow-up cadence",
  },
  expense: {
    header: "Expense & Reimbursement Ledger",
    badge: "Finance Admin",
    columns: ["Claim Item", "Category", "Stage"],
    rows: [
      { col1: "Client travel claim", col2: "Travel", col3: "Mgr Review", accent: true },
      { col1: "Team workshop supplies", col2: "Operations", col3: "Finance Check" },
      { col1: "Software renewal", col2: "IT Tools", col3: "Approved" },
      { col1: "Local conveyance", col2: "Field Ops", col3: "Reimbursed" },
    ],
    metrics: [
      { label: "Receipts", value: "Attached" },
      { label: "Approval", value: "2-Stage" },
      { label: "Ledger", value: "Exportable" },
    ],
    barSeries: [56, 68, 48, 72, 62, 54],
    footerNote: "Digital submissions, receipt vault & approval routing",
  },
  booking: {
    header: "Appointment & Scheduling Console",
    badge: "Scheduling",
    columns: ["Slot Window", "Service Type", "Confirmation"],
    rows: [
      { col1: "Morning Block", col2: "Consultation", col3: "Confirmed", accent: true },
      { col1: "Midday Block", col2: "Onboarding", col3: "Reminded" },
      { col1: "Afternoon Block", col2: "Review Call", col3: "Open Slot" },
      { col1: "Late Block", col2: "Follow-up", col3: "Rescheduled" },
    ],
    metrics: [
      { label: "Conflicts", value: "Prevented" },
      { label: "Reminders", value: "Automated" },
      { label: "History", value: "Per Client" },
    ],
    barSeries: [62, 80, 74, 88, 66, 70],
    footerNote: "Conflict-free availability & automated reminders",
  },
  mis: {
    header: "MIS · Executive Intelligence View",
    badge: "BI & Reporting",
    columns: ["Department", "Data Feed", "Report State"],
    rows: [
      { col1: "Sales Operations", col2: "CRM Sync", col3: "Validated", accent: true },
      { col1: "Finance & Billing", col2: "Invoice Reg", col3: "Consolidated" },
      { col1: "People & HR", col2: "HRMS Feed", col3: "Current" },
      { col1: "Task Execution", col2: "Ops Queue", col3: "Exception View" },
    ],
    metrics: [
      { label: "KPIs", value: "Standardized" },
      { label: "Refresh", value: "Structured" },
      { label: "Digest", value: "Automated" },
    ],
    barSeries: [58, 74, 68, 86, 92, 84],
    footerNote: "Consolidated KPI views & automated management briefs",
  },
  workflow: {
    header: "Workflow · Rule & Approval Pipeline",
    badge: "Automation",
    columns: ["Rule Flow", "Trigger", "Action"],
    rows: [
      { col1: "New Inquiry Route", col2: "Form Submit", col3: "Assign + Alert", accent: true },
      { col1: "Leave Approval", col2: "Request Created", col3: "Mgr Queue" },
      { col1: "Overdue Escalation", col2: "Due Date Passed", col3: "Notify Lead" },
      { col1: "MIS Digest", col2: "Weekly Schedule", col3: "Email Pack" },
    ],
    metrics: [
      { label: "Logic", value: "Conditional" },
      { label: "Channels", value: "Email / WA" },
      { label: "Runs", value: "Audited" },
    ],
    barSeries: [84, 76, 92, 80, 88, 94],
    footerNote: "Deterministic execution with audit history",
  },
  comms: {
    header: "Communication · Messaging Hub",
    badge: "Cloud API",
    columns: ["Template", "Channel", "Tracking"],
    rows: [
      { col1: "Welcome Onboarding", col2: "WhatsApp API", col3: "Delivered", accent: true },
      { col1: "Due-Date Reminder", col2: "Email + WA", col3: "Scheduled" },
      { col1: "Booking Confirm", col2: "WhatsApp API", col3: "Read" },
      { col1: "Status Update", col2: "Email Digest", col3: "Logged" },
    ],
    metrics: [
      { label: "Templates", value: "Approved" },
      { label: "Audience", value: "Segmented" },
      { label: "Delivery", value: "Tracked" },
    ],
    barSeries: [72, 86, 78, 90, 82, 88],
    footerNote: "Official WhatsApp Cloud API & automated email workflows",
  },
  dme: {
    header: "DME · Data Quality & Master Registry",
    badge: "Solution Concept",
    columns: ["Dataset", "Check Rule", "Quality Gate"],
    rows: [
      { col1: "Client Master", col2: "Deduplication", col3: "Verified", accent: true },
      { col1: "Vendor Records", col2: "Format Rules", col3: "Flagged" },
      { col1: "Ops Transactions", col2: "Required Fields", col3: "Validated" },
      { col1: "MIS Export Feed", col2: "Schema Match", col3: "Ready" },
    ],
    metrics: [
      { label: "Validation", value: "At Entry" },
      { label: "Governance", value: "Role-Scoped" },
      { label: "Exports", value: "Clean" },
    ],
    barSeries: [66, 78, 84, 90, 86, 94],
    footerNote: "Master data hygiene powering dependable reporting",
  },
};

export function SystemPreviewMockup({
  previewType,
  variant = "compact",
}: SystemPreviewMockupProps) {
  const cfg = PREVIEW_CONFIGS[previewType];
  const isCompact = variant === "compact";

  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#1E293B]/95 via-[#0B1220]/95 to-[#0B1220]/98 text-[#E2E8F0] backdrop-blur-xl transition-all duration-500 ${
        isCompact
          ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_24px_-12px_rgba(0,0,0,0.45)]"
          : "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_32px_68px_-24px_rgba(0,0,0,0.75)]"
      }`}
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-[#9A4E00]" />
          <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />
          <span className="ml-1 truncate font-heading text-[11px] font-semibold tracking-wider text-white/85 uppercase sm:text-[11px]">
            {cfg.header}
          </span>
        </div>
        <span className="shrink-0 rounded border border-white/15 bg-white/8 px-2 py-0.5 text-[11px] font-semibold text-[#FFFFFF]">
          {cfg.badge}
        </span>
      </div>

      <div className={isCompact ? "space-y-3 p-3.5" : "space-y-5 p-5 sm:p-6"}>
        {/* Top Metrics Strip */}
        <div className="grid grid-cols-3 gap-2">
          {cfg.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-md border border-white/10 bg-[#0B1220]/70 px-2.5 py-2"
            >
              <p className="text-[11px] font-medium tracking-wider text-[#E2E8F0]/55 uppercase">
                {metric.label}
              </p>
              <p className="font-heading mt-0.5 truncate text-[11px] font-bold text-white sm:text-xs">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Mini Bar Chart for visual rhythm on detailed view */}
        {!isCompact && (
          <div className="rounded-md border border-white/10 bg-[#101A2E] p-4">
            <div className="mb-3 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#E2E8F0]/65 uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#FFFFFF]" />
                Representative Operational Rhythm
              </span>
              <span className="text-[#E2E8F0]/45">Illustrative Layout</span>
            </div>
            <div className="flex h-20 items-end gap-2">
              {cfg.barSeries.map((height, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-16 w-full items-end rounded-sm bg-white/5 p-0.5">
                    <div
                      className={`w-full rounded-sm ${
                        idx === cfg.barSeries.length - 1
                          ? "bg-[#FFFFFF]"
                          : "bg-[#9A4E00]"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-[11px] text-[#E2E8F0]/45">
                    P{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Structured Table */}
        <div className="overflow-hidden rounded-md border border-white/10 bg-[#101A2E]">
          <div className="grid grid-cols-12 border-b border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#E2E8F0]/55 uppercase">
            <span className="col-span-5">{cfg.columns[0]}</span>
            <span className="col-span-4">{cfg.columns[1]}</span>
            <span className="col-span-3 text-right">{cfg.columns[2]}</span>
          </div>
          {(isCompact ? cfg.rows.slice(0, 3) : cfg.rows).map((row) => (
            <div
              key={row.col1}
              className="grid grid-cols-12 items-center border-b border-white/5 px-3 py-2 text-[11px] last:border-none sm:text-[11px]"
            >
              <span className="col-span-5 flex items-center gap-1.5 truncate font-medium text-white">
                {row.accent ? (
                  <CheckCircle2 className="h-3 w-3 shrink-0 text-[#FFFFFF]" />
                ) : (
                  <Clock className="h-3 w-3 shrink-0 text-[#FFE0B8]" />
                )}
                <span className="truncate">{row.col1}</span>
              </span>
              <span className="col-span-4 truncate text-[#E2E8F0]/70">
                {row.col2}
              </span>
              <span className="col-span-3 truncate text-right font-semibold text-[#FFFFFF]">
                {row.col3}
              </span>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#E2E8F0]/55">
          <span className="inline-flex items-center gap-1.5 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#FFE0B8]" />
            <span className="truncate">{cfg.footerNote}</span>
          </span>
          {!isCompact && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[#E2E8F0]/45">
              Demo UI <ArrowRight className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
