"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Calendar,
  Compass,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";
import { useTheme } from "@/components/ThemeProvider";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import { SYSTEMS_CATALOGUE } from "@/data/systems";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
}

export function QuickCommandButton() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("stackdrove-open-command", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("stackdrove-open-command", onOpenEvent);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick command palette (Ctrl+K)"
        className="focus-royal group inline-flex h-9 items-center overflow-hidden whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]/70 px-2.5 text-xs font-medium text-[var(--sd-text)] backdrop-blur-md transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#263F35]/55 hover:bg-[var(--sd-surface)] hover:pr-2.5 dark:hover:border-[#C9EF36]/55"
      >
        <Search className="h-4 w-4 shrink-0 text-[var(--sd-muted)] transition-colors group-hover:text-[#263F35] dark:group-hover:text-[#C9EF36]" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden opacity-0 transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ml-2 group-hover:max-w-[96px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[96px] group-focus-visible:opacity-100 flex items-center gap-1.5">
          <span>Search</span>
          <kbd className="font-code rounded border border-[var(--sd-border)] bg-[var(--sd-surface-2)] px-1.5 py-0.5 text-xs font-semibold text-[var(--sd-muted)]">
            ⌘K
          </kbd>
        </span>
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <QuickCommandModal onClose={() => setOpen(false)} />,
          document.body
        )}
    </>
  );
}

function QuickCommandModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { openDiscoveryModal } = useDiscoveryCall();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => () => {
      onClose();
      router.push(href);
    };

    const actions: CommandItem[] = [
      {
        id: "act-discovery",
        group: "Actions",
        label: "Book a 30-Min Discovery Call",
        hint: "Modal",
        action: () => {
          onClose();
          openDiscoveryModal(undefined, "Command Palette — Discovery Call");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label:
          theme === "dark"
            ? "Pull Lamp — Switch to Light Theme"
            : "Pull Lamp — Switch to Dark Theme",
        hint: "Theme",
        action: () => {
          toggleTheme();
          onClose();
        },
      },
    ];

    const pages: CommandItem[] = [
      ["Home", "/"],
      ["Solutions Hub", "/solutions"],
      ["12-System Portfolio", "/systems"],
      ["Services", "/services"],
      ["Industries", "/industries"],
      ["How It Works", "/how-we-work"],
      ["Case Studies", "/case-studies"],
      ["Data Management (DME)", "/dme"],
      ["Insights", "/insights"],
      ["About StackDrove", "/about"],
      ["Contact & Inquiry Form", "/contact"],
      ["Privacy & Cookies", "/privacy"],
    ].map(([label, href]) => ({
      id: `page-${href}`,
      group: "Pages",
      label,
      hint: href,
      action: go(href),
    }));

    const pillars: CommandItem[] = SOLUTION_PILLARS.map((p) => ({
      id: `pillar-${p.slug}`,
      group: "Solutions",
      label: p.title,
      hint: p.code,
      action: go(`/solutions/${p.slug}`),
    }));

    const systems: CommandItem[] = SYSTEMS_CATALOGUE.map((s) => ({
      id: `sys-${s.slug}`,
      group: "Systems",
      label: s.name,
      hint: s.category,
      action: go(`/systems/${s.slug}`),
    }));

    return [...actions, ...pages, ...pillars, ...systems];
  }, [onClose, openDiscoveryModal, router, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? "").toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, filtered.length - 1));

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[safeIdx]) {
      e.preventDefault();
      filtered[safeIdx].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center bg-[#141916]/55 px-4 pt-[14svh] backdrop-blur-sm dark:bg-[#141916]/75"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sd-modal-in w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] shadow-[0_28px_80px_-20px_rgba(36,43,39,0.38)]">
        <div className="flex items-center gap-3 border-b border-[var(--sd-border)] px-4 py-3.5 transition-colors focus-within:border-[#263F35]/65">
          <Search className="h-4 w-4 shrink-0 text-[var(--sd-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIdx(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a page, solution, system, or action…"
            className="w-full rounded-md bg-transparent text-sm text-[var(--sd-text)] placeholder-[var(--sd-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#263F35] dark:focus-visible:outline-[#C9EF36]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg border border-[var(--sd-border)] p-1.5 text-[var(--sd-muted)] hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[52svh] overflow-y-auto p-2 no-scrollbar">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--sd-muted)]">
              No matching pages or systems found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === safeIdx;
              const Icon =
                item.id === "act-discovery"
                  ? Calendar
                  : item.id === "act-theme"
                  ? theme === "dark"
                    ? Sun
                    : Moon
                  : item.group === "Systems"
                  ? Layers
                  : Compass;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={item.action}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                    active
                      ? "bg-[var(--sd-surface-2)] text-[var(--sd-text)]"
                      : "text-[var(--sd-muted)] hover:bg-[var(--sd-surface-2)]/60 hover:text-[var(--sd-text)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#263F35] dark:text-[#C9EF36]" : "text-[var(--sd-muted)]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate font-medium">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-[var(--sd-muted)]">
                    {item.hint && <span>{item.hint}</span>}
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${
                        active ? "text-[#263F35] dark:text-[#C9EF36]" : "opacity-40"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--sd-border)] bg-[var(--sd-surface-2)]/50 px-4 py-2 text-xs text-[var(--sd-muted)]">
          <span>Use ↑ ↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
