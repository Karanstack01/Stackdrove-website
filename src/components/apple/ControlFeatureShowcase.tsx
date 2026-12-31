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
import { WordMaskReveal } from "@/components/motion/MotionPrimitives";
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
      if (document.hidden) return;
      const pivot = window.innerHeight * 0.56;
      let current = 0;
      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        if (el.getBoundingClientRect().top <= pivot) current = idx;
      });
      setActiveIdx((prev) => (prev === current ? prev : current));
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
    <section className="relative flex flex-col justify-center overflow-x-clip border-b border-line bg-canvas pt-24 pb-20 sm:pt-28 sm:pb-28 md:min-h-[100svh] lg:pb-32">
      <SectionArtwork variant="architecture" opacity="balanced" />
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-10">
        {/* Left Sticky Column (only sticks when viewport height comfortably accommodates it) */}
        <div className="min-w-0 lg:col-span-5 [@media(min-width:1024px)_and_(min-height:680px)]:sticky [@media(min-width:1024px)_and_(min-height:680px)]:top-28 [@media(min-width:1024px)_and_(min-height:680px)]:pb-6">
          <h2 className="sd-heading-section text-ink">
            <WordMaskReveal text="Run complex operations without the guesswork" />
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
                  <p className="font-heading text-sm font-medium text-ink">
                    {pillar.label}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{pillar.note}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-7 hidden lg:block">
            <DiscoveryCallTrigger
              sourceLabel="Control Showcase — Discuss Your System"
              className="focus-royal group inline-flex min-h-[48px] items-center justify-between gap-4 rounded-lg bg-brand px-6 py-3.5 text-left text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-150 hover:bg-brand-hover"
            >
              <span className="font-heading text-sm font-medium sm:text-base">
                {SITE_CONFIG.primaryCtaLabel}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </DiscoveryCallTrigger>
          </div>
        </div>

        {/* 5. Stacking Panels — cards glide up & stack cleanly on tall desktops, always showing full card 04 */}
        <div className="min-w-0 space-y-5 pb-6 lg:col-span-7 lg:space-y-6 lg:pb-10">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            const isCurrent = idx === activeIdx;
            const stickyTop = 96 + idx * 14;
            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setActiveIdx(idx);
                  }
                }}
                style={{ top: `${stickyTop}px`, zIndex: idx + 1 }}
                className={`sd-glow-edge bg-surface p-6 shadow-[var(--sd-shadow-card)] transition-[border-color] duration-200 sm:p-7 [@media(min-width:1024px)_and_(min-height:680px)]:sticky ${
                  isCurrent ? "border-brand/35" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                        isCurrent
                          ? "bg-brand text-brand-ink"
                          : "bg-surface-2 text-ink"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-medium leading-snug text-ink sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span className="font-code shrink-0 text-xs font-medium text-muted">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            );
          })}

          <div className="pt-2 lg:hidden">
            <DiscoveryCallTrigger
              sourceLabel="Control Showcase — Discuss Your System"
              className="focus-royal group inline-flex min-h-[48px] w-full items-center justify-between gap-4 rounded-lg bg-brand px-6 py-3.5 text-left text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-150 hover:bg-brand-hover sm:w-auto sm:min-w-[260px]"
            >
              <span className="font-heading text-sm font-medium sm:text-base">
                {SITE_CONFIG.primaryCtaLabel}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </DiscoveryCallTrigger>
          </div>
        </div>
      </div>
    </section>
  );
}
