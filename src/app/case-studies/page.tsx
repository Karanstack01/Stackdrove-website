import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info, Layers } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { BlueprintShiftToggle } from "@/components/ui/BlueprintShiftToggle";
import { REFERENCE_BLUEPRINTS } from "@/data/company";
import { getSystemBySlug } from "@/data/systems";

export const metadata: Metadata = {
  title: "Case Studies & Blueprints",
  description:
    "Reference architecture blueprints demonstrating how StackDrove connects business workflows across CRM, HRMS, invoice recovery, data management, and MIS reporting without fabricated client claims.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Case Studies & Blueprints
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            How connected systems solve real operational friction.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9F0E9]/80 sm:text-lg">
            Review representative architecture blueprints showing the shift from
            manual, disconnected workflows to structured, connected business
            systems.
          </p>
          <div className="mt-7 flex max-w-2xl items-start gap-2.5 glass-dark rounded-2xl px-4 py-3 text-xs leading-relaxed text-[#E9F0E9]/85">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFFFF]" />
            <span>
              <strong>Transparency notice:</strong> StackDrove never fabricates
              client names, testimonials, or performance statistics. Below are
              anonymized reference architecture blueprints illustrating our
              engineering approach. Published client stories will appear here as
              engagements are approved for disclosure.
            </span>
          </div>
        </div>
      </section>

      <section className="ambient-light py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-6 lg:px-8">
          {REFERENCE_BLUEPRINTS.map((bp) => {
            const linkedSystems = bp.linkedSystemSlugs
              .map((s) => getSystemBySlug(s))
              .filter(Boolean);

            return (
              <article
                key={bp.id}
                className="overflow-hidden glass-light rounded-2xl shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242B27]/10 bg-[#242B27] px-6 py-4 text-white sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className="font-code rounded bg-[#FFFFFF] px-2.5 py-1 text-xs font-extrabold text-[#242B27]">
                      {bp.code}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#E9F0E9]/80 uppercase">
                      {bp.category}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3 py-1 text-[11px] font-semibold text-[#E9F0E9]">
                    <Layers className="h-3 w-3 text-[#FFFFFF]" />
                    {bp.statusLabel}
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <h2 className="font-heading text-2xl font-bold text-[#242B27]">
                    {bp.title}
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4E5A53] sm:text-base">
                    <strong className="text-[#242B27]">Scenario:</strong>{" "}
                    {bp.scenario}
                  </p>

                  <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    <div className="glass-light glass-light-hover rounded-2xl p-5">
                      <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                        Operational Bottlenecks
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        {bp.bottlenecks.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#242B27]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#242B27]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#263F35]/25 bg-white p-5">
                      <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                        Engineered Architecture
                      </h3>
                      <ul className="mt-3.5 space-y-2.5">
                        {bp.engineeredArchitecture.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#242B27]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263F35]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Interactive Before / After Toggle */}
                  <BlueprintShiftToggle
                    before={bp.workflowShift.before}
                    after={bp.workflowShift.after}
                  />

                  {/* Linked Systems */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#242B27]/10 pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold tracking-wider text-[#263F35] uppercase">
                        Systems Involved:
                      </span>
                      {linkedSystems.map((sys) =>
                        sys ? (
                          <Link
                            key={sys.slug}
                            href={`/systems/${sys.slug}`}
                            className="rounded-md border border-[#242B27]/15 bg-[#F5F4EC] px-3 py-1 text-xs font-semibold text-[#242B27] hover:bg-[#242B27] hover:text-white"
                          >
                            {sys.shortName}
                          </Link>
                        ) : null
                      )}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#263F35] uppercase tracking-wider hover:text-[#242B27]"
                    >
                      <span>Request Architecture Walkthrough</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Want to see how a blueprint maps to your business?"
        description="Book a free 30-minute discovery call to discuss your current workflows and inspect relevant capability walkthroughs."
        secondaryLabel="Explore Systems Portfolio"
        secondaryHref="/systems"
      />
    </>
  );
}
