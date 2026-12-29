import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { FooterUtilityControls } from "@/components/footer/FooterInteractive";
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
    <footer className="relative overflow-hidden border-t border-line-strong bg-canvas/85 text-ink backdrop-blur-[2px]">
      {/* Compact 3-Zone Meta Band */}
      <div className="mx-auto max-w-7xl px-5 pt-7 sm:px-6 lg:px-8 lg:pt-8">
        <div className="grid gap-6 pb-4 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Primary Email + Phone + Legal + Quick Utility Actions */}
          <div className="lg:col-span-5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-heading inline-block break-all text-lg font-semibold tracking-[-0.02em] text-ink transition-opacity hover:opacity-75 sm:text-2xl"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="mt-1">
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-code inline-flex items-center gap-2 text-xs font-medium text-ink transition-opacity hover:opacity-75 sm:text-sm"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span>© 2026 {SITE_CONFIG.company}</span>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <Link href="/privacy" className="font-medium text-ink transition-colors hover:text-brand-text">
                Privacy
              </Link>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <Link href="/dme" className="font-medium text-ink transition-colors hover:text-brand-text">
                DME Engine
              </Link>
            </div>
            <FooterUtilityControls />
          </div>

          {/* Middle: Compact 2-Column Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-3">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 lg:grid-cols-1 lg:gap-y-1.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-heading text-xs font-medium text-ink transition-colors hover:text-brand-text sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Structured Label → Value Rows */}
          <div className="space-y-3 text-xs sm:text-sm lg:col-span-4">
            <div className="grid grid-cols-1 items-start gap-0.5 min-[380px]:grid-cols-[88px_1fr] min-[380px]:gap-3">
              <span className="text-xs font-semibold text-ink">Find us</span>
              <p className="text-xs leading-snug text-muted">
                {SITE_CONFIG.location} · Founded by {SITE_CONFIG.founder}
              </p>
            </div>

            <div className="grid grid-cols-1 items-start gap-0.5 min-[380px]:grid-cols-[88px_1fr] min-[380px]:gap-3">
              <span className="text-xs font-semibold text-ink">Start here</span>
              <DiscoveryCallTrigger
                sourceLabel="Footer — Discuss Your System"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-brand-text"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>
            </div>

            <div className="grid grid-cols-1 items-start gap-0.5 min-[380px]:grid-cols-[88px_1fr] min-[380px]:gap-3">
              <span className="text-xs font-semibold text-ink">More info</span>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink">
                <Link href="/about" className="transition-colors hover:text-brand-text">
                  About
                </Link>
                <Link href="/industries" className="transition-colors hover:text-brand-text">
                  Industries
                </Link>
                <Link href="/case-studies" className="transition-colors hover:text-brand-text">
                  Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Edge-to-Edge Kinetic Wide Brand Wordmark */}
      <div className="mx-auto max-w-[1440px]">
        <InteractiveWideWordmark />
      </div>
    </footer>
  );
}
