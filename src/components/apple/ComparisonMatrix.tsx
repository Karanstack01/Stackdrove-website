import { Check, CheckCircle2, CheckSquare, History, Minus, SlidersHorizontal } from "lucide-react";
import { WordMaskReveal } from "@/components/motion/MotionPrimitives";
import { Reveal } from "@/components/Reveal";

const COMPARISON_ROWS = [
  { label: "Centralized records & single source of truth", sd: true, sheets: false, tools: false },
  { label: "Process fixed before building automation", sd: true, sheets: false, tools: false },
  { label: "Automated approvals, email & WhatsApp alerts", sd: true, sheets: false, tools: true },
  { label: "Audit trails & clear role ownership", sd: true, sheets: false, tools: false },
  { label: "Live MIS & management dashboards", sd: true, sheets: false, tools: true },
  { label: "Designed around your exact team workflow", sd: true, sheets: true, tools: false },
] as const;

const PRINCIPLES = [
  {
    icon: History,
    title: "Full decision history",
    description:
      "Every approval, status update, and workflow event is logged cleanly for reliable review.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adaptive workflows",
    description:
      "Rules, reminders, and escalations evolve smoothly as volume or policies change.",
  },
  {
    icon: CheckSquare,
    title: "Built for real adoption",
    description:
      "A calm, clear interface designed so your team adopts the system without friction.",
  },
] as const;

export function ComparisonMatrix() {
  return (
    <section className="flex flex-col justify-center border-b border-line bg-canvas pt-24 pb-16 sm:pt-28 sm:pb-20 md:min-h-[100svh]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="sd-heading-section text-ink">
              <WordMaskReveal text="Not all operational setups scale cleanly" />
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-muted">
              How engineered business systems compare against manual
              spreadsheets and disconnected tools.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60} variant="diagonal">
          {/* Mobile stacked comparison cards — zero sideways scrolling */}
          <div className="mt-10 divide-y divide-line border-t border-b border-line md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.label}
                className="py-4"
              >
                <p className="font-heading text-sm font-medium leading-snug text-ink">
                  {row.label}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-medium">
                  <div className="flex flex-col items-center gap-1 rounded-lg bg-brand-soft px-2 py-2 text-brand-text">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand text-brand-ink">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>StackDrove</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 rounded-lg bg-surface-inset px-2 py-2 text-muted">
                    {row.sheets ? (
                      <CheckCircle2 className="h-5 w-5 text-ink" aria-label="Partial" />
                    ) : (
                      <Minus className="h-5 w-5 text-muted" aria-label="Not included" />
                    )}
                    <span>Sheets</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 rounded-lg bg-surface-inset px-2 py-2 text-muted">
                    {row.tools ? (
                      <CheckCircle2 className="h-5 w-5 text-ink" aria-label="Partial" />
                    ) : (
                      <Minus className="h-5 w-5 text-muted" aria-label="Not included" />
                    )}
                    <span>Tools</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop full matrix table — fewer borders, sharper corners */}
          <div className="mt-10 hidden overflow-x-auto rounded-xl bg-surface/70 shadow-[var(--sd-shadow-card)] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs font-medium text-muted">
                  <th className="px-6 py-4 font-medium">Capability</th>
                  <th className="bg-brand px-6 py-4 text-center font-medium text-brand-ink">
                    StackDrove Systems
                  </th>
                  <th className="px-6 py-4 text-center font-medium">
                    Spreadsheets
                  </th>
                  <th className="px-6 py-4 text-center font-medium">
                    Disconnected Tools
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-line transition-colors duration-150 last:border-b-0 hover:bg-surface-2"
                  >
                    <td className="px-6 py-4 font-medium text-ink">
                      {row.label}
                    </td>
                    <td className="bg-brand-soft px-6 py-4 text-center">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-brand-ink">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="sr-only">Included</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.sheets ? (
                        <CheckCircle2
                          className="mx-auto h-4.5 w-4.5 text-ink"
                          aria-label="Partial"
                        />
                      ) : (
                        <Minus
                          className="mx-auto h-4 w-4 text-muted"
                          aria-label="Not included"
                        />
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {row.tools ? (
                        <CheckCircle2
                          className="mx-auto h-4.5 w-4.5 text-ink"
                          aria-label="Partial"
                        />
                      ) : (
                        <Minus
                          className="mx-auto h-4 w-4 text-muted"
                          aria-label="Not included"
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 border-t border-line pt-10 md:mt-14 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <h3 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-ink">
              Clarity, speed, and structure in every system
            </h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-3 md:col-span-8">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="min-w-0">
                  <div className="flex items-center gap-2.5 text-ink">
                    <Icon className="h-4.5 w-4.5 shrink-0 text-muted" aria-hidden="true" />
                    <h4 className="font-heading text-base font-semibold">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
