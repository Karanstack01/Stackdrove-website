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
import {
  HeroOperationsPreview,
  type ModuleKey,
} from "@/components/previews/HeroOperationsPreview";
import { GeometryBackdrop } from "@/components/ui/GeometryBackdrop";
import { SITE_CONFIG } from "@/lib/site-config";

const ORBIT_NODES: {
  id: string;
  label: string;
  sub: string;
  icon: typeof Briefcase;
  target: ModuleKey;
}[] = [
  { id: "wf", label: "Workflow Engine", sub: "Live rules", icon: Workflow, target: "workflow" },
  { id: "crm", label: "CRM & Pipeline", sub: "Deal stages", icon: Briefcase, target: "crm" },
  { id: "inv", label: "Receivables", sub: "Auto alerts", icon: Database, target: "invoice" },
  { id: "mis", label: "MIS Intelligence", sub: "KPI views", icon: BarChart3, target: "overview" },
  { id: "wa", label: "WhatsApp API", sub: "Notifications", icon: MessageSquare, target: "workflow" },
  { id: "hr", label: "HRMS Portal", sub: "Approvals", icon: ShieldCheck, target: "hrms" },
];

const CORE_DOMAINS: { label: string; icon: typeof Briefcase; target: ModuleKey }[] = [
  { label: "CRM & Sales", icon: Briefcase, target: "crm" },
  { label: "HRMS Portal", icon: ShieldCheck, target: "hrms" },
  { label: "Workflow Engine", icon: Workflow, target: "workflow" },
  { label: "MIS Dashboards", icon: BarChart3, target: "overview" },
  { label: "Receivables", icon: Database, target: "invoice" },
  { label: "WhatsApp API", icon: MessageSquare, target: "workflow" },
];

