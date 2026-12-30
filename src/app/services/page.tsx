import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { ColorStackFrame } from "@/components/motion/MotionShowcaseEffects";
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
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-semibold tracking-[0.04em] text-brand-text">
              Services
            </p>
            <h1 className="sd-heading-page text-metallic-light mt-4 max-w-3xl">
              How StackDrove engineers stronger business operations
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D1D1D6] sm:text-lg">
              We combine process optimization, workflow automation, custom systems
              engineering, and operational intelligence—so technology serves the
              business instead of creating new friction.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {CORE_SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="glass-pill-dark rounded-full px-3.5 py-1.5 text-xs font-medium text-[#D1D1D6] transition-colors hover:border-brand/60 hover:text-white"
                >
                  {service.order}. {service.shortTitle}
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <ColorStackFrame>
              <div className="sd-shared-media overflow-hidden rounded-xl bg-surface shadow-[var(--sd-shadow-card)]">
                <Image
                  src="/brand/stackdrove-services-api-nodes.jpg"
                  alt="Ultrawide engineering monitor displaying interconnected Solar Ember workflow nodes and API pipeline geometry in a sunlit studio"
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              </div>
            </ColorStackFrame>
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
                  <div className="bg-[#1D1D1F] p-7 text-white lg:col-span-4 lg:p-8">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBEBEF] text-[#1D1D1F] ring-1 ring-[#1D1D1F]/20 dark:bg-[#1D1D1F] dark:text-[#FFFFFF] dark:ring-[#FFFFFF]/30">
                        <IconResolver name={service.iconKey} className="h-6 w-6" />
                      </span>
                      <span className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                        PILLAR {service.order}
                      </span>
                    </div>
                    <h2 className="font-heading mt-6 text-2xl font-semibold leading-snug">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#D1D1D6]">
                      {service.summary}
                    </p>
                    <div className="mt-6 border-t border-white/12 pt-5">
                      <p className="text-xs font-semibold tracking-wider text-[#1D1D1F]">
                        Business Problem Addressed
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#D1D1D6]/90">
                        {service.problem}
                      </p>
                    </div>
                    <DiscoveryCallTrigger
                      defaultService={service.title}
                      sourceLabel={`Service Pillar: ${service.title} — Discovery Call`}
                      className="btn-sheen mt-7 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white"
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
