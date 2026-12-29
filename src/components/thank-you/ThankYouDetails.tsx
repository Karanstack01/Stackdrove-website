"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Mail,
  Phone,
} from "lucide-react";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";
import { SITE_CONFIG } from "@/lib/site-config";

export function ThankYouDetails() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref")?.trim() || "";
  const type = searchParams.get("type") === "discovery_call" ? "discovery_call" : "business_inquiry";
  const isDiscovery = type === "discovery_call";

  useEffect(() => {
    trackEvent("generate_lead", {
      lead_type: type,
      ...(ref ? { reference_id: ref } : {}),
    });
  }, [ref, type]);

  return (
    <div className="sd-card-face-glow mx-auto max-w-2xl rounded-xl bg-surface p-7 text-left sm:p-11">
      <div className="sd-pop-confirm flex h-12 w-12 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
        {isDiscovery ? (
          <Calendar className="h-7 w-7" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        )}
      </div>

      <p className="font-code mt-5 text-xs font-semibold uppercase tracking-[0.06em] text-brand-text">
        {isDiscovery ? "Discovery Call Requested" : "Inquiry Received"}
      </p>

      <h1 className="font-heading mt-2 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
        Thank you for reaching out
      </h1>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
        {isDiscovery
          ? "Your preferred slot has been logged cleanly. We will review your workflow context and confirm your 30-minute walkthrough within 1 business day."
          : "Your business inquiry has been received and saved. StackDrove will review your operational bottleneck and respond within 1 business day."}
      </p>

      {ref && (
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-inset px-4 py-2 text-xs font-medium text-ink">
          <span className="text-muted">Reference ID:</span>
          <span className="font-code font-semibold text-brand-text">{ref}</span>
        </div>
      )}

      <div className="mt-8 grid gap-3 border-t border-line pt-7 text-left sm:grid-cols-2">
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="flex min-h-[52px] items-center gap-3 rounded-2xl border border-line bg-surface-inset px-4 py-3 text-xs transition-colors hover:border-brand/50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-muted">Need to add details?</span>
            <span className="block truncate font-semibold text-ink">
              {SITE_CONFIG.email}
            </span>
          </span>
        </a>
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex min-h-[52px] items-center gap-3 rounded-2xl border border-line bg-surface-inset px-4 py-3 text-xs transition-colors hover:border-brand/50"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-muted">Urgent inquiry?</span>
            <span className="font-code block font-semibold text-ink">
              {SITE_CONFIG.phone}
            </span>
          </span>
        </a>
      </div>

      <div className="mt-7 flex flex-col justify-start gap-3 sm:flex-row">
        <Link
          href="/"
          className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/systems"
          className="focus-royal inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line-strong bg-surface-inset px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand-text"
        >
          <span>Explore 12 Systems</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
