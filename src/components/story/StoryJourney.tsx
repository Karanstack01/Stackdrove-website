"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Database,
  FileSpreadsheet,
  Mail,
  MessageSquare,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import {
  BendingFrame,
  ColorStackFrame,
} from "@/components/motion/MotionShowcaseEffects";
import { TextDecode } from "@/components/motion/MotionPrimitives";
import { SectionArtwork } from "@/components/ui/SectionArtwork";

interface Chapter {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  highlights: string[];
  linkLabel: string;
  linkHref: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "chapter-01",
    number: "01",
    eyebrow: "Chapter One · The Friction",
    title: "Growth starts breaking spreadsheets long before teams admit it",
    body: "Leads sit in one sheet, follow-ups live in WhatsApp threads, leave requests travel through email, and leadership waits days for a single clean update.",
    highlights: [
      "Duplicate records across separate files",
      "Manual reminders & forgotten follow-ups",
      "No clear ownership when work stalls",
    ],
    linkLabel: "Read why this happens",
    linkHref: "/insights/signs-your-business-has-outgrown-spreadsheets",
  },
  {
    id: "chapter-02",
    number: "02",
    eyebrow: "Chapter Two · The Blueprint",
    title: "We fix the process first—before writing a single line of code",
    body: "Automating a broken workflow only creates faster chaos. StackDrove maps real stages, removes redundant handoffs, and models one clean source of truth.",
    highlights: [
      "Process & bottleneck audit across roles",
      "Single structured schema & access rules",
      "Clear stage definitions & exception paths",
    ],
    linkLabel: "See our 8-stage process",
    linkHref: "/how-we-work",
  },
  {
    id: "chapter-03",
    number: "03",
    eyebrow: "Chapter Three · The Engine",
    title: "Connected workflows take over the repetitive manual chase",
    body: "Deterministic triggers route new leads, queue manager approvals, send Email & WhatsApp nudges, sync directly to Sheets/APIs, and log every action.",
    highlights: [
      "Rule-based routing & escalation triggers",
      "Email & WhatsApp Cloud API alerts",
      "Timestamped audit trails on every event",
    ],
    linkLabel: "Explore Workflow Automation",
    linkHref: "/solutions/workflow-automation",
  },
  {
    id: "chapter-04",
    number: "04",
    eyebrow: "Chapter Four · The Clarity",
    title: "Smarter systems turn daily operations into visible decisions",
    body: "Management sees sales momentum, pending approvals, receivables status, and validated MIS snapshots in real time—without asking anyone to compile a file.",
    highlights: [
      "Unified executive KPI & MIS visibility",
      "Role-scoped portals your team actually uses",
      "Modular foundation ready to scale with you",
    ],
    linkLabel: "Explore all 4 Solution Pillars",
    linkHref: "/solutions",
  },
];

