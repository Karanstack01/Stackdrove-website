"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * Minimalist floating quick-contact button (bottom-left, mirrors BackToTop on bottom-right).
 * - Opens compact contact popover: Discovery Call, Email + Copy, Phone, Contact Form.
 * - Auto-hides over `#sd-footer-wordmark` and hides in print.
 */
export function FloatingContact() {
  const { openDiscoveryModal } = useDiscoveryCall();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    let wordmark = document.getElementById("sd-footer-wordmark");

    const update = () => {
      if (document.hidden) return;
      if (!wordmark || !wordmark.isConnected) {
        wordmark = document.getElementById("sd-footer-wordmark");
      }
      const overWordmark = wordmark
        ? wordmark.getBoundingClientRect().top < window.innerHeight - 10
        : false;
      const next = !overWordmark;
      setVisible((prev) => (prev === next ? prev : next));
      if (overWordmark) setOpen(false);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <div
      ref={wrapRef}
      data-print-hide="true"
      className={`fixed bottom-4 left-4 z-40 transition-[opacity,transform] duration-200 sm:bottom-5 sm:left-5 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {open && (
        <div className="sd-panel-in mb-2.5 w-[264px] rounded-2xl border border-line-strong bg-surface p-3 text-ink shadow-[var(--sd-shadow-drop)]">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="font-heading text-xs font-semibold text-ink">
              Quick Contact
            </span>
            <span className="text-[11px] text-muted">1-day reply</span>
          </div>

          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openDiscoveryModal(undefined, "Floating Contact — Discovery Call");
              }}
              className="focus-royal flex w-full items-center justify-between rounded-xl bg-brand px-3 py-2.5 text-left text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
            >
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Book Discovery Call</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1 rounded-xl border border-line bg-surface-inset px-2.5 py-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex min-w-0 flex-1 items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-brand-text"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                <span className="truncate">{SITE_CONFIG.email}</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="focus-royal inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-ink"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-brand-text" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2 rounded-xl border border-line bg-surface-inset px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand-text"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
              <span className="font-code">{SITE_CONFIG.phone}</span>
            </a>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              <span>Open Inquiry Form</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close quick contact menu" : "Open quick contact menu"}
        className={`focus-royal inline-flex h-11 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold shadow-sm transition-colors sm:h-12 sm:px-4 ${
          open
            ? "border-brand bg-brand text-brand-ink"
            : "border-line-strong bg-surface text-ink hover:border-brand hover:bg-brand hover:text-brand-ink"
        }`}
      >
        {open ? (
          <X className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden sm:inline">Contact</span>
      </button>
    </div>
  );
}
