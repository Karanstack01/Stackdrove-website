"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { APPROACH_STEPS } from "@/data/company";
import { SITE_CONFIG } from "@/lib/site-config";

const STAGE_VISUALS = [
  {
    icon: Compass,
    label: "Stage 01 · Discovery",
    headline: "Map reality before writing a single line.",
    metric: "Operations Audit",
    items: [
      "Document how teams actually coordinate daily",
      "Catalog spreadsheets, chats & informal handoffs",
      "Capture leadership visibility priorities",
    ],
    progress: 20,
  },
  {
    icon: Activity,
    label: "Stage 02 · Analysis",
    headline: "Expose silent bottlenecks & redundant work.",
    metric: "Friction Map",
    items: [
      "Spot duplicate entries & delayed approval chains",
      "Flag missing ownership and follow-up leakage",
      "Separate policy problems from tool problems",
    ],
    progress: 40,
  },
  {
    icon: Layers,
    label: "Stage 03 · Engineering",
    headline: "Architect systems built for your exact workflow.",
    metric: "Custom Blueprint",
    items: [
      "Design connected CRM, HRMS, Task & MIS schemas",
      "Wire deterministic triggers, alerts & WhatsApp API",
      "Enforce clean validation and role-based permissions",
    ],
    progress: 60,
  },
  {
    icon: ShieldCheck,
    label: "Stage 04 · Implementation",
    headline: "Deploy with controls, SOPs & real adoption.",
    metric: "Controlled Rollout",
    items: [
      "Configure secure access scopes and audit trails",
      "Verify edge cases with practical testing cycles",
      "Onboard teams with concise operating documentation",
    ],
    progress: 80,
  },
  {
    icon: BarChart3,
    label: "Stage 05 · Optimization",
    headline: "Evolve calmly as volume and teams scale.",
    metric: "Live Visibility",
    items: [
      "Review KPI scorecards and exception queues weekly",
      "Eliminate emerging friction based on team feedback",
      "Expand automation steadily on clean master data",
    ],
    progress: 100,
  },
];

export function StickyScrollShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-idx"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -42% 0px",
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const current = STAGE_VISUALS[activeIndex] ?? STAGE_VISUALS[0];
  const CurrentIcon = current.icon;

  return (
    <section className="ambient-dark relative border-y border-white/10 py-24 text-white sm:py-32">
      <div
        className="pointer-events-none absolute left-10 top-1/4 h-[480px] w-[480px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(29, 29, 31, 0.24) 0%, rgba(29, 29, 31, 0.08) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#8E8E93]">
              Our Approach · Interactive Walkthrough
            </p>
            <h2 className="font-heading text-metallic-light mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              We understand the business before engineering the solution.
            </h2>
          </div>
          <p className="glass-pill-dark hanging-quote max-w-md rounded-2xl px-6 py-3.5 text-sm font-medium leading-relaxed text-[#E5E5EA]">
            &ldquo;{SITE_CONFIG.coreDifferentiator}&rdquo;
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Scrollable chapter triggers */}
          <div className="space-y-4 lg:col-span-5">
            {APPROACH_STEPS.map((item, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={item.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-idx={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full flex-col rounded-2xl border p-5 text-left transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-500 ${
                    active
                      ? "glass-panel-dark border-white/30 text-white scale-[1.015]"
                      : "border-white/8 bg-white/[0.02] text-[#8E8E93] hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-heading text-xs font-semibold tracking-[0.01em] transition-colors ${
                        active ? "text-white" : "text-[#1D1D1F]"
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 ${
                        active ? "bg-white scale-110" : "bg-white/20"
                      }`}
                    />
                  </div>
                  <h3 className="font-heading mt-3 text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-85">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Apple-style sticky frosted glass stage */}
          <div className="lg:col-span-7 [@media(min-width:1024px)_and_(min-height:700px)]:sticky [@media(min-width:1024px)_and_(min-height:700px)]:top-28">
            <div className="glass-panel-dark overflow-hidden rounded-[28px] p-6 sm:p-10">
              {/* Top stage status bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#1D1D1F]">
                    <CurrentIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#8E8E93]">
                      {current.label}
                    </p>
                    <p className="font-heading text-sm font-semibold text-white">
                      {current.metric}
                    </p>
                  </div>
                </div>
                <span className="glass-pill-dark inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  {current.progress}% Complete
                </span>
              </div>

              {/* Animated stage body */}
              <div key={activeIndex} className="sd-panel-in py-8">
                <h3 className="font-heading text-metallic-light text-2xl font-semibold leading-tight sm:text-4xl">
                  {current.headline}
                </h3>

                <ul className="mt-7 space-y-3.5">
                  {current.items.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 text-sm text-[#E5E5EA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Continuous progress rail + link */}
              <div className="border-t border-white/10 pt-6">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full w-full origin-left rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: `scaleX(${current.progress / 100})` }}
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#8E8E93]">
                    Scroll or select a step to preview the lifecycle
                  </span>
                  <Link
                    href="/how-we-work"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white hover:underline"
                  >
                    <span>See 8-Stage Methodology</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
