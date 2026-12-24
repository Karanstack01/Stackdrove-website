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
      className="sd-panel-in glass-panel-dark fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl p-4 text-[#E2E8F0] sm:bottom-5 sm:left-5 sm:right-auto"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-white"
          aria-hidden="true"
        />
        <div className="flex-1 text-xs leading-relaxed">
          <p className="font-semibold text-white">Privacy & Cookie Notice</p>
          <p className="mt-1 text-[#E2E8F0]/75">
            This website uses essential storage to remember your preferences and
            ensure secure inquiry submissions. Read our{" "}
            <Link
              href="/privacy"
              className="underline decoration-white/50 underline-offset-2 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="btn-sheen btn-sheen-dark rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#0B1220] uppercase transition-colors hover:bg-[#FFE0B8]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("essential")}
              className="rounded-full border border-white/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-white/15"
            >
              Essential Only
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Dismiss cookie notice"
          className="rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
