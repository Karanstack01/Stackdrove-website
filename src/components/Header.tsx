"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { ThemeToggle } from "@/components/ThemeProvider";
import {
  PRIMARY_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      {/* Midnight Navigation Pill */}
      <div
        className={`pointer-events-auto mx-auto flex items-center justify-between gap-3 rounded-full border border-[#FF8A00]/18 bg-[#0B1220]/96 backdrop-blur-xl transition-all duration-200 ${
          scrolled
            ? "h-[58px] max-w-6xl px-4 shadow-[0_14px_34px_-16px_rgba(6, 11, 20,0.48)] sm:px-5"
            : "h-[64px] max-w-7xl px-5 shadow-[0_10px_24px_-16px_rgba(6, 11, 20,0.36)] sm:px-6"
        }`}
      >
        <Link
          href="/"
          prefetch={true}
          className="flex items-center rounded-full py-1"
          aria-label="StackDrove Home"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo
            variant="light"
            className={`transition-all duration-200 ${
              scrolled ? "h-7 sm:h-[30px]" : "h-7 sm:h-8"
            }`}
          />
        </Link>

        {/* Clean 6-item consultancy + SaaS navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[#FF8A00] font-bold text-[#0B1220]"
                    : "text-[#E2E8F0]/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Theme Switch + Primary CTA: Discuss Your System */}
        <div className="hidden lg:flex items-center gap-2.5">
          <ThemeToggle />
          <DiscoveryCallTrigger
            sourceLabel="Header — Discuss Your System"
            className="btn-sheen focus-orange inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FF8A00] px-4.5 py-2 text-xs font-extrabold tracking-wide text-[#0B1220] transition-colors duration-150 hover:bg-[#FFA133]"
          >
            <span>{SITE_CONFIG.primaryCtaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </DiscoveryCallTrigger>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="focus-orange inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileOpen ? (
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            ) : (
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto sd-drawer-in mx-auto mt-2.5 max-w-md rounded-3xl border border-[#FF8A00]/20 bg-[#0E1626]/98 p-4 text-white shadow-[0_20px_50px_-16px_rgba(6, 11, 20,0.65)] backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={true}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#FF8A00] font-bold text-[#0B1220]"
                      : "text-[#E2E8F0] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0B1220]" />
                  )}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-white/12 pt-4">
            <DiscoveryCallTrigger
              sourceLabel="Mobile Menu — Discuss Your System"
              onBeforeOpen={() => setMobileOpen(false)}
              className="btn-sheen flex w-full items-center justify-center gap-2 rounded-full bg-[#FF8A00] px-4 py-3 text-xs font-extrabold tracking-wide text-[#0B1220]"
            >
              <span>{SITE_CONFIG.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </DiscoveryCallTrigger>
            <p className="mt-2.5 text-center text-[11px] text-[#94A3B8]">
              {SITE_CONFIG.location} · {SITE_CONFIG.email}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
