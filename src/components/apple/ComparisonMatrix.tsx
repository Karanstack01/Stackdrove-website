import { Check, CheckCircle2, History, Minus, SlidersHorizontal, Sparkles } from "lucide-react";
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
    icon: Sparkles,
    title: "Built for real adoption",
    description:
      "A calm, clear interface designed so your team adopts the system without friction.",
  },
] as const;

export function ComparisonMatrix() {
  return (
    <section className="border-b border-line bg-canvas/60 py-24 backdrop-blur-[1px] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-heading text-[clamp(2rem,3.4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
              Not all operational setups scale cleanly
            </h2>
            <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted">
              How engineered business systems compare against manual
              spreadsheets and disconnected tools.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-line-strong bg-canvas">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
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

        <div className="mt-20 grid gap-8 border-t border-line pt-14 md:grid-cols-12 md:items-start">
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
