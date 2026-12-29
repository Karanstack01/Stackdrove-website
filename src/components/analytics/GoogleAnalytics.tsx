"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
const CONSENT_STORAGE_KEY = "stackdrove_cookie_consent_v1";
const CONSENT_EVENT = "stackdrove-cookie-consent-change";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(name: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  if (typeof window.gtag === "function") {
    window.gtag("event", name, params ?? {});
  }
}

/**
 * Consent-aware Google Analytics 4 loader.
 * - Renders nothing when NEXT_PUBLIC_GA_MEASUREMENT_ID is not configured.
 * - Only loads gtag.js after the visitor accepts cookies via the privacy notice.
 */
export function GoogleAnalytics() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const readConsent = () => {
      try {
        setAllowed(window.localStorage.getItem(CONSENT_STORAGE_KEY) === "accepted");
      } catch {
        setAllowed(false);
      }
    };

    readConsent();
    window.addEventListener("storage", readConsent);
    window.addEventListener(CONSENT_EVENT, readConsent);
    return () => {
      window.removeEventListener("storage", readConsent);
      window.removeEventListener(CONSENT_EVENT, readConsent);
    };
  }, []);

  if (!GA_MEASUREMENT_ID || !allowed) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
        strategy="afterInteractive"
      />
      <Script id="stackdrove-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
