import Image from "next/image";
import { CheckCircle2, FileSpreadsheet, FileText, Mail } from "lucide-react";

const INPUT_DOCS = [
  {
    id: "sheet",
    title: "Lead Sheet",
    tilt: "-rotate-[6deg]",
    delay: "0s",
    icon: FileSpreadsheet,
  },
  {
    id: "email",
    title: "Manual Email",
    tilt: "rotate-[5deg]",
    delay: "-5s",
    icon: Mail,
  },
  {
    id: "pdf",
    title: "Invoice.pdf",
    tilt: "-rotate-[4deg]",
    delay: "-10s",
    icon: FileText,
  },
] as const;

const OUTPUT_CARDS = [
  {
    id: "crm",
    title: "CRM Pipeline",
    status: "Assigned",
    delay: "0s",
  },
  {
    id: "invoice",
    title: "Invoice Alert",
    status: "Auto Remind",
    delay: "-5s",
  },
  {
    id: "mis",
    title: "MIS Snapshot",
    status: "Live View",
    delay: "-10s",
  },
] as const;

export function FooterPipelineShowcase() {
  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] py-4 shadow-[0_4px_16px_-10px_rgba(36,43,39,0.1)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.72)]"
      aria-label="How StackDrove transforms manual inputs into structured systems"
    >
      {/* Compact single-line header */}
      <div className="relative z-20 mx-auto mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 text-center">
        <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-semibold tracking-[0.14em] text-[#263F35] uppercase dark:text-[#C9EF36]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9EF36] sd-pulse" aria-hidden="true" />
          <span>Operations Engine</span>
        </span>
        <span className="text-[var(--sd-border-strong)]" aria-hidden="true">·</span>
        <span className="text-xs font-medium text-[var(--sd-muted)]">
          Messy inputs in, structured automated systems out
        </span>
      </div>

      {/* Slim Conveyor Stage (cards dead-center on belt, isolated group fade) */}
      <div className="fade-group relative mx-auto flex h-[126px] w-full items-center justify-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] sm:h-[132px]">
        {/* Subtle vertical circuit trace lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center"
        >
          <svg
            width="240"
            height="132"
            viewBox="0 0 240 132"
            fill="none"
            className="opacity-70 dark:opacity-55"
          >
            <path d="M98 0 V132" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.4" />
            <path d="M120 0 V132" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <path d="M142 0 V132" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.4" />
            <path
              d="M120 0 V132"
              stroke="#C9EF36"
              strokeWidth="1.8"
              strokeDasharray="14 118"
              className="sd-trace-pulse"
            />
          </svg>
        </div>

        {/* Horizontal Ribbed Conveyor Track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[72px] -translate-y-1/2 border-y border-[var(--sd-border)] bg-[var(--sd-surface)]/65 dark:bg-[#171C19]/85"
        >
          <div className="sd-belt-scroll h-full w-[200%] opacity-50 dark:opacity-35" />
        </div>

        {/* LEFT LANE: 3 generously spaced Input Docs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 overflow-hidden [container-type:inline-size]"
        >
          {INPUT_DOCS.map((doc) => {
            const Icon = doc.icon;
            return (
              <div
                key={doc.id}
                style={{ animationDelay: doc.delay }}
                className="sd-doc-in absolute left-0 top-1/2 group-hover:[animation-play-state:paused]"
              >
                <div
                  className={`${doc.tilt} flex h-[74px] w-[108px] flex-col justify-between rounded-xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)]/95 p-2.5 shadow-[0_8px_18px_-10px_rgba(36,43,39,0.2)] sm:w-[116px] dark:bg-[#1D2420]/95`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-[var(--sd-surface-inset)] text-[var(--sd-muted)]">
                      <Icon className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--sd-border-strong)]" />
                  </div>
                  <p className="truncate font-heading text-[11px] font-bold text-[var(--sd-text)]">
                    {doc.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT LANE: 3 generously spaced Structured Output Cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 overflow-hidden [container-type:inline-size]"
        >
          {OUTPUT_CARDS.map((card) => (
            <div
              key={card.id}
              style={{ animationDelay: card.delay }}
              className="sd-card-out absolute left-0 top-1/2 group-hover:[animation-play-state:paused]"
            >
              <div className="flex h-[68px] w-[142px] flex-col justify-between rounded-xl border border-[#263F35]/22 bg-[var(--sd-surface)]/96 px-3 py-2.5 shadow-[0_8px_20px_-10px_rgba(38,63,53,0.22)] sm:w-[158px] dark:border-[#C9EF36]/30 dark:bg-[#1D2420]/96">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate font-heading text-[11.5px] font-bold text-[var(--sd-text)]">
                    {card.title}
                  </span>
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[#263F35] dark:text-[#C9EF36]"
                    aria-hidden="true"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#263F35] dark:text-[#C9EF36]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9EF36]" />
                  <span className="truncate">{card.status}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* COMPACT CENTER PROCESSOR CHIP: Stackdrove SD Symbol */}
        <div className="relative z-20 flex h-[86px] w-[86px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_30px_-10px_rgba(36,43,39,0.24)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-[94px] sm:w-[94px] dark:bg-[#1D2420] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85),0_0_0_1px_rgba(201,239,54,0.22)]">
          <span className="absolute left-2 top-2 h-1 w-1 rounded-full bg-[#263F35]/30 dark:bg-[#C9EF36]/50" />
          <span className="absolute right-2 top-2 h-1 w-1 rounded-full bg-[#263F35]/30 dark:bg-[#C9EF36]/50" />
          <span className="absolute bottom-2 left-2 h-1 w-1 rounded-full bg-[#263F35]/30 dark:bg-[#C9EF36]/50" />
          <span className="absolute bottom-2 right-2 h-1 w-1 rounded-full bg-[#263F35]/30 dark:bg-[#C9EF36]/50" />

          <Image
            src="/brand/sd-symbol-dark.png"
            alt="Stackdrove Engine"
            width={40}
            height={40}
            unoptimized
            className="sd-logo-for-light h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <Image
            src="/brand/sd-symbol-light.png"
            alt="Stackdrove Engine"
            width={40}
            height={40}
            unoptimized
            className="sd-logo-for-dark h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <span className="font-code text-[11px] font-semibold tracking-[0.12em] text-[var(--sd-muted)] uppercase leading-none">
            SD Core
          </span>
        </div>
      </div>
    </div>
  );
}
