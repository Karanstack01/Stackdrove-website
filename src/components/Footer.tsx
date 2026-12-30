import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { CookieSettingsButton } from "@/components/footer/CookieSettingsButton";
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
      {/* Compact 3-Zone Meta Band — cleanly structured & aligned across every screen ratio */}
      <div className="mx-auto max-w-7xl px-5 pb-4 pt-8 sm:px-6 sm:pb-5 lg:px-8 lg:pt-9">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Primary Email + Phone + Legal + Quick Utility Actions */}
          <div className="min-w-0 lg:col-span-5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-heading inline-block break-all text-xl font-semibold leading-tight tracking-[-0.02em] text-ink transition-opacity hover:opacity-75 sm:text-2xl"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="mt-1.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-code inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink sm:text-sm"
              >
                {SITE_CONFIG.phone}
              </a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
              <span>© 2026 {SITE_CONFIG.company}</span>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <Link href="/privacy" className="font-medium text-ink transition-colors hover:text-brand-text">
                Privacy
              </Link>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <Link href="/terms" className="font-medium text-ink transition-colors hover:text-brand-text">
                Terms
              </Link>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <Link href="/refund" className="font-medium text-ink transition-colors hover:text-brand-text">
                Refunds
              </Link>
              <span className="text-line-strong" aria-hidden="true">·</span>
              <CookieSettingsButton />
            </div>
            <FooterUtilityControls />
          </div>

          {/* Middle: Balanced Navigation Grid with crisp mobile divider */}
          <nav
            aria-label="Footer navigation"
            className="border-t border-line pt-5 lg:col-span-3 lg:border-t-0 lg:pt-0"
          >
            <ul className="grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3 lg:max-w-none lg:grid-cols-1 lg:gap-y-2">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-heading inline-flex min-h-[28px] items-center text-[13px] font-medium text-ink transition-colors hover:text-brand-text sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Strictly Aligned Label → Value Rows */}
          <div className="space-y-3 border-t border-line pt-5 text-xs sm:text-sm lg:col-span-4 lg:border-t-0 lg:pt-0">
            <div className="grid grid-cols-[80px_1fr] items-baseline gap-3 sm:grid-cols-[88px_1fr]">
              <span className="text-xs font-semibold text-ink">Find us</span>
              <p className="text-xs leading-relaxed text-muted">
                {SITE_CONFIG.location} · Founded by {SITE_CONFIG.founder}
              </p>
            </div>

            <div className="grid grid-cols-[80px_1fr] items-baseline gap-3 sm:grid-cols-[88px_1fr]">
              <span className="text-xs font-semibold text-ink">Start here</span>
              <DiscoveryCallTrigger
                sourceLabel="Footer — Discuss Your System"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition-colors hover:text-brand-text"
              >
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>
            </div>

            <div className="grid grid-cols-[80px_1fr] items-baseline gap-3 sm:grid-cols-[88px_1fr]">
              <span className="text-xs font-semibold text-ink">More info</span>
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-ink">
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

      {/* Compact Edge-to-Edge Kinetic Wide Brand Wordmark (auto-hides floating BackToTop here so zero overlap) */}
      <div id="sd-footer-wordmark" className="mx-auto max-w-[1440px]">
        <InteractiveWideWordmark />
      </div>
    </footer>
  );
}
