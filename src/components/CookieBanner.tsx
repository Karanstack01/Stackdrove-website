"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ShieldCheck, X } from "lucide-react";

const STORAGE_KEY = "stackdrove_cookie_consent_v1";
const CONSENT_EVENT = "stackdrove-cookie-consent-change";
const OPEN_EVENT = "stackdrove-open-cookie-banner";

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
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setForceOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setForceOpen(false);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // ignore storage errors
    }
    setForceOpen(false);
  };

  const visible = consent === null || forceOpen;
  if (!visible || consent === "pending-ssr") return null;

  return (
    <div
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="sd-panel-in fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-line-strong bg-surface p-4 text-ink shadow-[var(--sd-shadow-drop)] sm:bottom-5 sm:left-5 sm:right-auto"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-text">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-heading font-semibold text-ink">
            Privacy &amp; Cookie Preferences
          </p>
          <p className="mt-1 text-muted">
            Essential storage keeps navigation and forms working. Optional
            analytics loads only if you click <strong>Accept</strong>. Read our{" "}
            <Link
              href="/privacy#cookies"
              className="font-medium text-brand-text underline underline-offset-2"
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/terms"
              className="font-medium text-ink underline underline-offset-2"
            >
              Terms
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="focus-royal min-h-[40px] whitespace-nowrap rounded-lg bg-brand px-4 py-2 text-xs font-medium text-brand-ink transition-colors hover:bg-brand-hover"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="focus-royal min-h-[40px] whitespace-nowrap rounded-lg border border-line-strong bg-surface-2 px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-brand/60"
            >
              Essential Only
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice(consent === "accepted" ? "accepted" : "essential")}
          aria-label="Close cookie preferences"
          className="focus-royal rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
