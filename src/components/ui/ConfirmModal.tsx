"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Accessible confirmation dialog (`role="alertdialog"`) with Escape/backdrop dismissal.
 */
export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="sd-confirm-title"
      aria-describedby="sd-confirm-desc"
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onCancel}
        className="absolute inset-0 bg-[var(--sd-backdrop)] backdrop-blur-[4px]"
      />
      <div className="sd-modal-in relative z-10 w-full max-w-sm rounded-2xl border border-line-strong bg-surface p-6 text-ink shadow-[var(--sd-shadow-modal)]">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-text">
            <AlertTriangle className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3
              id="sd-confirm-title"
              className="font-heading text-base font-semibold text-ink"
            >
              {title}
            </h3>
            <p
              id="sd-confirm-desc"
              className="mt-1.5 text-sm leading-relaxed text-muted"
            >
              {description}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="focus-royal inline-flex min-h-[40px] items-center rounded-full border border-line-strong bg-surface-2 px-4 text-xs font-semibold text-ink transition-colors hover:border-ink"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="focus-royal inline-flex min-h-[40px] items-center rounded-full bg-brand px-4 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
