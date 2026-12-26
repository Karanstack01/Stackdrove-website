"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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

      setSuccess({ referenceId: data.referenceId, message: data.message });
      setForm(INITIAL_FORM);
    } catch {
      setServerError(
        `Network error. You can also email us at ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (name: string) =>
    `w-full rounded-xl border px-3 py-2 text-[13px] text-[var(--sd-text)] placeholder:text-[var(--sd-muted)]/70 focus:outline-none transition-all duration-150 ${
      fieldErrors[name]
        ? "border-red-500 bg-[var(--sd-input-bg)] focus:border-red-600 focus:ring-2 focus:ring-red-500/20"
        : "border-[var(--sd-border-strong)] bg-[var(--sd-input-bg)] focus:border-[#263F35] focus:bg-[var(--sd-surface)] focus:ring-2 focus:ring-[#263F35]/15 dark:focus:border-[#C9EF36] dark:focus:ring-[#C9EF36]/20"
    }`;

  // Live completion tracking for architectural progress indicator
  const completedSteps = [
    Boolean(form.preferredDate),
    Boolean(form.preferredTimeSlot),
    Boolean(form.fullName.trim() && form.businessEmail.trim() && form.companyName.trim() && form.phoneNumber.trim() && form.industry),
    Boolean(form.currentChallenge.trim() && form.consent),
  ];
  const doneCount = completedSteps.filter(Boolean).length;
  const progressPct = Math.round((doneCount / completedSteps.length) * 100);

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
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5"
        >
          {/* Backdrop */}
          <div
            onClick={closeDiscoveryModal}
            className="absolute inset-0 bg-[#141916]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Compact 2-column executive modal — fits cleanly inside 720p+ viewports */}
          <div className="sd-modal-in no-scrollbar relative max-h-[92svh] w-full max-w-[880px] overflow-y-auto rounded-[24px] border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[0_32px_80px_-22px_rgba(36,43,39,0.34)]">
            {/* Floating Close Button */}
            <button
              type="button"
              onClick={closeDiscoveryModal}
              aria-label="Close booking dialog"
              className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-muted)] transition-colors hover:border-[#263F35] hover:text-[var(--sd-text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {success ? (
              <div className="px-8 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="font-heading mt-5 text-2xl font-bold text-[var(--sd-text)]">
                  Discovery Call Requested
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[var(--sd-muted)]">
                  {success.message}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)] px-4 py-1.5 text-xs font-semibold text-[var(--sd-text)]">
                  <span>Reference ID:</span>
                  <span className="font-code font-bold text-[var(--sd-accent)]">
                    {success.referenceId}
                  </span>
                </div>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeDiscoveryModal}
                    className="btn-sheen rounded-full bg-[#263F35] px-7 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#1C3028]"
                  >
                    Done — Back to Website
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

                {/* LEFT PANEL (Pale Sage / Graphite): Compact Calendar + Time Slots */}
                <div className="border-b border-[var(--sd-border)] bg-[var(--sd-surface-2)] p-4 sm:p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#263F35] text-[#C9EF36] shadow-[0_6px_16px_-6px_rgba(38,63,53,0.5)]">
                      <Calendar className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id="discovery-modal-title"
                        className="font-heading text-base font-bold leading-tight text-[var(--sd-text)]"
                      >
                        Book a Discovery Call
                      </h2>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--sd-muted)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#263F35] sd-pulse dark:bg-[#C9EF36]" aria-hidden="true" />
                        Free 30-min walkthrough · IST
                      </p>
                    </div>
                  </div>

                  {/* Real Interactive Calendar Picker */}
                  <div className="mt-3.5">
                    <p className="mb-1 text-[10.5px] font-bold tracking-wider text-[var(--sd-muted)] uppercase">
                      Select Date *
                    </p>
                    <CalendarPicker
                      value={form.preferredDate}
                      onChange={(iso) => update("preferredDate", iso)}
                      hasError={Boolean(fieldErrors.preferredDate)}
                    />
                    {fieldErrors.preferredDate && (
                      <p className="mt-1 text-[11px] text-red-500">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  {/* Interactive Time Slot Chips */}
                  <div className="mt-3.5">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-bold tracking-wider text-[var(--sd-muted)] uppercase">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      <span>Time Slot (IST) *</span>
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {DISCOVERY_TIME_SLOTS.map((slot) => {
                        const active = form.preferredTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => update("preferredTimeSlot", slot)}
                            className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-all duration-150 ${
                              active
                                ? "border-[#263F35] bg-[#263F35] text-white shadow-[0_6px_14px_-6px_rgba(38,63,53,0.5)] dark:border-[#C9EF36] dark:bg-[#C9EF36] dark:text-[#141916]"
                                : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-[#263F35] hover:text-[#263F35] dark:hover:border-[#C9EF36] dark:hover:text-[#C9EF36]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.preferredTimeSlot && (
                      <p className="mt-1 text-[11px] text-red-500">
                        {fieldErrors.preferredTimeSlot}
                      </p>
                    )}
                  </div>
                </div>

                {/* RIGHT PANEL: Compact Progress Header + Details + Custom Dropdowns */}
                <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-7 lg:pr-12">
                  <div className="space-y-2.5">
                    <div className="pr-8">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-xs font-bold tracking-[0.14em] text-[#263F35] uppercase dark:text-[#C9EF36]">
                          Your Details
                        </p>
                        <span className="inline-flex items-center gap-1.5 font-code text-[11px] font-semibold text-[var(--sd-muted)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C9EF36]" aria-hidden="true" />
                          {doneCount === 4 ? "Ready" : `${progressPct}%`}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[var(--sd-surface-2)]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#263F35] to-[#C9EF36] transition-all duration-300 ease-out"
                          style={{ width: `${Math.max(12, progressPct)}%` }}
                        />
                      </div>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-2 text-xs text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="dc-fullName"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
                        >
                          Full Name *
                        </label>
                        <input
                          id="dc-fullName"
                          type="text"
                          value={form.fullName}
                          onChange={(e) => update("fullName", e.target.value)}
                          placeholder="Your name"
                          className={inputClass("fullName")}
                        />
                        {fieldErrors.fullName && (
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-email"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
                        >
                          Business Email *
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
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.businessEmail}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-company"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
                        >
                          Company Name *
                        </label>
                        <input
                          id="dc-company"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => update("companyName", e.target.value)}
                          placeholder="Your business"
                          className={inputClass("companyName")}
                        />
                        {fieldErrors.companyName && (
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.companyName}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-phone"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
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
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.phoneNumber}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-industry"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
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
                          <p className="mt-1 text-[11px] text-red-500">
                            {fieldErrors.industry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="dc-service"
                          className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
                        >
                          Topic / System *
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
                        className="mb-1 block text-[11px] font-bold tracking-wider text-[var(--sd-text)] uppercase"
                      >
                        What would you like to improve? *
                      </label>
                      <textarea
                        id="dc-challenge"
                        rows={2}
                        value={form.currentChallenge}
                        onChange={(e) =>
                          update("currentChallenge", e.target.value)
                        }
                        placeholder="Describe the manual process, spreadsheet, or system need..."
                        className={`${inputClass("currentChallenge")} resize-none`}
                      />
                      {fieldErrors.currentChallenge && (
                        <p className="mt-1 text-[11px] text-red-500">
                          {fieldErrors.currentChallenge}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="flex items-start gap-2 text-[11px] leading-relaxed text-[var(--sd-muted)]">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => update("consent", e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-[var(--sd-border-strong)] accent-[var(--sd-accent)]"
                        />
                        <span>
                          I agree that StackDrove may contact me regarding this
                          call request per the{" "}
                          <Link
                            href="/privacy"
                            onClick={closeDiscoveryModal}
                            className="font-semibold text-[var(--sd-accent)] underline"
                          >
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </label>
                      {fieldErrors.consent && (
                        <p className="mt-1 text-[11px] text-red-500">
                          {fieldErrors.consent}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Submit Footer — built-in confirmation, no external redirects */}
                  <div className="mt-3.5 flex flex-col gap-2.5 border-t border-[var(--sd-border)] pt-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263F35] px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-[0_8px_20px_-8px_rgba(38,63,53,0.5)] transition-colors hover:bg-[#1C3028] disabled:opacity-70 dark:bg-[#C9EF36] dark:text-[#141916] dark:hover:bg-[#D7F562]"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                          <span>Confirming...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Confirm Discovery Call</span>
                        </>
                      )}
                    </button>
                    <p className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-[var(--sd-muted)]">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#263F35] dark:text-[#C9EF36]" aria-hidden="true" />
                      <span>Saved securely · 1-day reply</span>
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
