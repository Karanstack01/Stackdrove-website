"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import {
  TypewriterText,
  WordMaskReveal,
} from "@/components/motion/MotionPrimitives";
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
    <section className="relative flex flex-col justify-center overflow-x-clip border-b border-[var(--sd-border)] bg-canvas pt-24 pb-16 sm:pt-28 sm:pb-20 md:min-h-[100svh]">
      <SectionArtwork variant="clarity" opacity="subtle" />
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        <div className="lg:col-span-4">
          <h2 className="sd-heading-section text-ink">
            <WordMaskReveal text="Questions, answered" />
          </h2>
          <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-muted">
            <TypewriterText
              text="Clear answers about how we scope, integrate, and engineer business systems."
              speedMs={16}
              startDelayMs={180}
            />
          </p>
        </div>

        {/* Open hairline accordion — fewer boxes, sharper rhythm */}
        <div className="divide-y divide-[var(--sd-border)] border-y border-[var(--sd-border)] lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="focus-royal flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-heading text-base font-medium text-[var(--sd-text)] sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--sd-text)] transition-[transform,color,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-45 bg-brand-soft text-brand-text" : "rotate-0 hover:bg-surface-2"
                    }`}
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {/* Silky CSS grid-template-rows expand/collapse */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-190 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[66ch] pb-6 text-sm leading-relaxed text-[var(--sd-muted)] sm:text-[15px]">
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
