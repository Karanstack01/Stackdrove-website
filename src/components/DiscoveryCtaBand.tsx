import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { GeometryBackdrop } from "@/components/ui/GeometryBackdrop";
import { SITE_CONFIG } from "@/lib/site-config";

interface DiscoveryCtaBandProps {
  heading?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function DiscoveryCtaBand({
  heading = "Your business deserves better systems.",
  description = "Let's identify where your operations can improve, eliminate manual friction, and map out the right business systems architecture.",
  secondaryLabel = "Submit an Inquiry",
  secondaryHref = "/contact",
}: DiscoveryCtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-[var(--sd-border)] bg-[var(--sd-bg)] py-16 text-[var(--sd-text)] sm:py-20">
      <GeometryBackdrop variant="cta" className="absolute inset-0 overflow-hidden" />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-6 py-10 text-center shadow-[0_18px_48px_-24px_rgba(36,43,39,0.16)] sm:px-12 sm:py-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[var(--sd-text)] uppercase">
            <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-[#C9EF36]" />
            Next Step
          </div>
          <h2 className="font-heading mt-5 text-2xl font-bold tracking-tight text-[var(--sd-text)] sm:text-3xl">
            {heading}
          </h2>
          <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[var(--sd-muted)] sm:text-base">
            {description}
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <DiscoveryCallTrigger
              sourceLabel="CTA Band — Discovery Call"
              className="btn-sheen focus-royal inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263F35] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#1C3028] sm:w-auto"
            >
              <span>{SITE_CONFIG.shortCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </DiscoveryCallTrigger>
            <Link
              href={secondaryHref}
              prefetch={true}
              className="focus-royal inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-6 py-3 text-sm font-semibold text-[var(--sd-text)] transition-colors duration-150 hover:border-[var(--sd-text)]/40 hover:bg-[var(--sd-surface-2)] sm:w-auto"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-5 text-xs font-medium text-[var(--sd-text)]">
            Limited weekly walkthrough slots — we respond within 1 business day.
          </p>
          <p className="mt-1.5 text-xs text-[var(--sd-muted)]">
            Direct email:{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="underline decoration-[var(--sd-border-strong)] underline-offset-2 transition-colors hover:text-[var(--sd-text)]"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            · {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </section>
  );
}
