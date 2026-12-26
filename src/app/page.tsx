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
import { StoryJourney } from "@/components/story/StoryJourney";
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
      {/* 1. HERO — Orbiting Constellation + Live Operations Sandbox */}
      <HeroStage />

      {/* 2. SCROLL-DRIVEN 4-CHAPTER STORY JOURNEY */}
      <StoryJourney />

      {/* 3. CLIENT PERSPECTIVE: INTERACTIVE FLIP OUTCOME CARDS */}
      <section className="ambient-light border-b border-[var(--sd-border)] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35] dark:text-[#C9EF36]">
                Why Businesses Call StackDrove
              </p>
              <h2 className="font-heading mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--sd-text)] sm:text-3xl">
                Stop running a growing business on manual workarounds
              </h2>
              <p className="mt-3 text-sm font-normal leading-relaxed text-[var(--sd-muted)] sm:text-[15px]">
                {SITE_CONFIG.coreDifferentiator} Tap the flip icon on any card
                to see how we build it.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {CLIENT_OUTCOMES.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 40}>
                <OutcomeFlipCard {...item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TOP 3 FEATURED SYSTEMS — Theme-Matched 3D Flip Cards */}
      <section className="border-b border-[var(--sd-border)] bg-[var(--sd-surface-2)]/40 py-16 text-[var(--sd-text)] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35] dark:text-[#C9EF36]">
                Featured Systems
              </p>
              <h2 className="font-heading mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--sd-text)] sm:text-3xl">
                Real systems built for daily operations
              </h2>
              <p className="mt-2 text-sm font-normal text-[var(--sd-muted)]">
                Click the <strong className="font-semibold text-[var(--sd-text)]">flip icon</strong> in
                the top-right corner of any card to inspect its preview &amp;
                architecture.
              </p>
            </div>
            <Link
              href="/systems"
              prefetch={true}
              className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--sd-text)] transition-colors hover:border-[#263F35] hover:bg-[#263F35] hover:text-white"
            >
              <span>View All 12 Systems</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((system, idx) =>
              system ? (
                <Reveal key={system.slug} delayMs={idx * 40} variant="scale">
                  <SystemFlipCard system={system} />
                </Reveal>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE DEDICATED SECTIONS */}
      <section className="relative overflow-hidden border-b border-[var(--sd-border)] bg-[var(--sd-surface)] py-16 sm:py-20">
        <LayeredGeometry
          variant="hero-right"
          className="pointer-events-none absolute -right-24 -top-12 hidden h-72 w-72 opacity-30 lg:block"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35] dark:text-[#C9EF36]">
                Explore StackDrove
              </p>
              <h2 className="font-heading mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-[var(--sd-text)] sm:text-3xl">
                Jump straight to what you need
              </h2>
            </div>
            <Link
              href="/about"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--sd-text)] hover:text-[#263F35]"
            >
              <span>About {SITE_CONFIG.company}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEDICATED_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  className="glass-light glass-light-hover spotlight-surface spotlight-light group flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface-inset)] text-[var(--sd-text)] shadow-xs transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 group-hover:border-[#263F35] group-hover:bg-[#263F35] group-hover:text-white group-hover:shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="whitespace-nowrap rounded-full border border-[#263F35]/18 bg-[#E9F0E9] px-2.5 py-1 text-xs font-semibold tracking-wider text-[#263F35] dark:border-[#C9EF36]/30 dark:bg-[#263F35]/25 dark:text-[#D7F562]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-heading mt-4 text-[17px] font-semibold text-[var(--sd-text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--sd-muted)]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[var(--sd-border)] pt-3.5 text-xs font-semibold tracking-wider text-[#263F35] transition-colors group-hover:text-[var(--sd-text)] dark:text-[#C9EF36]">
                    <span>Open Section</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] p-5 shadow-[0_6px_20px_-14px_rgba(36,43,39,0.12)] sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-code text-xs font-semibold tracking-[0.01em] text-[#263F35] dark:text-[#C9EF36]">
                  Essential Solution Pillars
                </p>
                <p className="mt-1 text-sm text-[var(--sd-muted)]">
                  Jump directly into a core engineering capability.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOLUTION_PILLARS.map((pillar) => (
                  <Link
                    key={pillar.slug}
                    href={`/solutions/${pillar.slug}`}
                    prefetch={true}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--sd-text)] shadow-xs transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 hover:border-[#263F35] hover:bg-[#263F35] hover:text-white"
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
