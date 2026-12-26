"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { LayeredGeometry } from "@/components/LayeredGeometry";
import { StatusBadge } from "@/components/StatusBadge";
import type { SolutionPillar } from "@/data/solution-pillars";
import type { SystemItem } from "@/data/systems";

interface SolutionPillarViewProps {
  pillar: SolutionPillar;
  relatedSystems: SystemItem[];
}

export function SolutionPillarView({
  pillar,
  relatedSystems,
}: SolutionPillarViewProps) {
  const [tab, setTab] = useState<"deliverables" | "use_cases">("deliverables");

  return (
    <>
      {/* Editorial Mist Hero with Layered Geometry */}
      <section className="ambient-mist relative overflow-hidden border-b border-[#242B27]/10 pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          className="geometry-grid-light pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <LayeredGeometry
          variant="hero-right"
          className="pointer-events-none absolute -right-14 top-10 hidden h-[340px] w-[340px] opacity-65 lg:block"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/solutions"
            prefetch={true}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] transition-colors hover:text-[#242B27]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Solutions</span>
          </Link>

          <div className="mt-7 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#242B27]/15 bg-white/85 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#242B27] uppercase">
              <span className="font-code text-[#263F35]">{pillar.code}</span>
              <span className="h-1 w-1 rounded-full bg-[#263F35]" />
              <span>{pillar.label}</span>
            </div>

            <h1 className="font-heading text-metallic-dark mt-5 text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:text-[54px]">
              {pillar.title}
            </h1>

            <p className="mt-4 text-lg font-medium leading-snug text-[#242B27] sm:text-xl">
              {pillar.headline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
              {pillar.summary}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <DiscoveryCallTrigger
                defaultService={pillar.ctaService}
                sourceLabel={`/solutions/${pillar.slug} — Discuss Your System`}
                className="btn-sheen shadow-slate inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#242B27] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1E293B]"
              >
                <span>Discuss Your System</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#263F35]" />
                <ArrowUpRight className="h-4 w-4 text-[#263F35]" />
              </DiscoveryCallTrigger>
              <Link
                href="/systems"
                prefetch={true}
                className="glass-pill-light inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-sm font-semibold text-[#242B27] hover:border-[#242B27]"
              >
                <span>Browse 12 Systems</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Approach */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="glass-light rounded-3xl p-7 lg:col-span-7 sm:p-8">
            <p className="font-code text-[11px] font-bold tracking-[0.16em] text-[#263F35] uppercase">
              01 // THE OPERATIONAL CHALLENGE
            </p>
            <h2 className="font-heading mt-3 text-2xl font-bold text-[#242B27] sm:text-3xl">
              {pillar.problemTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {pillar.problemBody}
            </p>
            <ul className="mt-6 space-y-2.5">
              {pillar.painPoints.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-[#242B27]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#242B27]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel-dark flex flex-col justify-between rounded-3xl p-7 text-white lg:col-span-5 sm:p-8">
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/12 text-white ring-1 ring-white/15">
                <IconResolver name={pillar.iconKey} className="h-5 w-5" />
              </span>
              <p className="font-code mt-6 text-[11px] font-bold tracking-[0.16em] text-[#263F35] uppercase">
                02 // STACKDROVE APPROACH
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#E2E8F0]">
                {pillar.approachSummary}
              </p>
            </div>
            <div className="mt-7 space-y-3 border-t border-white/12 pt-5">
              {pillar.capabilities.map((cap) => (
                <div key={cap.title} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#263F35]" />
                  <div>
                    <p className="text-xs font-bold text-white">{cap.title}</p>
                    <p className="text-xs text-[#94A3B8]">{cap.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Structured Architecture Flow Diagram */}
      <section className="ambient-light border-b border-[#242B27]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#263F35] uppercase">
            03 // DELIVERY ARCHITECTURE
          </p>
          <h2 className="font-heading text-metallic-dark mt-3 text-3xl font-extrabold sm:text-4xl">
            How we engineer it end to end
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {pillar.architectureSteps.map((st, idx) => (
              <div
                key={st.step}
                className="glass-light flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-code inline-flex h-8 w-10 items-center justify-center rounded-lg bg-[#242B27] text-xs font-bold text-[#C9EF36]">
                    {st.step}
                  </span>
                  {idx < pillar.architectureSteps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#242B27]/30 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-heading mt-4 text-base font-bold text-[#242B27]">
                  {st.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {st.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Deliverables / Use Cases Switcher */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#263F35] uppercase">
                04 // SCOPE & APPLICATIONS
              </p>
              <h2 className="font-heading text-metallic-dark mt-2 text-3xl font-extrabold">
                What you receive
              </h2>
            </div>
            <div className="inline-flex rounded-full border border-[#242B27]/15 bg-[#F5F4EC] p-1">
              <button
                type="button"
                onClick={() => setTab("deliverables")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  tab === "deliverables"
                    ? "bg-[#263F35] text-white"
                    : "text-[#475569] hover:text-[#242B27]"
                }`}
              >
                Deliverables ({pillar.deliverables.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("use_cases")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  tab === "use_cases"
                    ? "bg-[#263F35] text-white"
                    : "text-[#475569] hover:text-[#242B27]"
                }`}
              >
                Use Cases ({pillar.useCases.length})
              </button>
            </div>
          </div>

          <div key={tab} className="sd-panel-in mt-8">
            {tab === "deliverables" ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pillar.deliverables.map((item) => (
                  <div
                    key={item}
                    className="glass-light flex items-start gap-3 rounded-2xl p-5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#263F35]" />
                    <span className="text-sm font-medium text-[#242B27]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {pillar.useCases.map((uc) => (
                  <div
                    key={uc}
                    className="flex items-start gap-3 rounded-2xl bg-[#242B27] p-5 text-white"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263F35]" />
                    <span className="text-sm leading-relaxed text-[#E2E8F0]">
                      {uc}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related Portfolio Systems */}
      {relatedSystems.length > 0 && (
        <section className="ambient-light py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#263F35] uppercase">
                  05 // RELATED PORTFOLIO SYSTEMS
                </p>
                <h2 className="font-heading mt-2 text-2xl font-bold text-[#242B27]">
                  Explore concrete system examples
                </h2>
              </div>
              <Link
                href="/systems"
                prefetch={true}
                className="inline-flex items-center gap-1 text-sm font-bold text-[#242B27] hover:text-[#263F35]"
              >
                <span>View All 12 Systems</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {relatedSystems.map((sys) => (
                <Link
                  key={sys.slug}
                  href={`/systems/${sys.slug}`}
                  prefetch={true}
                  className="glass-light glass-light-hover group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#242B27] text-[#C9EF36]">
                        <IconResolver name={sys.iconKey} className="h-4 w-4" />
                      </span>
                      <StatusBadge status={sys.status} />
                    </div>
                    <h3 className="font-heading mt-4 text-base font-bold text-[#242B27]">
                      {sys.shortName}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {sys.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#242B27] group-hover:text-[#263F35]">
                    <span>Inspect System</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <DiscoveryCtaBand
        heading={`Ready to explore ${pillar.title}?`}
        description="Bring your workflow or product goal to a free 30-minute consultation and we'll map a practical architecture."
        secondaryLabel="Full Systems Portfolio"
        secondaryHref="/systems"
      />
    </>
  );
}
