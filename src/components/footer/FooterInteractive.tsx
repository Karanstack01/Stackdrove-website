"use client";

import { useState } from "react";
import { Check, Copy, Lightbulb, LightbulbOff, Search } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { SITE_CONFIG } from "@/lib/site-config";

export function FooterUtilityControls() {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const isDark = theme === "dark";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const openSearch = () => {
    window.dispatchEvent(new Event("stackdrove-open-command"));
  };

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyEmail}
        className={`focus-royal inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ${
          copied
            ? "border-[#1D1D1F]/35 bg-[#EBEBEF] text-[#1D1D1F] dark:border-[#FFFFFF]/40 dark:bg-[#1D1D1F]/35 dark:text-[#E5E5EA]"
            : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] text-[var(--sd-text)] hover:border-brand"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={openSearch}
        className="focus-royal inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] px-3 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-brand"
      >
        <Search className="h-3.5 w-3.5 shrink-0 text-[var(--sd-muted)]" aria-hidden="true" />
        <span>Search</span>
        <kbd className="font-code hidden rounded border border-[var(--sd-border)] bg-[var(--sd-surface)] px-1 py-0.5 text-[11px] leading-none text-[var(--sd-muted)] sm:inline">
          ⌘K
        </kbd>
      </button>

      <button
        type="button"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          toggleTheme({
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          });
        }}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className="focus-royal inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] px-3 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-brand"
      >
        {isDark ? (
          <LightbulbOff className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
        ) : (
          <Lightbulb className="h-3.5 w-3.5 shrink-0 text-brand-text" aria-hidden="true" />
        )}
        <span>{isDark ? "Light" : "Dark"}</span>
      </button>
    </div>
  );
}
