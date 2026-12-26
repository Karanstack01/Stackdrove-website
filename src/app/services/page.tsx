import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { ServiceInteractiveCard } from "@/components/ui/ServiceInteractiveCard";
import { CORE_SERVICES } from "@/data/services";
import { getSystemBySlug } from "@/data/systems";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore StackDrove's six Business Systems Engineering & Operations Automation services: Process Optimization, Workflow Automation, Custom Systems, Dashboards, Intelligent Operations Automation, and Operations Enablement.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35] dark:text-[#C9EF36]">
            Services
          </p>
          <h1 className="font-heading text-metallic-light mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            How StackDrove engineers stronger business operations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CFD8D0] sm:text-lg">
            We combine process optimization, workflow automation, custom systems
            engineering, and operational intelligence—so technology serves the
            business instead of creating new friction.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {CORE_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="glass-pill-dark rounded-full px-3.5 py-1.5 text-xs font-medium text-[#CFD8D0] transition-colors hover:border-[#263F35]/60 hover:text-white"
              >
                {service.order}. {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="ambient-light py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-7 px-5 sm:px-6 lg:px-8">
          {CORE_SERVICES.map((service) => {
            const relatedSystems = service.relatedSystemSlugs
              .map((slug) => getSystemBySlug(slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s))
              .map((s) => ({ slug: s.slug, shortName: s.shortName }));

            return (
              <article
                key={service.id}
                id={service.id}
                className="glass-light scroll-mt-24 overflow-hidden rounded-3xl"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Left Summary */}
                  <div className="bg-[#242B27] p-7 text-white lg:col-span-4 lg:p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9F0E9] text-[#263F35] ring-1 ring-[#263F35]/20 dark:bg-[#263F35] dark:text-[#C9EF36] dark:ring-[#C9EF36]/30">
                        <IconResolver name={service.iconKey} className="h-6 w-6" />
                      </span>
                      <span className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35]">
                        PILLAR {service.order}
                      </span>
                    </div>
                    <h2 className="font-heading mt-6 text-2xl font-semibold leading-snug">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#CFD8D0]">
                      {service.summary}
                    </p>
                    <div className="mt-6 border-t border-white/12 pt-5">
                      <p className="text-xs font-semibold tracking-wider text-[#263F35]">
                        Business Problem Addressed
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#CFD8D0]/90">
                        {service.problem}
                      </p>
                    </div>
                    <DiscoveryCallTrigger
                      defaultService={service.title}
                      sourceLabel={`Service Pillar: ${service.title} — Discovery Call`}
                      className="btn-sheen mt-7 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#242B27] transition-colors hover:bg-[#263F35] hover:text-white"
                    >
                      <span>Discuss This Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </DiscoveryCallTrigger>
                  </div>

                  {/* Right Interactive Deliverables / Use Cases Tabs */}
                  <ServiceInteractiveCard
                    order={service.order}
                    title={service.title}
                    summary={service.summary}
                    problem={service.problem}
                    deliverables={service.deliverables}
                    typicalApplications={service.typicalApplications}
                    iconKey={service.iconKey}
                    relatedSystems={relatedSystems}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Not sure which pillar to prioritize first?"
        description="Book a free 30-minute discovery call. We'll walk through your current bottlenecks and identify where structured systems will have the clearest operational impact."
        secondaryLabel="Explore Systems Portfolio"
        secondaryHref="/systems"
      />
    </>
  );
}
