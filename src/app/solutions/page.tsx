import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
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
      <section className="ambient-mist relative overflow-hidden border-b border-[#242B27]/10 pb-16 pt-28 sm:pb-20 sm:pt-32">
        <div
          className="geometry-grid-light pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <LayeredGeometry
          variant="hero-right"
          className="pointer-events-none absolute -right-14 top-10 hidden h-[340px] w-[340px] opacity-60 lg:block"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#263F35] uppercase">
            SOLUTIONS // WHAT STACKDROVE BUILDS
          </p>
          <h1 className="font-heading text-metallic-dark mt-4 max-w-3xl text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-5xl">
            Four engineering pillars. Twelve system categories.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Whether you need a custom internal system, end-to-end automation,
            clean API integrations, or a scalable SaaS platform—start with the
            pillar that fits your operational priority.
          </p>
        </div>
      </section>

      {/* 4 Essential Solution Pillars */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-24">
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
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#242B27] text-[#C9EF36]">
                      <IconResolver name={pillar.iconKey} className="h-6 w-6" />
                    </span>
                    <span className="font-code rounded-full border border-[#242B27]/14 bg-[#F5F4EC] px-3 py-1 text-[11px] font-bold text-[#242B27]">
                      {pillar.code}
                    </span>
                  </div>
                  <p className="mt-6 text-[11px] font-bold tracking-[0.16em] text-[#263F35] uppercase">
                    {pillar.label}
                  </p>
                  <h2 className="font-heading mt-1.5 text-2xl font-bold text-[#242B27]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {pillar.summary}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {pillar.deliverables.slice(0, 4).map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-2 text-xs font-medium text-[#242B27]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263F35]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 inline-flex items-center gap-1.5 border-t border-[#242B27]/10 pt-5 text-sm font-bold text-[#242B27] group-hover:text-[#263F35]">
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
            <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#263F35] uppercase">
              SYSTEMS CATALOGUE // {SYSTEMS_CATALOGUE.length} CATEGORIES
            </p>
            <h2 className="font-heading mt-3 text-3xl font-extrabold sm:text-4xl">
              Inspect every system module & interactive UI preview.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Browse our searchable, filterable 12-system portfolio—CRM, HRMS,
              Invoice Automation, MIS Dashboards, Workflow Engine, DME, and more.
            </p>
          </div>
          <Link
            href="/systems"
            prefetch={true}
            className="btn-sheen inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#242B27] transition-colors hover:bg-[#263F35] hover:text-white"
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
