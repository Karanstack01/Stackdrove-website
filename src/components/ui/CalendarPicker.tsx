"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

interface CalendarPickerProps {
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
  hasError?: boolean;
}

export function CalendarPicker({
  value,
  onChange,
  hasError = false,
}: CalendarPickerProps) {
  const today = useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
      iso: toIsoDate(now.getFullYear(), now.getMonth(), now.getDate()),
    };
  }, []);

  const initialYear = value ? Number(value.slice(0, 4)) : today.year;
  const initialMonth = value ? Number(value.slice(5, 7)) - 1 : today.month;

  const [viewYear, setViewYear] = useState(
    Number.isFinite(initialYear) ? initialYear : today.year
  );
  const [viewMonth, setViewMonth] = useState(
    Number.isFinite(initialMonth) ? initialMonth : today.month
  );

  const cells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const items: ({ day: number; iso: string; isPast: boolean } | null)[] = [];

    for (let i = 0; i < firstDayOfWeek; i++) {
      items.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = toIsoDate(viewYear, viewMonth, day);
      items.push({
        day,
        iso,
        isPast: iso < today.iso,
      });
    }
    return items;
  }, [viewYear, viewMonth, today.iso]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const canGoPrev =
    viewYear > today.year || (viewYear === today.year && viewMonth > today.month);

  return (
    <div
      className={`rounded-2xl border bg-[var(--sd-surface)] p-2.5 ${
        hasError ? "border-red-500" : "border-[var(--sd-border-strong)]"
      }`}
    >
      {/* Month Header */}
      <div className="mb-2 flex items-center justify-between">
        <span className="font-heading text-[13px] font-semibold text-[var(--sd-text)]">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={goPrevMonth}
            aria-label="Previous month"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-2)] text-[var(--sd-text)] transition-colors hover:border-[var(--sd-accent)] hover:text-[var(--sd-accent)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Next month"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--sd-border)] bg-[var(--sd-surface-2)] text-[var(--sd-text)] transition-colors hover:border-[var(--sd-accent)] hover:text-[var(--sd-accent)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Weekday Row */}
      <div className="mb-1.5 grid grid-cols-7 text-center">
        {WEEKDAYS.map((wd) => (
          <span
            key={wd}
            className="text-xs font-semibold tracking-wider text-[var(--sd-muted)]"
          >
            {wd}
          </span>
        ))}
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((cell, idx) => {
          if (!cell) {
            return <span key={`empty-${idx}`} className="h-7 w-full" />;
          }
          const isSelected = cell.iso === value;
          const isToday = cell.iso === today.iso;

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={cell.isPast}
              onClick={() => onChange(cell.iso)}
              aria-pressed={isSelected}
              className={`relative flex h-7 w-full items-center justify-center rounded-md text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ${
                isSelected
                  ? "bg-[#263F35] text-white shadow-sm"
                  : cell.isPast
                  ? "cursor-not-allowed text-[var(--sd-muted)]/35"
                  : isToday
                  ? "border border-[#263F35]/45 bg-[#E9F0E9] text-[#263F35] dark:border-[#C9EF36]/50 dark:bg-[#263F35]/25 dark:text-[#D7F562]"
                  : "text-[var(--sd-text)] hover:bg-[var(--sd-surface-2)]"
              }`}
            >
              {cell.day}
              {isToday && !isSelected && (
                <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-[#263F35] dark:bg-[#C9EF36]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Summary Footer with 1-click Today / Tomorrow */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--sd-border)] pt-2 text-xs">
        <span className="text-[var(--sd-muted)]">
          Selected:{" "}
          <strong className="text-[var(--sd-text)]">
            {value || "Pick a date"}
          </strong>
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setViewYear(today.year);
              setViewMonth(today.month);
              onChange(today.iso);
            }}
            className="font-semibold text-[#263F35] hover:underline dark:text-[#C9EF36]"
          >
            Today
          </button>
          <span className="text-[var(--sd-border-strong)]" aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              const tmr = new Date(today.year, today.month, today.day + 1);
              setViewYear(tmr.getFullYear());
              setViewMonth(tmr.getMonth());
              onChange(toIsoDate(tmr.getFullYear(), tmr.getMonth(), tmr.getDate()));
            }}
            className="font-semibold text-[#263F35] hover:underline dark:text-[#C9EF36]"
          >
            Tomorrow
          </button>
        </div>
      </div>
    </div>
  );
}
