"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { CalendarPicker } from "@/components/ui/CalendarPicker";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { TARGET_INDUSTRIES } from "@/data/company";
import {
  DISCOVERY_TIME_SLOTS,
  LEAD_SERVICE_OPTIONS,
} from "@/lib/lead-schema";
import { SITE_CONFIG } from "@/lib/site-config";

const INDUSTRY_NAMES = [
  ...TARGET_INDUSTRIES.map((i) => i.name),
  "Other",
] as const;

interface DiscoveryContextValue {
  openDiscoveryModal: (defaultService?: string, sourceLabel?: string) => void;
  closeDiscoveryModal: () => void;
}

const DiscoveryCallContext = createContext<DiscoveryContextValue | null>(null);

export function useDiscoveryCall() {
  const ctx = useContext(DiscoveryCallContext);
  if (!ctx) {
    throw new Error(
      "useDiscoveryCall must be used inside <DiscoveryCallProvider>"
    );
  }
  return ctx;
}

interface ModalFormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  phoneNumber: string;
  industry: string;
  serviceRequired: string;
  preferredDate: string;
  preferredTimeSlot: string;
  currentChallenge: string;
  consent: boolean;
  website: string;
}

const INITIAL_FORM: ModalFormState = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  phoneNumber: "",
  industry: "",
  serviceRequired: "General Systems Discovery",
  preferredDate: "",
  preferredTimeSlot: DISCOVERY_TIME_SLOTS[1],
  currentChallenge: "",
  consent: false,
  website: "",
};

