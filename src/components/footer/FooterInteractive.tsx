"use client";

import { useState } from "react";
import { Check, Copy, Moon, Search, Sun } from "lucide-react";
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
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={copyEmail}
        className={`focus-royal inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ${
          copied
            ? "border-[#263F35]/35 bg-[#E9F0E9] text-[#263F35] dark:border-[#C9EF36]/40 dark:bg-[#263F35]/35 dark:text-[#D7F562]"
            : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] text-[var(--sd-text)] hover:border-[#263F35]"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={openSearch}
        className="focus-royal inline-flex items-center gap-1.5 rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] px-3 py-1.5 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-[#263F35]"
      >
        <Search className="h-3.5 w-3.5 text-[var(--sd-muted)]" aria-hidden="true" />
        <span>Search</span>
        <kbd className="font-code rounded border border-[var(--sd-border)] bg-[var(--sd-surface)] px-1 py-0.5 text-xs leading-none text-[var(--sd-muted)]">
          ⌘K
        </kbd>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
        className="focus-royal inline-flex items-center gap-1.5 rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] px-3 py-1.5 text-xs font-semibold text-[var(--sd-text)] transition-colors hover:border-[#263F35]"
      >
        {isDark ? (
          <Sun className="h-3.5 w-3.5 text-[#E8B54A]" aria-hidden="true" />
        ) : (
          <Moon className="h-3.5 w-3.5 text-[#263F35]" aria-hidden="true" />
        )}
        <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
      </button>
    </div>
  );
}
