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
      className="sd-panel-in fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] p-4 text-[var(--sd-text)] shadow-[0_20px_50px_-16px_rgba(36,43,39,0.28)] sm:bottom-5 sm:left-5 sm:right-auto dark:shadow-[0_24px_56px_-16px_rgba(0,0,0,0.82)]"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E9F0E9] text-[#263F35] dark:bg-[#263F35] dark:text-[#C9EF36]">
          <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-heading font-bold text-[var(--sd-text)]">Privacy &amp; Cookie Notice</p>
          <p className="mt-1 text-[var(--sd-muted)]">
            This website uses essential storage to remember your preferences and
            ensure secure inquiry submissions. Read our{" "}
            <Link
              href="/privacy"
              className="font-medium text-[#263F35] underline decoration-[#263F35]/40 underline-offset-2 transition-colors hover:text-[#242B27] dark:text-[#C9EF36] dark:decoration-[#C9EF36]/50"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="btn-sheen whitespace-nowrap rounded-full bg-[#263F35] px-4 py-1.5 text-[11px] font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#1C3028] dark:bg-[#C9EF36] dark:text-[#141916] dark:hover:bg-[#D7F562]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)] px-4 py-1.5 text-[11px] font-semibold text-[var(--sd-text)] transition-colors hover:border-[#263F35] dark:hover:border-[#C9EF36]"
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
