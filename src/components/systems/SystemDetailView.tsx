import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Link2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { SystemPreviewMockup } from "@/components/previews/SystemPreviewMockup";
import { StatusBadge } from "@/components/StatusBadge";
import { getRelatedSystems, type SystemItem } from "@/data/systems";

interface SystemDetailViewProps {
  system: SystemItem;
}

export function SystemDetailView({ system }: SystemDetailViewProps) {
  const related = getRelatedSystems(system.relatedSlugs);

  return (
    <>
      {/* 01. SYSTEM INTRODUCTION */}
      <section className="ambient-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/systems"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EBEBEF]/75 transition-colors hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Systems Portfolio</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded bg-white/10 px-2.5 py-1 text-xs font-semibold tracking-wider text-[#EBEBEF]">
                  {system.order} · {system.category}
                </span>
                <StatusBadge status={system.status} tone="dark" />
              </div>

              <h1 className="font-heading mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
                {system.name}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#EBEBEF]/85 sm:text-lg">
                {system.purpose}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {system.domainTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#EBEBEF]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <DiscoveryCallTrigger
                  defaultService={system.name}
                  sourceLabel={`System Detail — ${system.shortName}`}
                  className="btn-sheen focus-royal inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1D1D1F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 hover:bg-[#000000]"
                >
                  <span>Discuss This System</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </DiscoveryCallTrigger>
                <Link
                  href="/contact"
                  className="glass-pill-dark focus-royal inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 hover:bg-white/15"
                >
                  <span>Request Walkthrough</span>
                </Link>
              </div>
              <p className="mt-4 text-xs text-[#EBEBEF]/60">
                Classification: <span className="font-semibold text-[#EBEBEF]">{system.statusNote}</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <SystemPreviewMockup
                previewType={system.previewType}
                variant="detailed"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02 & 03. BUSINESS CHALLENGE & SOLUTION */}
      <section className="border-b border-[#1D1D1F]/10 ambient-light py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="glass-light rounded-2xl p-7 sm:p-8">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
              02 · Business Challenge
            </p>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-[#1D1D1F]">
              Where manual operations break down
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6E73] sm:text-base">
              {system.businessChallenge}
            </p>
            <ul className="mt-5 space-y-2.5">
              {system.challengePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#1D1D1F]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D1D1F]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#1D1D1F] bg-[#1D1D1F] p-7 text-white sm:p-8">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
              03 · Our Solution
            </p>
            <h2 className="font-heading mt-3 text-2xl font-semibold">
              Structured systems engineering
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#EBEBEF]/85 sm:text-base">
              {system.solutionOverview}
            </p>

            <div className="mt-6 border-t border-white/15 pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#FFFFFF]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Target Users</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {system.targetUsers.map((user) => (
                  <span
                    key={user}
                    className="rounded-md border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-medium text-white"
                  >
                    {user}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. CORE MODULES */}
      <section className="border-b border-[#1D1D1F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>04 · Core Modules</span>
          </div>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#1D1D1F]">
            System architecture components
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {system.coreModules.map((mod, idx) => (
              <div
                key={mod}
                className="flex items-center gap-3.5 glass-light glass-light-hover rounded-2xl p-5"
              >
                <span className="font-heading flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1D1D1F] text-xs font-semibold text-[#FFFFFF]">
                  0{idx + 1}
                </span>
                <span className="font-heading text-sm font-semibold text-[#1D1D1F]">
                  {mod}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. HOW THE WORKFLOW OPERATES */}
      <section className="border-b border-[#1D1D1F]/10 ambient-light py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
            05 · Workflow Operation
          </p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#1D1D1F]">
            How the workflow operates end to end
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {system.workflowSteps.map((ws, idx) => (
              <div
                key={ws.step}
                className="flex flex-col glass-light rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading flex h-8 w-8 items-center justify-center rounded-full bg-[#1D1D1F] text-xs font-semibold text-white">
                    {ws.step}
                  </span>
                  {idx < system.workflowSteps.length - 1 && (
                    <ArrowRight
                      className="hidden h-4 w-4 text-[#1D1D1F]/30 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-heading mt-4 text-sm font-semibold text-[#1D1D1F]">
                  {ws.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#6E6E73]">
                  {ws.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 & 07. FEATURES, BUSINESS VALUE, INTEGRATIONS, CAPABILITIES */}
      <section className="border-b border-[#1D1D1F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Detailed Feature List */}
            <div className="lg:col-span-7">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                06 · Detailed Capabilities
              </p>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-[#1D1D1F] sm:text-3xl">
                What this system includes
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {system.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 glass-light glass-light-hover rounded-2xl p-3.5 text-sm text-[#1D1D1F]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Value + Integrations */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-[#1D1D1F]/12 bg-[#EBEBEF] p-6">
                <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                  07 · Business Value Supported
                </p>
                <ul className="mt-4 space-y-2.5">
                  {system.businessValue.map((val) => (
                    <li
                      key={val}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#1D1D1F]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D1D1F]" />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-light rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                  <span>Supported Integrations</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {system.supportedIntegrations.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#1D1D1F]/15 bg-[#F5F5F7] px-3 py-1.5 text-xs font-medium text-[#1D1D1F]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-light rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Platform Controls</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {system.systemCapabilities.map((cap) => (
                    <div
                      key={cap}
                      className="rounded-md bg-[#EBEBEF] px-3 py-2 text-xs font-semibold text-[#1D1D1F] dark:bg-[#1D1D1F] dark:text-[#F5F5F7]"
                    >
                      {cap}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08. RELATED SYSTEMS */}
      {related.length > 0 && (
        <section className="ambient-light py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                  Connected Architecture
                </p>
                <h2 className="font-heading mt-2 text-2xl font-semibold text-[#1D1D1F]">
                  Related systems in the portfolio
                </h2>
              </div>
              <Link
                href="/systems"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1D1D1F] hover:text-[#1D1D1F]"
              >
                <span>View All Systems</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/systems/${rel.slug}`}
                  className="group flex flex-col justify-between glass-light rounded-2xl p-6 transition-[background-color,border-color,color,opacity,transform,box-shadow] hover:border-[#1D1D1F] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EBEBEF] text-[#1D1D1F] transition-colors group-hover:bg-[#1D1D1F] group-hover:text-white dark:bg-[#1D1D1F] dark:text-[#FFFFFF] dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#000000]">
                        <IconResolver name={rel.iconKey} className="h-5 w-5" />
                      </span>
                      <StatusBadge status={rel.status} />
                    </div>
                    <h3 className="font-heading mt-4 text-base font-semibold text-[#1D1D1F]">
                      {rel.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#6E6E73]">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] group-hover:text-[#1D1D1F]">
                    Explore System <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 09. DISCOVERY CALL CTA */}
      <DiscoveryCtaBand
        heading={`Need a ${system.shortName} system for your business?`}
        description="Let's map your current process, define required modules and integrations, and plan a practical implementation."
        secondaryLabel="Browse All Systems"
        secondaryHref="/systems"
      />
    </>
  );
}
