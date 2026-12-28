"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, ChevronRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import {
  HeroOperationsPreview,
  type ModuleKey,
} from "@/components/previews/HeroOperationsPreview";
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
      <section className="relative flex min-h-[94svh] flex-col justify-between overflow-hidden border-b border-line bg-transparent pb-10 pt-28 sm:pb-12 sm:pt-32">
        {/* Atmospheric Glowing Solar-Amber Eclipse Horizon Ring (inspired by Oren 00:00) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Warm atmospheric radial horizon bloom */}
          <div
            className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-[68px] transition-opacity duration-500 sm:h-[680px] sm:w-[680px]"
            style={{
              background:
                "radial-gradient(circle, rgba(234, 88, 12, 0.34) 0%, rgba(194, 65, 12, 0.16) 44%, transparent 72%)",
            }}
          />

          {/* Crisp glowing crescent rim arc */}
          <div
            className="sd-eclipse-breathe absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[520px] sm:w-[520px] lg:h-[620px] lg:w-[620px]"
            style={{
              boxShadow:
                "inset -2px 0 0 rgba(251, 146, 60, 0.72), 14px 0 42px -8px rgba(234, 88, 12, 0.45), -1px 0 0 rgba(251, 146, 60, 0.14)",
              borderRight: "1px solid rgba(253, 186, 116, 0.55)",
            }}
          />

          {/* Delicate horizontal kinetic light streaks */}
          <div
            className="absolute left-1/2 top-[44%] h-[1px] w-[580px] -translate-x-1/2 opacity-40"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(251,146,60,0.65) 50%, transparent 100%)",
            }}
          />
          <div
            className="absolute left-1/2 top-[56%] h-[1px] w-[420px] -translate-x-1/2 opacity-30"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(251,146,60,0.5) 50%, transparent 100%)",
            }}
          />
        </div>

        {/* Center Split Monumental Headline (Oren composition) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 sm:px-8 lg:px-12">
          <h1 className="flex w-full flex-col gap-3 font-heading text-[clamp(3.2rem,8vw,6.8rem)] font-medium leading-[0.95] tracking-[-0.04em] text-ink sm:flex-row sm:items-center sm:justify-between">
            <span className="sd-hero-1">Build</span>
            <span className="sd-hero-2 sm:text-right">Systems</span>
          </h1>
        </div>

        {/* Bottom Baseline Row (Oren anchor + Interfere restraint) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-10 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-md">
              <p className="font-heading text-lg font-medium text-ink sm:text-xl">
                Scale operations without spreadsheet chaos
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Custom business systems, deterministic workflow automation, and
                connected APIs engineered around how your team actually works.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <DiscoveryCallTrigger
                  sourceLabel="Hero — Discuss Your System"
                  className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-brand-ink shadow-sm transition-colors duration-200 hover:bg-brand-hover"
                >
                  <span>{SITE_CONFIG.primaryCtaLabel}</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </DiscoveryCallTrigger>

                <Link
                  href="/solutions"
                  prefetch={true}
                  className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-line-strong bg-surface/65 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur-sm transition-colors duration-200 hover:border-ink"
                >
                  <span>See capabilities</span>
                </Link>
              </div>
            </div>

            <a
              href="#live-workspace"
              className="focus-royal inline-flex items-center gap-2 self-start text-xs font-medium text-muted transition-colors hover:text-ink sm:self-end"
            >
              <span>Scroll down</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Rising Live Interactive Operations Workspace Sandbox (Interfere 00:00 transition) */}
      <section className="relative z-10 border-b border-line bg-canvas/65 py-16 backdrop-blur-[2px] sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight tracking-[-0.025em] text-ink">
                Live operations workspace
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm text-muted">
                Switch modules, advance sample deals, approve items, or toggle
                automation rules directly.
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

          <HeroOperationsPreview
            activeModule={activeModule}
            onModuleChange={setActiveModule}
          />
        </div>
      </section>
    </>
  );
}
