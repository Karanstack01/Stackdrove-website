import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { FooterUtilityControls } from "@/components/footer/FooterInteractive";
import { FooterPipelineShowcase } from "@/components/footer/FooterPipelineShowcase";
import { SITE_CONFIG } from "@/lib/site-config";

const FOOTER_COLUMNS = [
  {
    heading: "Solutions",
    links: [
      { label: "Custom Systems", href: "/solutions/custom-business-systems" },
      { label: "Workflow Automation", href: "/solutions/workflow-automation" },
      { label: "System Integration", href: "/solutions/system-integration" },
      { label: "SaaS Development", href: "/solutions/saas-development" },
    ],
  },
  {
    heading: "Systems",
    links: [
      { label: "All 12 Systems", href: "/systems" },
      { label: "CRM & Pipeline", href: "/systems/crm" },
      { label: "HRMS & People", href: "/systems/hrms" },
      { label: "MIS & DME Data", href: "/dme" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "How It Works", href: "/how-we-work" },
      { label: "Industries", href: "/industries" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "About & Contact", href: "/contact" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)]">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-7 sm:px-6 lg:px-8">
        {/* 1. Slim Operations Conveyor Animation */}
        <FooterPipelineShowcase />

        {/* 2. Balanced Compact Footer Grid */}
        <div className="mt-7 grid gap-8 border-t border-[var(--sd-border)] pt-7 lg:grid-cols-12 lg:items-start">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block transition-transform duration-200 hover:scale-[1.015]"
              aria-label="Stackdrove Home"
            >
              <BrandLogo variant="dark" className="sd-logo-for-light h-8 sm:h-9" />
              <BrandLogo variant="light" className="sd-logo-for-dark h-8 sm:h-9" />
            </Link>
            <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-[var(--sd-muted)]">
              {SITE_CONFIG.category}. Structured workflows, clean data, and
              scalable operational systems for growing businesses.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--sd-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#263F35] dark:text-[#C9EF36]" aria-hidden="true" />
                {SITE_CONFIG.location}
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--sd-text)] transition-colors hover:text-[#263F35] dark:hover:text-[#C9EF36]"
              >
                <Mail className="h-3.5 w-3.5 text-[#263F35] dark:text-[#C9EF36]" aria-hidden="true" />
                {SITE_CONFIG.email}
              </a>
            </div>
            <FooterUtilityControls />
          </div>

          {/* Clean 3-Column Balanced Links */}
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-heading text-[11px] font-bold tracking-[0.14em] text-[var(--sd-text)] uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[13px] text-[var(--sd-muted)] transition-colors hover:text-[var(--sd-text)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Action Column */}
          <div className="flex flex-col items-start lg:col-span-3 lg:items-end">
            <h3 className="font-heading text-[11px] font-bold tracking-[0.14em] text-[var(--sd-text)] uppercase">
              Start Here
            </h3>
            <DiscoveryCallTrigger
              sourceLabel="Footer — Discuss Your System"
              className="btn-sheen focus-royal mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#263F35] px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(38,63,53,0.45)] transition-colors hover:bg-[#1C3028]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9EF36]" aria-hidden="true" />
              <span>{SITE_CONFIG.shortCtaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </DiscoveryCallTrigger>
            <div className="mt-3 flex items-center gap-3 text-xs text-[var(--sd-muted)]">
              <Link href="/about" className="hover:text-[var(--sd-text)]">
                About
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/insights" className="hover:text-[var(--sd-text)]">
                Insights
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/privacy" className="hover:text-[var(--sd-text)]">
                Privacy
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Slim Bottom Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[var(--sd-border)] pt-4 text-[11.5px] text-[var(--sd-muted)] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2.5">
            <span>
              © 2026 {SITE_CONFIG.company}. {SITE_CONFIG.brandStatement}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#263F35]/20 bg-[#E9F0E9] px-2 py-0.5 text-[10.5px] font-semibold text-[#263F35] dark:border-[#C9EF36]/30 dark:bg-[#263F35]/35 dark:text-[#D7F562]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#263F35] sd-pulse dark:bg-[#C9EF36]" aria-hidden="true" />
              Open for inquiries
            </span>
          </div>
          <span>
            {SITE_CONFIG.tagline} · Founded by {SITE_CONFIG.founder}
          </span>
        </div>
      </div>
    </footer>
  );
}
