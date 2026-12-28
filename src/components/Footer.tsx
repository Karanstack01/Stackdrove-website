import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { FooterUtilityControls } from "@/components/footer/FooterInteractive";
import { FooterPipelineShowcase } from "@/components/footer/FooterPipelineShowcase";
import { InteractiveWideWordmark } from "@/components/footer/InteractiveWideWordmark";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "Systems", href: "/systems" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line-strong bg-canvas/75 text-ink backdrop-blur-[2px]">
      {/* Slim Operations Engine Conveyor Strip */}
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-6 lg:px-8">
        <FooterPipelineShowcase />
      </div>

      {/* Editorial 3-Zone Meta Band */}
      <div className="mx-auto max-w-7xl px-5 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-6 sm:justify-end">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-ink">
            <span>{SITE_CONFIG.location} · Open for inquiries</span>
          </p>
        </div>

        <div className="grid gap-10 pb-8 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Primary Email + Phone + Legal + Quick Utility Actions */}
          <div className="lg:col-span-5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-heading inline-block break-all text-xl font-semibold tracking-[-0.02em] text-ink transition-opacity hover:opacity-75 sm:text-2xl lg:text-[28px]"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="mt-2">
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-code inline-flex items-center gap-2 text-sm font-medium text-ink transition-opacity hover:opacity-75"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
            <div className="mt-4 space-y-1 text-xs leading-relaxed text-muted">
              <p>© 2026 {SITE_CONFIG.company}</p>
              <p>{SITE_CONFIG.brandStatement}</p>
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs font-medium text-ink">
              <Link
                href="/privacy"
                className="transition-colors hover:text-muted"
              >
                Privacy
              </Link>
              <span className="text-line-strong" aria-hidden="true">
                /
              </span>
              <Link
                href="/dme"
                className="transition-colors hover:text-muted"
              >
                DME Engine
              </Link>
            </div>
            <FooterUtilityControls />
          </div>

          {/* Middle: Vertical Navigation Stack */}
          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-heading text-sm font-medium text-ink transition-colors hover:text-muted"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Structured Label → Value Rows */}
          <div className="space-y-5 text-sm lg:col-span-4">
            <div className="grid grid-cols-[100px_1fr] items-start gap-4">
              <span className="text-xs font-semibold text-ink">Find us</span>
              <div className="space-y-0.5 text-[13px] leading-snug text-ink">
                <p>{SITE_CONFIG.location}</p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-code block text-xs text-muted transition-colors hover:text-ink"
                >
                  {SITE_CONFIG.phone}
                </a>
                <p className="text-xs text-muted">
                  Founded by {SITE_CONFIG.founder}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-[100px_1fr] items-start gap-4">
              <span className="text-xs font-semibold text-ink">Start here</span>
              <div className="space-y-1 text-[13px] leading-snug">
                <DiscoveryCallTrigger
                  sourceLabel="Footer — Discuss Your System"
                  className="inline-flex items-center gap-1 font-semibold text-ink transition-colors hover:text-muted"
                >
                  <span>{SITE_CONFIG.primaryCtaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </DiscoveryCallTrigger>
                <p className="text-xs text-muted">{SITE_CONFIG.tagline}</p>
              </div>
            </div>

            <div className="grid grid-cols-[100px_1fr] items-start gap-4">
              <span className="text-xs font-semibold text-ink">More info</span>
              <div className="flex flex-col items-start space-y-1 text-[13px] text-ink">
                <Link
                  href="/about"
                  className="transition-colors hover:text-muted"
                >
                  About StackDrove
                </Link>
                <Link
                  href="/industries"
                  className="transition-colors hover:text-muted"
                >
                  Industries
                </Link>
                <Link
                  href="/case-studies"
                  className="transition-colors hover:text-muted"
                >
                  Case Studies &amp; Insights
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Kinetic Wide Brand Wordmark */}
      <div className="mx-auto max-w-[1440px]">
        <InteractiveWideWordmark />
      </div>
    </footer>
  );
}
