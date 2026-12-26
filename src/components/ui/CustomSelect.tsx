"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  hasError?: boolean;
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  hasError = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(options.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && activeIdx >= 0 && options[activeIdx]) {
        e.preventDefault();
        onChange(options[activeIdx]);
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, activeIdx, options, onChange]);

  const toggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        setActiveIdx(Math.max(0, options.indexOf(value)));
      }
      return next;
    });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={toggleOpen}
        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sd-accent)] ${
          hasError
            ? "border-red-500 bg-[var(--sd-input-bg)]"
            : open
            ? "border-[var(--sd-accent)] bg-[var(--sd-surface)] ring-2 ring-[var(--sd-accent)]/15"
            : "border-[var(--sd-border-strong)] bg-[var(--sd-input-bg)] hover:border-[var(--sd-accent)]/60"
        }`}
      >
        <span
          className={`truncate ${
            value ? "text-[var(--sd-text)]" : "text-[var(--sd-muted)]"
          }`}
        >
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--sd-muted)] transition-transform duration-150 ${
            open ? "rotate-180 text-[var(--sd-accent)]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="sd-panel-in no-scrollbar absolute left-0 right-0 z-50 mt-1.5 max-h-56 overflow-y-auto rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] p-1.5 shadow-[0_18px_40px_-14px_rgba(36,43,39,0.28)]"
        >
          {options.map((opt, idx) => {
            const selected = opt === value;
            const highlighted = idx === activeIdx;
            return (
              <li key={opt} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                    selected
                      ? "bg-[#263F35] font-semibold text-white"
                      : highlighted
                      ? "bg-[var(--sd-surface-2)] text-[var(--sd-text)]"
                      : "text-[var(--sd-text)] hover:bg-[var(--sd-surface-2)]"
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {selected && (
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
