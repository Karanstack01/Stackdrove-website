import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Compass,
  Database,
  Layers,
  Workflow,
} from "lucide-react";
import { HeroStage } from "@/components/apple/HeroStage";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { LayeredGeometry } from "@/components/LayeredGeometry";
import { Reveal } from "@/components/Reveal";
import { SystemFlipCard } from "@/components/systems/SystemFlipCard";
import { OutcomeFlipCard } from "@/components/ui/OutcomeFlipCard";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import { getSystemBySlug } from "@/data/systems";
import { SITE_CONFIG } from "@/lib/site-config";

const CLIENT_OUTCOMES = [
  {
    number: "01",
    problem: "Scattered spreadsheets & chats",
    outcome: "One structured business system",
    detail:
      "Replace duplicate files and manual copy-paste updates with centralized records your team trusts.",
    architectureNote:
      "We consolidate scattered trackers into role-scoped operational portals with clean data validation.",
    steps: [
      "Audit existing spreadsheets & ownership",
      "Model a single structured database",
      "Launch controlled team portals",
    ],
    href: "/solutions/custom-business-systems",
    linkLabel: "Custom Business Systems",
  },
  {
    number: "02",
    problem: "Missed follow-ups & slow approvals",
    outcome: "Automated, accountable workflows",
    detail:
      "Route tasks, approvals, email, and WhatsApp reminders automatically so work stops stalling.",
    architectureNote:
      "We simplify bottlenecks first, then engineer deterministic triggers, routing, and audit trails.",
    steps: [
      "Remove redundant manual handoffs",
      "Configure rules, triggers & escalations",
      "Send automated Email / WhatsApp alerts",
    ],
    href: "/solutions/workflow-automation",
    linkLabel: "Workflow Automation",
  },
  {
    number: "03",
    problem: "Waiting days for status updates",
    outcome: "Clear management visibility",
    detail:
      "Monitor sales pipelines, pending receivables, and team execution from clean MIS views.",
    architectureNote:
      "Validated operational records feed live executive KPI dashboards and exception queues.",
    steps: [
      "Standardize KPI definitions",
      "Validate & merge source records (DME)",
      "Publish automated MIS dashboards",
    ],
    href: "/dme",
    linkLabel: "Explore Data & MIS",
  },
] as const;

const DEDICATED_DESTINATIONS = [
  {
    title: "Solutions Hub",
    badge: "4 Core Pillars",
    description:
      "Custom Business Systems, Workflow Automation, System Integration, and SaaS Development.",
    href: "/solutions",
    icon: Layers,
  },
  {
    title: "12-System Portfolio",
    badge: "12 Modules",
    description:
      "Search CRM, HRMS, Invoice Automation, MIS Dashboards, and more—with clear status labels.",
    href: "/systems",
    icon: Workflow,
  },
  {
    title: "How We Work",
    badge: "8 Stages",
    description:
      "We fix the process first, then engineer the right system around it—stage by stage.",
    href: "/how-we-work",
    icon: Compass,
  },
  {
    title: "DME (Data Management)",
    badge: "Solution Concept",
    description:
      "Master data validation, record hygiene, and clean reporting pipelines.",
    href: "/dme",
    icon: Database,
  },
  {
    title: "Industries",
    badge: "Target Sectors",
    description:
      "Explore how systems engineering applies to professional services, IT, sales, and SMEs.",
    href: "/industries",
    icon: BarChart3,
  },
  {
    title: "Case Studies & Insights",
    badge: "Blueprints",
    description:
      "Review anonymized architecture blueprints and practical operations notes.",
    href: "/case-studies",
    icon: BookOpen,
  },
] as const;

export default function HomePage() {
  const featured = [
    getSystemBySlug("crm"),
    getSystemBySlug("hrms"),
    getSystemBySlug("invoice-automation"),
  ].filter((s) => Boolean(s));

  return (
    <>
      {/* 1. HERO — Floating Glass Constellation + Interactive Preview */}
      <HeroStage />

      {/* 2. CLIENT PERSPECTIVE: INTERACTIVE FLIP OUTCOME CARDS */}
      <section className="ambient-light border-b border-[#0B1220]/8 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-heading text-xs font-bold tracking-[0.2em] text-[#9A4E00] uppercase">
                Why Businesses Call StackDrove
              </p>
              <h2 className="font-heading text-metallic-dark mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Stop running a growing business on manual workarounds.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                {SITE_CONFIG.coreDifferentiator} Tap the flip icon on any card
                to see how we build it.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {CLIENT_OUTCOMES.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 40}>
                <OutcomeFlipCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TOP 3 FEATURED SYSTEMS — 3D Flip Cards (Details Front / Architecture + Preview Back) */}
      <section className="ambient-dark py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-bold tracking-[0.2em] text-[#FF8A00] uppercase">
                Featured Systems
              </p>
              <h2 className="font-heading text-metallic-light mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Real systems built for daily operations.
              </h2>
              <p className="mt-2.5 text-sm text-[#94A3B8]">
                Click the <strong className="text-white">flip icon</strong> in
                the top-right corner of any card to inspect its preview &
                architecture.
              </p>
            </div>
            <Link
              href="/systems"
              prefetch={true}
              className="btn-sheen shadow-orange inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF8A00] px-6 py-3 text-xs font-extrabold tracking-wide text-[#0B1220] uppercase transition-colors hover:bg-[#FFA133]"
            >
              <span>View All 12 Systems</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((system, idx) =>
              system ? (
                <Reveal key={system.slug} delayMs={idx * 40} variant="scale">
                  <SystemFlipCard system={system} tone="dark" />
                </Reveal>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE DEDICATED SECTIONS */}
      <section className="relative overflow-hidden border-b border-[#0B1220]/10 bg-white py-20 sm:py-24">
        <LayeredGeometry
          variant="hero-right"
          className="pointer-events-none absolute -right-24 -top-12 hidden h-72 w-72 opacity-35 lg:block"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-bold tracking-[0.2em] text-[#9A4E00] uppercase">
                Explore StackDrove
              </p>
              <h2 className="font-heading text-metallic-dark mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Jump straight to what you need.
              </h2>
            </div>
            <Link
              href="/about"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1220] hover:text-[#9A4E00]"
            >
              <span>About {SITE_CONFIG.company}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEDICATED_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className="glass-light glass-light-hover group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2E8F0] text-[#0B1220] transition-colors group-hover:bg-[#0B1220] group-hover:text-[#FF8A00]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#E2E8F0] px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#9A4E00] uppercase">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-heading mt-4 text-lg font-bold text-[#0B1220]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold tracking-wider text-[#9A4E00] uppercase group-hover:text-[#0B1220]">
                    <span>Open Section</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-[#0B1220]/12 bg-[#F1F5F9] p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-code text-[11px] font-bold tracking-[0.18em] text-[#9A4E00] uppercase">
                  Essential Solution Pillars
                </p>
                <p className="mt-1 text-sm text-[#475569]">
                  Jump directly into a core engineering capability.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOLUTION_PILLARS.map((pillar) => (
                  <Link
                    key={pillar.slug}
                    href={`/solutions/${pillar.slug}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0B1220]/16 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#0B1220] hover:bg-[#0B1220] hover:text-[#FF8A00]"
                  >
                    <span>{pillar.title}</span>
                    <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINAL DISCOVERY CALL CTA */}
      <DiscoveryCtaBand />
    </>
  );
}
