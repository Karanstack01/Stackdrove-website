"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Briefcase, FileText, RotateCcw, Users, Workflow } from "lucide-react";
import {
  HeroOperationsPreview,
  type ModuleKey,
} from "@/components/previews/HeroOperationsPreview";

interface MacBookWorkspaceStageProps {
  activeModule: ModuleKey;
  onModuleChange: (next: ModuleKey) => void;
}

const KEY_ROWS = [14, 14, 13, 12, 11] as const;

type MiniRange = "7D" | "30D" | "90D";
type MiniStage = "Intake" | "Qualified" | "Proposal" | "Won";
const MINI_STAGES: MiniStage[] = ["Intake", "Qualified", "Proposal", "Won"];

const MOBILE_TABS: { key: ModuleKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "crm", label: "CRM" },
  { key: "hrms", label: "HRMS" },
  { key: "invoice", label: "Billing" },
  { key: "workflow", label: "Auto" },
];

const MINI_RANGE_BARS: Record<MiniRange, { label: string; h: string }[]> = {
  "7D": [
    { label: "CRM", h: "52%" },
    { label: "HR", h: "70%" },
    { label: "Task", h: "44%" },
    { label: "Bill", h: "62%" },
    { label: "MIS", h: "78%" },
  ],
  "30D": [
    { label: "CRM", h: "64%" },
    { label: "HR", h: "80%" },
    { label: "Task", h: "54%" },
    { label: "Bill", h: "72%" },
    { label: "MIS", h: "92%" },
  ],
  "90D": [
    { label: "CRM", h: "76%" },
    { label: "HR", h: "88%" },
    { label: "Task", h: "68%" },
    { label: "Bill", h: "82%" },
    { label: "MIS", h: "98%" },
  ],
};

const INIT_DEALS: { id: string; name: string; stage: MiniStage }[] = [
  { id: "d1", name: "Account A", stage: "Qualified" },
  { id: "d2", name: "Account B", stage: "Proposal" },
  { id: "d3", name: "Account C", stage: "Intake" },
];

const INIT_HR: { id: string; name: string; type: string; state: "Pending" | "Approved" }[] = [
  { id: "h1", name: "Member A", type: "Annual Leave", state: "Pending" },
  { id: "h2", name: "Member B", type: "Travel Req", state: "Pending" },
];

const INIT_BILLS: { id: string; name: string; due: string; paid: boolean }[] = [
  { id: "i1", name: "Invoice 01", due: "3d left", paid: false },
  { id: "i2", name: "Invoice 02", due: "Overdue", paid: false },
  { id: "i3", name: "Invoice 03", due: "Settled", paid: true },
];

const INIT_RULES: { id: string; name: string; on: boolean }[] = [
  { id: "r1", name: "Invoice Reminder", on: true },
  { id: "r2", name: "Lead Auto-Assign", on: true },
  { id: "r3", name: "Leave Escalation", on: true },
];

/**
 * Scroll-driven single-piece MacBook Pro clamshell:
 * - Zero external Open/Close or Expand buttons — ALL functionality works live inside the MacBook.
 * - True 16:10 Retina proportions on EVERY viewport (320px -> 4K).
 * - Desktop (`lg+`) runs the scroll-driven 3D hinge flip + SD logo boot sequence.
 */
