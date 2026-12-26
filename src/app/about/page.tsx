import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, UserCheck } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { BrandLogo } from "@/components/BrandLogo";
import { CORE_SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About StackDrove",
  description:
    "Learn about StackDrove and founder Karan Singh — focused on Business Systems Engineering, IT Operations, Workflow Automation, and Operational Intelligence in New Delhi, India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="ambient-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            About StackDrove
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Business growth requires better systems—not just harder work.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E8F0]/80 sm:text-lg">
            {SITE_CONFIG.primaryPositioning}
          </p>
        </div>
      </section>

      {/* Company Story & Philosophy */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#263F35] uppercase">
              Company Overview
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-[#242B27]">
              Operational clarity through disciplined systems engineering
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#475569]">
              <p>
                StackDrove was established around a simple belief: business
                growth requires more than people working harder. It requires
                better systems.
              </p>
              <p>
                Many growing businesses operate through disconnected
                spreadsheets, manual follow-ups, fragmented communication, and
                processes that become increasingly difficult to manage as volume
                increases.
              </p>
              <p>
                StackDrove focuses on solving these operational challenges
                through business systems engineering and automation. We combine
                operational understanding, workflow design, data management, and
                technology to build practical systems that help businesses
                operate with greater structure, visibility, and efficiency.
              </p>
              <p className="font-medium text-[#242B27]">
                We don&apos;t simply implement software. We engineer systems around
                the way businesses need to operate.
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-xl border border-[#242B27]/12 bg-[#E2E8F0] p-7">
              <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#263F35] uppercase">
                Our Mission
              </p>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#242B27]">
                To help growing businesses replace fragmented manual work with
                structured, connected, and dependable operational infrastructure.
              </p>
            </div>
            <div className="rounded-xl border border-[#242B27]/12 bg-[#242B27] p-7 text-white">
              <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
                Positioning
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0]/85">
                StackDrove leads with custom business systems engineering and
                presents reusable systems as configurable solutions tailored to
                each organization&apos;s workflows and requirements.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#E2E8F0]/75">
                <MapPin className="h-4 w-4 text-[#FFFFFF]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#E2E8F0]/75">
                <Mail className="h-4 w-4 text-[#FFFFFF]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="border-b border-[#242B27]/10 ambient-light py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-[#242B27]/15 bg-white shadow-sm">
            <div className="grid md:grid-cols-12">
              <div className="flex flex-col justify-between bg-[#242B27] p-8 text-white md:col-span-5">
                <div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FFFFFF]">
                    <UserCheck className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading mt-6 text-2xl font-bold">
                    {SITE_CONFIG.founder}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#FFFFFF]">
                    {SITE_CONFIG.founderTitle}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-[#E2E8F0]/75">
                    {SITE_CONFIG.founderPositioning}
                  </p>
                </div>
                <div className="mt-8 border-t border-white/15 pt-5">
                  <BrandLogo variant="light" className="h-8" />
                </div>
              </div>

              <div className="p-8 md:col-span-7">
                <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#263F35] uppercase">
                  Founder Perspective
                </p>
                <h3 className="font-heading mt-3 text-xl font-bold text-[#242B27]">
                  Bridging business operations and practical technology
                </h3>
                <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#475569]">
                  <p>
                    Karan Singh founded StackDrove to work directly at the
                    intersection of how businesses operate day to day and how
                    modern systems can make those operations cleaner, faster, and
                    more accountable.
                  </p>
                  <p>
                    Rather than approaching problems purely from a software
                    engineering angle, every engagement begins with operational
                    analysis: understanding handoffs, records, approvals,
                    reporting needs, and where manual friction slows teams down.
                  </p>
                  <p>
                    Direct founder involvement ensures transparent scoping,
                    honest representation of capabilities, and practical
                    systems designed to be used reliably by real teams.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/systems"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#242B27] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E293B]"
                  >
                    <span>Inspect Systems Portfolio</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/how-we-work"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#242B27]/20 px-4 py-2.5 text-xs font-bold text-[#242B27] transition-colors hover:bg-[#E2E8F0]"
                  >
                    <span>Our Methodology</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#263F35] uppercase">
            Core Capabilities
          </p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-[#242B27]">
            What we focus on
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex items-start gap-3 glass-light glass-light-hover rounded-2xl p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#263F35]" />
                <div>
                  <h3 className="font-heading text-sm font-bold text-[#242B27]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {service.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Let's talk directly about your business operations."
        description="Speak with StackDrove to explore how structured systems and automation can reduce manual friction across your workflows."
      />
    </>
  );
}
