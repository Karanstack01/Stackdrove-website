import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { LayeredGeometry } from "@/components/LayeredGeometry";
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
    <section className="ambient-dark relative overflow-hidden border-t border-white/10 py-18 text-white sm:py-24">
      <LayeredGeometry
        variant="section"
        className="pointer-events-none absolute -left-16 top-6 h-72 w-72 text-white opacity-40"
      />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="glass-panel-dark rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="glass-pill-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#FF8A00] uppercase">
            <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-[#FF8A00]" />
            Next Step
          </div>
          <h2 className="font-heading mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <DiscoveryCallTrigger
              sourceLabel="CTA Band — Discovery Call"
              className="btn-sheen shadow-orange focus-orange inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF8A00] px-7 py-3.5 text-sm font-extrabold text-[#0B1220] transition-colors duration-150 hover:bg-[#FFA133] sm:w-auto"
            >
              <span>{SITE_CONFIG.shortCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </DiscoveryCallTrigger>
            <Link
              href={secondaryHref}
              prefetch={true}
              className="glass-pill-dark focus-orange inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#FF8A00]/40 hover:bg-white/10 sm:w-auto"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-5 text-xs font-medium text-[#FFE0B8]">
            Limited weekly walkthrough slots — reserve your 30-minute session early. We respond within 1 business day.
          </p>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Direct email:{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="underline decoration-white/30 underline-offset-2 transition-colors hover:text-white"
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