function ChapterVisual({ index }: { index: number }) {
  if (index === 0) {
    // Chapter 01 — Fragmented sprawl visual
    return (
      <div className="sd-scene-in relative flex h-full min-h-[280px] flex-col justify-between p-4 sm:min-h-[336px] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--sd-text)]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
            <span>Before StackDrove · Fragmented Tools</span>
          </span>
          <span className="font-code text-xs text-[var(--sd-muted)]">
            4 disconnected sources
          </span>
        </div>

        <div className="relative my-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:my-6 sm:gap-3.5">
          {[
            { icon: FileSpreadsheet, label: "Leads_Final_v3.xlsx", note: "Outdated copy", rot: "sm:-rotate-2" },
            { icon: MessageSquare, label: "WhatsApp Chats", note: "Missed follow-up", rot: "sm:rotate-2 sm:translate-y-2" },
            { icon: Mail, label: "HR Leave Emails", note: "Buried in inbox", rot: "sm:rotate-1 sm:-translate-y-1" },
            { icon: Database, label: "Invoices_Track.csv", note: "Manual chasing", rot: "sm:-rotate-2 sm:translate-y-1" },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                style={{ animationDelay: `${i * 70}ms` }}
                className={`sd-card-drift rounded-2xl border border-dashed border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] p-3.5 shadow-sm sm:p-4 ${card.rot}`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--sd-surface-2)] text-[var(--sd-muted)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="mt-3 truncate text-xs font-semibold text-[var(--sd-text)]">
                  {card.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                  {card.note}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--sd-border)] pt-3.5 text-xs text-[var(--sd-muted)]">
          <span>Result: copy-paste delays &amp; blind spots</span>
          <span className="font-semibold text-[var(--sd-text)]">Scroll to align ↓</span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Chapter 02 — Structured Blueprint alignment
    const stages = [
      { step: "01", title: "Intake", desc: "One clean entry form & schema", icon: Compass },
      { step: "02", title: "Validate", desc: "Deduplicate & enforce rules", icon: ShieldCheck },
      { step: "03", title: "Route", desc: "Assign owner & SLA stage", icon: Workflow },
      { step: "04", title: "Report", desc: "Unified leadership view", icon: BarChart3 },
    ];
    return (
      <div className="sd-scene-in relative flex h-full min-h-[336px] flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--sd-text)]">
            <Compass className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            Process Architecture · One Clean Spine
          </span>
          <span className="font-code text-xs text-[var(--sd-muted)]">
            Stage 01 → 04
          </span>
        </div>

        <div className="relative my-6 space-y-2.5">
          {/* Animated vertical signal line */}
          <span
            aria-hidden="true"
            className="absolute left-[27px] top-6 bottom-6 w-[2px] overflow-hidden rounded-full bg-[var(--sd-border)]"
          >
            <span className="sd-flow-vertical block h-1/2 w-full bg-gradient-to-b from-transparent via-inverse to-transparent" />
          </span>

          {stages.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                style={{ animationDelay: `${i * 80}ms` }}
                className="sd-step-in relative flex items-center gap-3.5 rounded-2xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-4 py-3"
              >
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[var(--sd-text)]">
                    <span className="font-code mr-2 text-[var(--sd-muted)]">
                      {s.step}
                    </span>
                    {s.title}
                  </p>
                  <p className="text-xs text-[var(--sd-muted)]">{s.desc}</p>
                </div>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-ink " aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--sd-border)] pt-3.5 text-xs text-[var(--sd-muted)]">
          <span>Principle: simplify before automating</span>
          <span className="font-semibold text-[var(--sd-text)]">Blueprint locked</span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Chapter 03 — Automated Engine with traveling signal packets
    const nodes = [
      { label: "Trigger", detail: "Form / Date / Status" },
      { label: "Rule Engine", detail: "Zod + Logic Check" },
      { label: "Dispatch", detail: "Sheet + Email + WA" },
      { label: "Audit Log", detail: "Timestamped History" },
    ];
    return (
      <div className="sd-scene-in relative flex h-full min-h-[336px] flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--sd-text)]">
            <Workflow className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            Automation Engine · Deterministic Flow
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-2.5 py-0.5 text-xs font-medium text-[var(--sd-text)]">
            <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-inverse" />
            Active Loop
          </span>
        </div>

        <div className="relative my-6 space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {nodes.map((node, i) => (
              <div
                key={node.label}
                style={{ animationDelay: `${i * 90}ms` }}
                className="sd-step-in relative rounded-2xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-3.5 text-center"
              >
                <span className="font-code inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--sd-surface-2)] text-xs font-semibold text-[var(--sd-text)]">
                  {i + 1}
                </span>
                <p className="mt-2 text-xs font-semibold text-[var(--sd-text)]">
                  {node.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Animated horizontal data track */}
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--sd-surface-2)]">
            <span className="sd-flow-horizontal absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-inverse to-transparent" />
          </div>

          <div className="grid grid-cols-1 gap-2 text-xs min-[420px]:grid-cols-3 sm:gap-2.5">
            {[
              ["Sheets API v4", "Row appended"],
              ["WhatsApp Cloud", "Alert queued"],
              ["Owner Email", "Notified"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-3 py-2"
              >
                <p className="font-semibold text-[var(--sd-text)]">{k}</p>
                <p className="text-[var(--sd-muted)]">{v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--sd-border)] pt-3.5 text-xs text-[var(--sd-muted)]">
          <span>Zero manual chasing across handoffs</span>
          <span className="font-semibold text-[var(--sd-text)]">Auditable runs</span>
        </div>
      </div>
    );
  }

  // Chapter 04 — Executive Clarity cockpit
  const bars = [
    { label: "CRM", h: 72, accent: false },
    { label: "HRMS", h: 86, accent: false },
    { label: "Tasks", h: 68, accent: false },
    { label: "Billing", h: 90, accent: false },
    { label: "Alerts", h: 78, accent: false },
    { label: "MIS", h: 96, accent: true },
  ];
  return (
    <div className="sd-scene-in relative flex h-full min-h-[336px] flex-col justify-between p-6 sm:p-8">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--sd-text)]">
          <BarChart3 className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
          After StackDrove · Connected Clarity
        </span>
        <span className="rounded-full border border-line-strong bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-ink ">
          Single Source
        </span>
      </div>

      <div className="my-5 space-y-4">
        <div className="rounded-2xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-[var(--sd-muted)]">
            <span className="font-semibold text-[var(--sd-text)]">
              Unified Operations View
            </span>
            <span>Illustrative layout</span>
          </div>
          <div className="flex h-28 items-end gap-2.5">
            {bars.map((b, i) => (
              <div key={b.label} className="flex flex-1 flex-col items-center gap-1.5">
                <div className="flex h-24 w-full items-end rounded-md bg-[var(--sd-surface-2)]/70 p-0.5">
                  <div
                    style={{
                      height: `${b.h}%`,
                      animationDelay: `${i * 60}ms`,
                    }}
                    className={`sd-bar-grow w-full rounded-[4px] ${
                      b.accent ? "bg-inverse" : "bg-muted "
                    }`}
                  />
                </div>
                <span className="text-xs font-medium text-[var(--sd-muted)]">
                  {b.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <DiscoveryCallTrigger
            sourceLabel="Story Chapter 04 — Discuss Your System"
            className="btn-sheen shadow-royal inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
          >
            <span>Discuss Your System</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </DiscoveryCallTrigger>
          <Link
            href="/systems"
            prefetch={true}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] px-5 py-2.5 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-ink"
          >
            <span>Browse 12 Systems</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--sd-border)] pt-3.5 text-xs text-[var(--sd-muted)]">
        <span>Smarter Systems. Stronger Business.</span>
        <span className="font-semibold text-[var(--sd-text)]">Ready to scale</span>
      </div>
    </div>
  );
}

export function StoryJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll-linked spine fill & active chapter detection
  useEffect(() => {
    let rafId = 0;
    let lastRatio = -1;

    const update = () => {
      if (document.hidden) return;
      const sec = sectionRef.current;
      if (sec && progressRef.current) {
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const total = Math.max(1, rect.height - vh * 0.65);
        const ratio = Math.min(1, Math.max(0, -rect.top / total));
        if (Math.abs(ratio - lastRatio) > 0.002) {
          lastRatio = ratio;
          progressRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
        }
      }

      const pivot = window.innerHeight * 0.42;
      let current = 0;
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= pivot) current = idx;
      });
      setActiveIndex((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative overflow-x-clip border-b border-line bg-canvas py-16 sm:py-22"
    >
      <SectionArtwork variant="systems" opacity="subtle" />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Intro — left-aligned editorial */}
        <div className="max-w-3xl text-left">
          <p className="font-code text-xs font-medium tracking-[0.04em] text-brand-text">
            <TextDecode text="The StackDrove Story" replayOnHover />
          </p>
          <h2 className="sd-heading-section mt-3 text-[var(--sd-text)]">
            From manual friction to connected operational clarity
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--sd-muted)]">
            Scroll through four chapters to see how StackDrove turns scattered
            daily work into calm, scalable business systems.
          </p>
        </div>

        {/* Interactive Chapter Switcher Pills — left-aligned */}
        <div className="no-scrollbar mt-10 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CHAPTERS.map((ch, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`focus-royal inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 ${
                  active
                    ? "border-brand/50 bg-brand-soft text-ink shadow-sm"
                    : "border-[var(--sd-border)] bg-transparent text-[var(--sd-muted)] hover:border-[var(--sd-border-strong)] hover:text-[var(--sd-text)]"
                }`}
              >
                <span
                  className={`font-code text-xs font-semibold ${
                    active ? "text-brand-text" : "text-[var(--sd-muted)]"
                  }`}
                >
                  {ch.number}
                </span>
                <span>{ch.eyebrow.split("·")[1]?.trim()}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Sticky Narrative Layout */}
        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* LEFT: Scrolling Story Chapters with Live Progress Spine */}
          <div className="relative pl-5 sm:pl-7 lg:col-span-5">
            {/* Background spine line */}
            <div
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--sd-border)] sm:left-[11px]"
            >
              <div
                ref={progressRef}
                style={{ transform: "scaleY(0)" }}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-brand via-ink to-muted will-change-transform"
              />
            </div>

            <div className="space-y-12 lg:space-y-24">
              {CHAPTERS.map((ch, idx) => {
                const active = activeIndex === idx;
                return (
                  <div
                    key={ch.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    className={`relative transition-[opacity,transform] duration-400 ${
                      active
                        ? "opacity-100"
                        : "opacity-100 lg:opacity-45 lg:hover:opacity-85"
                    }`}
                  >
                    {/* Spine indicator dot */}
                    <button
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      aria-label={`Jump to ${ch.eyebrow}`}
                      className={`focus-royal absolute -left-[20px] top-1.5 h-3.5 w-3.5 rounded-full border-2 transition-[background-color,border-color,transform,box-shadow] duration-300 sm:-left-[25px] ${
                        active
                          ? "scale-125 border-brand bg-brand shadow-sm"
                          : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)]"
                      }`}
                    />

                    <p className="font-code text-xs font-semibold tracking-[0.01em] text-ink ">
                      {ch.eyebrow}
                    </p>
                    <h3 className="font-heading mt-2 text-xl font-semibold leading-snug text-[var(--sd-text)] sm:text-2xl">
                      {ch.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--sd-muted)]">
                      {ch.body}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {ch.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs font-medium text-[var(--sd-text)]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              active ? "text-ink" : "text-[var(--sd-muted)]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={ch.linkHref}
                      prefetch={true}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:text-ink"
                    >
                      <span>{ch.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {/* Mobile / Tablet inline scene visual */}
                    <div className="mt-6 overflow-hidden rounded-xl bg-[var(--sd-surface)] shadow-[var(--sd-shadow-card)] lg:hidden">
                      <ChapterVisual index={idx} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Sticky Morphing Visual Stage (Desktop lg+ with comfortable viewport height) */}
          <div className="hidden lg:col-span-7 lg:block [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-28">
            <BendingFrame maxDeg={1.8}>
              <ColorStackFrame>
                <div className="overflow-hidden rounded-xl bg-[var(--sd-surface)] shadow-[var(--sd-shadow-card)]">
                  <div className="flex items-center justify-between border-b border-[var(--sd-border)] bg-[var(--sd-surface-inset)] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--sd-border-strong)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--sd-muted)]/50" />
                      <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                      <span className="ml-2 font-heading text-xs font-medium text-[var(--sd-text)]">
                        Chapter {CHAPTERS[activeIndex]?.number} ·{" "}
                        {CHAPTERS[activeIndex]?.eyebrow.split("·")[1]?.trim()}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {CHAPTERS.map((c, idx) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => jumpToChapter(idx)}
                          aria-label={`Show chapter ${c.number}`}
                          className={`h-1.5 w-5 origin-center rounded-full transition-[transform,background-color] duration-300 ${
                            activeIndex === idx
                              ? "scale-x-100 bg-brand"
                              : "scale-x-[0.3] bg-[var(--sd-border-strong)] hover:bg-[var(--sd-muted)]"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div key={activeIndex}>
                    <ChapterVisual index={activeIndex} />
                  </div>
                </div>
              </ColorStackFrame>
            </BendingFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
