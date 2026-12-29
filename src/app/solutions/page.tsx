import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { ColorStackFrame } from "@/components/motion/MotionShowcaseEffects";
import { LayeredGeometry } from "@/components/LayeredGeometry";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import { SYSTEMS_CATALOGUE } from "@/data/systems";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore StackDrove's four core solution pillars — Custom Business Systems, Workflow Automation, System Integration, and SaaS Development — plus the full 12-system portfolio.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsHubPage() {
  return (
    <>
      <section className="ambient-mist relative overflow-hidden border-b border-[#1D1D1F]/10 pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          className="geometry-grid-light pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <LayeredGeometry
          variant="hero-right"
          className="pointer-events-none absolute -right-14 top-10 hidden h-[336px] w-[336px] opacity-60 lg:block"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-code text-xs font-semibold tracking-[0.04em] text-brand-text">
              SOLUTIONS // WHAT STACKDROVE BUILDS
            </p>
            <h1 className="font-heading text-metallic-dark mt-4 max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
              Four engineering pillars. Twelve system categories.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              Whether you need a custom internal system, end-to-end automation,
              clean API integrations, or a scalable SaaS platform—start with the
              pillar that fits your operational priority.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ColorStackFrame>
              <div className="overflow-hidden rounded-xl bg-surface shadow-[var(--sd-shadow-card)]">
                <Image
                  src="/brand/stackdrove-architecture-monitors.jpg"
                  alt="Systems engineer reviewing code and an automated workflow diagram across dual monitors"
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[16/9] w-full scale-[1.09] object-cover object-center"
                />
              </div>
            </ColorStackFrame>
          </div>
        </div>
      </section>

      {/* 4 Essential Solution Pillars */}
      <section className="border-b border-[#1D1D1F]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {SOLUTION_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/solutions/${pillar.slug}`}
                prefetch={true}
                className="glass-light glass-light-hover group flex flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1D1D1F] text-[#FFFFFF]">
                      <IconResolver name={pillar.iconKey} className="h-6 w-6" />
                    </span>
                    <span className="font-code rounded-full border border-[#1D1D1F]/14 bg-[#F5F5F7] px-3 py-1 text-xs font-semibold text-[#1D1D1F]">
                      {pillar.code}
                    </span>
                  </div>
                  <p className="mt-6 text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                    {pillar.label}
                  </p>
                  <h2 className="font-heading mt-1.5 text-2xl font-semibold text-[#1D1D1F]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
                    {pillar.summary}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {pillar.deliverables.slice(0, 4).map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs font-medium text-[#1D1D1F]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D1D1F]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 inline-flex items-center gap-1.5 border-t border-[#1D1D1F]/10 pt-5 text-sm font-semibold text-[#1D1D1F] group-hover:text-[#1D1D1F]">
                  <span>Explore {pillar.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Link to Full 12-System Interactive Portfolio */}
      <section className="ambient-dark relative overflow-hidden py-16 text-white sm:py-20">
        <LayeredGeometry
          variant="section"
          className="pointer-events-none absolute -right-16 top-4 h-72 w-72 text-white opacity-40"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-code text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
              SYSTEMS CATALOGUE // {SYSTEMS_CATALOGUE.length} CATEGORIES
            </p>
            <h2 className="font-heading mt-3 text-3xl font-semibold sm:text-4xl">
              Inspect every system module & interactive UI preview.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#8E8E93] sm:text-base">
              Browse our searchable, filterable 12-system portfolio—CRM, HRMS,
              Invoice Automation, MIS Dashboards, Workflow Engine, DME, and more.
            </p>
          </div>
          <Link
            href="/systems"
            prefetch={true}
            className="btn-sheen inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>Open 12-System Portfolio</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <DiscoveryCtaBand />
    </>
  );
}
