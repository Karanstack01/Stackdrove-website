import type { Metadata } from "next";
import Image from "next/image";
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
      <section className="ambient-dark relative overflow-hidden pb-12 pt-24 text-white sm:pb-14 sm:pt-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-brand-text">
              Engineering Methodology
            </p>
            <h1 className="font-heading mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              We understand the business first, then engineer systems that make it run better.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBEBEF]/80 sm:text-lg">
              Software alone does not fix disorganized operations. Our eight-stage
              methodology keeps business reality at the center of every architecture,
              automation, and deployment decision.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[var(--sd-shadow-card)]">
              <Image
                src="/brand/stackdrove-process-whiteboard.jpg"
                alt="StackDrove engineer mapping Process to Automation and Integration to Scale on a whiteboard"
                width={1200}
                height={675}
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Differentiator Banner */}
      <section className="border-b border-[#1D1D1F]/12 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-l-4 border-[#1D1D1F] px-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="font-heading text-lg font-semibold text-[#1D1D1F] sm:text-xl">
            {SITE_CONFIG.coreDifferentiator}
          </p>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1D1D1F] underline underline-offset-4 hover:text-[#1D1D1F]"
          >
            <span>Start with a Discovery Call</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 8-Stage Timeline */}
      <section className="ambient-light py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="relative space-y-6">
            {/* Vertical connector line on desktop */}
            <div
              className="absolute bottom-6 left-7 top-6 hidden w-0.5 bg-[#1D1D1F]/15 sm:block"
              aria-hidden="true"
            />
            {METHODOLOGY_STAGES.map((item) => (
              <div
                key={item.stage}
                className="relative flex flex-col gap-4 glass-light rounded-2xl p-6 shadow-xs sm:flex-row sm:items-start sm:gap-6 sm:p-7"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#1D1D1F] font-heading text-lg font-semibold text-[#FFFFFF]">
                  {item.stage}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-xl font-semibold text-[#1D1D1F]">
                      {item.title}
                    </h2>
                    <span className="rounded-full border border-[#1D1D1F]/25 bg-[#EBEBEF] px-3 py-1 text-xs font-semibold tracking-wider text-[#1D1D1F] dark:border-[#FFFFFF]/35 dark:bg-[#1D1D1F] dark:text-[#FFFFFF]">
                      {item.phase}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
                    {item.activity}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-[#1D1D1F]/10 bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <FileCheck2
                      className="h-4 w-4 text-[#1D1D1F]"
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
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
              Working Principles
            </p>
            <h2 className="font-heading mt-3 text-3xl font-semibold text-[#1D1D1F]">
              What makes our engagements predictable
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="h-5 w-5 text-[#1D1D1F]"
                  aria-hidden="true"
                />
                <h3 className="font-heading mt-4 text-lg font-semibold text-[#1D1D1F]">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E6E73]">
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
