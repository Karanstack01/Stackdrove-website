import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { LayeredGeometry } from "@/components/LayeredGeometry";
import { ALL_FOOTER_LINKS, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#FF8A00]/18 bg-[#0B1220] text-[#F1F5F9]">
      <LayeredGeometry
        variant="section"
        className="pointer-events-none absolute -bottom-20 -right-16 h-80 w-80 text-white opacity-45"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block transition-transform duration-200 hover:scale-[1.015]"
              aria-label="StackDrove Home"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {SITE_CONFIG.category}. We help growing businesses eliminate
              operational inefficiencies, connect workflows, and build scalable
              operational infrastructure.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#FFE0B8]">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.domain}
                </a>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <div>
              <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-white uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {ALL_FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-white uppercase">
                Solutions
              </h3>
              <ul className="mt-4 space-y-2.5">
                {ALL_FOOTER_LINKS.solutions.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-white uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5">
                {ALL_FOOTER_LINKS.connect.map((link) => (
                  <li key={link.href}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-[#94A3B8] transition-colors hover:text-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-[#94A3B8] transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="glass-dark glass-dark-hover mt-6 rounded-2xl p-4">
                <p className="text-xs font-semibold text-white">
                  Free 30-Min Discovery Call
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  Review your current operational workflows and identify high-impact improvements.
                </p>
                <DiscoveryCallTrigger
                  sourceLabel="Footer — Discovery Call"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#FF8A00] hover:text-white hover:underline"
                >
                  <span>Schedule now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </DiscoveryCallTrigger>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#94A3B8]">
            © 2026 {SITE_CONFIG.company}. Founded by{" "}
            {SITE_CONFIG.founder}. All rights reserved.
          </p>
          <p className="font-heading text-[11px] font-semibold tracking-[0.2em] text-[#94A3B8] uppercase">
            {SITE_CONFIG.brandStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
