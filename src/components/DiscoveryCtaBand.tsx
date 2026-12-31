import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  TextDecode,
  WordMaskReveal,
} from "@/components/motion/MotionPrimitives";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import {
  BendingFrame,
  ColorStackFrame,
} from "@/components/motion/MotionShowcaseEffects";
import { Reveal } from "@/components/Reveal";
import { SectionArtwork } from "@/components/ui/SectionArtwork";
import { SITE_CONFIG } from "@/lib/site-config";

interface DiscoveryCtaBandProps {
  heading?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function DiscoveryCtaBand({
  heading = "Your business deserves better systems",
  description = "Let's identify where your operations can improve, eliminate manual friction, and map out the right business systems architecture.",
  secondaryLabel = "Submit an Inquiry",
  secondaryHref = "/contact",
}: DiscoveryCtaBandProps) {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden border-t border-[var(--sd-border)] bg-canvas pt-24 pb-16 text-[var(--sd-text)] sm:pt-28 sm:pb-24 md:min-h-[100svh]">
      <SectionArtwork variant="cta" opacity="rich" />
      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="max-w-2xl text-left lg:col-span-7">
          <p className="font-code text-xs font-medium tracking-[0.04em] text-brand-text">
            <TextDecode text="Next Step" replayOnHover />
          </p>
          <h2 className="sd-heading-section mt-4 text-[var(--sd-text)]">
            <WordMaskReveal text={heading} />
          </h2>
          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[var(--sd-muted)]">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <DiscoveryCallTrigger
              sourceLabel="CTA Band — Discovery Call"
              className="focus-royal inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand px-7 py-3 text-sm font-medium text-brand-ink shadow-[var(--sd-shadow-btn)] transition-colors duration-150 hover:bg-brand-hover sm:w-auto"
            >
              <span>{SITE_CONFIG.shortCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </DiscoveryCallTrigger>
            <Link
              href={secondaryHref}
              prefetch={true}
              className="focus-royal inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[var(--sd-muted)] underline decoration-[var(--sd-border-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--sd-text)] hover:decoration-brand"
            >
              <span>{secondaryLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-7 text-xs font-medium text-ink">
            Limited weekly walkthrough slots. We respond within 1 business day.
          </p>
          <p className="mt-1.5 text-xs text-[var(--sd-muted)]">
            Direct email:{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="underline decoration-[var(--sd-border-strong)] underline-offset-2 transition-colors hover:text-[var(--sd-text)]"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            ·{" "}
            <a
              href={SITE_CONFIG.phoneHref}
              className="font-code underline decoration-[var(--sd-border-strong)] underline-offset-2 transition-colors hover:text-[var(--sd-text)]"
            >
              {SITE_CONFIG.phone}
            </a>{" "}
            · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="lg:col-span-5">
          <Reveal variant="sweep" className="rounded-xl">
            <BendingFrame maxDeg={3.2}>
              <ColorStackFrame>
                <div className="sd-shared-media group overflow-hidden rounded-xl bg-surface shadow-[var(--sd-shadow-card)]">
                  <Image
                    src="/brand/stackdrove-hands-laptop.jpg"
                    alt="Systems engineer working at a laptop beside a StackDrove ceramic mug"
                    width={1200}
                    height={675}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </ColorStackFrame>
            </BendingFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
