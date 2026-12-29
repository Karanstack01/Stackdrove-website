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
        className="focus-royal group relative inline-flex h-9 items-center overflow-hidden whitespace-nowrap rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]/70 px-2.5 text-xs font-medium text-[var(--sd-text)] backdrop-blur-md transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-brand/55 hover:bg-[var(--sd-surface)] hover:pr-2.5 before:absolute before:-inset-1 before:content-['']"
      >
        <Search className="h-4 w-4 shrink-0 text-[var(--sd-muted)] transition-colors group-hover:text-brand-text" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden opacity-0 transition-[max-width,margin,opacity] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:ml-2 group-hover:max-w-[96px] group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[96px] group-focus-visible:opacity-100 flex items-center gap-1.5">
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

const RECENT_STORAGE_KEY = "sd-recent-commands-v1";

function loadRecentIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

function saveRecentId(id: string) {
  if (typeof window === "undefined") return;
  try {
    const prev = loadRecentIds().filter((x) => x !== id);
    window.localStorage.setItem(
      RECENT_STORAGE_KEY,
      JSON.stringify([id, ...prev].slice(0, 3))
    );
  } catch {
    // ignore storage errors
  }
}

function QuickCommandModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { openDiscoveryModal } = useDiscoveryCall();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [recentIds] = useState<string[]>(() => loadRecentIds());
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
    const run = (id: string, fn: () => void) => () => {
      saveRecentId(id);
      fn();
    };
    const go = (id: string, href: string) =>
      run(id, () => {
        onClose();
        router.push(href);
      });

    const actions: CommandItem[] = [
      {
        id: "act-discovery",
        group: "Actions",
        label: "Book a 30-Min Discovery Call",
        hint: "Modal",
        action: run("act-discovery", () => {
          onClose();
          openDiscoveryModal(undefined, "Command Palette — Discovery Call");
        }),
      },
      {
        id: "act-theme",
        group: "Actions",
        label:
          theme === "dark"
            ? "Switch to Light Theme"
            : "Switch to Dark Theme",
        hint: "Theme",
        action: run("act-theme", () => {
          toggleTheme();
          onClose();
        }),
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
    ].map(([label, href]) => {
      const id = `page-${href}`;
      return {
        id,
        group: "Pages",
        label,
        hint: href,
        action: go(id, href),
      };
    });

    const pillars: CommandItem[] = SOLUTION_PILLARS.map((p) => {
      const id = `pillar-${p.slug}`;
      return {
        id,
        group: "Solutions",
        label: p.title,
        hint: p.code,
        action: go(id, `/solutions/${p.slug}`),
      };
    });

    const systems: CommandItem[] = SYSTEMS_CATALOGUE.map((s) => {
      const id = `sys-${s.slug}`;
      return {
        id,
        group: "Systems",
        label: s.name,
        hint: s.category,
        action: go(id, `/systems/${s.slug}`),
      };
    });

    return [...actions, ...pages, ...pillars, ...systems];
  }, [onClose, openDiscoveryModal, router, theme, toggleTheme]);

  // Hick's & Miller's law: compact grouped default view + Frequency of use Recent group
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return items
        .filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q) ||
            (item.hint ?? "").toLowerCase().includes(q)
        )
        .slice(0, 12);
    }
    const recentItems = recentIds
      .map((id) => items.find((i) => i.id === id))
      .filter((i): i is CommandItem => Boolean(i))
      .map((i) => ({ ...i, group: "Recent" }));
    const curatedCore = [
      "act-discovery",
      "act-theme",
      "page-/solutions",
      "page-/systems",
      "page-/services",
      "page-/how-we-work",
      "page-/contact",
    ]
      .filter((id) => !recentIds.includes(id))
      .map((id) => items.find((i) => i.id === id))
      .filter((i): i is CommandItem => Boolean(i));
    return [...recentItems, ...curatedCore].slice(0, 9);
  }, [items, query, recentIds]);

  const grouped = useMemo(() => {
    const out: { group: string; entries: { item: CommandItem; flatIdx: number }[] }[] = [];
    filtered.forEach((item, flatIdx) => {
      let bucket = out.find((g) => g.group === item.group);
      if (!bucket) {
        bucket = { group: item.group, entries: [] };
        out.push(bucket);
      }
      bucket.entries.push({ item, flatIdx });
    });
    return out;
  }, [filtered]);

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
      className="fixed inset-0 z-[120] flex items-start justify-center bg-[#000000]/55 px-3 pt-[6svh] backdrop-blur-sm sm:px-4 sm:pt-[14svh] dark:bg-[#000000]/75"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sd-modal-in w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.38)]">
        <div className="flex items-center gap-3 border-b border-[var(--sd-border)] px-4 py-3 transition-colors focus-within:border-[#1D1D1F]/65">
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
            placeholder="Search pages, systems, actions"
            className="min-h-[40px] w-full rounded-md bg-transparent text-base text-[var(--sd-text)] placeholder-[var(--sd-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D1D1F] sm:min-h-[36px] sm:text-sm dark:focus-visible:outline-[#FFFFFF]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--sd-border)] text-[var(--sd-muted)] transition-colors hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[52svh] overflow-y-auto p-2 no-scrollbar">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[var(--sd-muted)]">
              No matching pages or systems found
            </p>
          ) : (
            <div className="space-y-3">
              {grouped.map(({ group, entries }) => (
                <div key={group}>
                  <p className="px-3.5 pb-1 text-xs font-medium text-[var(--sd-muted)]">
                    {group}
                  </p>
                  <div className="space-y-0.5">
                    {entries.map(({ item, flatIdx }) => {
                      const active = flatIdx === safeIdx;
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
                          key={`${group}-${item.id}`}
                          type="button"
                          onMouseEnter={() => setSelectedIdx(flatIdx)}
                          onClick={item.action}
                          className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-sm transition-colors ${
                            active
                              ? "bg-[var(--sd-surface-2)] text-[var(--sd-text)]"
                              : "text-[var(--sd-muted)] hover:bg-[var(--sd-surface-2)]/60 hover:text-[var(--sd-text)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-[#1D1D1F] dark:text-[#FFFFFF]" : "text-[var(--sd-muted)]"
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 text-xs text-[var(--sd-muted)]">
                            {item.hint && <span>{item.hint}</span>}
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                active ? "translate-x-0.5 text-[#1D1D1F] dark:text-[#FFFFFF]" : "opacity-40"
                              }`}
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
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
