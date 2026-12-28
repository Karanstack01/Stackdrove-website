"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "stackdrove_cookie_consent_v1";
const CONSENT_EVENT = "stackdrove-cookie-consent-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return "essential";
  }
}

function getServerSnapshot(): string | null {
  return "pending-ssr";
}

export function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and cookie notice"
      className="sd-panel-in fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] p-4 text-[var(--sd-text)] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.28)] sm:bottom-5 sm:left-5 sm:right-auto dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.82)]"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#EBEBEF] text-[#1D1D1F] dark:bg-[#1D1D1F] dark:text-[#FFFFFF]">
          <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-heading font-semibold text-[var(--sd-text)]">Privacy &amp; Cookie Notice</p>
          <p className="mt-1 text-[var(--sd-muted)]">
            This website uses essential storage to remember your preferences and
            ensure secure inquiry submissions. Read our{" "}
            <Link
              href="/privacy"
              className="font-medium text-[#1D1D1F] underline decoration-[#1D1D1F]/40 underline-offset-2 transition-colors hover:text-[#1D1D1F] dark:text-[#FFFFFF] dark:decoration-[#FFFFFF]/50"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="btn-sheen whitespace-nowrap rounded-full bg-brand px-4 py-1.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-brand-hover dark:bg-[#FFFFFF] dark:text-[#000000] dark:hover:bg-[#E5E5EA]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)] px-4 py-1.5 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-[#1D1D1F] dark:hover:border-[#FFFFFF]"
            >
              Essential Only
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Dismiss cookie notice"
          className="rounded-full p-1 text-[var(--sd-muted)] transition-colors hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
