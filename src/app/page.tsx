import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_CONFIG.company} | Business Systems Engineering & Operations Automation`,
  },
  description:
    "Custom business systems, deterministic workflow automation, CRM, HRMS, and live MIS dashboards engineered to replace scattered spreadsheets.",
  alternates: { canonical: "/" },
};
import { ComparisonMatrix } from "@/components/apple/ComparisonMatrix";
import { ControlFeatureShowcase } from "@/components/apple/ControlFeatureShowcase";
import { FaqAccordion } from "@/components/apple/FaqAccordion";
import { HeroStage } from "@/components/apple/HeroStage";
import { InteractiveThreeStepHighlight } from "@/components/apple/InteractiveThreeStepHighlight";
import { ScrollLitThesis } from "@/components/apple/ScrollLitThesis";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { FooterPipelineShowcase } from "@/components/footer/FooterPipelineShowcase";
import {
  ColorStackFrame,
  ScribbleUnderline,
} from "@/components/motion/MotionShowcaseEffects";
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

      {/* 3B. OPERATIONS ENGINE CONVEYOR SHOWCASE (relocated cleanly from footer) */}
      <section className="relative z-10 border-b border-line bg-canvas/55 py-10 sm:py-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <FooterPipelineShowcase />
        </div>
      </section>

      {/* 4. STICKY SPLIT FEATURE SHOWCASE ("Stay in control") */}
      <ControlFeatureShowcase />

      {/* 4. FEATURED 3D FLIP SYSTEMS */}
      <section className="relative overflow-hidden border-b border-line bg-canvas/45 py-16 sm:py-22">
        <SectionArtwork variant="systems" opacity="balanced" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <Reveal variant="clip">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="min-w-0 max-w-xl">
                <h2 className="font-heading text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
                  Real systems built for{" "}
                  <ScribbleUnderline>daily operations</ScribbleUnderline>
                </h2>
                <p className="mt-3 text-base text-muted">
                  Use the flip icon on any card to inspect its preview and
                  architecture.
                </p>
              </div>
              <Link
                href="/systems"
                prefetch={true}
                className="focus-royal inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-inverse hover:text-inverse-ink"
              >
                <span>View all 12 systems</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {featured.map((system, idx) =>
              system ? (
                <Reveal key={system.slug} delayMs={idx * 60} variant="scale">
                  <ColorStackFrame>
                    <SystemFlipCard system={system} />
                  </ColorStackFrame>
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
      <section className="relative overflow-hidden border-b border-line bg-canvas/45 py-16 sm:py-22">
        <SectionArtwork variant="clarity" opacity="balanced" />
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-[clamp(2.2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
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

          {/* 3. Minimal Bento Grid with 2. Glowing Edge */}
          <div className="mt-10 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
            {DIRECTORY_ROWS.map((row, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-6 lg:col-span-7"
                  : idx === 1
                  ? "md:col-span-3 lg:col-span-5"
                  : idx === 2
                  ? "md:col-span-3 lg:col-span-4"
                  : idx === 3
                  ? "md:col-span-3 lg:col-span-4"
                  : idx === 4
                  ? "md:col-span-3 lg:col-span-4"
                  : "md:col-span-6 lg:col-span-12";

              return (
                <Link
                  key={row.href}
                  href={row.href}
                  prefetch={true}
                  className={`sd-glow-edge focus-royal group flex flex-col justify-between bg-surface p-6 transition-colors duration-150 ${spanClass}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-code text-xs font-medium text-brand-text">
                      {row.index}
                    </span>
                    <span className="text-xs font-medium text-muted">
                      {row.meta}
                    </span>
                  </div>
                  <div className="mt-6 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-medium text-ink">
                        {row.title}
                      </h3>
                      <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-muted">
                        {row.description}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink transition-transform duration-150 group-hover:translate-x-1 group-hover:text-brand-text"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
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
