import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on StackDrove. Return home or explore our business systems portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[78svh] items-center justify-center px-5 pb-20 pt-28 sm:pt-32">
      <div className="sd-card-face-glow max-w-lg rounded-xl bg-surface p-8 text-left sm:p-10">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-code mt-5 text-xs font-semibold tracking-[0.04em] text-brand-text">
          404 · Page Not Found
        </p>
        <h1 className="font-heading mt-2 text-2xl font-semibold text-ink sm:text-3xl">
          This route doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The page you&apos;re looking for may have moved or been mistyped. Head
          back to the homepage or explore the Systems Portfolio.
        </p>
        <div className="mt-7 flex flex-col justify-start gap-3 sm:flex-row">
          <Link
            href="/"
            className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-xs font-semibold tracking-wide text-brand-ink transition-colors hover:bg-brand-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/systems"
            className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-surface-inset px-5 py-2.5 text-xs font-semibold tracking-wide text-ink transition-colors hover:border-brand hover:text-brand-text"
          >
            <span>Explore Systems</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-start gap-x-4 gap-y-2 border-t border-line pt-5 text-xs font-medium text-muted">
          <Link href="/solutions" className="transition-colors hover:text-brand-text">
            Solutions
          </Link>
          <Link href="/how-we-work" className="transition-colors hover:text-brand-text">
            How It Works
          </Link>
          <Link href="/contact" className="transition-colors hover:text-brand-text">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