export function DiscoveryCallProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const formStartedAtRef = useRef<number>(0);
  const [open, setOpen] = useState(false);
  const [sourceLabel, setSourceLabel] = useState("Discovery Call Modal");
  const [form, setForm] = useState<ModalFormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const openDiscoveryModal = useCallback(
    (defaultService?: string, originLabel?: string) => {
      setSuccess(null);
      setServerError(null);
      setFieldErrors({});
      formStartedAtRef.current = Date.now();
      setSourceLabel(originLabel || "Discovery Call Modal");
      if (defaultService) {
        setForm((prev) => ({ ...prev, serviceRequired: defaultService }));
      }
      setOpen(true);
    },
    []
  );

  const closeDiscoveryModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDiscoveryModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeDiscoveryModal]);

  const update = <K extends keyof ModalFormState>(
    key: K,
    value: ModalFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setServerError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          leadType: "discovery_call",
          timezone: "IST (UTC+05:30)",
          sourcePage: `${pathname === "/" ? "Home (/)" : pathname} — ${sourceLabel}`,
          formStartedAt: formStartedAtRef.current || undefined,
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data.error || "Unable to submit request. Please try again."
        );
        return;
      }

      setForm(INITIAL_FORM);
      setOpen(false);
      const params = new URLSearchParams({
        ref: String(data.referenceId || ""),
        type: "discovery_call",
      });
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setServerError(
        `Network error. You can also email us at ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Minimal flat soft-ivory inputs — calm borders only on focus or error
  const inputClass = (name: string) =>
    `min-h-[44px] w-full rounded-lg border px-3 py-2 text-base sm:min-h-[42px] sm:text-[13px] text-[var(--sd-text)] placeholder:text-[var(--sd-muted)]/65 focus:outline-none transition-[background-color,border-color,color,box-shadow] duration-150 ${
      fieldErrors[name]
        ? "sd-field-shake border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-500/15 dark:bg-red-950/20"
        : "border-transparent bg-[var(--sd-input-bg)] hover:border-[var(--sd-border-strong)] focus:border-[#1D1D1F] focus:bg-[var(--sd-surface)] focus:ring-2 focus:ring-[#1D1D1F]/12 dark:focus:border-[#FFFFFF] dark:focus:ring-[#FFFFFF]/18"
    }`;

  const completedSteps = [
    Boolean(form.preferredDate),
    Boolean(form.preferredTimeSlot),
    Boolean(
      form.fullName.trim() &&
        form.businessEmail.trim() &&
        form.companyName.trim() &&
        form.phoneNumber.trim() &&
        form.industry
    ),
    Boolean(form.currentChallenge.trim() && form.consent),
  ];
  const progressPct = Math.round(
    (completedSteps.filter(Boolean).length / completedSteps.length) * 100
  );

  return (
    <DiscoveryCallContext.Provider
      value={{ openDiscoveryModal, closeDiscoveryModal }}
    >
      {children}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="discovery-modal-title"
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={closeDiscoveryModal}
            className="absolute inset-0 bg-[#000000]/60 backdrop-blur-[6px]"
            aria-hidden="true"
          />

          {/* Mobile bottom-sheet / Desktop 2-column booking dialog */}
          <div className="sd-modal-in no-scrollbar relative max-h-[92svh] w-full max-w-[824px] overflow-y-auto overscroll-contain rounded-t-3xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.38)] sm:max-h-[90svh] sm:rounded-2xl dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)]">
            {/* Hairline top completion bar (zero text clutter) */}
            <div className="h-1 w-full bg-[var(--sd-surface-2)]">
              <div
                className="h-full bg-gradient-to-r from-[#121110] via-[#EA580C] to-[#FB923C] transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 ease-out"
                style={{ width: `${Math.max(10, progressPct)}%` }}
              />
            </div>

            {/* Larger Fitts's-law Close Button */}
            <button
              type="button"
              onClick={closeDiscoveryModal}
              aria-label="Close booking dialog"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--sd-surface)]/90 text-[var(--sd-muted)] backdrop-blur-sm transition-colors hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {success ? (
              <div className="px-8 py-14 text-center">
                <div className="sd-pop-confirm mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand-text">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="font-heading mt-5 text-2xl font-semibold text-[var(--sd-text)]">
                  Discovery Call Requested
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--sd-muted)]">
                  {success.message}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--sd-surface-2)] px-4 py-1.5 text-xs font-medium text-[var(--sd-text)]">
                  <span className="text-[var(--sd-muted)]">Ref:</span>
                  <span className="font-code font-semibold text-brand-text">
                    {success.referenceId}
                  </span>
                </div>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={closeDiscoveryModal}
                    className="btn-sheen whitespace-nowrap rounded-full bg-brand px-7 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-hover"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid lg:grid-cols-12"
              >
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="dc-website">Website</label>
                  <input
                    id="dc-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </div>

                {/* LEFT RAIL: Minimal Date & Time Selector */}
                <div className="border-b border-[var(--sd-border)] bg-[var(--sd-surface-2)]/55 p-5 lg:col-span-5 lg:border-b-0 lg:border-r dark:bg-[#0A0A0C]">
                  <div>
                    <h2
                      id="discovery-modal-title"
                      className="font-heading text-lg font-semibold tracking-tight text-[var(--sd-text)]"
                    >
                      Book a Discovery Call
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                      Free 30-min walkthrough · IST
                    </p>
                  </div>

                  <div className="mt-4">
                    <CalendarPicker
                      value={form.preferredDate}
                      onChange={(iso) => update("preferredDate", iso)}
                      hasError={Boolean(fieldErrors.preferredDate)}
                    />
                    {fieldErrors.preferredDate && (
                      <p className="mt-1 text-xs text-red-500">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div className="mt-4">
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[var(--sd-muted)]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Available times (IST)</span>
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {DISCOVERY_TIME_SLOTS.map((slot) => {
                        const active = form.preferredTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => update("preferredTimeSlot", slot)}
                            className={`rounded-lg px-2 py-1.5 text-xs font-semibold transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-150 ${
                              active
                                ? "bg-brand text-brand-ink shadow-sm"
                                : "bg-[var(--sd-surface)] text-[var(--sd-text)] hover:bg-[#EBEBEF] dark:hover:bg-[#1D1D1F]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.preferredTimeSlot && (
                      <p className="mt-1 text-xs text-red-500">
                        {fieldErrors.preferredTimeSlot}
                      </p>
                    )}
                  </div>
                </div>

                {/* RIGHT PANEL: Calm Minimal Form */}
                <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
                  <div className="space-y-3">
                    <div className="pr-8">
                      <p className="text-xs font-semibold text-[var(--sd-muted)]">
                        Your details
                      </p>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-2 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200"
                      >
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dc-fullName"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Full name *
                        </label>
                        <input
                          id="dc-fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => update("fullName", e.target.value)}
                          placeholder="Jane Doe"
                          className={inputClass("fullName")}
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-email"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Work email *
                        </label>
                        <input
                          id="dc-email"
                          type="email"
                          value={form.businessEmail}
                          onChange={(e) =>
                            update("businessEmail", e.target.value)
                          }
                          placeholder="you@company.com"
                          className={inputClass("businessEmail")}
                        />
                        {fieldErrors.businessEmail && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.businessEmail}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-company"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Company *
                        </label>
                        <input
                          id="dc-company"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => update("companyName", e.target.value)}
                          placeholder="Acme Ops"
                          className={inputClass("companyName")}
                        />
                        {fieldErrors.companyName && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.companyName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-phone"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="dc-phone"
                          type="tel"
                          value={form.phoneNumber}
                          onChange={(e) => update("phoneNumber", e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className={inputClass("phoneNumber")}
                        />
                        {fieldErrors.phoneNumber && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.phoneNumber}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-industry"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Industry *
                        </label>
                        <CustomSelect
                          id="dc-industry"
                          value={form.industry}
                          onChange={(v) => update("industry", v)}
                          options={INDUSTRY_NAMES}
                          placeholder="Select industry"
                          hasError={Boolean(fieldErrors.industry)}
                        />
                        {fieldErrors.industry && (
                          <p className="mt-1 text-xs text-red-500">
                            {fieldErrors.industry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-service"
                          className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                        >
                          Topic *
                        </label>
                        <CustomSelect
                          id="dc-service"
                          value={form.serviceRequired}
                          onChange={(v) => update("serviceRequired", v)}
                          options={LEAD_SERVICE_OPTIONS}
                          placeholder="Select topic"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="dc-challenge"
                        className="mb-1 block text-xs font-medium text-[var(--sd-muted)]"
                      >
                        What should we look at? *
                      </label>
                      <textarea
                        id="dc-challenge"
                        rows={2}
                        value={form.currentChallenge}
                        onChange={(e) =>
                          update("currentChallenge", e.target.value)
                        }
                        placeholder="Briefly describe the workflow, spreadsheet, or system need..."
                        className={`${inputClass("currentChallenge")} resize-none`}
                      />
                      {fieldErrors.currentChallenge && (
                        <p className="mt-1 text-xs text-red-500">
                          {fieldErrors.currentChallenge}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 py-1 text-xs leading-relaxed text-[var(--sd-muted)]">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => update("consent", e.target.checked)}
                          className="h-4 w-4 shrink-0 rounded border-[var(--sd-border-strong)] accent-[#1D1D1F] dark:accent-[#FFFFFF]"
                        />
                        <span>
                          I agree to be contacted per the{" "}
                          <Link
                            href="/privacy"
                            onClick={closeDiscoveryModal}
                            className="font-medium text-[#1D1D1F] underline underline-offset-2 dark:text-[#FFFFFF]"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>
                      {fieldErrors.consent && (
                        <p className="mt-1 text-xs text-red-500">
                          {fieldErrors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Minimal Submit Footer */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--sd-border)] pt-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-brand-ink shadow-sm transition-colors hover:bg-brand-hover disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                          <span>Confirming...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Confirm Discovery Call</span>
                        </>
                      )}
                    </button>
                    <p className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-[var(--sd-muted)]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1D1D1F] dark:text-[#FFFFFF]" aria-hidden="true" />
                      <span>Reply in 1 business day</span>
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </DiscoveryCallContext.Provider>
  );
}
