import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { METHODOLOGY_STAGES } from "@/data/company";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "StackDrove's 8-stage business systems engineering methodology: Discovery, Operational Assessment, Process Optimization, System Architecture, Engineering, Integration & Testing, Deployment, and Continuous Optimization.",
  alternates: { canonical: "/how-we-work" },
};

export default function HowWeWorkPage() {
  return (
    <>
      {/* Hero */}
      <section className="ambient-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Engineering Methodology
          </p>
          <h1 className="font-heading mt-4 max-w-4xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            We understand the business first, then engineer systems that make it run better.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E8F0]/80 sm:text-lg">
            Software alone does not fix disorganized operations. Our eight-stage
            methodology keeps business reality at the center of every architecture,
            automation, and deployment decision.
          </p>
        </div>
      </section>

      {/* Core Differentiator Banner */}
      <section className="border-b border-[#242B27]/12 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-l-4 border-[#242B27] px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="font-heading text-lg font-extrabold text-[#242B27] sm:text-xl">
            {SITE_CONFIG.coreDifferentiator}
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#242B27] underline underline-offset-4 hover:text-[#263F35]"
          >
            <span>Start with a Discovery Call</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 8-Stage Timeline */}
      <section className="ambient-light py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="relative space-y-6">
            {/* Vertical connector line on desktop */}
            <div
              className="absolute bottom-6 left-7 top-6 hidden w-0.5 bg-[#242B27]/15 sm:block"
              aria-hidden="true"
            />
            {METHODOLOGY_STAGES.map((item) => (
              <div
                key={item.stage}
                className="relative flex flex-col gap-4 glass-light rounded-2xl p-6 shadow-xs sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#242B27] font-heading text-lg font-extrabold text-[#FFFFFF]">
                  {item.stage}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-xl font-bold text-[#242B27]">
                      {item.title}
                    </h2>
                    <span className="rounded-full border border-[#263F35]/25 bg-[#E9F0E9] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#263F35] uppercase dark:border-[#C9EF36]/35 dark:bg-[#242B27] dark:text-[#C9EF36]">
                      {item.phase}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.activity}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#242B27]/10 bg-[#F5F4EC] px-3 py-1.5 text-xs font-semibold text-[#242B27]">
                    <FileCheck2
                      className="h-4 w-4 text-[#263F35]"
                      aria-hidden="true"
                    />
                    <span>Primary Output: {item.output}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#263F35] uppercase">
              Working Principles
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold text-[#242B27]">
              What makes our engagements predictable
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Clarity before code",
                body: "Every requirement, approval rule, and edge case is documented before development begins—eliminating costly rework.",
              },
              {
                title: "Practical rollout",
                body: "Systems are launched with clear role permissions, SOP documentation, and guided team walkthroughs rather than abrupt handoffs.",
              },
              {
                title: "Maintainable architecture",
                body: "We engineer modular data structures and clean workflows that can adapt as your business scales.",
              },
            ].map((p) => (
              <div
                key={p.title}
                className="glass-light glass-light-hover rounded-2xl p-6"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#263F35]"
                  aria-hidden="true"
                />
                <h3 className="font-heading mt-4 text-lg font-bold text-[#242B27]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Ready to begin with Stage 01: Discovery?"
        description="Bring one operational bottleneck or an entire cross-departmental workflow to our free 30-minute discovery call."
        secondaryLabel="Explore Systems Portfolio"
        secondaryHref="/systems"
      />
    </>
  );
}
