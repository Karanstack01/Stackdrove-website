"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import {
  OdometerNumber,
  TextDecode,
  TypewriterText,
  WordMaskReveal,
} from "@/components/motion/MotionPrimitives";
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
          {/* Mobile hero centerpiece — calm, uncluttered, concentric */}
          <div className="relative flex w-full flex-col items-center py-8 text-center sm:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[44%] h-[236px] w-[236px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/28"
            >
              <span className="absolute inset-4 rounded-full border border-line-strong/45" />
            </div>

            <h1 className="relative z-10 font-heading text-[clamp(3.35rem,15.5vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.045em] text-ink">
              <span className="sd-hero-1 block">Build</span>
              <span className="sd-hero-2 block">
                Systems<span className="text-brand">.</span>
              </span>
            </h1>

            <p className="sd-hero-3 relative z-10 mt-5 text-sm font-medium text-muted">
              Custom systems &amp; workflow automation.
            </p>

            <div className="sd-hero-4 relative z-10 mt-6 flex w-full max-w-[300px] flex-col items-center gap-3">
              <DiscoveryCallTrigger
                sourceLabel="Hero — Discuss Your System"
                className="focus-royal inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-200 hover:bg-brand-hover"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>

              <Link
                href="/solutions"
                prefetch={true}
                className="focus-royal inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
              >
                <span>See capabilities</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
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
              <p className="mb-2 text-xs font-medium text-muted">
                <TextDecode text="Systems, automation, and APIs" replayOnHover />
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
      <section className="relative z-10 flex flex-col justify-center border-b border-line bg-canvas pt-24 pb-14 sm:pt-28 sm:pb-16 md:min-h-[100svh]">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="sd-heading-section text-ink">
                <WordMaskReveal text="Live operations workspace" />
              </h2>
              <p className="mt-1.5 max-w-[46ch] text-sm text-muted sm:text-base">
                <TypewriterText
                  text="Switch modules and edit sample workflows directly inside the screen."
                  speedMs={16}
                  startDelayMs={200}
                />
              </p>
            </div>
            <Link
              href="/systems"
              className="focus-royal inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-brand-text"
            >
              <span>
                View all <OdometerNumber value={12} /> systems
              </span>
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
