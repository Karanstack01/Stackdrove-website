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
      <section className="relative flex min-h-[88svh] flex-col justify-between overflow-hidden border-b border-line bg-transparent pb-8 pt-24 sm:min-h-[94svh] sm:pb-12 sm:pt-32">
        {/* Live Volumetric WebGL Solar-Amber Eclipse Shader */}
        <WebGLEclipseHero />

        {/* Center Split Monumental Headline (Oren composition) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 sm:px-8 lg:px-12">
          <h1 className="flex w-full flex-col gap-2 font-heading text-[clamp(2.85rem,12vw,6.8rem)] font-medium leading-[0.95] tracking-[-0.04em] text-ink sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-[clamp(3.2rem,8vw,6.8rem)]">
            <span className="sd-hero-1">Build</span>
            <span className="sd-hero-2 self-end text-right sm:self-auto">Systems</span>
          </h1>
        </div>

        {/* Bottom Baseline Row (Oren anchor + Interfere restraint) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-6 sm:px-8 sm:pt-10 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
            <div className="max-w-md">
              <p className="font-heading text-base font-medium text-ink sm:text-xl">
                Scale operations without spreadsheet chaos
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted sm:mt-2">
                Custom business systems, deterministic workflow automation, and
                connected APIs engineered around how your team actually works.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                <DiscoveryCallTrigger
                  sourceLabel="Hero — Discuss Your System"
                  className="focus-royal inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-6 py-2.5 text-sm font-medium text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-200 hover:bg-brand-hover sm:w-auto"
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
              className="focus-royal inline-flex min-h-[36px] items-center gap-2 self-start text-xs font-medium text-muted transition-colors hover:text-ink sm:self-end"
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
              <p className="mt-2 max-w-[54ch] text-sm text-muted sm:text-base">
                Scroll to open the MacBook—switch modules, advance sample deals,
                approve items, or toggle automation rules directly.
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
