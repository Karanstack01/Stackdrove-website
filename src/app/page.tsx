import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ComparisonMatrix } from "@/components/apple/ComparisonMatrix";
import { ControlFeatureShowcase } from "@/components/apple/ControlFeatureShowcase";
import { FaqAccordion } from "@/components/apple/FaqAccordion";
import { HeroStage } from "@/components/apple/HeroStage";
import { InteractiveThreeStepHighlight } from "@/components/apple/InteractiveThreeStepHighlight";
import { ScrollLitThesis } from "@/components/apple/ScrollLitThesis";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { Reveal } from "@/components/Reveal";
import { StoryJourney } from "@/components/story/StoryJourney";
import { SystemFlipCard } from "@/components/systems/SystemFlipCard";
import { SectionArtwork } from "@/components/ui/SectionArtwork";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import { getSystemBySlug } from "@/data/systems";
import { SITE_CONFIG } from "@/lib/site-config";

const DIRECTORY_ROWS = [
  {
    index: "01",
    title: "Solutions Hub",
    description:
      "Custom Business Systems, Workflow Automation, System Integration, and SaaS Development.",
    meta: "4 pillars",
    href: "/solutions",
  },
  {
    index: "02",
    title: "12-System Portfolio",
    description:
      "CRM, HRMS, Invoice Automation, MIS Dashboards, and more with honest status labels.",
    meta: "12 modules",
    href: "/systems",
  },
  {
    index: "03",
    title: "How We Work",
    description:
      "We fix the process first, then engineer the right system around it across 8 stages.",
    meta: "8 stages",
    href: "/how-we-work",
  },
  {
    index: "04",
    title: "DME (Data Management)",
    description:
      "Master data validation, record hygiene, and clean executive reporting pipelines.",
    meta: "Concept",
    href: "/dme",
  },
  {
    index: "05",
    title: "Industries",
    description:
      "How systems engineering applies to professional services, IT, sales, and SMEs.",
    meta: "Sectors",
    href: "/industries",
  },
  {
    index: "06",
    title: "Case Studies & Insights",
    description:
      "Anonymized architecture blueprints and practical operations notes.",
    meta: "Blueprints",
    href: "/case-studies",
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
      {/* 1. ASYMMETRIC STAGE HERO (Left editorial head + Right live workspace) */}
      <HeroStage />

      {/* 2. INTERFERE-STYLE SCROLL-LIT THESIS STATEMENT */}
      <ScrollLitThesis />

      {/* 3. INTERFERE-STYLE 3-STEP INTERACTIVE HIGHLIGHT SHOWCASE */}
      <InteractiveThreeStepHighlight />

      {/* 4. STICKY SPLIT FEATURE SHOWCASE ("Stay in control") */}
      <ControlFeatureShowcase />

      {/* 4. FEATURED 3D FLIP SYSTEMS */}
      <section className="relative overflow-hidden border-b border-line bg-canvas/45 py-24 sm:py-32">
        <SectionArtwork variant="systems" opacity="balanced" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 max-w-xl">
              <h2 className="font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
                Real systems built for daily operations
              </h2>
              <p className="mt-3 text-base text-muted">
                Use the flip icon on any card to inspect its preview and
                architecture.
              </p>
            </div>
            <Link
              href="/systems"
              prefetch={true}
              className="focus-royal inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-inverse hover:text-inverse-ink"
            >
              <span>View all 12 systems</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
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

      {/* 5. SCROLL-DRIVEN 4-CHAPTER STORY JOURNEY */}
      <StoryJourney />

      {/* 6. MONOCHROME COMPARISON MATRIX & PRINCIPLES */}
      <ComparisonMatrix />

      {/* 7. FULL-WIDTH EDITORIAL INDEX DIRECTORY (replaces repetitive 3-col cards) */}
      <section className="relative overflow-hidden border-b border-line bg-canvas/45 py-24 sm:py-32">
        <SectionArtwork variant="clarity" opacity="balanced" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Explore StackDrove
            </h2>
            <Link
              href="/about"
              prefetch={true}
              className="focus-royal inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              <span>About {SITE_CONFIG.company}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 border-t border-line">
            {DIRECTORY_ROWS.map((row) => (
              <Link
                key={row.href}
                href={row.href}
                prefetch={true}
                className="focus-royal group grid grid-cols-1 gap-3 border-b border-line px-2 py-6 transition-colors duration-150 hover:bg-surface sm:px-4 md:grid-cols-12 md:items-center md:gap-6"
              >
                <span className="font-code text-xs font-medium text-muted md:col-span-1">
                  {row.index}
                </span>
                <h3 className="font-heading text-lg font-semibold text-ink md:col-span-3">
                  {row.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted md:col-span-6">
                  {row.description}
                </p>
                <div className="flex items-center justify-between gap-3 md:col-span-2 md:justify-end">
                  <span className="text-xs font-medium text-muted">
                    {row.meta}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-ink transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            {SOLUTION_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/solutions/${pillar.slug}`}
                prefetch={true}
                className="focus-royal inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-150 hover:bg-inverse hover:text-inverse-ink"
              >
                <span>{pillar.title}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. SMOOTH EXPANDING FAQ ACCORDION */}
      <FaqAccordion />

      {/* 9. CLOSING DISCOVERY CALL BAND */}
      <DiscoveryCtaBand />
    </>
  );
}