export function MacBookWorkspaceStage({
  activeModule,
  onModuleChange,
}: MacBookWorkspaceStageProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const lidFlapRef = useRef<HTMLDivElement | null>(null);
  const spillRef = useRef<HTMLDivElement | null>(null);
  const dashLayerRef = useRef<HTMLDivElement | null>(null);
  const logoLayerRef = useRef<HTMLDivElement | null>(null);
  const bootBarRef = useRef<HTMLDivElement | null>(null);

  // Live self-contained state for compact phone MacBook screen (< sm)
  const [miniRange, setMiniRange] = useState<MiniRange>("30D");
  const [miniBar, setMiniBar] = useState<string>("MIS");
  const [miniDeals, setMiniDeals] = useState(INIT_DEALS);
  const [miniHr, setMiniHr] = useState(INIT_HR);
  const [miniBills, setMiniBills] = useState(INIT_BILLS);
  const [miniRules, setMiniRules] = useState(INIT_RULES);

  const resetMini = () => {
    setMiniRange("30D");
    setMiniBar("MIS");
    setMiniDeals(INIT_DEALS);
    setMiniHr(INIT_HR);
    setMiniBills(INIT_BILLS);
    setMiniRules(INIT_RULES);
  };

  const openDeals = miniDeals.filter((d) => d.stage !== "Won").length;
  const pendingHr = miniHr.filter((h) => h.state === "Pending").length;
  const openBills = miniBills.filter((b) => !b.paid).length;
  const rulesOn = miniRules.filter((r) => r.on).length;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lastProgress = -1;

    // Direct GPU transform & opacity updates via refs -> ZERO React re-renders during scroll!
    const applyFrame = (p: number, desktop: boolean) => {
      const lidT = desktop ? Math.min(1, Math.max(0, p / 0.56)) : Math.min(1, Math.max(0, p));
      const lidEased = 1 - Math.pow(1 - lidT, 3);
      // Mobile/tablet gets a crisp gentle tilt-up (-18deg -> 0deg); desktop gets full clamshell (-84deg -> 0deg)
      const lidAngleDeg = desktop ? -84 * (1 - lidEased) : -18 * (1 - lidEased);

      const logoIn = desktop ? Math.min(1, Math.max(0, (p - 0.36) / 0.2)) : 0;
      const logoOut = desktop ? Math.min(1, Math.max(0, (p - 0.62) / 0.16)) : 1;
      const logoOpacity = Math.max(0, logoIn * (1 - logoOut));

      const dashT = desktop ? Math.min(1, Math.max(0, (p - 0.62) / 0.28)) : 1;
      const dashEased = desktop ? 1 - Math.pow(1 - dashT, 2.2) : 1;

      if (lidFlapRef.current) {
        lidFlapRef.current.style.transform = desktop
          ? `rotateX(${lidAngleDeg.toFixed(2)}deg)`
          : `rotateX(${lidAngleDeg.toFixed(2)}deg) scale(${(0.95 + 0.05 * lidEased).toFixed(4)})`;
      }
      if (haloRef.current) {
        haloRef.current.style.opacity = (0.25 + lidEased * 0.5).toFixed(3);
      }
      if (spillRef.current) {
        spillRef.current.style.opacity = Math.min(0.75, lidEased * 0.75).toFixed(3);
      }
      if (dashLayerRef.current) {
        dashLayerRef.current.style.opacity = dashEased.toFixed(3);
        dashLayerRef.current.style.transform = `scale(${(0.985 + dashEased * 0.015).toFixed(4)})`;
        dashLayerRef.current.style.pointerEvents = dashT > 0.5 ? "auto" : "none";
      }
      if (logoLayerRef.current) {
        logoLayerRef.current.style.opacity = logoOpacity.toFixed(3);
        logoLayerRef.current.style.visibility = logoOpacity > 0.01 ? "visible" : "hidden";
      }
      if (bootBarRef.current) {
        bootBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0.08, (p - 0.36) / 0.34)).toFixed(3)})`;
      }
    };

    if (reduced) {
      applyFrame(1, mq.matches);
      return;
    }

    let rafId = 0;
    const measure = () => {
      if (document.hidden) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const desktop = mq.matches;
      const raw = !desktop
        ? (vh * 0.9 - rect.top) / (vh * 0.35)
        : (vh * 0.62 - rect.top) / (vh * 0.48);
      const next = Math.min(1, Math.max(0, raw));
      if (Math.abs(next - lastProgress) < 0.002) return;
      lastProgress = next;
      applyFrame(next, desktop);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    const onMq = () => {
      lastProgress = -1;
      measure();
    };

    applyFrame(mq.matches ? 0 : 1, mq.matches);
    measure();
    mq.addEventListener("change", onMq);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onMq, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onMq);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onMq);
    };
  }, []);

  return (
    <div
      id="live-workspace"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[960px] scroll-mt-24 pt-1"
    >
      <div className="sd-mac-scroll-scene relative mx-auto w-full">
        {/* Soft studio catchlight halo behind right edge (pure radial-gradient, zero live blur cost) */}
        <div
          ref={haloRef}
          aria-hidden="true"
          style={{
            opacity: 0.45,
            background:
              "radial-gradient(circle, rgba(234, 88, 12, 0.24) 0%, rgba(234, 88, 12, 0.08) 42%, transparent 72%)",
          }}
          className="pointer-events-none absolute -right-12 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full sm:h-[520px] sm:w-[520px]"
        />

        {/* ONE UNIFIED MACBOOK CHASSIS — lid is physically hinged to the top edge of the keyboard deck */}
        <div className="relative mx-auto w-full max-w-[920px]">
          {/* HINGED LID — transform-origin locked at exact bottom seam meeting the deck */}
          <div className="sd-mac-hinge-outer relative z-20 mx-auto w-[96%]">
            <div
              ref={lidFlapRef}
              className="sd-mac-hinge-flap relative w-full"
              style={{
                transform: "rotateX(0deg)",
              }}
            >
              {/* INNER FACE: Authentic Notched MacBook Pro Liquid Retina Display */}
              <div className="sd-mac-face-screen relative overflow-hidden rounded-t-[12px] rounded-b-[3px] border border-[#3E3B37]/80 bg-[#09090A] p-[4px] pb-[5px] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.22)] sm:rounded-t-[20px] sm:rounded-b-[4px] sm:p-[8px] sm:pb-[8px]">
                {/* Right-rim warm specular catchlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#FDBA74]/50 to-transparent"
                />

                {/* TRUE 16:10 MacBook Pro Retina Glass on EVERY viewport (never turns portrait!) */}
                <div className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-[6px] bg-[#080706] sm:rounded-[9px] lg:aspect-auto lg:h-[468px]">
                  {/* macOS Top Menu Bar + Authentic Centered Hardware Notch */}
                  <div
                    aria-hidden="true"
                    className="relative flex h-[16px] shrink-0 items-center justify-between bg-[#141312] px-2.5 text-[9px] font-medium text-[#E7E5E4]/85 sm:h-[26px] sm:px-3.5 sm:text-[11px]"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-heading font-semibold text-white">SD</span>
                      <span className="hidden sm:inline opacity-80">Operations</span>
                      <span className="hidden md:inline opacity-60">Workflows</span>
                    </div>

                    {/* REAL MacBook Pro Hardware Notch cutting down into menu bar */}
                    <div className="absolute left-1/2 top-0 z-20 flex h-[12px] w-[58px] -translate-x-1/2 items-center justify-center gap-1.5 rounded-b-[7px] bg-[#09090A] shadow-[0_1px_0_rgba(255,255,255,0.06)] sm:h-[22px] sm:w-[132px] sm:gap-2 sm:rounded-b-[12px]">
                      <span className="h-1 w-1 rounded-full bg-[#1F2430] ring-1 ring-white/10 sm:h-1.5 sm:w-1.5" />
                      <span className="h-1 w-1 rounded-full bg-[#22C55E] shadow-[0_0_5px_#22C55E]" />
                    </div>

                    <div className="flex items-center gap-1.5 opacity-85">
                      <span className="hidden sm:inline">Live</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                    </div>
                  </div>

                  {/* Viewport hosting Mobile Landscape Mini-OS (< sm) OR Full Interactive Workspace (sm+) */}
                  <div className="relative min-h-0 flex-1 bg-[#080706]">
                    {/* PHONE LANDSCAPE 16:10 MACBOOK DISPLAY (< 640px) — 100% live interactive inside the MacBook */}
                    <div className="flex h-full flex-col bg-[var(--sd-surface)] text-[var(--sd-text)] sm:hidden">
                      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--sd-border-strong)] bg-[var(--sd-workspace-bar)] px-2.5 py-1">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--sd-border-strong)]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-brand/50" />
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                          <span className="ml-1 font-heading text-[10px] font-semibold text-[var(--sd-text)]">
                            SD Ops
                          </span>
                          <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-brand-soft px-1.5 py-[1px] text-[8px] font-semibold text-brand-text">
                            <span className="sd-pulse h-1 w-1 rounded-full bg-brand" />
                            Live
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={resetMini}
                          aria-label="Reset sample data"
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface)] px-2 py-0.5 text-[9px] font-semibold text-[var(--sd-muted)] transition-colors hover:border-brand/50 hover:text-brand-text"
                        >
                          <RotateCcw className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>Reset</span>
                        </button>
                      </div>

                      <div className="flex shrink-0 gap-1 overflow-x-auto border-b border-[var(--sd-border)] bg-[var(--sd-workspace-rail)] px-2 py-1 no-scrollbar">
                        {MOBILE_TABS.map((t) => {
                          const on = activeModule === t.key;
                          const count =
                            t.key === "crm"
                              ? openDeals
                              : t.key === "hrms"
                              ? pendingHr
                              : t.key === "invoice"
                              ? openBills
                              : t.key === "workflow"
                              ? rulesOn
                              : null;
                          return (
                            <button
                              key={t.key}
                              type="button"
                              onClick={() => onModuleChange(t.key)}
                              className={`inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[9.5px] font-semibold transition-colors ${
                                on
                                  ? "bg-brand text-brand-ink"
                                  : "text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                              }`}
                            >
                              <span>{t.label}</span>
                              {count !== null && (
                                <span
                                  className={`font-code rounded px-1 py-[0.5px] text-[8px] leading-none ${
                                    on
                                      ? "bg-white/25 text-white"
                                      : "bg-[var(--sd-surface)] text-[var(--sd-muted)]"
                                  }`}
                                >
                                  {count}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 no-scrollbar">
                        {activeModule === "overview" && (
                          <div className="grid h-full grid-cols-12 gap-1.5">
                            <div className="col-span-6 grid grid-cols-2 gap-1.5">
                              {[
                                { k: "Deals", v: `${openDeals}`, sub: "active", icon: Briefcase, target: "crm" as ModuleKey },
                                { k: "HR", v: `${pendingHr}`, sub: "pending", icon: Users, target: "hrms" as ModuleKey },
                                { k: "Bills", v: `${openBills}`, sub: "open", icon: FileText, target: "invoice" as ModuleKey },
                                { k: "Rules", v: `${rulesOn}/${miniRules.length}`, sub: "ON", icon: Workflow, target: "workflow" as ModuleKey },
                              ].map((tile) => {
                                const Icon = tile.icon;
                                return (
                                  <button
                                    key={tile.k}
                                    type="button"
                                    onClick={() => onModuleChange(tile.target)}
                                    className="flex flex-col justify-between rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-1.5 text-left transition-colors active:border-brand/50"
                                  >
                                    <div className="flex w-full items-center justify-between gap-1">
                                      <span className="text-[8.5px] font-medium text-[var(--sd-muted)]">
                                        {tile.k}
                                      </span>
                                      <Icon className="h-2.5 w-2.5 shrink-0 text-brand-text/85" aria-hidden="true" />
                                    </div>
                                    <div className="flex items-baseline gap-1">
                                      <span className="font-heading text-xs font-semibold leading-none text-[var(--sd-text)]">
                                        {tile.v}
                                      </span>
                                      <span className="truncate text-[7.5px] text-[var(--sd-muted)]">
                                        {tile.sub}
                                      </span>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>

                            <div className="col-span-6 flex flex-col justify-between rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-1.5">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[8.5px] font-semibold text-[var(--sd-text)]">
                                  Rhythm · <span className="text-brand-text">{miniBar}</span>
                                </span>
                                <div className="flex items-center gap-0.5">
                                  {(["7D", "30D", "90D"] as const).map((r) => (
                                    <button
                                      key={r}
                                      type="button"
                                      onClick={() => setMiniRange(r)}
                                      className={`rounded px-1 py-[1px] text-[7.5px] font-semibold leading-none ${
                                        miniRange === r
                                          ? "bg-brand text-brand-ink"
                                          : "text-[var(--sd-muted)]"
                                      }`}
                                    >
                                      {r}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              <div className="mt-1 flex flex-1 items-end gap-1">
                                {MINI_RANGE_BARS[miniRange].map((bar) => {
                                  const selected = miniBar === bar.label;
                                  return (
                                    <button
                                      key={bar.label}
                                      type="button"
                                      onClick={() => setMiniBar(bar.label)}
                                      aria-label={`${bar.label} ${bar.h}`}
                                      className="flex h-full flex-1 flex-col items-center justify-end gap-0.5"
                                    >
                                      <span className="flex h-full w-full items-end overflow-hidden rounded-[3px]">
                                        <span
                                          style={{
                                            transform: `scaleY(${parseInt(bar.h, 10) / 100})`,
                                          }}
                                          className={`h-full w-full origin-bottom rounded-[3px] transition-[transform,background-color] duration-200 ${
                                            selected
                                              ? "bg-brand"
                                              : "bg-[var(--sd-muted)]/35"
                                          }`}
                                        />
                                      </span>
                                      <span
                                        className={`text-[6.5px] leading-none ${
                                          selected
                                            ? "font-semibold text-brand-text"
                                            : "text-[var(--sd-muted)]"
                                        }`}
                                      >
                                        {bar.label}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}

                        {activeModule === "crm" && (
                          <div className="space-y-1.5">
                            {miniDeals.map((d) => {
                              const idx = MINI_STAGES.indexOf(d.stage);
                              const nextStage = MINI_STAGES[(idx + 1) % MINI_STAGES.length];
                              return (
                                <div
                                  key={d.id}
                                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2 py-1.5"
                                >
                                  <div className="min-w-0">
                                    <p className="truncate text-[10px] font-semibold text-[var(--sd-text)]">
                                      {d.name}
                                    </p>
                                    <p className="text-[9px] text-[var(--sd-muted)]">{d.stage}</p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMiniDeals((prev) =>
                                        prev.map((row) =>
                                          row.id === d.id ? { ...row, stage: nextStage } : row
                                        )
                                      )
                                    }
                                    className="shrink-0 rounded-md bg-brand px-2 py-0.5 text-[9px] font-semibold text-brand-ink"
                                  >
                                    {d.stage === "Won" ? "Reset" : "Advance"}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        {activeModule === "hrms" && (
                          <div className="space-y-1.5">
                            {miniHr.map((h) => (
                              <div
                                key={h.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2 py-1.5"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-[10px] font-semibold text-[var(--sd-text)]">
                                    {h.name} · {h.type}
                                  </p>
                                  <p className="text-[9px] text-[var(--sd-muted)]">{h.state}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMiniHr((prev) =>
                                      prev.map((row) =>
                                        row.id === h.id
                                          ? {
                                              ...row,
                                              state:
                                                row.state === "Pending" ? "Approved" : "Pending",
                                            }
                                          : row
                                      )
                                    )
                                  }
                                  className={`shrink-0 rounded-md px-2 py-0.5 text-[9px] font-semibold ${
                                    h.state === "Pending"
                                      ? "bg-brand text-brand-ink"
                                      : "border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-muted)]"
                                  }`}
                                >
                                  {h.state === "Pending" ? "Approve" : "Approved"}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeModule === "invoice" && (
                          <div className="space-y-1.5">
                            {miniBills.map((b) => (
                              <div
                                key={b.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2 py-1.5"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-[10px] font-semibold text-[var(--sd-text)]">
                                    {b.name}
                                  </p>
                                  <p className="text-[9px] text-[var(--sd-muted)]">
                                    {b.paid ? "Settled" : b.due}
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMiniBills((prev) =>
                                      prev.map((row) =>
                                        row.id === b.id ? { ...row, paid: !row.paid } : row
                                      )
                                    )
                                  }
                                  className={`shrink-0 rounded-md px-2 py-0.5 text-[9px] font-semibold ${
                                    b.paid
                                      ? "border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-muted)]"
                                      : "bg-brand text-brand-ink"
                                  }`}
                                >
                                  {b.paid ? "Paid" : "Mark Paid"}
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeModule === "workflow" && (
                          <div className="space-y-1.5">
                            {miniRules.map((r) => (
                              <div
                                key={r.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2 py-1.5"
                              >
                                <span className="truncate text-[10px] font-semibold text-[var(--sd-text)]">
                                  {r.name}
                                </span>
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={r.on}
                                  onClick={() =>
                                    setMiniRules((prev) =>
                                      prev.map((row) =>
                                        row.id === r.id ? { ...row, on: !row.on } : row
                                      )
                                    )
                                  }
                                  className={`relative inline-flex h-4.5 w-8 shrink-0 items-center rounded-full border transition-colors ${
                                    r.on
                                      ? "border-brand bg-brand"
                                      : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]"
                                  }`}
                                >
                                  <span
                                    className={`h-3 w-3 rounded-full shadow transition-transform ${
                                      r.on
                                        ? "translate-x-4 bg-white"
                                        : "translate-x-0.5 bg-[var(--sd-muted)]"
                                    }`}
                                  />
                                  <span className="sr-only">Toggle {r.name}</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* TABLET & DESKTOP FULL INTERACTIVE WORKSPACE (sm+) */}
                    <div
                      ref={dashLayerRef}
                      className="hidden h-full sm:block"
                      style={{
                        opacity: 1,
                        transform: "scale(1)",
                      }}
                    >
                      <HeroOperationsPreview
                        embedded
                        activeModule={activeModule}
                        onModuleChange={onModuleChange}
                      />
                    </div>

                    {/* LAYER 2: StackDrove Logo Boot Screen (always mounted, GPU opacity toggled via ref) */}
                    <div
                      ref={logoLayerRef}
                      aria-hidden="true"
                      style={{ opacity: 0, visibility: "hidden" }}
                      className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#0B0A09]"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#EA580C]/45 bg-[#161311] shadow-[0_0_48px_-8px_rgba(234,88,12,0.65)] sm:h-20 sm:w-20">
                        <Image
                          src="/brand/sd-symbol-light.png"
                          alt=""
                          width={52}
                          height={52}
                          unoptimized
                          className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                        />
                      </div>
                      <span className="font-heading text-xs font-medium text-[#F7F5F2]/90">
                        Stackdrove
                      </span>
                      <div className="h-[3px] w-36 overflow-hidden rounded-full bg-white/15 sm:w-44">
                        <div
                          ref={bootBarRef}
                          className="h-full origin-left rounded-full bg-[#EA580C]"
                          style={{
                            transform: "scaleX(0.08)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* OUTER FACE (BACK OF LID): Solid Midnight anodized aluminum shell seen while closed/opening */}
              <div
                aria-hidden="true"
                className="sd-mac-face-lid-back absolute inset-0 flex items-center justify-center overflow-hidden rounded-[20px] border border-[#3E4554]/55 bg-gradient-to-br from-[#232936] via-[#171B24] to-[#0E1117] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.16),inset_-2px_0_0_rgba(251,146,60,0.45)] sm:rounded-[24px]"
              >
                <div className="flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                  <Image
                    src="/brand/sd-symbol-light.png"
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    className="h-14 w-14 object-contain opacity-30 sm:h-20 sm:w-20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PERMANENTLY ATTACHED KEYBOARD DECK BASE — anchored right on the hinge seam */}
          <div aria-hidden="true" className="relative z-10 mx-auto -mt-[2px] w-full">
            {/* Solid Hinge Cylinder physically joining lid to base */}
            <div className="mx-auto h-[6px] w-[78%] rounded-b-[3px] bg-gradient-to-b from-[#070708] via-[#1B1D22] to-[#0B0C0E] shadow-[0_2px_6px_rgba(0,0,0,0.5)] sm:h-[7px]" />

            {/* Perspective wider-at-front trapezoid aluminum unibody keyboard deck — visible on ALL screen sizes */}
            <div className="sd-mac-deck-perspective relative block h-[32px] sm:h-[78px] lg:h-[94px]">
              <div className="sd-mac-deck-plane absolute inset-x-0 top-0 mx-auto h-[46px] w-[96%] overflow-hidden rounded-b-[12px] border-x border-b border-black/25 bg-gradient-to-b from-[#2B2D33] via-[#3A3D45] to-[#23252A] px-3 pb-1.5 pt-1 shadow-[inset_0_2px_6px_rgba(0,0,0,0.45),inset_0_-1px_0_rgba(255,255,255,0.22)] sm:h-[112px] sm:rounded-b-[16px] sm:px-6 sm:pb-2.5 sm:pt-2 lg:h-[136px] lg:px-8">
                {/* Warm amber screen light spilling dynamically onto keyboard */}
                <div
                  ref={spillRef}
                  style={{ opacity: 0.75 }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_85%_at_50%_18%,rgba(251,146,60,0.34),transparent_72%)]"
                />

                {/* Edge-to-edge Magic Keyboard well */}
                <div className="relative z-10 mx-auto flex h-[56%] w-full flex-col justify-between gap-[1.5px] rounded-[4px] bg-[#16171A]/90 p-[2px] shadow-[inset_0_1px_3px_rgba(0,0,0,0.75)] sm:gap-[3px] sm:rounded-[7px] sm:p-[5px]">
                  {KEY_ROWS.map((count, rIdx) => (
                    <div key={rIdx} className="flex flex-1 gap-[1.5px] sm:gap-[3px]">
                      {Array.from({ length: count }).map((_, kIdx) => (
                        <span
                          key={kIdx}
                          className="flex-1 rounded-[1.5px] bg-[#2C2F36]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] sm:rounded-[2.5px]"
                        />
                      ))}
                    </div>
                  ))}
                  <div className="flex flex-1 gap-[1.5px] sm:gap-[3px]">
                    <span className="w-[13%] rounded-[1.5px] bg-[#2C2F36]/95 sm:rounded-[2.5px]" />
                    <span className="w-[11%] rounded-[1.5px] bg-[#2C2F36]/95 sm:rounded-[2.5px]" />
                    <span className="flex-1 rounded-[1.5px] bg-[#343840] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:rounded-[2.5px]" />
                    <span className="w-[11%] rounded-[1.5px] bg-[#2C2F36]/95 sm:rounded-[2.5px]" />
                    <span className="w-[13%] rounded-[1.5px] bg-[#2C2F36]/95 sm:rounded-[2.5px]" />
                  </div>
                </div>

                {/* Centered Glass Force Touch Trackpad */}
                <div className="relative z-10 mx-auto mt-1 h-[30%] w-[36%] rounded-[4px] border border-white/10 bg-gradient-to-b from-[#2A2C32]/90 to-[#33363D]/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] sm:mt-2.5 sm:h-[33%] sm:rounded-[8px]" />
              </div>
            </div>

            {/* Machined Front Lip with Thumb Notch */}
            <div className="relative z-10 mx-auto -mt-[2px] h-[10px] w-full rounded-b-[14px] border-x border-b border-black/35 bg-gradient-to-b from-[#454851] via-[#26282E] to-[#111216] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] sm:h-[12px] sm:w-[99%] sm:rounded-b-[16px]">
              <div className="mx-auto h-[4px] w-20 rounded-b-md bg-gradient-to-b from-[#0A0A0C] to-[#23252A] sm:h-[5px] sm:w-28" />
            </div>
          </div>

          {/* Grounded ambient desk shadow (pure radial-gradient, zero live blur-2xl repaint) */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 0, 0, 0.34) 0%, rgba(0, 0, 0, 0.14) 48%, transparent 78%)",
            }}
            className="pointer-events-none mx-auto -mt-1 h-7 w-[90%] sm:h-9"
          />
        </div>
      </div>
    </div>
  );
}
