"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  Database,
  Layers,
  MessageSquare,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { LayeredGeometry } from "@/components/LayeredGeometry";
import { HeroOperationsPreview } from "@/components/previews/HeroOperationsPreview";
import { SITE_CONFIG } from "@/lib/site-config";

const CORE_DOMAINS = [
  { label: "CRM & Sales", icon: Briefcase },
  { label: "HRMS Portal", icon: ShieldCheck },
  { label: "Workflow Engine", icon: Workflow },
  { label: "MIS Dashboards", icon: BarChart3 },
  { label: "Data Quality", icon: Database },
  { label: "WhatsApp API", icon: MessageSquare },
] as const;

export function HeroStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight * 0.9);
      const progressed = Math.min(1, Math.max(0, -rect.top / total));
      setScrollRatio(progressed);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-y", `${(nx * 4.5).toFixed(2)}deg`);
    el.style.setProperty("--tilt-x", `${(-ny * 3.5).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-x", "0deg");
  };

  const headlineStyle = {
    transform: `translate3d(0, ${(scrollRatio * -26).toFixed(1)}px, 0) scale(${(1 - scrollRatio * 0.03).toFixed(3)})`,
    opacity: Math.max(0.36, 1 - scrollRatio * 0.72),
  };

  const previewScrollStyle = {
    transform: `translate3d(0, ${(scrollRatio * -16).toFixed(1)}px, 0) scale(${(1 + scrollRatio * 0.022).toFixed(3)})`,
  };

  const leftFloatStyle = {
    transform: `translate3d(${(scrollRatio * -28).toFixed(1)}px, ${(scrollRatio * -20).toFixed(1)}px, 0)`,
    opacity: Math.max(0.18, 1 - scrollRatio * 1.1),
  };

  const rightFloatStyle = {
    transform: `translate3d(${(scrollRatio * 28).toFixed(1)}px, ${(scrollRatio * -20).toFixed(1)}px, 0)`,
    opacity: Math.max(0.18, 1 - scrollRatio * 1.1),
  };

  return (
    <section
      ref={sectionRef}
      className="ambient-mist relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36"
    >
      {/* Subtle architectural grid */}
      <div
        className="geometry-grid-light pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Crisp pure-SVG Layered Geometry on right flank */}
      <LayeredGeometry
        variant="hero-right"
        className="pointer-events-none absolute -right-20 top-8 hidden h-[430px] w-[430px] opacity-85 lg:block dark:opacity-55"
      />

      {/* Crisp isometric SVG layered geometry on left flank */}
      <LayeredGeometry
        variant="hero-left"
        className="pointer-events-none absolute -left-16 top-20 hidden h-[300px] w-[300px] opacity-75 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading zone with Floating Technical Modules */}
        <div className="relative mx-auto max-w-7xl py-4">
          {/* LEFT Floating Module Cards */}
          <div
            style={leftFloatStyle}
            className="fade-group pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-56 lg:block will-change-transform"
            aria-hidden="true"
          >
            <div className="sd-orbit-a glass-light pointer-events-auto absolute left-0 top-6 flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1220] text-[#FF8A00]">
                <Workflow className="h-4.5 w-4.5" />
              </span>
              <div className="text-left">
                <p className="font-heading text-xs font-bold text-[#0B1220]">
                  Workflow Engine
                </p>
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#7C3F00]">
                  <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
                  Rule-based triggers
                </p>
              </div>
            </div>

            <div className="sd-orbit-c glass-light pointer-events-auto absolute -left-1 top-[46%] flex items-center gap-2.5 rounded-full px-3.5 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF8A00]/40 text-[#0B1220]">
                <Briefcase className="h-3.5 w-3.5" />
              </span>
              <p className="text-[11px] font-semibold text-[#0B1220] whitespace-nowrap">
                CRM & Pipeline
              </p>
            </div>

            <div className="sd-orbit-b glass-light pointer-events-auto absolute bottom-4 left-3 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1220]/10 text-[#0B1220]">
                <Database className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="font-heading text-[11px] font-bold text-[#0B1220]">
                  Data Quality
                </p>
                <p className="text-[11px] text-[#475569]">DME concept</p>
              </div>
            </div>
          </div>

          {/* RIGHT Floating Module Cards */}
          <div
            style={rightFloatStyle}
            className="fade-group pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-56 lg:block will-change-transform"
            aria-hidden="true"
          >
            <div className="sd-orbit-b glass-light pointer-events-auto absolute right-0 top-4 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B1220] text-[#FF8A00]">
                  <BarChart3 className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="font-heading text-xs font-bold text-[#0B1220]">
                    MIS Intelligence
                  </p>
                  <p className="text-[11px] font-medium text-[#7C3F00]">
                    Live KPI views
                  </p>
                </div>
              </div>
              <div className="mt-2.5 flex h-5 items-end gap-1">
                {[42, 68, 55, 84, 72, 100].map((h, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-sm ${
                      i === 5 ? "bg-[#0B1220]" : "bg-[#FF8A00]"
                    }`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="sd-orbit-a glass-light pointer-events-auto absolute -right-1 top-[50%] flex items-center gap-2.5 rounded-full px-3.5 py-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF8A00]/40 text-[#0B1220]">
                <MessageSquare className="h-3.5 w-3.5" />
              </span>
              <p className="text-[11px] font-semibold text-[#0B1220] whitespace-nowrap">
                WhatsApp API
              </p>
            </div>

            <div className="sd-orbit-c glass-light pointer-events-auto absolute bottom-6 right-4 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1220]/10 text-[#0B1220]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="font-heading text-[11px] font-bold text-[#0B1220]">
                  HRMS & Control
                </p>
                <p className="text-[11px] text-[#475569]">Role-scoped</p>
              </div>
            </div>
          </div>

          {/* Centered Editorial Consultancy Headline */}
          <div
            style={headlineStyle}
            className="relative z-20 mx-auto max-w-3xl text-center will-change-transform"
          >
            {/* Technical label pill */}
            <Link
              href="/systems"
              prefetch={true}
              className="sd-hero-1 glass-pill-light inline-flex items-center gap-2.5 rounded-full py-1 pl-1.5 pr-4 text-xs font-medium text-[#0B1220] transition-colors hover:border-[#0B1220] whitespace-nowrap"
            >
              <span className="font-code rounded-full bg-[#0B1220] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#FF8A00] uppercase">
                12 MODULES
              </span>
              <span>Business Systems Engineering</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#0B1220]" aria-hidden="true" />
            </Link>

            <h1 className="sd-hero-2 font-heading text-metallic-dark mt-7 text-[clamp(2.65rem,6.5vw,5.25rem)] font-extrabold leading-[1.03] tracking-[-0.04em]">
              Smarter Systems.
              <br />
              Stronger Business.
            </h1>

            <p className="sd-hero-3 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-xl sm:leading-relaxed">
              We bridge business operations consultancy and modern software
              engineering—replacing spreadsheet sprawl with connected systems,
              workflow automation, and executive visibility.
            </p>

            <div className="sd-hero-4 mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <DiscoveryCallTrigger
                sourceLabel="Hero — Discuss Your System"
                className="btn-sheen shadow-midnight inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0B1220] px-7 py-3.5 text-sm font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1E293B] sm:w-auto"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
              </DiscoveryCallTrigger>
              <Link
                href="/solutions"
                prefetch={true}
                className="glass-pill-light inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold text-[#0B1220] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#0B1220] sm:w-auto"
              >
                <Layers className="h-4 w-4 shrink-0 text-[#9A4E00]" aria-hidden="true" />
                <span>Explore Solutions</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Rich Midnight 3-Pane Product Interface Mockup */}
        <div
          className="sd-hero-5 mx-auto mt-12 max-w-5xl sm:mt-16 [perspective:1400px]"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div style={previewScrollStyle} className="will-change-transform">
            <div
              ref={stageRef}
              style={{
                transform:
                  "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
                transition: "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1)",
              }}
              className="will-change-transform"
            >
              <HeroOperationsPreview />
            </div>
          </div>
        </div>

        {/* Grounded Technical Capabilities Strip */}
        <div className="mx-auto mt-14 max-w-5xl border-t border-[#0B1220]/10 pt-8">
          <p className="font-code mb-5 text-center text-[11px] font-semibold tracking-[0.2em] text-[#475569] uppercase">
            CORE SYSTEM DOMAINS // STACKDROVE ARCHITECTURE
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {CORE_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.label}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1220]"
                >
                  <Icon className="h-4 w-4 text-[#9A4E00]" aria-hidden="true" />
                  <span>{domain.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
