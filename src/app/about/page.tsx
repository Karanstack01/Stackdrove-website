import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { FounderInteractiveStage } from "@/components/about/FounderInteractiveStage";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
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
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
            About StackDrove
          </p>
          <h1 className="sd-heading-page mt-4 max-w-3xl">
            Business growth requires better systems—not just harder work.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBEBEF]/80 sm:text-lg">
            {SITE_CONFIG.primaryPositioning}
          </p>
        </div>
      </section>

      {/* Company Story & Philosophy */}
      <section className="border-b border-[#1D1D1F]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
              Company Overview
            </p>
            <h2 className="sd-heading-section mt-3 text-[#1D1D1F]">
              Operational clarity through disciplined systems engineering
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#6E6E73]">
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
              <p className="font-medium text-[#1D1D1F]">
                We don&apos;t simply implement software. We engineer systems around
                the way businesses need to operate.
              </p>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="sd-shared-media overflow-hidden rounded-xl border border-[#1D1D1F]/12 bg-surface shadow-[var(--sd-shadow-card)]">
              <Image
                src="/brand/stackdrove-about-studio-desk.jpg"
                alt="Minimalist sunlit engineering studio desk with a closed aluminum laptop, matte-black ceramic mug, desk lamp, and sketchbook with an orange bookmark"
                width={1200}
                height={675}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="rounded-xl border border-[#1D1D1F]/12 bg-[#EBEBEF] p-7">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                Our Mission
              </p>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#1D1D1F]">
                To help growing businesses replace fragmented manual work with
                structured, connected, and dependable operational infrastructure.
              </p>
            </div>
            <div className="rounded-xl border border-[#1D1D1F]/12 bg-[#1D1D1F] p-7 text-white">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
                Positioning
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#EBEBEF]/85">
                StackDrove leads with custom business systems engineering and
                presents reusable systems as configurable solutions tailored to
                each organization&apos;s workflows and requirements.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#EBEBEF]/75">
                <MapPin className="h-4 w-4 text-[#FFFFFF]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#EBEBEF]/75">
                <Mail className="h-4 w-4 text-[#FFFFFF]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-[#EBEBEF]/75">
                <Phone className="h-4 w-4 text-[#FFFFFF]" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-code hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile — Clean Interactive Retro Workstation */}
      <section className="ambient-light border-b border-[var(--sd-border)] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[768px] px-5 sm:px-6">
          <FounderInteractiveStage />
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
            Core Capabilities
          </p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#1D1D1F]">
            What we focus on
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex items-start gap-3 glass-light glass-light-hover rounded-2xl p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D1D1F]" />
                <div>
                  <h3 className="font-heading text-sm font-semibold text-[#1D1D1F]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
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
