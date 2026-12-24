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
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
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
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--sd-text)] placeholder:text-[var(--sd-muted)]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sd-accent)] transition-colors ${
      fieldErrors[name]
        ? "border-red-500 bg-[var(--sd-input-bg)] focus:border-red-600"
        : "border-[var(--sd-border-strong)] bg-[var(--sd-input-bg)] focus:border-[var(--sd-accent)] focus:bg-[var(--sd-surface)] focus:ring-2 focus:ring-[var(--sd-accent)]/15"
    }`;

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
            className="absolute inset-0 bg-[#060B14]/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Wide 2-column executive modal — zero visible scrollbar */}
          <div className="sd-modal-in no-scrollbar relative max-h-[94svh] w-full max-w-[920px] overflow-y-auto rounded-[28px] border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] shadow-[0_36px_90px_-24px_rgba(14,107,168,0.28)]">
            {/* Floating Close Button */}
            <button
              type="button"
              onClick={closeDiscoveryModal}
              aria-label="Close booking dialog"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-muted)] transition-colors hover:border-[var(--sd-accent)] hover:text-[var(--sd-text)]"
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
                  <a
                    href={SITE_CONFIG.discoveryCallUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--sd-accent)] px-6 py-2.5 text-xs font-bold text-white hover:bg-[var(--sd-accent-hover)]"
                  >
                    <span>Open Calendar Link</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={closeDiscoveryModal}
                    className="rounded-full border border-[var(--sd-border-strong)] px-6 py-2.5 text-xs font-semibold text-[var(--sd-text)] hover:bg-[var(--sd-surface-2)]"
                  >
                    Back to Website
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

                {/* LEFT PANEL (30% Secondary Canvas): Real Calendar + Time Slots */}
                <div className="border-b border-[var(--sd-border)] bg-[var(--sd-surface-2)] p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--sd-secondary)] text-white">
                      <Calendar className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id="discovery-modal-title"
                        className="font-heading text-lg font-extrabold leading-tight text-[var(--sd-text)]"
                      >
                        Book a Discovery Call
                      </h2>
                      <p className="text-[11px] font-medium text-[var(--sd-muted)]">
                        Free 30-min walkthrough · Few slots open weekly
                      </p>
                    </div>
                  </div>

                  {/* Real Interactive Calendar Picker */}
                  <div className="mt-5">
                    <p className="mb-1.5 text-[11px] font-bold tracking-wider text-[var(--sd-muted)] uppercase">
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
                  <div className="mt-4">
                    <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[var(--sd-muted)] uppercase">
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
                            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-150 ${
                              active
                                ? "border-[var(--sd-accent)] bg-[var(--sd-accent)] text-white dark:text-[#0B1220] shadow-xs"
                                : "border-[var(--sd-border-strong)] bg-[var(--sd-surface)] text-[var(--sd-text)] hover:border-[var(--sd-accent)]"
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

                {/* RIGHT PANEL (60% Primary Canvas): Details + Custom Dropdowns */}
                <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7 lg:pr-14">
                  <div className="space-y-3.5">
                    <div className="pr-8">
                      <p className="font-heading text-xs font-bold tracking-[0.14em] text-[var(--sd-accent)] uppercase">
                        Your Details
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--sd-muted)]">
                        Share a quick overview so we come prepared.
                      </p>
                    </div>

                    {serverError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-2.5 text-xs text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{serverError}</span>
                      </div>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">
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
                        rows={3}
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

                  {/* Submit Footer */}
                  <div className="mt-5 flex flex-col gap-2.5 border-t border-[var(--sd-border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[var(--sd-accent)] px-6 py-3 text-xs font-bold tracking-wide text-white uppercase shadow-sm transition-colors hover:bg-[var(--sd-accent-hover)] disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Booking...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4" />
                          <span>Confirm Discovery Call</span>
                        </>
                      )}
                    </button>
                    <a
                      href={SITE_CONFIG.discoveryCallUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 text-xs font-semibold text-[var(--sd-muted)] transition-colors hover:text-[var(--sd-accent)]"
                    >
                      <span>Direct booking link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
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
