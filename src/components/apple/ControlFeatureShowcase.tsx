"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Compass,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { SectionArtwork } from "@/components/ui/SectionArtwork";
import { SITE_CONFIG } from "@/lib/site-config";

const FEATURES = [
  {
    id: "awareness",
    icon: Activity,
    title: "Continuous operational awareness",
    description:
      "Maintain one live view of leads, approvals, receivables, and execution without spreadsheet consolidation.",
  },
  {
    id: "decision-views",
    icon: Compass,
    title: "Decision-first MIS views",
    description:
      "See operations through the lens of action—pipeline bottlenecks, pending sign-offs, and overdue follow-ups.",
  },
  {
    id: "shared-context",
    icon: Layers,
    title: "Shared operational context",
    description:
      "Records, handoffs, reminders, and status updates live inside one connected system your whole team shares.",
  },
  {
    id: "scales-cleanly",
    icon: ShieldCheck,
    title: "Structure that scales cleanly",
    description:
      "Clear ownership, role-scoped permissions, validation rules, and audit trails built for growing teams.",
  },
] as const;

const PILLARS = [
  { label: "Built for real operations", note: "Fixes the workflow before writing code" },
  { label: "Adapts as volume grows", note: "Modular architecture you can expand" },
] as const;

export function ControlFeatureShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;
    const measure = () => {
      const pivot = window.innerHeight * 0.56;
      let current = 0;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= pivot) current = idx;
      });
      setActiveIdx(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const pillarIdx = activeIdx >= 2 ? 1 : 0;

  return (
    <section className="relative overflow-x-clip border-b border-line bg-canvas/45 py-24 sm:py-32">
      <SectionArtwork variant="architecture" opacity="balanced" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-10">
        {/* Left Sticky Column */}
        <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="font-heading text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Run complex operations without the guesswork
          </h2>

          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted">
            StackDrove aligns workflows, data hygiene, and live reporting so
            teams stay coordinated and accountable as volume grows.
          </p>

          <div className="mt-8 space-y-4 border-t border-line pt-6">
            {PILLARS.map((pillar, i) => {
              const active = pillarIdx === i;
              return (
                <div
                  key={pillar.label}
                  className={`transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <p className="font-heading text-sm font-semibold text-ink">
                    {pillar.label}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{pillar.note}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Stacked Scroll-Activated Monochrome Cards */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            const isFocus = idx <= activeIdx;
            const isCurrent = idx === activeIdx;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`rounded-2xl border p-6 transition-[opacity,background-color,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-7 ${
                  isCurrent
                    ? "border-line-strong bg-surface opacity-100"
                    : isFocus
                    ? "border-line bg-surface-2 opacity-95"
                    : "border-line bg-surface-2 opacity-60"
                }`}
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                      isCurrent
                        ? "border-brand bg-brand text-brand-ink"
                        : "border-line-strong bg-surface text-ink"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-semibold leading-snug text-ink sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <DiscoveryCallTrigger
            sourceLabel="Control Showcase — Discuss Your System"
            className="focus-royal group flex w-full items-center justify-between gap-4 rounded-2xl border border-brand bg-brand px-6 py-4 text-left text-brand-ink transition-colors duration-200 hover:bg-brand-hover"
          >
            <span className="font-heading text-sm font-semibold sm:text-base">
              {SITE_CONFIG.primaryCtaLabel}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </DiscoveryCallTrigger>
        </div>
      </div>
    </section>
  );
}