export function HeroStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const orbitNodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pausedRef = useRef(false);
  const angleRef = useRef(0);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeModule, setActiveModule] = useState<ModuleKey>("overview");

  const jumpToModule = (target: ModuleKey) => {
    setActiveModule(target);
    const el = document.getElementById("live-workspace");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // True 60fps smooth elliptical orbit for all 6 floating module cards
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lastTs = performance.now();
    let speed = reduced ? 0 : 0.075; // radians/sec — calm, serene orbit (~84s/lap)

    const positionNodes = (baseAngle: number) => {
      // Generous elliptical orbit engineered to NEVER overlap the centered
      // badge (top), headline/subtitle (middle), or CTA buttons (bottom).
      const rx = 500;
      const ry = 236;
      const count = ORBIT_NODES.length;
      for (let i = 0; i < count; i++) {
        const el = orbitNodeRefs.current[i];
        if (!el) continue;
        const theta = baseAngle + (i * Math.PI * 2) / count;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = (Math.sin(theta) + 1) / 2;
        const scale = 0.92 + depth * 0.08;
        const opacity = 0.8 + depth * 0.2;
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = depth > 0.5 ? "15" : "5";
      }
    };

    positionNodes(angleRef.current);

    if (reduced) return;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const targetSpeed = pausedRef.current ? 0 : 0.075;
      speed += (targetSpeed - speed) * 0.08;
      angleRef.current += speed * dt;
      positionNodes(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Scroll parallax depth
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight * 0.9);
      setScrollRatio(Math.min(1, Math.max(0, -rect.top / total)));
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
    el.style.setProperty("--tilt-y", `${(nx * 2.8).toFixed(2)}deg`);
    el.style.setProperty("--tilt-x", `${(-ny * 2.0).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-x", "0deg");
  };

  // Apple-keynote continuous scroll-linked pop-up physics for Operations Workspace
  const [workspaceProgress, setWorkspaceProgress] = useState(0);
  const workspaceWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setWorkspaceProgress(1));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const measure = () => {
      const el = workspaceWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Smoothly pop up from 0 (entering bottom) to 1 (comfortably framed)
      const raw = (vh * 0.96 - rect.top) / (vh * 0.58);
      const clamped = Math.min(1, Math.max(0, raw));
      // Ease-out cubic for silky Apple deceleration
      const eased = 1 - Math.pow(1 - clamped, 3);
      setWorkspaceProgress(eased);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const headlineStyle = {
    transform: `translate3d(0, ${(scrollRatio * -18).toFixed(1)}px, 0) scale(${(1 - scrollRatio * 0.025).toFixed(3)})`,
    opacity: Math.max(0.4, 1 - scrollRatio * 0.65),
  };

  const popScale = 0.92 + workspaceProgress * 0.08;
  const popLift = (1 - workspaceProgress) * 38;
  const popTiltX = (1 - workspaceProgress) * 10;
  const popOpacity = 0.72 + workspaceProgress * 0.28;

  const previewScrollStyle = {
    transform: `perspective(1400px) translate3d(0, ${popLift.toFixed(1)}px, 0) rotateX(${popTiltX.toFixed(2)}deg) scale(${popScale.toFixed(3)})`,
    opacity: popOpacity,
    transformOrigin: "center top",
  };

  return (
    <section
      ref={sectionRef}
      className="ambient-mist relative overflow-hidden pb-12 pt-24 sm:pb-16 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      {/* Theme-matched isometric layered-geometry brand backdrop */}
      <GeometryBackdrop variant="hero" className="absolute inset-0" />

      {/* Subtle architectural background grid */}
      <div
        className="geometry-grid-light pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading zone with wide zero-overlap 60fps orbiting module pills */}
        <div
          className="fade-group relative mx-auto flex min-h-[288px] max-w-6xl items-center justify-center py-6 sm:min-h-[360px] sm:py-10 lg:min-h-[560px] lg:py-16"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          {/* Minimalist whisper-thin orbital track matching rx=500, ry=236 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[472px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--sd-border)] opacity-65 lg:block"
          />

          {/* 6 Continuously Orbiting Interactive Module Cards */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {ORBIT_NODES.map((node, i) => {
              const Icon = node.icon;
              const isSelected = activeModule === node.target;
              return (
                <button
                  key={node.id}
                  ref={(el) => {
                    orbitNodeRefs.current[i] = el;
                  }}
                  type="button"
                  data-cursor="preview"
                  onClick={() => jumpToModule(node.target)}
                  aria-label={`Preview ${node.label} in live sandbox`}
                  className={`focus-royal pointer-events-auto absolute left-1/2 top-1/2 flex cursor-pointer items-center gap-2.5 rounded-2xl border bg-[var(--sd-surface)] px-3.5 py-2.5 text-left shadow-[0_10px_28px_-14px_rgba(36,43,39,0.18)] backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#263F35]/65 hover:shadow-[0_14px_32px_-12px_rgba(36,43,39,0.24)] will-change-transform ${
                    isSelected
                      ? "border-[#263F35]/70"
                      : "border-[var(--sd-border-strong)]"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-[#263F35] text-white"
                        : "bg-[var(--sd-surface-2)] text-[var(--sd-text)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading whitespace-nowrap text-xs font-semibold text-[var(--sd-text)]">
                      {node.label}
                    </p>
                    <p className="whitespace-nowrap text-xs font-normal text-[var(--sd-muted)]">
                      {node.sub}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Centered Editorial Headline — crisp, refined, readable in Light & Dark */}
          <div
            style={headlineStyle}
            className="relative z-20 mx-auto max-w-2xl rounded-3xl px-4 py-6 text-center will-change-transform sm:px-8"
          >
            <Link
              href="/systems"
              prefetch={true}
              className="sd-hero-1 glass-pill-light group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full py-1.5 pl-2 pr-4 text-xs font-semibold text-[var(--sd-text)] transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 hover:border-[#263F35]/60 sm:text-sm"
            >
              <span className="font-code rounded-full bg-[var(--sd-surface-2)] px-2.5 py-0.5 text-xs font-semibold tracking-wide text-[var(--sd-text)]">
                12 Modules
              </span>
              <span>Business Systems Engineering</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-[var(--sd-muted)] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <h1 className="sd-hero-2 font-heading mt-6 text-[clamp(2.1rem,4.3vw,3.45rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[var(--sd-text)]">
              Smarter Systems.
              <br />
              Stronger Business.
            </h1>

            <p className="sd-hero-3 mx-auto mt-4 max-w-xl text-[15px] font-normal leading-relaxed text-[var(--sd-muted)] sm:text-[17px]">
              We connect operations consultancy with software engineering—replacing
              spreadsheet sprawl with structured workflows and live visibility.
            </p>

            <div className="sd-hero-4 mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <DiscoveryCallTrigger
                sourceLabel="Hero — Discuss Your System"
                className="btn-sheen shadow-royal inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263F35] px-6 py-3 text-sm font-semibold text-white transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 hover:bg-[#1C3028] sm:w-auto"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>
              <Link
                href="/solutions"
                prefetch={true}
                className="glass-pill-light inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold text-[var(--sd-text)] transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 hover:border-[var(--sd-text)]/40 sm:w-auto"
              >
                <Layers className="h-4 w-4 shrink-0 text-[var(--sd-muted)]" aria-hidden="true" />
                <span>Explore Solutions</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Apple-keynote continuous 3D pop-up Interactive 3-Pane Workspace Sandbox */}
        <div
          ref={workspaceWrapRef}
          className="mx-auto mt-6 max-w-5xl sm:mt-8 [perspective:1400px]"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          <div style={previewScrollStyle} className="will-change-transform">
            <div
              ref={stageRef}
              style={{
                transform:
                  "rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
                transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="will-change-transform"
            >
              <HeroOperationsPreview
                activeModule={activeModule}
                onModuleChange={setActiveModule}
              />
            </div>
          </div>
        </div>

        {/* Interactive Core System Domains Strip */}
        <div className="mx-auto mt-12 max-w-5xl border-t border-[var(--sd-border)] pt-7">
          <p className="font-code mb-4 text-center text-xs font-semibold tracking-[0.01em] text-[var(--sd-muted)]">
            Core System Domains // Hover ring to pause · Click to preview
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {CORE_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              const selected = activeModule === domain.target;
              return (
                <button
                  key={domain.label}
                  type="button"
                  onClick={() => jumpToModule(domain.target)}
                  className={`focus-royal inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-200 sm:text-sm ${
                    selected
                      ? "border-[#263F35]/65 bg-[var(--sd-surface)] text-[var(--sd-text)]"
                      : "border-[var(--sd-border)] bg-[var(--sd-surface)]/75 text-[var(--sd-muted)] hover:border-[var(--sd-border-strong)] hover:text-[var(--sd-text)]"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${selected ? "text-[#263F35]" : "text-[var(--sd-muted)]"}`}
                    aria-hidden="true"
                  />
                  <span>{domain.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
