"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { MacBookWorkspaceStage } from "@/components/previews/MacBookWorkspaceStage";
import type { ModuleKey } from "@/components/previews/HeroOperationsPreview";
import { WebGLEclipseHero } from "@/components/ui/WebGLEclipseHero";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * Oren × Interfere Hybrid Hero:
 * - Atmospheric solar-amber eclipse horizon arc glowing softly over deep obsidian (#050506)
 *   + live flowing StealthMatrixField micro-dots underneath.
 * - Monumental split typographic framing: "Build" [glowing eclipse] "Systems"
 * - Anchored bottom baseline: concise statement + single solar-amber primary button + secondary link + Scroll down whisper.
 * - Rising live dark Operations Workspace sandbox immediately below.
 */
export function HeroStage() {
  const [activeModule, setActiveModule] = useState<ModuleKey>("overview");

  return (
    <>
      <section className="relative flex flex-col justify-between overflow-hidden border-b border-line bg-transparent pb-8 pt-24 sm:min-h-[92svh] sm:pb-10 sm:pt-32 lg:min-h-[96svh]">
        {/* Live Volumetric WebGL Solar-Amber Eclipse Shader */}
        <WebGLEclipseHero />

        {/* Desktop-only concentric architectural hairline ring framed strictly behind split Build / Systems. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/20 sm:block lg:h-[520px] lg:w-[520px]"
        >
          <span className="absolute inset-7 rounded-full border border-line-strong/45" />
        </div>

        {/* Center Monumental Composition — tightly composed on mobile (no empty voids), split cinema frame on tablet/desktop */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-5 py-6 sm:flex-1 sm:flex-row sm:justify-center sm:px-8 sm:py-0 lg:px-12">
          {/* Mobile hero centerpiece with mathematically concentric ring locked to the headline center */}
          <div className="relative flex w-full flex-col items-center py-6 text-center sm:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[268px] w-[268px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/28"
            >
              <span className="absolute inset-4 rounded-full border border-line-strong/45" />
            </div>

            <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/85 px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-muted uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              <span>Systems · Automation · APIs</span>
            </div>

            <h1 className="relative z-10 mt-5 font-heading text-[clamp(3.35rem,15.5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-ink">
              <span className="sd-hero-1 block">Build</span>
              <span className="sd-hero-2 block">
                Systems<span className="text-brand">.</span>
              </span>
            </h1>

            <p className="relative z-10 mt-5 max-w-[28ch] text-balance font-heading text-[17px] font-semibold leading-snug text-ink">
              Scale operations without spreadsheet chaos
            </p>
            <p className="relative z-10 mt-2 max-w-[34ch] text-balance text-[13.5px] leading-relaxed text-muted">
              Custom business systems, workflow automation, and connected APIs
              built around how your team works.
            </p>

            <div className="relative z-10 mt-6 w-full max-w-[340px]">
              <DiscoveryCallTrigger
                sourceLabel="Hero — Discuss Your System"
                className="focus-royal inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-200 hover:bg-brand-hover"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-line pt-3">
                <Link
                  href="/solutions"
                  prefetch={true}
                  className="focus-royal inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-brand-text"
                >
                  <span>See capabilities</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href="#live-workspace"
                  className="focus-royal inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted transition-colors hover:text-ink"
                >
                  <span>Scroll down</span>
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Tablet / Desktop Split Monumental Headline */}
          <h1 className="hidden w-full font-heading text-[clamp(3.4rem,8vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.045em] text-ink sm:flex sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="sd-hero-1">Build</span>
            <span className="sd-hero-2 text-right">
              Systems<span className="text-brand">.</span>
            </span>
          </h1>
        </div>

        {/* Tablet / Desktop Signature Baseline Spread */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1440px] px-8 pt-8 sm:block lg:px-12">
          <div className="flex flex-row items-end justify-between gap-6">
            <div className="max-w-md text-left">
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-muted uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                <span>Systems · Automation · APIs</span>
              </p>
              <p className="font-heading text-xl font-medium leading-snug text-ink">
                Scale operations without spreadsheet chaos
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Custom business systems, deterministic workflow automation, and
                connected APIs engineered around how your team actually works.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <DiscoveryCallTrigger
                  sourceLabel="Hero — Discuss Your System"
                  className="focus-royal inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-6 py-2.5 text-sm font-medium text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-200 hover:bg-brand-hover"
                >
                  <span>{SITE_CONFIG.primaryCtaLabel}</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </DiscoveryCallTrigger>

                <Link
                  href="/solutions"
                  prefetch={true}
                  className="focus-royal inline-flex min-h-[40px] w-fit items-center gap-1.5 whitespace-nowrap text-sm font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-brand"
                >
                  <span>See capabilities</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <a
              href="#live-workspace"
              className="focus-royal inline-flex min-h-[36px] items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Rising Interactive 3D MacBook Pro Flip-Open Operations Workspace */}
      <section className="relative z-10 border-b border-line bg-canvas/65 py-12 backdrop-blur-[2px] sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
                Live operations workspace
              </h2>
              <p className="mt-1.5 max-w-[46ch] text-sm text-muted sm:text-base">
                Switch modules and edit sample workflows directly inside the screen.
              </p>
            </div>
            <Link
              href="/systems"
              className="focus-royal inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-brand-text"
            >
              <span>View all 12 systems</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <MacBookWorkspaceStage
            activeModule={activeModule}
            onModuleChange={setActiveModule}
          />
        </div>
      </section>
    </>
  );
}
