"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionArtwork } from "@/components/ui/SectionArtwork";

const FAQS = [
  {
    q: "Who is StackDrove built for?",
    a: "Growing businesses, SMEs, professional services firms, and operational teams that have outgrown spreadsheets, manual follow-ups, and fragmented WhatsApp or email threads.",
  },
  {
    q: "Why do you fix the process before building automation?",
    a: "Automating an unclear workflow only speeds up errors and confusion. We map handoffs, ownership, and exceptions first, then engineer a clean system around how your team actually needs to operate.",
  },
  {
    q: "Can you integrate with tools we already use like Google Sheets or WhatsApp?",
    a: "Yes. We connect structured intake forms, Google Sheets / APIs, email alerts, WhatsApp Cloud notifications, and internal dashboards so your data stays synchronized in one source of truth.",
  },
  {
    q: "Are the 12 systems pre-built templates or customized?",
    a: "They are modular architectures that clearly distinguish Implemented capabilities, In Development modules, and Solution Concepts—always configured to match your exact stages, roles, and reporting rules.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute Discovery Call or submit a brief Business Inquiry. We review your current bottleneck operationally and recommend practical next steps within 1 business day.",
  },
] as const;

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden border-b border-[var(--sd-border)] bg-canvas/50 py-20 sm:py-24">
      <SectionArtwork variant="clarity" opacity="subtle" />
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-4">
          <h2 className="font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            Questions, answered
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Clear answers about how we scope, integrate, and engineer business
            systems.
          </p>
        </div>

        <div className="space-y-2.5 lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-[var(--sd-border-strong)] bg-[var(--sd-surface)]"
                    : "border-[var(--sd-border)] bg-[var(--sd-surface-2)]/65 hover:border-[var(--sd-border-strong)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="focus-royal flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-heading text-sm font-semibold text-[var(--sd-text)] sm:text-[15px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--sd-border-strong)] bg-[var(--sd-bg)] text-[var(--sd-text)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {/* Silky CSS grid-template-rows expand/collapse */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--sd-muted)]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
