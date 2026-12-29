"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Database,
  Layers,
  Menu,
  Search,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { IconResolver } from "@/components/IconResolver";
import { ThemeToggle } from "@/components/ThemeProvider";
import { QuickCommandButton } from "@/components/ui/QuickCommand";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import {
  PRIMARY_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
  SITE_CONFIG,
} from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const closeTimerRef = useRef<number | null>(null);
  const [hoverHref, setHoverHref] = useState<string | null>(null);
  const [pill, setPill] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSolutionsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const activeHref =
    PRIMARY_NAV_ITEMS.find((item) => isActive(item.href))?.href ?? null;
  const targetHref = hoverHref ?? activeHref;

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || !targetHref) {
      const id = requestAnimationFrame(() =>
        setPill((prev) => ({ ...prev, opacity: 0 }))
      );
      return () => cancelAnimationFrame(id);
    }
    const targetEl = itemRefs.current[targetHref];
    if (!targetEl) return;
    const id = requestAnimationFrame(() => {
      const navRect = navEl.getBoundingClientRect();
      const itemRect = targetEl.getBoundingClientRect();
      setPill({
        left: itemRect.left - navRect.left,
        width: itemRect.width,
        opacity: 1,
      });
    });
    return () => cancelAnimationFrame(id);
  }, [targetHref, scrolled]);

  const openMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setSolutionsOpen(true);
    setHoverHref("/solutions");
  };

  const scheduleCloseMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setSolutionsOpen(false);
    }, 150);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[60] px-3 pt-2.5 sm:px-5 sm:pt-3.5">
        <div ref={headerRef} className="relative mx-auto max-w-[1216px]">
          {/* Balanced 3-zone floating frosted pill — responsive from 320px to 4K */}
          <div
            data-scrolled={scrolled ? "true" : "false"}
            className={`sd-glass-nav pointer-events-auto mx-auto flex items-center justify-between gap-2 rounded-full text-[var(--sd-text)] transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-2 xl:gap-4 ${
              scrolled
                ? "h-14 max-w-[1120px] pl-3.5 pr-2 sm:h-14 sm:pl-6 sm:pr-2.5 lg:pl-5 xl:h-[60px] xl:pl-7 xl:pr-3"
                : "h-14 max-w-[1216px] pl-3.5 pr-2 sm:h-16 sm:pl-7 sm:pr-3 lg:pl-6 xl:h-16 xl:pl-8 xl:pr-3.5"
            }`}
          >
            {/* LEFT ZONE: Brand Logo with clean optical breathing room inside pill arc */}
            <Link
              href="/"
              prefetch={true}
              className="flex min-w-0 shrink items-center justify-self-start py-1 transition-opacity duration-200 hover:opacity-90"
              aria-label="Stackdrove Home"
              onClick={() => {
                setMobileOpen(false);
                setSolutionsOpen(false);
              }}
            >
              <BrandLogo
                variant="dark"
                className={`sd-logo-for-light transition-[height] duration-300 ${
                  scrolled
                    ? "h-5 min-[380px]:h-6 sm:h-7 lg:h-7 xl:h-8"
                    : "h-5.5 min-[380px]:h-6.5 sm:h-8 lg:h-8 xl:h-9"
                }`}
              />
              <BrandLogo
                variant="light"
                className={`sd-logo-for-dark transition-[height] duration-300 ${
                  scrolled
                    ? "h-5 min-[380px]:h-6 sm:h-7 lg:h-7 xl:h-8"
                    : "h-5.5 min-[380px]:h-6.5 sm:h-8 lg:h-8 xl:h-9"
                }`}
              />
            </Link>

            {/* CENTER ZONE: Mathematically Centered Primary Nav */}
            <nav
              ref={navRef}
              aria-label="Primary navigation"
              onMouseLeave={() => {
                setHoverHref(null);
                scheduleCloseMenu();
              }}
              className="relative hidden items-center justify-self-center gap-0.5 lg:flex xl:gap-1"
            >
              {/* Gliding indicator pill with crisp Signal Lime underline */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pill.left.toFixed(1)}px, 0, 0)`,
                  width: `${pill.width.toFixed(1)}px`,
                  opacity: pill.opacity,
                }}
                className="pointer-events-none absolute inset-y-0 left-0 rounded-full border border-[var(--sd-border)] bg-[var(--sd-surface-2)]/85 shadow-xs transition-[transform,width,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <span className="absolute -bottom-[1px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand" />
              </span>

              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                if (item.href === "/solutions") {
                  return (
                    <div
                      key={item.href}
                      onMouseEnter={openMenu}
                      onMouseLeave={scheduleCloseMenu}
                      className="relative z-10"
                    >
                      <button
                        type="button"
                        ref={(el) => {
                          itemRefs.current[item.href] = el;
                        }}
                        aria-expanded={solutionsOpen}
                        onClick={() => setSolutionsOpen((prev) => !prev)}
                        className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-[12px] transition-colors duration-200 xl:px-3 xl:text-[13px] ${
                          active || solutionsOpen || hoverHref === item.href
                            ? "font-semibold text-[var(--sd-text)]"
                            : "font-medium text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            solutionsOpen ? "rotate-180 text-[#1D1D1F] dark:text-[#FFFFFF]" : "opacity-65"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    ref={(el) => {
                      itemRefs.current[item.href] = el;
                    }}
                    prefetch={true}
                    onMouseEnter={() => {
                      setHoverHref(item.href);
                      setSolutionsOpen(false);
                    }}
                    onFocus={() => setHoverHref(item.href)}
                    onBlur={() => setHoverHref(null)}
                    className={`relative z-10 inline-flex h-9 items-center whitespace-nowrap rounded-full px-2.5 text-[12px] transition-colors duration-200 xl:px-3 xl:text-[13px] ${
                      active || hoverHref === item.href
                        ? "font-semibold text-[var(--sd-text)]"
                        : "font-medium text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* RIGHT ZONE: Search Icon + Bulb Theme Toggle + Divider + Primary CTA */}
            <div className="hidden items-center justify-self-end gap-2 lg:flex">
              <QuickCommandButton />
              <ThemeToggle iconOnly />
              <span
                aria-hidden="true"
                className="hidden h-4 w-[1px] bg-[var(--sd-border-strong)] xl:block"
              />
              <DiscoveryCallTrigger
                sourceLabel="Header — Discuss Your System"
                className="btn-sheen focus-royal inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-3 text-xs font-semibold tracking-[0.01em] text-brand-ink shadow-sm transition-colors duration-200 hover:bg-brand-hover xl:px-4 xl:text-[13px]"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/85" aria-hidden="true" />
                <span>{SITE_CONFIG.primaryCtaLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </DiscoveryCallTrigger>
            </div>

            {/* Mobile Controls — compact circular icon trio fits cleanly down to 320px */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.dispatchEvent(new Event("stackdrove-open-command"));
                }}
                aria-label="Open quick search"
                className="focus-royal relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]/70 text-[var(--sd-text)] transition-colors hover:bg-[var(--sd-surface-2)] before:absolute before:-inset-1 before:content-['']"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
              <ThemeToggle iconOnly />
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="focus-royal relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]/70 text-[var(--sd-text)] backdrop-blur-md transition-colors hover:bg-[var(--sd-surface-2)] before:absolute before:-inset-1 before:content-['']"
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

          {/* Desktop High-Opacity Frosted Mega-Dropdown for Solutions */}
          {solutionsOpen && (
            <div
              onMouseEnter={() => {
                if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
              }}
              onMouseLeave={scheduleCloseMenu}
              className="sd-dropdown-panel sd-morph-menu pointer-events-auto relative z-50 mx-auto mt-2.5 hidden max-w-3xl rounded-3xl p-4 text-[var(--sd-text)] lg:block"
            >
              <div className="grid gap-2 sm:grid-cols-2">
                {SOLUTION_PILLARS.map((pillar) => (
                  <Link
                    key={pillar.slug}
                    href={`/solutions/${pillar.slug}`}
                    prefetch={true}
                    onClick={() => setSolutionsOpen(false)}
                    className="group flex items-start gap-3 rounded-2xl border border-transparent p-3 transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 hover:border-[var(--sd-border)] hover:bg-[var(--sd-surface)]/80"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--sd-border)] bg-[var(--sd-surface)] text-[var(--sd-text)] transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-ink">
                      <IconResolver name={pillar.iconKey} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-heading truncate text-xs font-semibold text-[var(--sd-text)]">
                          {pillar.title}
                        </p>
                        <span className="font-code text-xs text-[var(--sd-muted)]">
                          {pillar.code}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-[var(--sd-muted)]">
                        {pillar.headline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--sd-border)] pt-3 px-2 text-xs">
                <div className="flex items-center gap-3">
                  <Link
                    href="/systems"
                    prefetch={true}
                    onClick={() => setSolutionsOpen(false)}
                    className="inline-flex items-center gap-1.5 font-semibold text-[var(--sd-text)] hover:text-[#1D1D1F] dark:hover:text-[#FFFFFF]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>12-System Portfolio</span>
                  </Link>
                  <Link
                    href="/dme"
                    prefetch={true}
                    onClick={() => setSolutionsOpen(false)}
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--sd-muted)] hover:text-[var(--sd-text)]"
                  >
                    <Database className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Data Mgmt (DME)</span>
                  </Link>
                </div>
                <Link
                  href="/solutions"
                  prefetch={true}
                  onClick={() => setSolutionsOpen(false)}
                  className="inline-flex items-center gap-1 font-semibold text-[#1D1D1F] hover:underline dark:text-[#FFFFFF]"
                >
                  <span>All Solutions</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}

          {/* Mobile Backdrop + Scrollable Drawer */}
          {mobileOpen && (
            <>
              <div
                aria-hidden="true"
                onClick={() => setMobileOpen(false)}
                className="pointer-events-auto fixed inset-0 -z-10 bg-black/35 backdrop-blur-[2px] lg:hidden"
              />
              <div className="sd-dropdown-panel pointer-events-auto sd-drawer-in no-scrollbar mx-auto mt-2.5 max-h-[calc(100svh-5.25rem)] max-w-md overflow-y-auto rounded-3xl p-4 text-[var(--sd-text)] lg:hidden">
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {[...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={true}
                        onClick={() => setMobileOpen(false)}
                        className={`flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                          active
                            ? "bg-brand-soft font-semibold text-ink ring-1 ring-brand/30"
                            : "text-[var(--sd-muted)] hover:bg-[var(--sd-surface-2)]/55 hover:text-[var(--sd-text)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                        )}
                      </Link>
                    );
                  })}
                </nav>
                <div className="mt-4 border-t border-[var(--sd-border)] pt-4">
                  <DiscoveryCallTrigger
                    sourceLabel="Mobile Menu — Discuss Your System"
                    onBeforeOpen={() => setMobileOpen(false)}
                    className="btn-sheen flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-4 py-3 text-xs font-semibold tracking-wide text-brand-ink hover:bg-brand-hover"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/85" aria-hidden="true" />
                    <span>{SITE_CONFIG.primaryCtaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </DiscoveryCallTrigger>
                  <p className="mt-2.5 text-center text-xs text-[var(--sd-muted)]">
                    {SITE_CONFIG.location} ·{" "}
                    <a href={SITE_CONFIG.phoneHref} className="underline-offset-2 hover:underline">
                      {SITE_CONFIG.phone}
                    </a>
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </header>
    </>
  );
}
